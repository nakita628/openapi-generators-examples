import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const logsHandler = new Hono()
  .get(
    '/logs/dnsmasq',
    describeRoute({
      summary: 'Get DNS log content',
      tags: ['FTL information'],
      operationId: 'get_dns_log',
      description:
        'This API hook returns content from the log of the embedded DNS resolver `dnsmasq`.\n\nEvery successful request will return a `nextID`.\nThis ID can be used on the next request to only get lines which were added *after* the last request.\nThis makes periodic polling for new log lines easy as no check for duplicated log lines is necessary.\nThe expected behavior for an immediate re-request of a log line with the same ID is an empty response.\nAs soon as the next message arrived, this will be included in your request and `nextID` is incremented by one.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/ftl',
    describeRoute({
      summary: 'Get DNS log content',
      tags: ['FTL information'],
      operationId: 'get_ftl_log',
      description:
        'This API hook returns content from the log of FTL.\n\nEvery successful request will return a `nextID`.\nThis ID can be used on the next request to only get lines which were added *after* the last request.\nThis makes periodic polling for new log lines easy as no check for duplicated log lines is necessary.\nThe expected behavior for an immediate re-request of a log line with the same ID is an empty response.\nAs soon as the next message arrived, this will be included in your request and `nextID` is incremented by one.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.partial(
                    v.object({
                      log: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              timestamp: v.pipe(
                                v.number(),
                                v.description('Unix timestamp of log line creation (server time)'),
                              ),
                              message: v.pipe(v.string(), v.description('Log line content')),
                              prio: v.pipe(
                                v.nullable(v.string()),
                                v.description('Log line priority (if available)'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Request headers'),
                        v.metadata({
                          examples: [
                            [
                              {
                                timestamp: 1611729969,
                                message: 'started, version pi-hole-2.84 cachesize 10000',
                              },
                              { timestamp: 1611729969, message: 'reading /etc/resolv.conf' },
                              { timestamp: 1611729969, message: 'read /etc/hosts - 7 addresses' },
                              {
                                timestamp: 1611729969,
                                message: 'query[A] connectivity-check.ubuntu.com from 127.0.0.1',
                              },
                            ],
                          ],
                        }),
                      ),
                      nextID: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Next ID to query if checking for new log lines'),
                        v.metadata({ examples: [229] }),
                      ),
                      pid: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Process ID of FTL. When this changes, FTL was restarted and nextID should be reset to 0.',
                        ),
                        v.metadata({ examples: [2258] }),
                      ),
                      file: v.pipe(
                        v.string(),
                        v.description('Path to respective log file on disk'),
                        v.metadata({ examples: ['/var/log/pihole/pihole.log'] }),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          nextID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/logs/webserver',
    describeRoute({
      summary: 'Get DNS log content',
      tags: ['FTL information'],
      operationId: 'get_webserver_log',
      description:
        'This API hook returns content from the log of the embedded CivetWeb HTTP server.\n\nEvery successful request will return a `nextID`.\nThis ID can be used on the next request to only get lines which were added *after* the last request.\nThis makes periodic polling for new log lines easy as no check for duplicated log lines is necessary.\nThe expected behavior for an immediate re-request of a log line with the same ID is an empty response.\nAs soon as the next message arrived, this will be included in your request and `nextID` is incremented by one.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
