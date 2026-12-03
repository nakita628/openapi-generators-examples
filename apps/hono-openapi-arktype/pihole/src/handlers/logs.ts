import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
                type(
                  type({
                    'log?': type(
                      type({
                        'timestamp?': type('number').describe(
                          'Unix timestamp of log line creation (server time)',
                        ),
                        'message?': type('string').describe('Log line content'),
                        'prio?': type('string | null').describe('Log line priority (if available)'),
                      }),
                    )
                      .array()
                      .describe('Request headers'),
                    'nextID?': type('number.integer').describe(
                      'Next ID to query if checking for new log lines',
                    ),
                    'pid?': type('number.integer').describe(
                      'Process ID of FTL. When this changes, FTL was restarted and nextID should be reset to 0.',
                    ),
                    'file?': type('string').describe('Path to respective log file on disk'),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
      type({
        'nextID?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type(Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
