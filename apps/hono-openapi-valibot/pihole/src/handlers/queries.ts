import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.intersect([
                  v.partial(
                    v.object({
                      queries: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Query ID in the long-term database'),
                              ),
                              time: v.pipe(v.number(), v.description('Timestamp')),
                              type: v.pipe(v.string(), v.description('Query type')),
                              domain: v.pipe(v.string(), v.description('Queried domain')),
                              cname: v.pipe(
                                v.nullable(v.string()),
                                v.description('Domain blocked during deep CNAME inspection'),
                              ),
                              status: v.pipe(v.nullable(v.string()), v.description('Query status')),
                              client: v.partial(
                                v.object({
                                  ip: v.pipe(
                                    v.string(),
                                    v.description("Requesting client's IP address"),
                                  ),
                                  name: v.pipe(
                                    v.nullable(v.string()),
                                    v.description("Requesting client's hostname (if available)"),
                                  ),
                                }),
                              ),
                              dnssec: v.pipe(
                                v.nullable(v.string()),
                                v.description('DNSSEC status'),
                              ),
                              reply: v.partial(
                                v.object({
                                  type: v.pipe(v.nullable(v.string()), v.description('Reply type')),
                                  time: v.pipe(
                                    v.number(),
                                    v.description(
                                      'Time until the response was received (seconds, 0 if not available)',
                                    ),
                                  ),
                                }),
                              ),
                              list_id: v.pipe(
                                v.nullable(v.pipe(v.number(), v.integer())),
                                v.description(
                                  'ID of corresponding database table (adlist for anti-/gravity, else domainlist) (`NULL` if N/A)',
                                ),
                              ),
                              upstream: v.pipe(
                                v.nullable(v.string()),
                                v.description('IP or name + port of upstream server'),
                              ),
                              ede: v.pipe(
                                v.partial(
                                  v.object({
                                    code: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('EDE code'),
                                    ),
                                    text: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('EDE message (if available)'),
                                    ),
                                  }),
                                ),
                                v.description('Extended DNS Error (EDE) information'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Data array'),
                        v.metadata({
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
                        }),
                      ),
                      cursor: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'Database ID of most recent query to show (null when there are no queries to show, e.g., at privacy level 3)',
                        ),
                        v.metadata({ examples: [175881] }),
                      ),
                      recordsTotal: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of available queries'),
                        v.metadata({ examples: [1234] }),
                      ),
                      recordsFiltered: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of available queries after filtering'),
                        v.metadata({ examples: [1234] }),
                      ),
                      draw: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('DataTables-specific integer (echos input value)'),
                        v.metadata({ examples: [1] }),
                      ),
                      earliest_timestamp: v.pipe(
                        v.number(),
                        v.description(
                          'Earliest timestamp of queries in in-memory database (Unix time)',
                        ),
                        v.metadata({ examples: [1581900000] }),
                      ),
                      earliest_timestamp_disk: v.pipe(
                        v.number(),
                        v.description(
                          'Earliest timestamp of queries in on-disk database (Unix time)',
                        ),
                        v.metadata({ examples: [1580000000] }),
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
      v.object({
        from: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        length: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        domain: v.optional(v.string()),
        client_ip: v.optional(v.string()),
        client_name: v.optional(v.string()),
        upstream: v.optional(v.string()),
        type: v.optional(v.string()),
        status: v.optional(v.string()),
        reply: v.optional(v.string()),
        dnssec: v.optional(v.string()),
        disk: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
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
                v.intersect([
                  v.partial(
                    v.object({
                      suggestions: v.partial(
                        v.object({
                          domain: v.pipe(
                            v.array(v.string()),
                            v.description('Array of suggested domains'),
                            v.metadata({ examples: [['pi-hole.net', 'amazon.com']] }),
                          ),
                          client_ip: v.pipe(
                            v.array(v.string()),
                            v.description('Array of suggested client IP addresses'),
                          ),
                          client_name: v.pipe(
                            v.array(v.string()),
                            v.description('Array of suggested client names'),
                          ),
                          upstream: v.pipe(
                            v.array(v.string()),
                            v.description('Array of suggested upstreams'),
                          ),
                          type: v.pipe(
                            v.array(v.string()),
                            v.description('Array of suggested query types'),
                          ),
                          status: v.pipe(
                            v.array(v.string()),
                            v.description('Array of suggested query statuses'),
                          ),
                          reply: v.pipe(
                            v.array(v.string()),
                            v.description('Array of suggested query replies'),
                          ),
                          dnssec: v.pipe(
                            v.array(v.string()),
                            v.description('Array of suggested DNSSEC statuses'),
                          ),
                        }),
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
    (c) => { throw new Error('Not implemented') },
  )
