import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.intersection(
                  z.object({
                    queries: z
                      .object({
                        total: z
                          .int()
                          .meta({ description: 'Total number of queries', examples: [7497] })
                          .exactOptional(),
                        blocked: z
                          .int()
                          .meta({ description: 'Number of blocked queries', examples: [3465] })
                          .exactOptional(),
                        percent_blocked: z
                          .number()
                          .meta({ description: 'Percent of blocked queries', examples: [34.5] })
                          .exactOptional(),
                        unique_domains: z
                          .int()
                          .meta({
                            description: 'Number of unique domains FTL knows',
                            examples: [445],
                          })
                          .exactOptional(),
                        forwarded: z
                          .int()
                          .meta({
                            description: 'Number of queries that have been forwarded upstream',
                            examples: [4574],
                          })
                          .exactOptional(),
                        cached: z
                          .int()
                          .meta({
                            description:
                              'Number of queries replied to from cache or local configuration',
                            examples: [9765],
                          })
                          .exactOptional(),
                        frequency: z
                          .number()
                          .meta({
                            description: 'Average number of queries per second',
                            examples: [1.1],
                          })
                          .exactOptional(),
                        types: z
                          .object({
                            A: z
                              .int()
                              .meta({ description: 'Type A queries', examples: [3643] })
                              .exactOptional(),
                            AAAA: z
                              .int()
                              .meta({ description: 'Type AAAA queries', examples: [123] })
                              .exactOptional(),
                            ANY: z
                              .int()
                              .meta({ description: 'Type ANY queries', examples: [3423] })
                              .exactOptional(),
                            SRV: z
                              .int()
                              .meta({ description: 'Type SRV queries', examples: [345] })
                              .exactOptional(),
                            SOA: z
                              .int()
                              .meta({ description: 'Type SOA queries', examples: [7567] })
                              .exactOptional(),
                            PTR: z
                              .int()
                              .meta({ description: 'Type PTR queries', examples: [456] })
                              .exactOptional(),
                            TXT: z
                              .int()
                              .meta({ description: 'Type TXT queries', examples: [85] })
                              .exactOptional(),
                            NAPTR: z
                              .int()
                              .meta({ description: 'Type NAPTR queries', examples: [346] })
                              .exactOptional(),
                            MX: z
                              .int()
                              .meta({ description: 'Type MX queries', examples: [457] })
                              .exactOptional(),
                            DS: z
                              .int()
                              .meta({ description: 'Type DS queries', examples: [456] })
                              .exactOptional(),
                            RRSIG: z
                              .int()
                              .meta({ description: 'Type RRSIG queries', examples: [345] })
                              .exactOptional(),
                            DNSKEY: z
                              .int()
                              .meta({ description: 'Type DNSKEY queries', examples: [55] })
                              .exactOptional(),
                            NS: z
                              .int()
                              .meta({ description: 'Type NS queries', examples: [868] })
                              .exactOptional(),
                            SVCB: z
                              .int()
                              .meta({ description: 'Type SVCB queries', examples: [645] })
                              .exactOptional(),
                            HTTPS: z
                              .int()
                              .meta({ description: 'Type HTTPS queries', examples: [4] })
                              .exactOptional(),
                            OTHER: z
                              .int()
                              .meta({ description: 'Queries of remaining types', examples: [845] })
                              .exactOptional(),
                          })
                          .meta({ description: 'Number of individual queries' })
                          .exactOptional(),
                        status: z
                          .object({
                            UNKNOWN: z
                              .int()
                              .meta({ description: 'Type UNKNOWN queries', examples: [3] })
                              .exactOptional(),
                            GRAVITY: z
                              .int()
                              .meta({ description: 'Type GRAVITY queries', examples: [72] })
                              .exactOptional(),
                            FORWARDED: z
                              .int()
                              .meta({ description: 'Type FORWARDED queries', examples: [533] })
                              .exactOptional(),
                            CACHE: z
                              .int()
                              .meta({ description: 'Type CACHE queries', examples: [32] })
                              .exactOptional(),
                            REGEX: z
                              .int()
                              .meta({ description: 'Type REGEX queries', examples: [84] })
                              .exactOptional(),
                            DENYLIST: z
                              .int()
                              .meta({ description: 'Type DENYLIST queries', examples: [31] })
                              .exactOptional(),
                            EXTERNAL_BLOCKED_IP: z
                              .int()
                              .meta({
                                description: 'Type EXTERNAL_BLOCKED_IP queries',
                                examples: [0],
                              })
                              .exactOptional(),
                            EXTERNAL_BLOCKED_NULL: z
                              .int()
                              .meta({
                                description: 'Type EXTERNAL_BLOCKED_NULL queries',
                                examples: [0],
                              })
                              .exactOptional(),
                            EXTERNAL_BLOCKED_NXRA: z
                              .int()
                              .meta({
                                description: 'Type EXTERNAL_BLOCKED_NXRA queries',
                                examples: [0],
                              })
                              .exactOptional(),
                            GRAVITY_CNAME: z
                              .int()
                              .meta({ description: 'Type GRAVITY_CNAME queries', examples: [0] })
                              .exactOptional(),
                            REGEX_CNAME: z
                              .int()
                              .meta({ description: 'Type REGEX_CNAME queries', examples: [0] })
                              .exactOptional(),
                            DENYLIST_CNAME: z
                              .int()
                              .meta({ description: 'Type DENYLIST_CNAME queries', examples: [0] })
                              .exactOptional(),
                            RETRIED: z
                              .int()
                              .meta({ description: 'Type RETRIED queries', examples: [0] })
                              .exactOptional(),
                            RETRIED_DNSSEC: z
                              .int()
                              .meta({ description: 'Type RETRIED_DNSSEC queries', examples: [0] })
                              .exactOptional(),
                            IN_PROGRESS: z
                              .int()
                              .meta({ description: 'Type IN_PROGRESS queries', examples: [0] })
                              .exactOptional(),
                            DBBUSY: z
                              .int()
                              .meta({ description: 'Type DBBUSY queries', examples: [0] })
                              .exactOptional(),
                            SPECIAL_DOMAIN: z
                              .int()
                              .meta({ description: 'Type SPECIAL_DOMAIN queries', examples: [0] })
                              .exactOptional(),
                            CACHE_STALE: z
                              .int()
                              .meta({ description: 'Type CACHE_STALE queries', examples: [0] })
                              .exactOptional(),
                            EXTERNAL_BLOCKED_EDE15: z
                              .int()
                              .meta({
                                description: 'Type EXTERNAL_BLOCKED_EDE15 queries',
                                examples: [0],
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Number of individual queries (by status)' })
                          .exactOptional(),
                        replies: z
                          .object({
                            UNKNOWN: z
                              .int()
                              .meta({ description: 'Type UNKNOWN replies', examples: [3] })
                              .exactOptional(),
                            NODATA: z
                              .int()
                              .meta({ description: 'Type NODATA replies', examples: [72] })
                              .exactOptional(),
                            NXDOMAIN: z
                              .int()
                              .meta({ description: 'Type NXDOMAIN replies', examples: [533] })
                              .exactOptional(),
                            CNAME: z
                              .int()
                              .meta({ description: 'Type CNAME replies', examples: [32] })
                              .exactOptional(),
                            IP: z
                              .int()
                              .meta({ description: 'Type IP replies', examples: [84] })
                              .exactOptional(),
                            DOMAIN: z
                              .int()
                              .meta({ description: 'Type DOMAIN replies', examples: [31] })
                              .exactOptional(),
                            RRNAME: z
                              .int()
                              .meta({ description: 'Type RRNAME replies', examples: [0] })
                              .exactOptional(),
                            SERVFAIL: z
                              .int()
                              .meta({ description: 'Type SERVFAIL replies', examples: [0] })
                              .exactOptional(),
                            REFUSED: z
                              .int()
                              .meta({ description: 'Type REFUSED replies', examples: [0] })
                              .exactOptional(),
                            NOTIMP: z
                              .int()
                              .meta({ description: 'Type NOTIMP replies', examples: [0] })
                              .exactOptional(),
                            OTHER: z
                              .int()
                              .meta({ description: 'Type OTHER replies', examples: [0] })
                              .exactOptional(),
                            DNSSEC: z
                              .int()
                              .meta({ description: 'Type DNSSEC replies', examples: [31] })
                              .exactOptional(),
                            NONE: z
                              .int()
                              .meta({ description: 'Type NONE replies', examples: [0] })
                              .exactOptional(),
                            BLOB: z
                              .int()
                              .meta({ description: 'Type BLOB replies', examples: [0] })
                              .exactOptional(),
                          })
                          .meta({ description: 'Number of individual replies' })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    clients: z
                      .object({
                        active: z
                          .int()
                          .meta({
                            description: 'Number of active clients (seen in the last 24 hours)',
                            examples: [10],
                          })
                          .exactOptional(),
                        total: z
                          .int()
                          .meta({
                            description: 'Total number of clients seen by FTL',
                            examples: [22],
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    gravity: z
                      .object({
                        domains_being_blocked: z
                          .int()
                          .meta({
                            description: "Number of domain on your Pi-hole's gravity list",
                            examples: [104756],
                          })
                          .exactOptional(),
                        last_update: z
                          .int()
                          .meta({
                            description:
                              'Unix timestamp of last gravity update (may be `0` if unknown)',
                            examples: [1725194639],
                          })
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
                z.intersection(
                  z.object({
                    sum_queries: z
                      .int()
                      .meta({ description: 'Total number of queries', examples: [29160] })
                      .exactOptional(),
                    sum_blocked: z
                      .int()
                      .meta({ description: 'Total number of blocked queries', examples: [6379] })
                      .exactOptional(),
                    percent_blocked: z
                      .number()
                      .meta({ description: 'Percentage of blocked queries', examples: [21.9] })
                      .exactOptional(),
                    total_clients: z
                      .int()
                      .meta({ description: 'Total number of clients', examples: [10] })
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
                z.intersection(
                  z.object({
                    upstreams: z
                      .array(
                        z.object({
                          ip: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                "Upstream destination's IP address (can be either IPv4 or IPv6)",
                              examples: ['127.0.0.1'],
                            })
                            .exactOptional(),
                          name: z
                            .string()
                            .nullable()
                            .meta({
                              description: "Upstream destination's hostname (if available)",
                              examples: ['localhost'],
                            })
                            .exactOptional(),
                          port: z
                            .int()
                            .meta({
                              description:
                                "Upstream destination's destination port (-1 if not applicable, e.g., for the local cache)",
                              examples: [53],
                            })
                            .exactOptional(),
                          count: z
                            .int()
                            .meta({
                              description:
                                'Number of queries this upstream destination has been used for',
                              examples: [65445],
                            })
                            .exactOptional(),
                          statistics: z
                            .object({
                              response: z
                                .number()
                                .meta({
                                  description:
                                    'Average response time of this upstream destination in seconds (0 if not applicable)',
                                  examples: [0.0254856],
                                })
                                .exactOptional(),
                              variance: z
                                .number()
                                .meta({
                                  description:
                                    'Standard deviation of the average response time (0 if not applicable)',
                                  examples: [0.02058],
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of upstream destinations' })
                      .exactOptional(),
                    forwarded_queries: z
                      .int()
                      .meta({ description: 'Number of forwarded queries', examples: [6379] })
                      .exactOptional(),
                    total_queries: z
                      .int()
                      .meta({ description: 'Total number of queries', examples: [29160] })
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
                z.intersection(
                  z.lazy(
                    () => Paths1stats1upstreamsGetResponses200ContentApplication1jsonSchemaAllOf0,
                  ),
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
                z.intersection(
                  z.object({
                    domains: z
                      .array(
                        z.object({
                          domain: z
                            .string()
                            .meta({ description: 'Requested domain', examples: ['pi-hole.net'] })
                            .exactOptional(),
                          count: z
                            .int()
                            .meta({
                              description: 'Number of times this domain has been requested',
                              examples: [8516],
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of domains' })
                      .exactOptional(),
                    total_queries: z
                      .int()
                      .meta({ description: 'Total number of queries', examples: [29160] })
                      .exactOptional(),
                    blocked_queries: z
                      .int()
                      .meta({ description: 'Number of blocked queries', examples: [6379] })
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
        blocked: z.stringbool().exactOptional(),
        count: z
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
                z.intersection(
                  z.lazy(
                    () => Paths1stats1topDomainsGetResponses200ContentApplication1jsonSchemaAllOf0,
                  ),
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
                z.intersection(
                  z.object({
                    clients: z
                      .array(
                        z.object({
                          ip: z
                            .string()
                            .meta({
                              description: 'Client IP address (can be either IPv4 or IPv6)',
                              examples: ['192.168.0.44'],
                            })
                            .exactOptional(),
                          name: z
                            .string()
                            .meta({
                              description: 'Client hostname (if available)',
                              examples: ['raspberrypi.lan'],
                            })
                            .exactOptional(),
                          count: z
                            .int()
                            .meta({
                              description: 'Number of queries this client has made',
                              examples: [5896],
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of clients' })
                      .exactOptional(),
                    total_queries: z
                      .int()
                      .meta({ description: 'Total number of queries', examples: [29160] })
                      .exactOptional(),
                    blocked_queries: z
                      .int()
                      .meta({ description: 'Number of blocked queries', examples: [6379] })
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
                z.intersection(
                  z.lazy(
                    () => Paths1stats1topClientsGetResponses200ContentApplication1jsonSchemaAllOf0,
                  ),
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
                z.intersection(
                  z.object({
                    types: z
                      .object({
                        A: z
                          .int()
                          .meta({ description: 'Type A queries', examples: [18268] })
                          .exactOptional(),
                        AAAA: z
                          .int()
                          .meta({ description: 'Type AAAA queries', examples: [2332] })
                          .exactOptional(),
                        ANY: z
                          .int()
                          .meta({ description: 'Type ANY queries', examples: [0] })
                          .exactOptional(),
                        SRV: z
                          .int()
                          .meta({ description: 'Type SRV queries', examples: [6] })
                          .exactOptional(),
                        SOA: z
                          .int()
                          .meta({ description: 'Type SOA queries', examples: [44] })
                          .exactOptional(),
                        PTR: z
                          .int()
                          .meta({ description: 'Type PTR queries', examples: [389] })
                          .exactOptional(),
                        TXT: z
                          .int()
                          .meta({ description: 'Type TXT queries', examples: [0] })
                          .exactOptional(),
                        NAPTR: z
                          .int()
                          .meta({ description: 'Type NAPTR queries', examples: [1] })
                          .exactOptional(),
                        MX: z
                          .int()
                          .meta({ description: 'Type MX queries', examples: [109] })
                          .exactOptional(),
                        DS: z
                          .int()
                          .meta({ description: 'Type DS queries', examples: [596] })
                          .exactOptional(),
                        RRSIG: z
                          .int()
                          .meta({ description: 'Type RRSIG queries', examples: [25] })
                          .exactOptional(),
                        DNSKEY: z
                          .int()
                          .meta({ description: 'Type DNSKEY queries', examples: [240] })
                          .exactOptional(),
                        NS: z
                          .int()
                          .meta({ description: 'Type NS queries', examples: [18] })
                          .exactOptional(),
                        SVCB: z
                          .int()
                          .meta({ description: 'Type SVCB queries', examples: [0] })
                          .exactOptional(),
                        HTTPS: z
                          .int()
                          .meta({ description: 'Type HTTPS queries', examples: [11] })
                          .exactOptional(),
                        OTHER: z
                          .int()
                          .meta({ description: 'Type OTHER queries', examples: [0] })
                          .exactOptional(),
                      })
                      .meta({ description: 'Number of individual query types' })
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
                z.intersection(
                  z.lazy(
                    () => Paths1stats1queryTypesGetResponses200ContentApplication1jsonSchemaAllOf0,
                  ),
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
                z.intersection(
                  z.object({
                    blocked: z
                      .array(z.string())
                      .meta({
                        description: 'List of blocked domains',
                        examples: [['doubleclick.net']],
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
        count: z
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
