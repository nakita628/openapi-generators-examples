import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.intersect([
                  v.partial(
                    v.object({
                      queries: v.partial(
                        v.object({
                          total: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Total number of queries'),
                            v.metadata({ examples: [7497] }),
                          ),
                          blocked: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of blocked queries'),
                            v.metadata({ examples: [3465] }),
                          ),
                          percent_blocked: v.pipe(
                            v.number(),
                            v.description('Percent of blocked queries'),
                            v.metadata({ examples: [34.5] }),
                          ),
                          unique_domains: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of unique domains FTL knows'),
                            v.metadata({ examples: [445] }),
                          ),
                          forwarded: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of queries that have been forwarded upstream'),
                            v.metadata({ examples: [4574] }),
                          ),
                          cached: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Number of queries replied to from cache or local configuration',
                            ),
                            v.metadata({ examples: [9765] }),
                          ),
                          frequency: v.pipe(
                            v.number(),
                            v.description('Average number of queries per second'),
                            v.metadata({ examples: [1.1] }),
                          ),
                          types: v.pipe(
                            v.partial(
                              v.object({
                                A: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type A queries'),
                                  v.metadata({ examples: [3643] }),
                                ),
                                AAAA: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type AAAA queries'),
                                  v.metadata({ examples: [123] }),
                                ),
                                ANY: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type ANY queries'),
                                  v.metadata({ examples: [3423] }),
                                ),
                                SRV: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type SRV queries'),
                                  v.metadata({ examples: [345] }),
                                ),
                                SOA: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type SOA queries'),
                                  v.metadata({ examples: [7567] }),
                                ),
                                PTR: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type PTR queries'),
                                  v.metadata({ examples: [456] }),
                                ),
                                TXT: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type TXT queries'),
                                  v.metadata({ examples: [85] }),
                                ),
                                NAPTR: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type NAPTR queries'),
                                  v.metadata({ examples: [346] }),
                                ),
                                MX: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type MX queries'),
                                  v.metadata({ examples: [457] }),
                                ),
                                DS: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type DS queries'),
                                  v.metadata({ examples: [456] }),
                                ),
                                RRSIG: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type RRSIG queries'),
                                  v.metadata({ examples: [345] }),
                                ),
                                DNSKEY: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type DNSKEY queries'),
                                  v.metadata({ examples: [55] }),
                                ),
                                NS: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type NS queries'),
                                  v.metadata({ examples: [868] }),
                                ),
                                SVCB: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type SVCB queries'),
                                  v.metadata({ examples: [645] }),
                                ),
                                HTTPS: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type HTTPS queries'),
                                  v.metadata({ examples: [4] }),
                                ),
                                OTHER: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Queries of remaining types'),
                                  v.metadata({ examples: [845] }),
                                ),
                              }),
                            ),
                            v.description('Number of individual queries'),
                          ),
                          status: v.pipe(
                            v.partial(
                              v.object({
                                UNKNOWN: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type UNKNOWN queries'),
                                  v.metadata({ examples: [3] }),
                                ),
                                GRAVITY: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type GRAVITY queries'),
                                  v.metadata({ examples: [72] }),
                                ),
                                FORWARDED: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type FORWARDED queries'),
                                  v.metadata({ examples: [533] }),
                                ),
                                CACHE: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type CACHE queries'),
                                  v.metadata({ examples: [32] }),
                                ),
                                REGEX: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type REGEX queries'),
                                  v.metadata({ examples: [84] }),
                                ),
                                DENYLIST: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type DENYLIST queries'),
                                  v.metadata({ examples: [31] }),
                                ),
                                EXTERNAL_BLOCKED_IP: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type EXTERNAL_BLOCKED_IP queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                EXTERNAL_BLOCKED_NULL: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type EXTERNAL_BLOCKED_NULL queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                EXTERNAL_BLOCKED_NXRA: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type EXTERNAL_BLOCKED_NXRA queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                GRAVITY_CNAME: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type GRAVITY_CNAME queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                REGEX_CNAME: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type REGEX_CNAME queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                DENYLIST_CNAME: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type DENYLIST_CNAME queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                RETRIED: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type RETRIED queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                RETRIED_DNSSEC: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type RETRIED_DNSSEC queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                IN_PROGRESS: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type IN_PROGRESS queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                DBBUSY: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type DBBUSY queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                SPECIAL_DOMAIN: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type SPECIAL_DOMAIN queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                CACHE_STALE: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type CACHE_STALE queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                                EXTERNAL_BLOCKED_EDE15: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type EXTERNAL_BLOCKED_EDE15 queries'),
                                  v.metadata({ examples: [0] }),
                                ),
                              }),
                            ),
                            v.description('Number of individual queries (by status)'),
                          ),
                          replies: v.pipe(
                            v.partial(
                              v.object({
                                UNKNOWN: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type UNKNOWN replies'),
                                  v.metadata({ examples: [3] }),
                                ),
                                NODATA: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type NODATA replies'),
                                  v.metadata({ examples: [72] }),
                                ),
                                NXDOMAIN: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type NXDOMAIN replies'),
                                  v.metadata({ examples: [533] }),
                                ),
                                CNAME: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type CNAME replies'),
                                  v.metadata({ examples: [32] }),
                                ),
                                IP: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type IP replies'),
                                  v.metadata({ examples: [84] }),
                                ),
                                DOMAIN: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type DOMAIN replies'),
                                  v.metadata({ examples: [31] }),
                                ),
                                RRNAME: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type RRNAME replies'),
                                  v.metadata({ examples: [0] }),
                                ),
                                SERVFAIL: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type SERVFAIL replies'),
                                  v.metadata({ examples: [0] }),
                                ),
                                REFUSED: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type REFUSED replies'),
                                  v.metadata({ examples: [0] }),
                                ),
                                NOTIMP: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type NOTIMP replies'),
                                  v.metadata({ examples: [0] }),
                                ),
                                OTHER: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type OTHER replies'),
                                  v.metadata({ examples: [0] }),
                                ),
                                DNSSEC: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type DNSSEC replies'),
                                  v.metadata({ examples: [31] }),
                                ),
                                NONE: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type NONE replies'),
                                  v.metadata({ examples: [0] }),
                                ),
                                BLOB: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Type BLOB replies'),
                                  v.metadata({ examples: [0] }),
                                ),
                              }),
                            ),
                            v.description('Number of individual replies'),
                          ),
                        }),
                      ),
                      clients: v.partial(
                        v.object({
                          active: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of active clients (seen in the last 24 hours)'),
                            v.metadata({ examples: [10] }),
                          ),
                          total: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Total number of clients seen by FTL'),
                            v.metadata({ examples: [22] }),
                          ),
                        }),
                      ),
                      gravity: v.partial(
                        v.object({
                          domains_being_blocked: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description("Number of domain on your Pi-hole's gravity list"),
                            v.metadata({ examples: [104756] }),
                          ),
                          last_update: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Unix timestamp of last gravity update (may be `0` if unknown)',
                            ),
                            v.metadata({ examples: [1725194639] }),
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
                v.intersect([
                  v.partial(
                    v.object({
                      sum_queries: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of queries'),
                        v.metadata({ examples: [29160] }),
                      ),
                      sum_blocked: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of blocked queries'),
                        v.metadata({ examples: [6379] }),
                      ),
                      percent_blocked: v.pipe(
                        v.number(),
                        v.description('Percentage of blocked queries'),
                        v.metadata({ examples: [21.9] }),
                      ),
                      total_clients: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of clients'),
                        v.metadata({ examples: [10] }),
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
                v.intersect([
                  v.partial(
                    v.object({
                      upstreams: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              ip: v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  "Upstream destination's IP address (can be either IPv4 or IPv6)",
                                ),
                                v.metadata({ examples: ['127.0.0.1'] }),
                              ),
                              name: v.pipe(
                                v.nullable(v.string()),
                                v.description("Upstream destination's hostname (if available)"),
                                v.metadata({ examples: ['localhost'] }),
                              ),
                              port: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  "Upstream destination's destination port (-1 if not applicable, e.g., for the local cache)",
                                ),
                                v.metadata({ examples: [53] }),
                              ),
                              count: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Number of queries this upstream destination has been used for',
                                ),
                                v.metadata({ examples: [65445] }),
                              ),
                              statistics: v.partial(
                                v.object({
                                  response: v.pipe(
                                    v.number(),
                                    v.description(
                                      'Average response time of this upstream destination in seconds (0 if not applicable)',
                                    ),
                                    v.metadata({ examples: [0.0254856] }),
                                  ),
                                  variance: v.pipe(
                                    v.number(),
                                    v.description(
                                      'Standard deviation of the average response time (0 if not applicable)',
                                    ),
                                    v.metadata({ examples: [0.02058] }),
                                  ),
                                }),
                              ),
                            }),
                          ),
                        ),
                        v.description('Array of upstream destinations'),
                      ),
                      forwarded_queries: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of forwarded queries'),
                        v.metadata({ examples: [6379] }),
                      ),
                      total_queries: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of queries'),
                        v.metadata({ examples: [29160] }),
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
                v.intersect([
                  v.lazy(
                    () => Paths1stats1upstreamsGetResponses200ContentApplication1jsonSchemaAllOf0,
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
                v.intersect([
                  v.partial(
                    v.object({
                      domains: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              domain: v.pipe(
                                v.string(),
                                v.description('Requested domain'),
                                v.metadata({ examples: ['pi-hole.net'] }),
                              ),
                              count: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Number of times this domain has been requested'),
                                v.metadata({ examples: [8516] }),
                              ),
                            }),
                          ),
                        ),
                        v.description('Array of domains'),
                      ),
                      total_queries: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of queries'),
                        v.metadata({ examples: [29160] }),
                      ),
                      blocked_queries: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of blocked queries'),
                        v.metadata({ examples: [6379] }),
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
          blocked: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          count: v.pipe(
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
                v.intersect([
                  v.lazy(
                    () => Paths1stats1topDomainsGetResponses200ContentApplication1jsonSchemaAllOf0,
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
                v.intersect([
                  v.partial(
                    v.object({
                      clients: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              ip: v.pipe(
                                v.string(),
                                v.description('Client IP address (can be either IPv4 or IPv6)'),
                                v.metadata({ examples: ['192.168.0.44'] }),
                              ),
                              name: v.pipe(
                                v.string(),
                                v.description('Client hostname (if available)'),
                                v.metadata({ examples: ['raspberrypi.lan'] }),
                              ),
                              count: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Number of queries this client has made'),
                                v.metadata({ examples: [5896] }),
                              ),
                            }),
                          ),
                        ),
                        v.description('Array of clients'),
                      ),
                      total_queries: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of queries'),
                        v.metadata({ examples: [29160] }),
                      ),
                      blocked_queries: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of blocked queries'),
                        v.metadata({ examples: [6379] }),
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
                v.intersect([
                  v.lazy(
                    () => Paths1stats1topClientsGetResponses200ContentApplication1jsonSchemaAllOf0,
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
                v.intersect([
                  v.partial(
                    v.object({
                      types: v.pipe(
                        v.partial(
                          v.object({
                            A: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type A queries'),
                              v.metadata({ examples: [18268] }),
                            ),
                            AAAA: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type AAAA queries'),
                              v.metadata({ examples: [2332] }),
                            ),
                            ANY: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type ANY queries'),
                              v.metadata({ examples: [0] }),
                            ),
                            SRV: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type SRV queries'),
                              v.metadata({ examples: [6] }),
                            ),
                            SOA: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type SOA queries'),
                              v.metadata({ examples: [44] }),
                            ),
                            PTR: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type PTR queries'),
                              v.metadata({ examples: [389] }),
                            ),
                            TXT: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type TXT queries'),
                              v.metadata({ examples: [0] }),
                            ),
                            NAPTR: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type NAPTR queries'),
                              v.metadata({ examples: [1] }),
                            ),
                            MX: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type MX queries'),
                              v.metadata({ examples: [109] }),
                            ),
                            DS: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type DS queries'),
                              v.metadata({ examples: [596] }),
                            ),
                            RRSIG: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type RRSIG queries'),
                              v.metadata({ examples: [25] }),
                            ),
                            DNSKEY: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type DNSKEY queries'),
                              v.metadata({ examples: [240] }),
                            ),
                            NS: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type NS queries'),
                              v.metadata({ examples: [18] }),
                            ),
                            SVCB: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type SVCB queries'),
                              v.metadata({ examples: [0] }),
                            ),
                            HTTPS: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type HTTPS queries'),
                              v.metadata({ examples: [11] }),
                            ),
                            OTHER: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Type OTHER queries'),
                              v.metadata({ examples: [0] }),
                            ),
                          }),
                        ),
                        v.description('Number of individual query types'),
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
                v.intersect([
                  v.lazy(
                    () => Paths1stats1queryTypesGetResponses200ContentApplication1jsonSchemaAllOf0,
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
                v.intersect([
                  v.partial(
                    v.object({
                      blocked: v.pipe(
                        v.array(v.string()),
                        v.description('List of blocked domains'),
                        v.metadata({ examples: [['doubleclick.net']] }),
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
          count: v.pipe(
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
