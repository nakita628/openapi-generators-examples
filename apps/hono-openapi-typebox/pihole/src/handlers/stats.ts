import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const statsHandler = new Hono()
  .get(
    '/stats/summary',
    describeRoute({
      summary: 'Get overview of Pi-hole activity',
      tags: ['Metrics'],
      operationId: 'get_metrics_summary',
      description: 'Request various query, system, and FTL properties\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      queries: Type.Optional(
                        Type.Object({
                          total: Type.Optional(
                            Type.Integer({
                              description: 'Total number of queries',
                              examples: [7497],
                            }),
                          ),
                          blocked: Type.Optional(
                            Type.Integer({
                              description: 'Number of blocked queries',
                              examples: [3465],
                            }),
                          ),
                          percent_blocked: Type.Optional(
                            Type.Number({
                              description: 'Percent of blocked queries',
                              examples: [34.5],
                            }),
                          ),
                          unique_domains: Type.Optional(
                            Type.Integer({
                              description: 'Number of unique domains FTL knows',
                              examples: [445],
                            }),
                          ),
                          forwarded: Type.Optional(
                            Type.Integer({
                              description: 'Number of queries that have been forwarded upstream',
                              examples: [4574],
                            }),
                          ),
                          cached: Type.Optional(
                            Type.Integer({
                              description:
                                'Number of queries replied to from cache or local configuration',
                              examples: [9765],
                            }),
                          ),
                          frequency: Type.Optional(
                            Type.Number({
                              description: 'Average number of queries per second',
                              examples: [1.1],
                            }),
                          ),
                          types: Type.Optional(
                            Type.Object(
                              {
                                A: Type.Optional(
                                  Type.Integer({ description: 'Type A queries', examples: [3643] }),
                                ),
                                AAAA: Type.Optional(
                                  Type.Integer({
                                    description: 'Type AAAA queries',
                                    examples: [123],
                                  }),
                                ),
                                ANY: Type.Optional(
                                  Type.Integer({
                                    description: 'Type ANY queries',
                                    examples: [3423],
                                  }),
                                ),
                                SRV: Type.Optional(
                                  Type.Integer({
                                    description: 'Type SRV queries',
                                    examples: [345],
                                  }),
                                ),
                                SOA: Type.Optional(
                                  Type.Integer({
                                    description: 'Type SOA queries',
                                    examples: [7567],
                                  }),
                                ),
                                PTR: Type.Optional(
                                  Type.Integer({
                                    description: 'Type PTR queries',
                                    examples: [456],
                                  }),
                                ),
                                TXT: Type.Optional(
                                  Type.Integer({ description: 'Type TXT queries', examples: [85] }),
                                ),
                                NAPTR: Type.Optional(
                                  Type.Integer({
                                    description: 'Type NAPTR queries',
                                    examples: [346],
                                  }),
                                ),
                                MX: Type.Optional(
                                  Type.Integer({ description: 'Type MX queries', examples: [457] }),
                                ),
                                DS: Type.Optional(
                                  Type.Integer({ description: 'Type DS queries', examples: [456] }),
                                ),
                                RRSIG: Type.Optional(
                                  Type.Integer({
                                    description: 'Type RRSIG queries',
                                    examples: [345],
                                  }),
                                ),
                                DNSKEY: Type.Optional(
                                  Type.Integer({
                                    description: 'Type DNSKEY queries',
                                    examples: [55],
                                  }),
                                ),
                                NS: Type.Optional(
                                  Type.Integer({ description: 'Type NS queries', examples: [868] }),
                                ),
                                SVCB: Type.Optional(
                                  Type.Integer({
                                    description: 'Type SVCB queries',
                                    examples: [645],
                                  }),
                                ),
                                HTTPS: Type.Optional(
                                  Type.Integer({
                                    description: 'Type HTTPS queries',
                                    examples: [4],
                                  }),
                                ),
                                OTHER: Type.Optional(
                                  Type.Integer({
                                    description: 'Queries of remaining types',
                                    examples: [845],
                                  }),
                                ),
                              },
                              { description: 'Number of individual queries' },
                            ),
                          ),
                          status: Type.Optional(
                            Type.Object(
                              {
                                UNKNOWN: Type.Optional(
                                  Type.Integer({
                                    description: 'Type UNKNOWN queries',
                                    examples: [3],
                                  }),
                                ),
                                GRAVITY: Type.Optional(
                                  Type.Integer({
                                    description: 'Type GRAVITY queries',
                                    examples: [72],
                                  }),
                                ),
                                FORWARDED: Type.Optional(
                                  Type.Integer({
                                    description: 'Type FORWARDED queries',
                                    examples: [533],
                                  }),
                                ),
                                CACHE: Type.Optional(
                                  Type.Integer({
                                    description: 'Type CACHE queries',
                                    examples: [32],
                                  }),
                                ),
                                REGEX: Type.Optional(
                                  Type.Integer({
                                    description: 'Type REGEX queries',
                                    examples: [84],
                                  }),
                                ),
                                DENYLIST: Type.Optional(
                                  Type.Integer({
                                    description: 'Type DENYLIST queries',
                                    examples: [31],
                                  }),
                                ),
                                EXTERNAL_BLOCKED_IP: Type.Optional(
                                  Type.Integer({
                                    description: 'Type EXTERNAL_BLOCKED_IP queries',
                                    examples: [0],
                                  }),
                                ),
                                EXTERNAL_BLOCKED_NULL: Type.Optional(
                                  Type.Integer({
                                    description: 'Type EXTERNAL_BLOCKED_NULL queries',
                                    examples: [0],
                                  }),
                                ),
                                EXTERNAL_BLOCKED_NXRA: Type.Optional(
                                  Type.Integer({
                                    description: 'Type EXTERNAL_BLOCKED_NXRA queries',
                                    examples: [0],
                                  }),
                                ),
                                GRAVITY_CNAME: Type.Optional(
                                  Type.Integer({
                                    description: 'Type GRAVITY_CNAME queries',
                                    examples: [0],
                                  }),
                                ),
                                REGEX_CNAME: Type.Optional(
                                  Type.Integer({
                                    description: 'Type REGEX_CNAME queries',
                                    examples: [0],
                                  }),
                                ),
                                DENYLIST_CNAME: Type.Optional(
                                  Type.Integer({
                                    description: 'Type DENYLIST_CNAME queries',
                                    examples: [0],
                                  }),
                                ),
                                RETRIED: Type.Optional(
                                  Type.Integer({
                                    description: 'Type RETRIED queries',
                                    examples: [0],
                                  }),
                                ),
                                RETRIED_DNSSEC: Type.Optional(
                                  Type.Integer({
                                    description: 'Type RETRIED_DNSSEC queries',
                                    examples: [0],
                                  }),
                                ),
                                IN_PROGRESS: Type.Optional(
                                  Type.Integer({
                                    description: 'Type IN_PROGRESS queries',
                                    examples: [0],
                                  }),
                                ),
                                DBBUSY: Type.Optional(
                                  Type.Integer({
                                    description: 'Type DBBUSY queries',
                                    examples: [0],
                                  }),
                                ),
                                SPECIAL_DOMAIN: Type.Optional(
                                  Type.Integer({
                                    description: 'Type SPECIAL_DOMAIN queries',
                                    examples: [0],
                                  }),
                                ),
                                CACHE_STALE: Type.Optional(
                                  Type.Integer({
                                    description: 'Type CACHE_STALE queries',
                                    examples: [0],
                                  }),
                                ),
                                EXTERNAL_BLOCKED_EDE15: Type.Optional(
                                  Type.Integer({
                                    description: 'Type EXTERNAL_BLOCKED_EDE15 queries',
                                    examples: [0],
                                  }),
                                ),
                              },
                              { description: 'Number of individual queries (by status)' },
                            ),
                          ),
                          replies: Type.Optional(
                            Type.Object(
                              {
                                UNKNOWN: Type.Optional(
                                  Type.Integer({
                                    description: 'Type UNKNOWN replies',
                                    examples: [3],
                                  }),
                                ),
                                NODATA: Type.Optional(
                                  Type.Integer({
                                    description: 'Type NODATA replies',
                                    examples: [72],
                                  }),
                                ),
                                NXDOMAIN: Type.Optional(
                                  Type.Integer({
                                    description: 'Type NXDOMAIN replies',
                                    examples: [533],
                                  }),
                                ),
                                CNAME: Type.Optional(
                                  Type.Integer({
                                    description: 'Type CNAME replies',
                                    examples: [32],
                                  }),
                                ),
                                IP: Type.Optional(
                                  Type.Integer({ description: 'Type IP replies', examples: [84] }),
                                ),
                                DOMAIN: Type.Optional(
                                  Type.Integer({
                                    description: 'Type DOMAIN replies',
                                    examples: [31],
                                  }),
                                ),
                                RRNAME: Type.Optional(
                                  Type.Integer({
                                    description: 'Type RRNAME replies',
                                    examples: [0],
                                  }),
                                ),
                                SERVFAIL: Type.Optional(
                                  Type.Integer({
                                    description: 'Type SERVFAIL replies',
                                    examples: [0],
                                  }),
                                ),
                                REFUSED: Type.Optional(
                                  Type.Integer({
                                    description: 'Type REFUSED replies',
                                    examples: [0],
                                  }),
                                ),
                                NOTIMP: Type.Optional(
                                  Type.Integer({
                                    description: 'Type NOTIMP replies',
                                    examples: [0],
                                  }),
                                ),
                                OTHER: Type.Optional(
                                  Type.Integer({
                                    description: 'Type OTHER replies',
                                    examples: [0],
                                  }),
                                ),
                                DNSSEC: Type.Optional(
                                  Type.Integer({
                                    description: 'Type DNSSEC replies',
                                    examples: [31],
                                  }),
                                ),
                                NONE: Type.Optional(
                                  Type.Integer({ description: 'Type NONE replies', examples: [0] }),
                                ),
                                BLOB: Type.Optional(
                                  Type.Integer({ description: 'Type BLOB replies', examples: [0] }),
                                ),
                              },
                              { description: 'Number of individual replies' },
                            ),
                          ),
                        }),
                      ),
                      clients: Type.Optional(
                        Type.Object({
                          active: Type.Optional(
                            Type.Integer({
                              description: 'Number of active clients (seen in the last 24 hours)',
                              examples: [10],
                            }),
                          ),
                          total: Type.Optional(
                            Type.Integer({
                              description: 'Total number of clients seen by FTL',
                              examples: [22],
                            }),
                          ),
                        }),
                      ),
                      gravity: Type.Optional(
                        Type.Object({
                          domains_being_blocked: Type.Optional(
                            Type.Integer({
                              description: "Number of domain on your Pi-hole's gravity list",
                              examples: [104756],
                            }),
                          ),
                          last_update: Type.Optional(
                            Type.Integer({
                              description:
                                'Unix timestamp of last gravity update (may be `0` if unknown)',
                              examples: [1725194639],
                            }),
                          ),
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    '/stats/database/summary',
    describeRoute({
      summary: 'Get database content details',
      tags: ['Metrics'],
      operationId: 'get_metrics_database_summary',
      description: 'Request various database content details\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      sum_queries: Type.Optional(
                        Type.Integer({ description: 'Total number of queries', examples: [29160] }),
                      ),
                      sum_blocked: Type.Optional(
                        Type.Integer({
                          description: 'Total number of blocked queries',
                          examples: [6379],
                        }),
                      ),
                      percent_blocked: Type.Optional(
                        Type.Number({
                          description: 'Percentage of blocked queries',
                          examples: [21.9],
                        }),
                      ),
                      total_clients: Type.Optional(
                        Type.Integer({ description: 'Total number of clients', examples: [10] }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    '/stats/upstreams',
    describeRoute({
      summary: "Get metrics about Pi-hole's upstream destinations",
      tags: ['Metrics'],
      operationId: 'get_metrics_upstreams',
      description: 'Request upstream metrics\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      upstreams: Type.Optional(
                        Type.Array(
                          Type.Object({
                            ip: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    "Upstream destination's IP address (can be either IPv4 or IPv6)",
                                  examples: ['127.0.0.1'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            name: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description: "Upstream destination's hostname (if available)",
                                  examples: ['localhost'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            port: Type.Optional(
                              Type.Integer({
                                description:
                                  "Upstream destination's destination port (-1 if not applicable, e.g., for the local cache)",
                                examples: [53],
                              }),
                            ),
                            count: Type.Optional(
                              Type.Integer({
                                description:
                                  'Number of queries this upstream destination has been used for',
                                examples: [65445],
                              }),
                            ),
                            statistics: Type.Optional(
                              Type.Object({
                                response: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Average response time of this upstream destination in seconds (0 if not applicable)',
                                    examples: [0.0254856],
                                  }),
                                ),
                                variance: Type.Optional(
                                  Type.Number({
                                    description:
                                      'Standard deviation of the average response time (0 if not applicable)',
                                    examples: [0.02058],
                                  }),
                                ),
                              }),
                            ),
                          }),
                          { description: 'Array of upstream destinations' },
                        ),
                      ),
                      forwarded_queries: Type.Optional(
                        Type.Integer({
                          description: 'Number of forwarded queries',
                          examples: [6379],
                        }),
                      ),
                      total_queries: Type.Optional(
                        Type.Integer({ description: 'Total number of queries', examples: [29160] }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    '/stats/database/upstreams',
    describeRoute({
      summary: "Get metrics about Pi-hole's upstream destinations (long-term database)",
      tags: ['Metrics'],
      operationId: 'get_metrics_upstreams_database',
      description: 'Request upstream metrics (long-term database)\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1stats1upstreamsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    '/stats/top_domains',
    describeRoute({
      summary: 'Get top domains',
      tags: ['Metrics'],
      operationId: 'get_metrics_top_domains',
      description: 'Request top domains\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      domains: Type.Optional(
                        Type.Array(
                          Type.Object({
                            domain: Type.Optional(
                              Type.String({
                                description: 'Requested domain',
                                examples: ['pi-hole.net'],
                              }),
                            ),
                            count: Type.Optional(
                              Type.Integer({
                                description: 'Number of times this domain has been requested',
                                examples: [8516],
                              }),
                            ),
                          }),
                          { description: 'Array of domains' },
                        ),
                      ),
                      total_queries: Type.Optional(
                        Type.Integer({ description: 'Total number of queries', examples: [29160] }),
                      ),
                      blocked_queries: Type.Optional(
                        Type.Integer({
                          description: 'Number of blocked queries',
                          examples: [6379],
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          blocked: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/database/top_domains',
    describeRoute({
      summary: 'Get top domains (long-term database)',
      tags: ['Metrics'],
      operationId: 'get_metrics_database_top_domains',
      description: 'Request top domains\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1stats1topDomainsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    '/stats/top_clients',
    describeRoute({
      summary: 'Get top clients',
      tags: ['Metrics'],
      operationId: 'get_metrics_top_clients',
      description: 'Request top clients\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      clients: Type.Optional(
                        Type.Array(
                          Type.Object({
                            ip: Type.Optional(
                              Type.String({
                                description: 'Client IP address (can be either IPv4 or IPv6)',
                                examples: ['192.168.0.44'],
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({
                                description: 'Client hostname (if available)',
                                examples: ['raspberrypi.lan'],
                              }),
                            ),
                            count: Type.Optional(
                              Type.Integer({
                                description: 'Number of queries this client has made',
                                examples: [5896],
                              }),
                            ),
                          }),
                          { description: 'Array of clients' },
                        ),
                      ),
                      total_queries: Type.Optional(
                        Type.Integer({ description: 'Total number of queries', examples: [29160] }),
                      ),
                      blocked_queries: Type.Optional(
                        Type.Integer({
                          description: 'Number of blocked queries',
                          examples: [6379],
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    '/stats/database/top_clients',
    describeRoute({
      summary: 'Get top clients (long-term database)',
      tags: ['Metrics'],
      operationId: 'get_metrics_database_top_clients',
      description: 'Request top clients\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1stats1topClientsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    '/stats/query_types',
    describeRoute({
      summary: 'Get query types',
      tags: ['Metrics'],
      operationId: 'get_metrics_query_types',
      description: 'Request query types\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      types: Type.Optional(
                        Type.Object(
                          {
                            A: Type.Optional(
                              Type.Integer({ description: 'Type A queries', examples: [18268] }),
                            ),
                            AAAA: Type.Optional(
                              Type.Integer({ description: 'Type AAAA queries', examples: [2332] }),
                            ),
                            ANY: Type.Optional(
                              Type.Integer({ description: 'Type ANY queries', examples: [0] }),
                            ),
                            SRV: Type.Optional(
                              Type.Integer({ description: 'Type SRV queries', examples: [6] }),
                            ),
                            SOA: Type.Optional(
                              Type.Integer({ description: 'Type SOA queries', examples: [44] }),
                            ),
                            PTR: Type.Optional(
                              Type.Integer({ description: 'Type PTR queries', examples: [389] }),
                            ),
                            TXT: Type.Optional(
                              Type.Integer({ description: 'Type TXT queries', examples: [0] }),
                            ),
                            NAPTR: Type.Optional(
                              Type.Integer({ description: 'Type NAPTR queries', examples: [1] }),
                            ),
                            MX: Type.Optional(
                              Type.Integer({ description: 'Type MX queries', examples: [109] }),
                            ),
                            DS: Type.Optional(
                              Type.Integer({ description: 'Type DS queries', examples: [596] }),
                            ),
                            RRSIG: Type.Optional(
                              Type.Integer({ description: 'Type RRSIG queries', examples: [25] }),
                            ),
                            DNSKEY: Type.Optional(
                              Type.Integer({ description: 'Type DNSKEY queries', examples: [240] }),
                            ),
                            NS: Type.Optional(
                              Type.Integer({ description: 'Type NS queries', examples: [18] }),
                            ),
                            SVCB: Type.Optional(
                              Type.Integer({ description: 'Type SVCB queries', examples: [0] }),
                            ),
                            HTTPS: Type.Optional(
                              Type.Integer({ description: 'Type HTTPS queries', examples: [11] }),
                            ),
                            OTHER: Type.Optional(
                              Type.Integer({ description: 'Type OTHER queries', examples: [0] }),
                            ),
                          },
                          { description: 'Number of individual query types' },
                        ),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    '/stats/database/query_types',
    describeRoute({
      summary: 'Get query types (long-term database)',
      tags: ['Metrics'],
      operationId: 'get_metrics_database_query_types',
      description: 'Request query types\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1stats1queryTypesGetResponses200ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
    '/stats/recent_blocked',
    describeRoute({
      summary: 'Get most recently blocked domain',
      tags: ['Metrics'],
      operationId: 'get_metrics_recent_blocked',
      description: 'Request most recently blocked domain\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      blocked: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of blocked domains',
                          examples: [['doubleclick.net']],
                        }),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
