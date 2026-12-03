import { t, type UnwrapSchema } from 'elysia'

export const StatsModel = {
  get_metrics_summaryResponse200: t.Intersect([
    t.Object({
      queries: t.Optional(
        t.Object({
          total: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 7497,
              description: 'Total number of queries',
            }),
          ),
          blocked: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 3465,
              description: 'Number of blocked queries',
            }),
          ),
          percent_blocked: t.Optional(
            t.Number({ example: 34.5, description: 'Percent of blocked queries' }),
          ),
          unique_domains: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 445,
              description: 'Number of unique domains FTL knows',
            }),
          ),
          forwarded: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 4574,
              description: 'Number of queries that have been forwarded upstream',
            }),
          ),
          cached: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 9765,
              description: 'Number of queries replied to from cache or local configuration',
            }),
          ),
          frequency: t.Optional(
            t.Number({ example: 1.1, description: 'Average number of queries per second' }),
          ),
          types: t.Optional(
            t.Object(
              {
                A: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 3643,
                    description: 'Type A queries',
                  }),
                ),
                AAAA: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 123,
                    description: 'Type AAAA queries',
                  }),
                ),
                ANY: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 3423,
                    description: 'Type ANY queries',
                  }),
                ),
                SRV: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 345,
                    description: 'Type SRV queries',
                  }),
                ),
                SOA: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 7567,
                    description: 'Type SOA queries',
                  }),
                ),
                PTR: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 456,
                    description: 'Type PTR queries',
                  }),
                ),
                TXT: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 85,
                    description: 'Type TXT queries',
                  }),
                ),
                NAPTR: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 346,
                    description: 'Type NAPTR queries',
                  }),
                ),
                MX: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 457,
                    description: 'Type MX queries',
                  }),
                ),
                DS: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 456,
                    description: 'Type DS queries',
                  }),
                ),
                RRSIG: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 345,
                    description: 'Type RRSIG queries',
                  }),
                ),
                DNSKEY: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 55,
                    description: 'Type DNSKEY queries',
                  }),
                ),
                NS: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 868,
                    description: 'Type NS queries',
                  }),
                ),
                SVCB: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 645,
                    description: 'Type SVCB queries',
                  }),
                ),
                HTTPS: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 4,
                    description: 'Type HTTPS queries',
                  }),
                ),
                OTHER: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 845,
                    description: 'Queries of remaining types',
                  }),
                ),
              },
              { description: 'Number of individual queries' },
            ),
          ),
          status: t.Optional(
            t.Object(
              {
                UNKNOWN: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 3,
                    description: 'Type UNKNOWN queries',
                  }),
                ),
                GRAVITY: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 72,
                    description: 'Type GRAVITY queries',
                  }),
                ),
                FORWARDED: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 533,
                    description: 'Type FORWARDED queries',
                  }),
                ),
                CACHE: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 32,
                    description: 'Type CACHE queries',
                  }),
                ),
                REGEX: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 84,
                    description: 'Type REGEX queries',
                  }),
                ),
                DENYLIST: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 31,
                    description: 'Type DENYLIST queries',
                  }),
                ),
                EXTERNAL_BLOCKED_IP: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type EXTERNAL_BLOCKED_IP queries',
                  }),
                ),
                EXTERNAL_BLOCKED_NULL: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type EXTERNAL_BLOCKED_NULL queries',
                  }),
                ),
                EXTERNAL_BLOCKED_NXRA: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type EXTERNAL_BLOCKED_NXRA queries',
                  }),
                ),
                GRAVITY_CNAME: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type GRAVITY_CNAME queries',
                  }),
                ),
                REGEX_CNAME: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type REGEX_CNAME queries',
                  }),
                ),
                DENYLIST_CNAME: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type DENYLIST_CNAME queries',
                  }),
                ),
                RETRIED: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type RETRIED queries',
                  }),
                ),
                RETRIED_DNSSEC: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type RETRIED_DNSSEC queries',
                  }),
                ),
                IN_PROGRESS: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type IN_PROGRESS queries',
                  }),
                ),
                DBBUSY: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type DBBUSY queries',
                  }),
                ),
                SPECIAL_DOMAIN: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type SPECIAL_DOMAIN queries',
                  }),
                ),
                CACHE_STALE: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type CACHE_STALE queries',
                  }),
                ),
                EXTERNAL_BLOCKED_EDE15: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type EXTERNAL_BLOCKED_EDE15 queries',
                  }),
                ),
              },
              { description: 'Number of individual queries (by status)' },
            ),
          ),
          replies: t.Optional(
            t.Object(
              {
                UNKNOWN: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 3,
                    description: 'Type UNKNOWN replies',
                  }),
                ),
                NODATA: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 72,
                    description: 'Type NODATA replies',
                  }),
                ),
                NXDOMAIN: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 533,
                    description: 'Type NXDOMAIN replies',
                  }),
                ),
                CNAME: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 32,
                    description: 'Type CNAME replies',
                  }),
                ),
                IP: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 84,
                    description: 'Type IP replies',
                  }),
                ),
                DOMAIN: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 31,
                    description: 'Type DOMAIN replies',
                  }),
                ),
                RRNAME: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type RRNAME replies',
                  }),
                ),
                SERVFAIL: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type SERVFAIL replies',
                  }),
                ),
                REFUSED: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type REFUSED replies',
                  }),
                ),
                NOTIMP: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type NOTIMP replies',
                  }),
                ),
                OTHER: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type OTHER replies',
                  }),
                ),
                DNSSEC: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 31,
                    description: 'Type DNSSEC replies',
                  }),
                ),
                NONE: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type NONE replies',
                  }),
                ),
                BLOB: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Type BLOB replies',
                  }),
                ),
              },
              { description: 'Number of individual replies' },
            ),
          ),
        }),
      ),
      clients: t.Optional(
        t.Object({
          active: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 10,
              description: 'Number of active clients (seen in the last 24 hours)',
            }),
          ),
          total: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 22,
              description: 'Total number of clients seen by FTL',
            }),
          ),
        }),
      ),
      gravity: t.Optional(
        t.Object({
          domains_being_blocked: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 104756,
              description: "Number of domain on your Pi-hole's gravity list",
            }),
          ),
          last_update: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1725194639,
              description: 'Unix timestamp of last gravity update (may be `0` if unknown)',
            }),
          ),
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_metrics_summaryResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_database_summaryResponse200: t.Intersect([
    t.Object({
      sum_queries: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 29160,
          description: 'Total number of queries',
        }),
      ),
      sum_blocked: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 6379,
          description: 'Total number of blocked queries',
        }),
      ),
      percent_blocked: t.Optional(
        t.Number({ example: 21.9, description: 'Percentage of blocked queries' }),
      ),
      total_clients: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: 'Total number of clients',
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_metrics_database_summaryResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_upstreamsResponse200: t.Intersect([
    t.Object({
      upstreams: t.Optional(
        t.Array(
          t.Object({
            ip: t.Optional(
              t.Union([
                t.String({
                  example: '127.0.0.1',
                  description: "Upstream destination's IP address (can be either IPv4 or IPv6)",
                }),
                t.Null(),
              ]),
            ),
            name: t.Optional(
              t.Union([
                t.String({
                  example: 'localhost',
                  description: "Upstream destination's hostname (if available)",
                }),
                t.Null(),
              ]),
            ),
            port: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 53,
                description:
                  "Upstream destination's destination port (-1 if not applicable, e.g., for the local cache)",
              }),
            ),
            count: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 65445,
                description: 'Number of queries this upstream destination has been used for',
              }),
            ),
            statistics: t.Optional(
              t.Object({
                response: t.Optional(
                  t.Number({
                    example: 0.0254856,
                    description:
                      'Average response time of this upstream destination in seconds (0 if not applicable)',
                  }),
                ),
                variance: t.Optional(
                  t.Number({
                    example: 0.02058,
                    description:
                      'Standard deviation of the average response time (0 if not applicable)',
                  }),
                ),
              }),
            ),
          }),
          { description: 'Array of upstream destinations' },
        ),
      ),
      forwarded_queries: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 6379,
          description: 'Number of forwarded queries',
        }),
      ),
      total_queries: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 29160,
          description: 'Total number of queries',
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_metrics_upstreamsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_upstreams_databaseResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_upstreams_databaseResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_top_domainsQuery: t.Object({
    blocked: t.Optional(t.Boolean()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_metrics_top_domainsResponse200: t.Intersect([
    t.Object({
      domains: t.Optional(
        t.Array(
          t.Object({
            domain: t.Optional(
              t.String({ example: 'pi-hole.net', description: 'Requested domain' }),
            ),
            count: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 8516,
                description: 'Number of times this domain has been requested',
              }),
            ),
          }),
          { description: 'Array of domains' },
        ),
      ),
      total_queries: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 29160,
          description: 'Total number of queries',
        }),
      ),
      blocked_queries: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 6379,
          description: 'Number of blocked queries',
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_metrics_top_domainsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_database_top_domainsResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_database_top_domainsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_top_clientsResponse200: t.Intersect([
    t.Object({
      clients: t.Optional(
        t.Array(
          t.Object({
            ip: t.Optional(
              t.String({
                example: '192.168.0.44',
                description: 'Client IP address (can be either IPv4 or IPv6)',
              }),
            ),
            name: t.Optional(
              t.String({
                example: 'raspberrypi.lan',
                description: 'Client hostname (if available)',
              }),
            ),
            count: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 5896,
                description: 'Number of queries this client has made',
              }),
            ),
          }),
          { description: 'Array of clients' },
        ),
      ),
      total_queries: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 29160,
          description: 'Total number of queries',
        }),
      ),
      blocked_queries: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 6379,
          description: 'Number of blocked queries',
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_metrics_top_clientsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_database_top_clientsResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_database_top_clientsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_query_typesResponse200: t.Intersect([
    t.Object({
      types: t.Optional(
        t.Object(
          {
            A: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 18268,
                description: 'Type A queries',
              }),
            ),
            AAAA: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 2332,
                description: 'Type AAAA queries',
              }),
            ),
            ANY: t.Optional(
              t.Integer({ maximum: 9007199254740991, example: 0, description: 'Type ANY queries' }),
            ),
            SRV: t.Optional(
              t.Integer({ maximum: 9007199254740991, example: 6, description: 'Type SRV queries' }),
            ),
            SOA: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 44,
                description: 'Type SOA queries',
              }),
            ),
            PTR: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 389,
                description: 'Type PTR queries',
              }),
            ),
            TXT: t.Optional(
              t.Integer({ maximum: 9007199254740991, example: 0, description: 'Type TXT queries' }),
            ),
            NAPTR: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1,
                description: 'Type NAPTR queries',
              }),
            ),
            MX: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 109,
                description: 'Type MX queries',
              }),
            ),
            DS: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 596,
                description: 'Type DS queries',
              }),
            ),
            RRSIG: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 25,
                description: 'Type RRSIG queries',
              }),
            ),
            DNSKEY: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 240,
                description: 'Type DNSKEY queries',
              }),
            ),
            NS: t.Optional(
              t.Integer({ maximum: 9007199254740991, example: 18, description: 'Type NS queries' }),
            ),
            SVCB: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 0,
                description: 'Type SVCB queries',
              }),
            ),
            HTTPS: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 11,
                description: 'Type HTTPS queries',
              }),
            ),
            OTHER: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 0,
                description: 'Type OTHER queries',
              }),
            ),
          },
          { description: 'Number of individual query types' },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  get_metrics_query_typesResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_database_query_typesResponse200: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_database_query_typesResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_metrics_recent_blockedQuery: t.Object({
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_metrics_recent_blockedResponse200: t.Intersect([
    t.Object({
      blocked: t.Optional(
        t.Array(t.String(), {
          example: ['doubleclick.net'],
          description: 'List of blocked domains',
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_metrics_recent_blockedResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type StatsModel = { [k in keyof typeof StatsModel]: UnwrapSchema<(typeof StatsModel)[k]> }
