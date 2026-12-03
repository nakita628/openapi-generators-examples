import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.intersection(
                  z.lazy(() => Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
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
                z.intersection(
                  z.object({
                    log: z
                      .array(
                        z.object({
                          timestamp: z
                            .number()
                            .meta({
                              description: 'Unix timestamp of log line creation (server time)',
                            })
                            .exactOptional(),
                          message: z
                            .string()
                            .meta({ description: 'Log line content' })
                            .exactOptional(),
                          prio: z
                            .string()
                            .nullable()
                            .meta({ description: 'Log line priority (if available)' })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description: 'Request headers',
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
                      })
                      .exactOptional(),
                    nextID: z
                      .int()
                      .meta({
                        description: 'Next ID to query if checking for new log lines',
                        examples: [229],
                      })
                      .exactOptional(),
                    pid: z
                      .int()
                      .meta({
                        description:
                          'Process ID of FTL. When this changes, FTL was restarted and nextID should be reset to 0.',
                        examples: [2258],
                      })
                      .exactOptional(),
                    file: z
                      .string()
                      .meta({
                        description: 'Path to respective log file on disk',
                        examples: ['/var/log/pihole/pihole.log'],
                      })
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        nextID: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
                z.intersection(
                  z.lazy(() => Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
