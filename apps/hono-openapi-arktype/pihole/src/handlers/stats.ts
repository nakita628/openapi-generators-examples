import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(
                  type({
                    'queries?': type({
                      'total?': type('number.integer').describe('Total number of queries'),
                      'blocked?': type('number.integer').describe('Number of blocked queries'),
                      'percent_blocked?': type('number').describe('Percent of blocked queries'),
                      'unique_domains?': type('number.integer').describe(
                        'Number of unique domains FTL knows',
                      ),
                      'forwarded?': type('number.integer').describe(
                        'Number of queries that have been forwarded upstream',
                      ),
                      'cached?': type('number.integer').describe(
                        'Number of queries replied to from cache or local configuration',
                      ),
                      'frequency?': type('number').describe('Average number of queries per second'),
                      'types?': type({
                        'A?': type('number.integer').describe('Type A queries'),
                        'AAAA?': type('number.integer').describe('Type AAAA queries'),
                        'ANY?': type('number.integer').describe('Type ANY queries'),
                        'SRV?': type('number.integer').describe('Type SRV queries'),
                        'SOA?': type('number.integer').describe('Type SOA queries'),
                        'PTR?': type('number.integer').describe('Type PTR queries'),
                        'TXT?': type('number.integer').describe('Type TXT queries'),
                        'NAPTR?': type('number.integer').describe('Type NAPTR queries'),
                        'MX?': type('number.integer').describe('Type MX queries'),
                        'DS?': type('number.integer').describe('Type DS queries'),
                        'RRSIG?': type('number.integer').describe('Type RRSIG queries'),
                        'DNSKEY?': type('number.integer').describe('Type DNSKEY queries'),
                        'NS?': type('number.integer').describe('Type NS queries'),
                        'SVCB?': type('number.integer').describe('Type SVCB queries'),
                        'HTTPS?': type('number.integer').describe('Type HTTPS queries'),
                        'OTHER?': type('number.integer').describe('Queries of remaining types'),
                      }).describe('Number of individual queries'),
                      'status?': type({
                        'UNKNOWN?': type('number.integer').describe('Type UNKNOWN queries'),
                        'GRAVITY?': type('number.integer').describe('Type GRAVITY queries'),
                        'FORWARDED?': type('number.integer').describe('Type FORWARDED queries'),
                        'CACHE?': type('number.integer').describe('Type CACHE queries'),
                        'REGEX?': type('number.integer').describe('Type REGEX queries'),
                        'DENYLIST?': type('number.integer').describe('Type DENYLIST queries'),
                        'EXTERNAL_BLOCKED_IP?': type('number.integer').describe(
                          'Type EXTERNAL_BLOCKED_IP queries',
                        ),
                        'EXTERNAL_BLOCKED_NULL?': type('number.integer').describe(
                          'Type EXTERNAL_BLOCKED_NULL queries',
                        ),
                        'EXTERNAL_BLOCKED_NXRA?': type('number.integer').describe(
                          'Type EXTERNAL_BLOCKED_NXRA queries',
                        ),
                        'GRAVITY_CNAME?': type('number.integer').describe(
                          'Type GRAVITY_CNAME queries',
                        ),
                        'REGEX_CNAME?': type('number.integer').describe('Type REGEX_CNAME queries'),
                        'DENYLIST_CNAME?': type('number.integer').describe(
                          'Type DENYLIST_CNAME queries',
                        ),
                        'RETRIED?': type('number.integer').describe('Type RETRIED queries'),
                        'RETRIED_DNSSEC?': type('number.integer').describe(
                          'Type RETRIED_DNSSEC queries',
                        ),
                        'IN_PROGRESS?': type('number.integer').describe('Type IN_PROGRESS queries'),
                        'DBBUSY?': type('number.integer').describe('Type DBBUSY queries'),
                        'SPECIAL_DOMAIN?': type('number.integer').describe(
                          'Type SPECIAL_DOMAIN queries',
                        ),
                        'CACHE_STALE?': type('number.integer').describe('Type CACHE_STALE queries'),
                        'EXTERNAL_BLOCKED_EDE15?': type('number.integer').describe(
                          'Type EXTERNAL_BLOCKED_EDE15 queries',
                        ),
                      }).describe('Number of individual queries (by status)'),
                      'replies?': type({
                        'UNKNOWN?': type('number.integer').describe('Type UNKNOWN replies'),
                        'NODATA?': type('number.integer').describe('Type NODATA replies'),
                        'NXDOMAIN?': type('number.integer').describe('Type NXDOMAIN replies'),
                        'CNAME?': type('number.integer').describe('Type CNAME replies'),
                        'IP?': type('number.integer').describe('Type IP replies'),
                        'DOMAIN?': type('number.integer').describe('Type DOMAIN replies'),
                        'RRNAME?': type('number.integer').describe('Type RRNAME replies'),
                        'SERVFAIL?': type('number.integer').describe('Type SERVFAIL replies'),
                        'REFUSED?': type('number.integer').describe('Type REFUSED replies'),
                        'NOTIMP?': type('number.integer').describe('Type NOTIMP replies'),
                        'OTHER?': type('number.integer').describe('Type OTHER replies'),
                        'DNSSEC?': type('number.integer').describe('Type DNSSEC replies'),
                        'NONE?': type('number.integer').describe('Type NONE replies'),
                        'BLOB?': type('number.integer').describe('Type BLOB replies'),
                      }).describe('Number of individual replies'),
                    }),
                    'clients?': type({
                      'active?': type('number.integer').describe(
                        'Number of active clients (seen in the last 24 hours)',
                      ),
                      'total?': type('number.integer').describe(
                        'Total number of clients seen by FTL',
                      ),
                    }),
                    'gravity?': type({
                      'domains_being_blocked?': type('number.integer').describe(
                        "Number of domain on your Pi-hole's gravity list",
                      ),
                      'last_update?': type('number.integer').describe(
                        'Unix timestamp of last gravity update (may be `0` if unknown)',
                      ),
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
                type(
                  type({
                    'sum_queries?': type('number.integer').describe('Total number of queries'),
                    'sum_blocked?': type('number.integer').describe(
                      'Total number of blocked queries',
                    ),
                    'percent_blocked?': type('number').describe('Percentage of blocked queries'),
                    'total_clients?': type('number.integer').describe('Total number of clients'),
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
                type(
                  type({
                    'upstreams?': type(
                      type({
                        'ip?': type('string | null').describe(
                          "Upstream destination's IP address (can be either IPv4 or IPv6)",
                        ),
                        'name?': type('string | null').describe(
                          "Upstream destination's hostname (if available)",
                        ),
                        'port?': type('number.integer').describe(
                          "Upstream destination's destination port (-1 if not applicable, e.g., for the local cache)",
                        ),
                        'count?': type('number.integer').describe(
                          'Number of queries this upstream destination has been used for',
                        ),
                        'statistics?': type({
                          'response?': type('number').describe(
                            'Average response time of this upstream destination in seconds (0 if not applicable)',
                          ),
                          'variance?': type('number').describe(
                            'Standard deviation of the average response time (0 if not applicable)',
                          ),
                        }),
                      }),
                    )
                      .array()
                      .describe('Array of upstream destinations'),
                    'forwarded_queries?': type('number.integer').describe(
                      'Number of forwarded queries',
                    ),
                    'total_queries?': type('number.integer').describe('Total number of queries'),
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
                type(Paths1stats1upstreamsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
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
                type(
                  type({
                    'domains?': type(
                      type({
                        'domain?': type('string').describe('Requested domain'),
                        'count?': type('number.integer').describe(
                          'Number of times this domain has been requested',
                        ),
                      }),
                    )
                      .array()
                      .describe('Array of domains'),
                    'total_queries?': type('number.integer').describe('Total number of queries'),
                    'blocked_queries?': type('number.integer').describe(
                      'Number of blocked queries',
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
        'blocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type(Paths1stats1topDomainsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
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
                type(
                  type({
                    'clients?': type(
                      type({
                        'ip?': type('string').describe(
                          'Client IP address (can be either IPv4 or IPv6)',
                        ),
                        'name?': type('string').describe('Client hostname (if available)'),
                        'count?': type('number.integer').describe(
                          'Number of queries this client has made',
                        ),
                      }),
                    )
                      .array()
                      .describe('Array of clients'),
                    'total_queries?': type('number.integer').describe('Total number of queries'),
                    'blocked_queries?': type('number.integer').describe(
                      'Number of blocked queries',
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
                type(Paths1stats1topClientsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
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
                type(
                  type({
                    'types?': type({
                      'A?': type('number.integer').describe('Type A queries'),
                      'AAAA?': type('number.integer').describe('Type AAAA queries'),
                      'ANY?': type('number.integer').describe('Type ANY queries'),
                      'SRV?': type('number.integer').describe('Type SRV queries'),
                      'SOA?': type('number.integer').describe('Type SOA queries'),
                      'PTR?': type('number.integer').describe('Type PTR queries'),
                      'TXT?': type('number.integer').describe('Type TXT queries'),
                      'NAPTR?': type('number.integer').describe('Type NAPTR queries'),
                      'MX?': type('number.integer').describe('Type MX queries'),
                      'DS?': type('number.integer').describe('Type DS queries'),
                      'RRSIG?': type('number.integer').describe('Type RRSIG queries'),
                      'DNSKEY?': type('number.integer').describe('Type DNSKEY queries'),
                      'NS?': type('number.integer').describe('Type NS queries'),
                      'SVCB?': type('number.integer').describe('Type SVCB queries'),
                      'HTTPS?': type('number.integer').describe('Type HTTPS queries'),
                      'OTHER?': type('number.integer').describe('Type OTHER queries'),
                    }).describe('Number of individual query types'),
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
                type(Paths1stats1queryTypesGetResponses200ContentApplication1jsonSchemaAllOf0).and(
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
                type(
                  type({ 'blocked?': type('string[]').describe('List of blocked domains') }),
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
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
