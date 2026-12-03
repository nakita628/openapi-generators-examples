import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const queriesHandler = new Hono()
  .get(
    '/queries',
    describeRoute({
      summary: 'Get queries',
      tags: ['Metrics'],
      operationId: 'get_queries',
      description:
        'Request query details.\nQuery parameters may be used to limit the number of results.\n\nBy default, this API callback returns the most recent 100 queries.\nThis can be changed using the parameter `length`.\n\nThis callback allows for fine-grained filtering by various parameters.\nAll query parameters are all optional and can be combined in any way:\n\n- Only show queries *from* a given timestamp on: Use parameter `from`\n- Only show queries *until* a given timestamp: Use parameter `until`\n- Only show queries sent to a specific upstream destination (may also be `cache`, `blocklist`, or `permitted`): Use parameter `upstream`\n- Only show queries for specific domains: Use parameter `domain`\n- Only show queries for specific clients: Use parameter `client`\n\nBy default, the returned queries always start at the most recent query.\nThis can be changed by supplying the parameter `cursor`.\nEach result of this API callback contains a `cursor` pointing the beginning of the next `length` queries chunk.\nThis provides a very fast and lightweight server-side pagination implementation.\n\nIf wildcards are supported for a parameter, you may specify `*` at any position in the parameter to match any number of characters.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'queries?': type(
                      type({
                        'id?': type('number.integer').describe(
                          'Query ID in the long-term database',
                        ),
                        'time?': type('number').describe('Timestamp'),
                        'type?': type('string').describe('Query type'),
                        'domain?': type('string').describe('Queried domain'),
                        'cname?': type('string | null').describe(
                          'Domain blocked during deep CNAME inspection',
                        ),
                        'status?': type('string | null').describe('Query status'),
                        'client?': type({
                          'ip?': type('string').describe("Requesting client's IP address"),
                          'name?': type('string | null').describe(
                            "Requesting client's hostname (if available)",
                          ),
                        }),
                        'dnssec?': type('string | null').describe('DNSSEC status'),
                        'reply?': type({
                          'type?': type('string | null').describe('Reply type'),
                          'time?': type('number').describe(
                            'Time until the response was received (seconds, 0 if not available)',
                          ),
                        }),
                        'list_id?': type('number.integer | null').describe(
                          'ID of corresponding database table (adlist for anti-/gravity, else domainlist) (`NULL` if N/A)',
                        ),
                        'upstream?': type('string | null').describe(
                          'IP or name + port of upstream server',
                        ),
                        'ede?': type({
                          'code?': type('number.integer').describe('EDE code'),
                          'text?': type('string | null').describe('EDE message (if available)'),
                        }).describe('Extended DNS Error (EDE) information'),
                      }),
                    )
                      .array()
                      .describe('Data array'),
                    'cursor?': type('number.integer | null').describe(
                      'Database ID of most recent query to show (null when there are no queries to show, e.g., at privacy level 3)',
                    ),
                    'recordsTotal?': type('number.integer').describe(
                      'Total number of available queries',
                    ),
                    'recordsFiltered?': type('number.integer').describe(
                      'Number of available queries after filtering',
                    ),
                    'draw?': type('number.integer').describe(
                      'DataTables-specific integer (echos input value)',
                    ),
                    'earliest_timestamp?': type('number').describe(
                      'Earliest timestamp of queries in in-memory database (Unix time)',
                    ),
                    'earliest_timestamp_disk?': type('number').describe(
                      'Earliest timestamp of queries in on-disk database (Unix time)',
                    ),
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
        'from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'until?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'domain?': 'string',
        'client_ip?': 'string',
        'client_name?': 'string',
        'upstream?': 'string',
        'type?': 'string',
        'status?': 'string',
        'reply?': 'string',
        'dnssec?': 'string',
        'disk?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/suggestions',
    describeRoute({
      summary: 'Get query filter suggestions',
      tags: ['Metrics'],
      operationId: 'get_suggestions',
      description:
        'This endpoint provides suggestions for filters suitable to be used with /queries\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'suggestions?': type({
                      'domain?': type('string[]').describe('Array of suggested domains'),
                      'client_ip?': type('string[]').describe(
                        'Array of suggested client IP addresses',
                      ),
                      'client_name?': type('string[]').describe('Array of suggested client names'),
                      'upstream?': type('string[]').describe('Array of suggested upstreams'),
                      'type?': type('string[]').describe('Array of suggested query types'),
                      'status?': type('string[]').describe('Array of suggested query statuses'),
                      'reply?': type('string[]').describe('Array of suggested query replies'),
                      'dnssec?': type('string[]').describe('Array of suggested DNSSEC statuses'),
                    }),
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
    (c) => { throw new Error('Not implemented') },
  )
