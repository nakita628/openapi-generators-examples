import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.intersection(
                  z.object({
                    queries: z
                      .array(
                        z.object({
                          id: z
                            .int()
                            .meta({ description: 'Query ID in the long-term database' })
                            .exactOptional(),
                          time: z.number().meta({ description: 'Timestamp' }).exactOptional(),
                          type: z.string().meta({ description: 'Query type' }).exactOptional(),
                          domain: z
                            .string()
                            .meta({ description: 'Queried domain' })
                            .exactOptional(),
                          cname: z
                            .string()
                            .nullable()
                            .meta({ description: 'Domain blocked during deep CNAME inspection' })
                            .exactOptional(),
                          status: z
                            .string()
                            .nullable()
                            .meta({ description: 'Query status' })
                            .exactOptional(),
                          client: z
                            .object({
                              ip: z
                                .string()
                                .meta({ description: "Requesting client's IP address" })
                                .exactOptional(),
                              name: z
                                .string()
                                .nullable()
                                .meta({
                                  description: "Requesting client's hostname (if available)",
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          dnssec: z
                            .string()
                            .nullable()
                            .meta({ description: 'DNSSEC status' })
                            .exactOptional(),
                          reply: z
                            .object({
                              type: z
                                .string()
                                .nullable()
                                .meta({ description: 'Reply type' })
                                .exactOptional(),
                              time: z
                                .number()
                                .meta({
                                  description:
                                    'Time until the response was received (seconds, 0 if not available)',
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          list_id: z
                            .int()
                            .nullable()
                            .meta({
                              description:
                                'ID of corresponding database table (adlist for anti-/gravity, else domainlist) (`NULL` if N/A)',
                            })
                            .exactOptional(),
                          upstream: z
                            .string()
                            .nullable()
                            .meta({ description: 'IP or name + port of upstream server' })
                            .exactOptional(),
                          ede: z
                            .object({
                              code: z.int().meta({ description: 'EDE code' }).exactOptional(),
                              text: z
                                .string()
                                .nullable()
                                .meta({ description: 'EDE message (if available)' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Extended DNS Error (EDE) information' })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description: 'Data array',
                        examples: [
                          [
                            {
                              time: 1581907991.539157,
                              type: 'A',
                              domain: 'community.stoplight.io',
                              cname: null,
                              status: 'FORWARDED',
                              client: { ip: '192.168.0.14', name: 'desktop.lan' },
                              dnssec: 'INSECURE',
                              reply: { type: 'IP', time: 0.019 },
                              list_id: null,
                              upstream: 'localhost#5353',
                              id: 112421354,
                              ede: { code: 0, text: null },
                            },
                            {
                              time: 1581907871.583821,
                              type: 'AAAA',
                              domain: 'api.github.com',
                              cname: null,
                              status: 'FORWARDED',
                              client: { ip: '127.0.0.1', name: 'localhost' },
                              dnssec: 'UNKNOWN',
                              reply: { type: 'IP', time: 0.0123 },
                              list_id: null,
                              upstream: 'localhost#5353',
                              id: 112421355,
                              ede: { code: 0, text: null },
                            },
                          ],
                        ],
                      })
                      .exactOptional(),
                    cursor: z
                      .int()
                      .nullable()
                      .meta({
                        description:
                          'Database ID of most recent query to show (null when there are no queries to show, e.g., at privacy level 3)',
                        examples: [175881],
                      })
                      .exactOptional(),
                    recordsTotal: z
                      .int()
                      .meta({ description: 'Total number of available queries', examples: [1234] })
                      .exactOptional(),
                    recordsFiltered: z
                      .int()
                      .meta({
                        description: 'Number of available queries after filtering',
                        examples: [1234],
                      })
                      .exactOptional(),
                    draw: z
                      .int()
                      .meta({
                        description: 'DataTables-specific integer (echos input value)',
                        examples: [1],
                      })
                      .exactOptional(),
                    earliest_timestamp: z
                      .number()
                      .meta({
                        description:
                          'Earliest timestamp of queries in in-memory database (Unix time)',
                        examples: [1581900000],
                      })
                      .exactOptional(),
                    earliest_timestamp_disk: z
                      .number()
                      .meta({
                        description:
                          'Earliest timestamp of queries in on-disk database (Unix time)',
                        examples: [1580000000],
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
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        domain: z.string().exactOptional(),
        client_ip: z.string().exactOptional(),
        client_name: z.string().exactOptional(),
        upstream: z.string().exactOptional(),
        type: z.string().exactOptional(),
        status: z.string().exactOptional(),
        reply: z.string().exactOptional(),
        dnssec: z.string().exactOptional(),
        disk: z.stringbool().default(false).exactOptional(),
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
                z.intersection(
                  z.object({
                    suggestions: z
                      .object({
                        domain: z
                          .array(z.string())
                          .meta({
                            description: 'Array of suggested domains',
                            examples: [['pi-hole.net', 'amazon.com']],
                          })
                          .exactOptional(),
                        client_ip: z
                          .array(z.string())
                          .meta({ description: 'Array of suggested client IP addresses' })
                          .exactOptional(),
                        client_name: z
                          .array(z.string())
                          .meta({ description: 'Array of suggested client names' })
                          .exactOptional(),
                        upstream: z
                          .array(z.string())
                          .meta({ description: 'Array of suggested upstreams' })
                          .exactOptional(),
                        type: z
                          .array(z.string())
                          .meta({ description: 'Array of suggested query types' })
                          .exactOptional(),
                        status: z
                          .array(z.string())
                          .meta({ description: 'Array of suggested query statuses' })
                          .exactOptional(),
                        reply: z
                          .array(z.string())
                          .meta({ description: 'Array of suggested query replies' })
                          .exactOptional(),
                        dnssec: z
                          .array(z.string())
                          .meta({ description: 'Array of suggested DNSSEC statuses' })
                          .exactOptional(),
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
    (c) => { throw new Error('Not implemented') },
  )
