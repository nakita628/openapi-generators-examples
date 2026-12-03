import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const QuerySidSecurityScheme = { type: 'apiKey', in: 'query', name: 'sid' }
export const CookieSidSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'sid' }
export const HeaderSidSecurityScheme = { type: 'apiKey', in: 'header', name: 'sid' }
export const XHeaderSidSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-FTL-SID' }
export const QueryPasswordSecurityScheme = { type: 'apiKey', in: 'query', name: 'password' }

export const getAuthHandler = defineHandler({
  response: z.intersection(
    z.object({
      session: z
        .object({
          valid: z
            .boolean()
            .meta({ description: 'Valid session indicator (client is authenticated)' }),
          totp: z.boolean().meta({ description: 'Whether 2FA (TOTP) is enabled on this Pi-hole' }),
          sid: z.string().nullable().meta({ description: 'Session ID' }),
          csrf: z.string().nullable().meta({ description: 'CSRF token' }).exactOptional(),
          validity: z
            .int()
            .meta({ description: 'Remaining lifetime of this session unless refreshed (seconds)' }),
          message: z
            .string()
            .nullable()
            .meta({ description: 'Human-readable message describing the session status' }),
        })
        .meta({ description: 'Session object' }),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postAuthHandler = defineHandler({
  json: z
    .object({
      password: z
        .string()
        .meta({ description: 'Password to be used for login', examples: ['abcdef'] })
        .exactOptional(),
      totp: z
        .int()
        .meta({
          description: 'Time-based one-time password (TOTP) token, required when 2FA is enabled',
          examples: [123456],
        })
        .exactOptional(),
    })
    .meta({ description: 'Password to be sent to the API' }),
  response: z.intersection(
    z.lazy(() => Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const deleteAuthHandler = defineHandler({})

export const deleteAuthSessionIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getAuthSessionsHandler = defineHandler({
  response: z.intersection(
    z
      .object({
        sessions: z
          .array(
            z
              .object({
                id: z.number().meta({ description: 'Session ID' }).exactOptional(),
                current_session: z
                  .boolean()
                  .meta({ description: 'Indicator if this is the current session' })
                  .exactOptional(),
                valid: z
                  .boolean()
                  .meta({
                    description:
                      'Valid session indicator (existing sessions may be invalid due to timeout)',
                  })
                  .exactOptional(),
                tls: z
                  .object({
                    login: z
                      .boolean()
                      .meta({
                        description:
                          'Indicator if TLS (end-to-end encryption) has been used during login for this session',
                      })
                      .exactOptional(),
                    mixed: z
                      .boolean()
                      .meta({
                        description:
                          'Indicator if TLS (end-to-end encryption) is used only partially for this session',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'TLS (end-to-end encryption) information' })
                  .exactOptional(),
                app: z
                  .boolean()
                  .meta({
                    description:
                      'Indicator if this session was initiated using an application password',
                  })
                  .exactOptional(),
                cli: z
                  .boolean()
                  .meta({
                    description:
                      'Indicator if this session was initiated using the command-line interface (CLI)',
                  })
                  .exactOptional(),
                login_at: z
                  .int()
                  .meta({ description: 'Timestamp of login (seconds since epoch)' })
                  .exactOptional(),
                last_active: z
                  .int()
                  .meta({ description: 'Timestamp of last activity (seconds since epoch)' })
                  .exactOptional(),
                valid_until: z
                  .int()
                  .meta({ description: 'Timestamp of session expiration (seconds since epoch)' })
                  .exactOptional(),
                remote_addr: z
                  .string()
                  .meta({ description: 'IP address of the client' })
                  .exactOptional(),
                user_agent: z
                  .string()
                  .nullable()
                  .meta({ description: 'User agent of the client (optional)' })
                  .exactOptional(),
                x_forwarded_for: z
                  .string()
                  .nullable()
                  .meta({ description: 'IP address of the client (if behind a proxy, optional)' })
                  .exactOptional(),
              })
              .meta({ description: 'Session object' }),
          )
          .meta({
            examples: [
              [
                {
                  id: 1,
                  current_session: true,
                  valid: true,
                  tls: { login: true, mixed: false },
                  app: false,
                  cli: false,
                  login_at: 1580000000,
                  last_active: 1580000000,
                  valid_until: 1580000300,
                  remote_addr: '192.168.0.34',
                  user_agent:
                    'Mozilla/5.0 (X11; Linux x86_64; rv:107.0) Gecko/20100101 Firefox/107.0',
                  x_forwarded_for: null,
                },
              ],
            ],
          })
          .exactOptional(),
      })
      .meta({ description: 'List of all current sessions' }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getAuthTotpHandler = defineHandler({
  response: z.intersection(
    z
      .object({
        totp: z
          .object({
            type: z.string().exactOptional(),
            account: z.string().exactOptional(),
            issuer: z.string().exactOptional(),
            algorithm: z.string().exactOptional(),
            digits: z.int().exactOptional(),
            period: z.int().exactOptional(),
            offset: z.int().exactOptional(),
            secret: z.string().exactOptional(),
            codes: z.array(z.int()).exactOptional(),
          })
          .exactOptional(),
      })
      .meta({ description: 'TOTP secret suggestion' }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getAuthAppHandler = defineHandler({
  response: z.intersection(
    z
      .object({
        app: z
          .object({ password: z.string().exactOptional(), hash: z.string().exactOptional() })
          .meta({
            examples: [
              {
                password: '7ua0rHPZixX6B3bTa5o4Dv08iyEIm/2q9qgLrF9MNVw=',
                hash: '$BALLOON-SHA256$v=1$s=1024,t=32$4ERwJD4XucRP4PcDHNLiAg==$kSy0Eou8RUVtK2UTbc5MCpItV8YC3VRuoGhoENxSQ2I=',
              },
            ],
          })
          .exactOptional(),
      })
      .meta({ description: 'Application password' }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getStatsSummaryHandler = defineHandler({
  response: z.intersection(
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
            .meta({ description: 'Number of unique domains FTL knows', examples: [445] })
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
              description: 'Number of queries replied to from cache or local configuration',
              examples: [9765],
            })
            .exactOptional(),
          frequency: z
            .number()
            .meta({ description: 'Average number of queries per second', examples: [1.1] })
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
                .meta({ description: 'Type EXTERNAL_BLOCKED_IP queries', examples: [0] })
                .exactOptional(),
              EXTERNAL_BLOCKED_NULL: z
                .int()
                .meta({ description: 'Type EXTERNAL_BLOCKED_NULL queries', examples: [0] })
                .exactOptional(),
              EXTERNAL_BLOCKED_NXRA: z
                .int()
                .meta({ description: 'Type EXTERNAL_BLOCKED_NXRA queries', examples: [0] })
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
                .meta({ description: 'Type EXTERNAL_BLOCKED_EDE15 queries', examples: [0] })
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
            .meta({ description: 'Total number of clients seen by FTL', examples: [22] })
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
              description: 'Unix timestamp of last gravity update (may be `0` if unknown)',
              examples: [1725194639],
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getStatsDatabaseSummaryHandler = defineHandler({
  response: z.intersection(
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
})

export const getStatsUpstreamsHandler = defineHandler({
  response: z.intersection(
    z.object({
      upstreams: z
        .array(
          z.object({
            ip: z
              .string()
              .nullable()
              .meta({
                description: "Upstream destination's IP address (can be either IPv4 or IPv6)",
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
                description: 'Number of queries this upstream destination has been used for',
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
})

export const getStatsDatabaseUpstreamsHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1stats1upstreamsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getStatsTopDomainsHandler = defineHandler({
  query: z.object({
    blocked: z.stringbool().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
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
})

export const getStatsDatabaseTopDomainsHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1stats1topDomainsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getStatsTopClientsHandler = defineHandler({
  response: z.intersection(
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
              .meta({ description: 'Number of queries this client has made', examples: [5896] })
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
})

export const getStatsDatabaseTopClientsHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1stats1topClientsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getStatsQueryTypesHandler = defineHandler({
  response: z.intersection(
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
})

export const getStatsDatabaseQueryTypesHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1stats1queryTypesGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getStatsRecentBlockedHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      blocked: z
        .array(z.string())
        .meta({ description: 'List of blocked domains', examples: [['doubleclick.net']] })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getHistoryHandler = defineHandler({
  response: z.intersection(
    z.object({
      history: z
        .array(
          z.object({
            timestamp: z.number().meta({ description: 'Timestamp' }).exactOptional(),
            total: z.int().meta({ description: 'Total number of queries' }).exactOptional(),
            cached: z.int().meta({ description: 'Number of cached queries' }).exactOptional(),
            blocked: z.int().meta({ description: 'Number of blocked queries' }).exactOptional(),
            forwarded: z.int().meta({ description: 'Number of forwarded queries' }).exactOptional(),
          }),
        )
        .meta({
          description: 'Data array',
          examples: [
            [
              {
                timestamp: 1511819900.539157,
                total: 2134,
                cached: 525,
                blocked: 413,
                forwarded: 1196,
              },
              {
                timestamp: 1511820500.583821,
                total: 2014,
                cached: 52,
                blocked: 43,
                forwarded: 1910,
              },
            ],
          ],
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getHistoryClientsHandler = defineHandler({
  query: z.object({
    N: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      clients: z
        .record(
          z.string(),
          z.object({
            name: z.string().nullable().meta({ description: 'Client name' }).exactOptional(),
            total: z.int().meta({ description: 'Total number of queries' }).exactOptional(),
          }),
        )
        .meta({
          description: 'Data corresponding to the individual clients',
          examples: [
            {
              '127.0.0.1': { name: 'localhost', total: 13428 },
              '::1': { name: 'ip6-localnet', total: 2100 },
              '192.168.1.1': { name: null, total: 254 },
              '::': { name: 'pi.hole', total: 29 },
              '0.0.0.0': { name: 'other clients', total: 14 },
            },
          ],
        })
        .exactOptional(),
      history: z
        .array(
          z.object({
            timestamp: z.number().meta({ description: 'Timestamp' }).exactOptional(),
            data: z
              .record(
                z.string(),
                z.int().meta({ description: 'Number of queries for the corresponding client' }),
              )
              .meta({ description: 'Data corresponding to the individual clients' })
              .exactOptional(),
          }),
        )
        .meta({
          description: 'Data array',
          examples: [
            [
              {
                timestamp: 1511819900.539157,
                data: { '127.0.0.1': 35, '::1': 63, '192.168.1.1': 20, '::': 9, '0.0.0.0': 0 },
              },
              {
                timestamp: 1511820500.583821,
                data: { '127.0.0.1': 10, '::1': 44, '192.168.1.1': 56, '::': 52 },
              },
            ],
          ],
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getHistoryDatabaseHandler = defineHandler({
  query: z.object({
    from: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    until: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.intersection(
    z.lazy(() => Paths1historyGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getHistoryDatabaseClientsHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1history1clientsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getQueriesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.intersection(
    z.object({
      queries: z
        .array(
          z.object({
            id: z.int().meta({ description: 'Query ID in the long-term database' }).exactOptional(),
            time: z.number().meta({ description: 'Timestamp' }).exactOptional(),
            type: z.string().meta({ description: 'Query type' }).exactOptional(),
            domain: z.string().meta({ description: 'Queried domain' }).exactOptional(),
            cname: z
              .string()
              .nullable()
              .meta({ description: 'Domain blocked during deep CNAME inspection' })
              .exactOptional(),
            status: z.string().nullable().meta({ description: 'Query status' }).exactOptional(),
            client: z
              .object({
                ip: z
                  .string()
                  .meta({ description: "Requesting client's IP address" })
                  .exactOptional(),
                name: z
                  .string()
                  .nullable()
                  .meta({ description: "Requesting client's hostname (if available)" })
                  .exactOptional(),
              })
              .exactOptional(),
            dnssec: z.string().nullable().meta({ description: 'DNSSEC status' }).exactOptional(),
            reply: z
              .object({
                type: z.string().nullable().meta({ description: 'Reply type' }).exactOptional(),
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
        .meta({ description: 'Number of available queries after filtering', examples: [1234] })
        .exactOptional(),
      draw: z
        .int()
        .meta({ description: 'DataTables-specific integer (echos input value)', examples: [1] })
        .exactOptional(),
      earliest_timestamp: z
        .number()
        .meta({
          description: 'Earliest timestamp of queries in in-memory database (Unix time)',
          examples: [1581900000],
        })
        .exactOptional(),
      earliest_timestamp_disk: z
        .number()
        .meta({
          description: 'Earliest timestamp of queries in on-disk database (Unix time)',
          examples: [1580000000],
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getQueriesSuggestionsHandler = defineHandler({
  response: z.intersection(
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
})

export const getDnsBlockingHandler = defineHandler({
  response: z.intersection(
    z.intersection(
      z.object({
        blocking: z
          .enum(['enabled', 'disabled', 'failed', 'unknown'])
          .meta({ description: 'Blocking status', examples: ['enabled'] })
          .exactOptional(),
      }),
      z.lazy(() => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postDnsBlockingHandler = defineHandler({
  json: z.intersection(
    z.object({
      blocking: z
        .boolean()
        .default(true)
        .meta({ description: 'Blocking status', examples: [true] })
        .exactOptional(),
    }),
    z.object({
      timer: z
        .number()
        .nullable()
        .meta({
          description: 'Remaining seconds until blocking mode is automatically changed',
          examples: [15],
        })
        .exactOptional(),
    }),
  ),
  response: z.intersection(
    z.intersection(
      z.lazy(() => Paths1dns1blockingGetResponses200ContentApplication1jsonSchemaAllOf0),
      z.lazy(() => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getDomainsTypeKindDomainHandler = defineHandler({
  param: z.object({ domain: z.string() }),
})

export const putDomainsTypeKindDomainHandler = defineHandler({
  param: z.object({ domain: z.string() }),
  json: z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.intersection(
            z.object({
              type: z
                .enum(['allow', 'deny'])
                .meta({ description: 'String specifying domain type', examples: ['allow'] })
                .exactOptional(),
            }),
            z.object({
              kind: z
                .enum(['exact', 'regex'])
                .meta({ description: 'String specifying domain kind', examples: ['exact'] })
                .exactOptional(),
            }),
          ),
          z.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1),
        ),
        z.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2),
      ),
      z.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
  response: z.intersection(
    z.intersection(
      z.lazy(() => Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf0),
      z.lazy(() => Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf1),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const deleteDomainsTypeKindDomainHandler = defineHandler({
  param: z.object({ domain: z.string() }),
})

export const getDomainsTypeKindHandler = defineHandler({
  param: z.object({ kind: z.enum(['exact', 'regex']) }),
})

export const postDomainsTypeKindHandler = defineHandler({
  param: z.object({ kind: z.enum(['exact', 'regex']) }),
  json: z.intersection(
    z.intersection(
      z.intersection(
        z.object({
          domain: z
            .xor([
              z.string().meta({ description: 'Domain', examples: ['testdomain.com'] }),
              z
                .array(z.string())
                .meta({
                  description: 'array of domains',
                  examples: [['testdomain.com', 'otherdomain.de']],
                }),
            ])
            .exactOptional(),
        }),
        z.object({
          comment: z
            .string()
            .nullable()
            .default(null)
            .meta({
              description: 'User-provided free-text comment for this domain',
              examples: ['Some comment describing this domain'],
            })
            .exactOptional(),
        }),
      ),
      z.object({
        groups: z.array(z.int()).meta({ description: 'Array of group IDs' }).exactOptional(),
      }),
    ),
    z.object({
      enabled: z.boolean().default(true).meta({ description: 'Status of domain' }).exactOptional(),
    }),
  ),
  response: z.intersection(
    z.intersection(
      z.object({
        domains: z
          .array(
            z.intersection(
              z.intersection(
                z.intersection(
                  z.intersection(
                    z.intersection(
                      z.intersection(
                        z.intersection(
                          z.object({
                            domain: z
                              .lazy(
                                () =>
                                  Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesDomainOneOf0,
                              )
                              .exactOptional(),
                          }),
                          z.object({
                            unicode: z
                              .string()
                              .meta({
                                description:
                                  'Unicode domain (may be different from `domain` if punycode-encoding is used)',
                                examples: ['äbc.com'],
                              })
                              .exactOptional(),
                          }),
                        ),
                        z.lazy(
                          () =>
                            Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf0,
                        ),
                      ),
                      z.lazy(
                        () =>
                          Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
                      ),
                    ),
                    z.lazy(
                      () =>
                        Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1,
                    ),
                  ),
                  z.lazy(
                    () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2,
                  ),
                ),
                z.lazy(
                  () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3,
                ),
              ),
              z.object({
                id: z.int().meta({ description: 'Database ID', readOnly: true }).exactOptional(),
                date_added: z
                  .int()
                  .meta({ description: 'Unix timestamp of domain addition', readOnly: true })
                  .exactOptional(),
                date_modified: z
                  .int()
                  .meta({
                    description: 'Unix timestamp of last domain modification',
                    readOnly: true,
                  })
                  .exactOptional(),
              }),
            ),
          )
          .meta({ description: 'Array of domains' })
          .exactOptional(),
      }),
      z.object({
        processed: z
          .object({
            success: z
              .array(
                z.object({
                  item: z
                    .string()
                    .meta({ description: 'Domain that was added to the database' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array of domains that were successfully added to the database.\n',
              })
              .exactOptional(),
            errors: z
              .array(
                z.object({
                  item: z
                    .string()
                    .meta({ description: 'Domain that could not be added to the database' })
                    .exactOptional(),
                  error: z.string().meta({ description: 'Error message' }).exactOptional(),
                }),
              )
              .meta({ description: 'Array of errors that occurred during processing.\n' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Object containing the number of domains that were successfully\nadded to the database and the number of domains that could not be\nadded to the database.\n',
            examples: [
              {
                success: [{ item: 'example.com' }, { item: 'example3.com' }],
                errors: [{ item: 'example2.com', error: 'The item is already present' }],
              },
            ],
          })
          .exactOptional(),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getDomainsTypeHandler = defineHandler({
  param: z.object({ type: z.enum(['allow', 'deny']) }),
})

export const getDomainsHandler = defineHandler({})

export const postDomainsBatchDeleteHandler = defineHandler({
  json: z.array(
    z.object({
      item: z.string().meta({ description: 'Domain to delete', examples: ['example.com'] }),
      type: z
        .enum(['allow', 'deny'])
        .meta({ description: 'Type of domain to delete', examples: ['allow'] }),
      kind: z
        .enum(['exact', 'regex'])
        .meta({ description: 'Kind of domain to delete', examples: ['exact'] }),
    }),
  ),
})

export const getGroupsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: z.intersection(
    z.lazy(() => Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const putGroupsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: z.intersection(
    z.intersection(
      z.object({
        name: z
          .lazy(
            () =>
              Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesNameOneOf0,
          )
          .exactOptional(),
      }),
      z.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1),
    ),
    z.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2),
  ),
  response: z.intersection(
    z.intersection(
      z.lazy(() => Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0),
      z.lazy(() => Paths1groupsPostResponses201ContentApplication1jsonSchemaAllOf1),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const deleteGroupsNameHandler = defineHandler({ param: z.object({ name: z.string() }) })

export const getGroupsHandler = defineHandler({
  response: z.intersection(
    z.object({
      groups: z
        .array(
          z.intersection(
            z.intersection(
              z.intersection(
                z.lazy(() => Paths1groups1NamePutRequestBodyContentApplication1jsonSchemaAllOf0),
                z.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1),
              ),
              z.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2),
            ),
            z.object({
              id: z
                .int()
                .meta({ description: 'Database ID', examples: [1], readOnly: true })
                .exactOptional(),
              date_added: z
                .int()
                .meta({
                  description: 'Unix timestamp of item addition',
                  examples: [1611239095],
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z
                .int()
                .meta({
                  description: 'Unix timestamp of last item modification',
                  examples: [1611239099],
                  readOnly: true,
                })
                .exactOptional(),
            }),
          ),
        )
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postGroupsHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      z.object({
        name: z
          .xor([
            z.string().meta({ description: 'Group name', examples: ['test_group'] }),
            z
              .array(z.string())
              .meta({
                description: 'array of group names',
                examples: [['test1', 'test2', 'test3']],
              }),
          ])
          .exactOptional(),
      }),
      z.object({
        comment: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description: 'User-provided free-text comment for this group',
            examples: ['Some comment for this group'],
          })
          .exactOptional(),
      }),
    ),
    z.object({
      enabled: z
        .boolean()
        .default(true)
        .meta({ description: 'Status of item', examples: [true] })
        .exactOptional(),
    }),
  ),
  response: z.intersection(
    z.intersection(
      z.lazy(() => Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0),
      z.object({
        processed: z
          .object({
            success: z
              .array(
                z.object({
                  item: z
                    .string()
                    .meta({ description: 'Group that was added to the database' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array of groups that were successfully added to the database.\n',
              })
              .exactOptional(),
            errors: z
              .array(
                z.object({
                  item: z
                    .string()
                    .meta({ description: 'Group that could not be added to the database' })
                    .exactOptional(),
                  error: z.string().meta({ description: 'Error message' }).exactOptional(),
                }),
              )
              .meta({ description: 'Array of errors that occurred during processing.\n' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Object containing the number of groups that were successfully\nadded to the database and the number of groups that could not be\nadded to the database.\n',
            examples: [
              {
                success: [{ item: 'Home-Automation' }, { item: 'Children' }],
                errors: [{ item: 'Garden', error: 'The item is already present' }],
              },
            ],
          })
          .exactOptional(),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postGroupsBatchDeleteHandler = defineHandler({
  json: z
    .array(z.object({ item: z.string().meta({ description: 'group name' }) }))
    .meta({ examples: [[{ item: 'test1' }, { item: 'test2' }]] }),
})

export const getClientsClientHandler = defineHandler({
  param: z.object({ client: z.string() }),
  response: z.intersection(
    z.lazy(() => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const putClientsClientHandler = defineHandler({
  param: z.object({ client: z.string() }),
  json: z.intersection(
    z.intersection(
      z.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1),
      z.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
  response: z.intersection(
    z.intersection(
      z.lazy(() => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0),
      z.lazy(() => Paths1clientsPostResponses201ContentApplication1jsonSchemaAllOf1),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const deleteClientsClientHandler = defineHandler({ param: z.object({ client: z.string() }) })

export const getClientsHandler = defineHandler({
  response: z.intersection(
    z.object({
      clients: z
        .array(
          z.intersection(
            z.intersection(
              z.intersection(
                z.object({
                  client: z
                    .lazy(
                      () =>
                        Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf0PropertiesClientOneOf0,
                    )
                    .exactOptional(),
                }),
                z.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1),
              ),
              z.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2),
            ),
            z.object({
              id: z
                .int()
                .meta({ description: 'Database ID', examples: [1], readOnly: true })
                .exactOptional(),
              date_added: z
                .int()
                .meta({
                  description: 'Unix timestamp of item addition',
                  examples: [1611239095],
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z
                .int()
                .meta({
                  description: 'Unix timestamp of last item modification',
                  examples: [1611239099],
                  readOnly: true,
                })
                .exactOptional(),
              name: z
                .string()
                .nullable()
                .meta({
                  description: 'hostname (only if available)',
                  examples: ['localhost'],
                  readOnly: true,
                })
                .exactOptional(),
            }),
          ),
        )
        .meta({ description: 'Array of clients' })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postClientsHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      z.intersection(
        z.object({
          client: z
            .xor([
              z
                .string()
                .meta({
                  description: 'client IP / MAC / hostname / interface',
                  examples: ['127.0.0.1'],
                }),
              z
                .array(z.string())
                .meta({
                  description: 'array of client IPs / MACs / hostnames / interfaces',
                  examples: [['127.0.0.1', '192.168.2.12']],
                }),
            ])
            .exactOptional(),
        }),
        z.object({
          comment: z
            .string()
            .nullable()
            .default(null)
            .meta({
              description: 'User-provided free-text comment for this client',
              examples: ['Some comment for this client'],
            })
            .exactOptional(),
        }),
      ),
      z.object({
        groups: z
          .array(z.int())
          .default([0])
          .meta({ description: 'Array of group IDs' })
          .exactOptional(),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
  response: z.intersection(
    z.intersection(
      z.lazy(() => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0),
      z.object({
        processed: z
          .object({
            success: z
              .array(
                z.object({
                  item: z
                    .string()
                    .meta({ description: 'Client that was added to the database' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array of clients that were successfully added to the database.\n',
              })
              .exactOptional(),
            errors: z
              .array(
                z.object({
                  item: z
                    .string()
                    .meta({ description: 'Client that could not be added to the database' })
                    .exactOptional(),
                  error: z.string().meta({ description: 'Error message' }).exactOptional(),
                }),
              )
              .meta({ description: 'Array of errors that occurred during processing.\n' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Object containing the number of clients that were successfully\nadded to the database and the number of clients that could not be\nadded to the database.\n',
            examples: [
              {
                success: [{ item: '127.0.0.1' }, { item: '::1' }],
                errors: [{ item: '192.168.2.5', error: 'The item is already present' }],
              },
            ],
          })
          .exactOptional(),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getClientsSuggestionsHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      clients: z
        .array(
          z.object({
            hwaddr: z
              .string()
              .nullable()
              .meta({ examples: ['12:34:56:78:9A:BC'] })
              .exactOptional(),
            macVendor: z
              .string()
              .nullable()
              .meta({ examples: ['Espressif Inc.'] })
              .exactOptional(),
            lastQuery: z
              .int()
              .meta({ examples: [1683305917] })
              .exactOptional(),
            addresses: z
              .string()
              .nullable()
              .meta({
                description: 'Comma-separated list of IP addresses',
                examples: ['127.0.0.1,::1'],
              })
              .exactOptional(),
            names: z
              .string()
              .nullable()
              .meta({
                description: 'Comma-separated list of hostnames (if available)',
                examples: ['localhost,ip6-localhost'],
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postClientsBatchDeleteHandler = defineHandler({
  json: z
    .array(
      z.object({
        item: z.string().meta({ description: 'client IP / MAC / hostname / interface' }),
      }),
    )
    .meta({
      examples: [
        [
          { item: '192.168.2.5' },
          { item: '::1' },
          { item: '12:34:56:78:9A:BC' },
          { item: 'localhost' },
          { item: ':eth0' },
        ],
      ],
    }),
})

export const getListsListHandler = defineHandler({
  param: z.object({ list: z.string() }),
  response: z.intersection(
    z.lazy(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const putListsListHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      z.intersection(
        z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1),
        z.object({
          type: z
            .enum(['allow', 'block'])
            .meta({ description: 'Type of list', examples: ['block'] })
            .exactOptional(),
        }),
      ),
      z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
    ),
    z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3),
  ),
  response: z.intersection(
    z.intersection(
      z.lazy(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0),
      z.lazy(() => Paths1listsPostResponses201ContentApplication1jsonSchemaAllOf1),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const deleteListsListHandler = defineHandler({})

export const getListsHandler = defineHandler({
  query: z.object({ type: z.enum(['allow', 'block']).exactOptional() }),
  response: z.intersection(
    z.object({
      lists: z
        .array(
          z.intersection(
            z.intersection(
              z.intersection(
                z.intersection(
                  z.intersection(
                    z.object({
                      address: z
                        .lazy(
                          () =>
                            Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesAddressOneOf0,
                        )
                        .exactOptional(),
                    }),
                    z.lazy(() => Paths1lists1ListPutRequestBodyContentApplication1jsonSchemaAllOf1),
                  ),
                  z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1),
                ),
                z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
              ),
              z.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3),
            ),
            z.object({
              id: z
                .int()
                .meta({ description: 'Database ID', examples: [1], readOnly: true })
                .exactOptional(),
              date_added: z
                .int()
                .meta({
                  description: 'Unix timestamp of item addition',
                  examples: [1611239095],
                  readOnly: true,
                })
                .exactOptional(),
              date_modified: z
                .int()
                .meta({
                  description: 'Unix timestamp of last item modification',
                  examples: [1611239099],
                  readOnly: true,
                })
                .exactOptional(),
              date_updated: z
                .int()
                .meta({
                  description: 'Unix timestamp of last update of list content',
                  examples: [1608435667],
                  readOnly: true,
                })
                .exactOptional(),
              number: z
                .int()
                .meta({
                  description: 'Number of VALID domains on this list',
                  examples: [20566],
                  readOnly: true,
                })
                .exactOptional(),
              invalid_domains: z
                .int()
                .meta({
                  description: 'Number of INVALID domains on this list',
                  examples: [0],
                  readOnly: true,
                })
                .exactOptional(),
              abp_entries: z
                .int()
                .meta({
                  description: 'Number of ABP entries on this list',
                  examples: [0],
                  readOnly: true,
                })
                .exactOptional(),
              status: z
                .int()
                .meta({ description: 'List status', examples: [2], readOnly: true })
                .exactOptional(),
            }),
          ),
        )
        .meta({ description: 'Array of lists' })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postListsHandler = defineHandler({
  query: z.object({ type: z.enum(['allow', 'block']) }),
  json: z.intersection(
    z.intersection(
      z.intersection(
        z.object({
          address: z
            .xor([
              z
                .string()
                .meta({
                  description: 'Address of the list',
                  examples: ['https://hosts-file.net/ad_servers.txt'],
                }),
              z
                .array(z.string())
                .meta({
                  description: 'array of list addresses',
                  examples: [['https://hosts-file.net/ad_servers.txt']],
                }),
            ])
            .exactOptional(),
        }),
        z.object({
          comment: z
            .string()
            .nullable()
            .default(null)
            .meta({
              description: 'User-provided free-text comment for this list',
              examples: ['Some comment for this list'],
            })
            .exactOptional(),
        }),
      ),
      z.object({
        groups: z
          .array(z.int())
          .default([0])
          .meta({ description: 'Array of group IDs' })
          .exactOptional(),
      }),
    ),
    z.object({
      enabled: z
        .boolean()
        .default(true)
        .meta({ description: 'Status of domain', examples: [true] })
        .exactOptional(),
    }),
  ),
  response: z.intersection(
    z.intersection(
      z.lazy(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0),
      z.object({
        processed: z
          .object({
            success: z
              .array(
                z.object({
                  item: z
                    .string()
                    .meta({ description: 'List that was added to the database' })
                    .exactOptional(),
                }),
              )
              .meta({
                description: 'Array of lists that were successfully added to the database.\n',
              })
              .exactOptional(),
            errors: z
              .array(
                z.object({
                  item: z
                    .string()
                    .meta({ description: 'List that could not be added to the database' })
                    .exactOptional(),
                  error: z.string().meta({ description: 'Error message' }).exactOptional(),
                }),
              )
              .meta({ description: 'Array of errors that occurred during processing.\n' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Object containing the number of lists that were successfully\nadded to the database and the number of lists that could not be\nadded to the database.\n',
            examples: [
              {
                success: [
                  { item: 'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts' },
                  { item: 'https://mirror1.malwaredomains.com/files/justdomains' },
                ],
                errors: [
                  {
                    item: 'https://raw.githubusercontent.com/abc/def/master/hosts',
                    error: 'The item is already present',
                  },
                ],
              },
            ],
          })
          .exactOptional(),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postListsBatchDeleteHandler = defineHandler({
  json: z
    .array(
      z.object({
        item: z.string().meta({ description: 'group name' }).exactOptional(),
        type: z.enum(['allow', 'block']).meta({ description: 'Type of list' }).exactOptional(),
      }),
    )
    .meta({
      examples: [
        [
          { item: 'https://hosts-file.net/ad_servers.txt', type: 'block' },
          { item: 'https://hosts-file.net/ad_servers2.txt', type: 'block' },
        ],
      ],
    }),
})

export const getInfoClientHandler = defineHandler({
  response: z.intersection(
    z.intersection(
      z.intersection(
        z.intersection(
          z.object({
            remote_addr: z
              .string()
              .meta({ description: 'Address of requesting client', examples: ['127.0.0.1'] })
              .exactOptional(),
          }),
          z.object({
            http_version: z
              .string()
              .meta({ description: 'HTTP version of request', examples: ['1.1'] })
              .exactOptional(),
          }),
        ),
        z.object({
          method: z
            .string()
            .meta({ description: 'Request method', examples: ['GET'] })
            .exactOptional(),
        }),
      ),
      z.object({
        headers: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Header name' }).exactOptional(),
              value: z.string().meta({ description: 'Header value' }).exactOptional(),
            }),
          )
          .meta({
            description: 'Request headers',
            examples: [
              [
                { name: 'Accept', value: 'application/json' },
                { name: 'Connection', value: 'keep-alive' },
                { name: 'Pragma', value: 'no-cache' },
              ],
            ],
          })
          .exactOptional(),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getInfoSystemHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf1),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getInfoDatabaseHandler = defineHandler({
  response: z.intersection(
    z.object({
      size: z
        .int()
        .meta({ description: 'Database size in bytes', examples: [3690496] })
        .exactOptional(),
      type: z
        .string()
        .meta({ description: 'Database file type', examples: ['Regular file'] })
        .exactOptional(),
      mode: z
        .string()
        .meta({ description: 'Database file mode', examples: ['rw-r--r--'] })
        .exactOptional(),
      atime: z
        .int()
        .meta({ description: 'Timestamp of last access', examples: [1611742120] })
        .exactOptional(),
      mtime: z
        .int()
        .meta({ description: 'Timestamp of last modification', examples: [1611742120] })
        .exactOptional(),
      ctime: z
        .int()
        .meta({ description: 'Timestamp of last status change', examples: [1611742120] })
        .exactOptional(),
      owner: z
        .object({
          user: z
            .object({
              uid: z
                .int()
                .meta({ description: 'UID of database owner', examples: [998] })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'Name of database owner (user)', examples: ['pihole'] })
                .exactOptional(),
              info: z
                .string()
                .meta({ description: 'User info', examples: [''] })
                .exactOptional(),
            })
            .exactOptional(),
          group: z
            .object({
              gid: z
                .int()
                .meta({ description: 'GID of database owner', examples: [998] })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'Name of database owner (group)', examples: ['pihole'] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
      queries: z
        .int()
        .meta({ description: 'Number of queries in in-memory database', examples: [536956] })
        .exactOptional(),
      earliest_timestamp: z
        .number()
        .meta({
          description:
            'Unix timestamp of the earliest query in the in-memory database (Defaults to 0.0 if no queries are stored in memory)',
          examples: [1611742120.5],
        })
        .exactOptional(),
      queries_disk: z
        .int()
        .meta({ description: 'Number of queries in on-disk database', examples: [1234567] })
        .exactOptional(),
      earliest_timestamp_disk: z
        .number()
        .meta({
          description:
            'Unix timestamp of the earliest query in the on-disk database (Defaults to 0.0 if no queries are stored on disk)',
          examples: [1608450520.3],
        })
        .exactOptional(),
      sqlite_version: z
        .string()
        .meta({ description: 'Version of embedded SQLite3 engine', examples: ['3.34.0'] })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getInfoFtlHandler = defineHandler({
  response: z.intersection(
    z.object({
      ftl: z
        .object({
          database: z
            .object({
              gravity: z
                .int()
                .meta({
                  description: 'Number of collected exact domains on blocking lists',
                  examples: [67906],
                })
                .exactOptional(),
              antigravity: z
                .int()
                .meta({
                  description: 'Number of collected exact domains on allowing lists',
                  examples: [0],
                })
                .exactOptional(),
              groups: z
                .int()
                .meta({ description: 'Number of groups', examples: [6] })
                .exactOptional(),
              lists: z
                .int()
                .meta({ description: 'Number of lists', examples: [1] })
                .exactOptional(),
              clients: z
                .int()
                .meta({ description: 'Number of configured clients', examples: [5] })
                .exactOptional(),
              domains: z
                .object({
                  allowed: z
                    .object({
                      total: z
                        .int()
                        .meta({
                          description: 'Number of allowed domains (total)',
                          examples: [67906],
                        })
                        .exactOptional(),
                      enabled: z
                        .int()
                        .meta({ description: 'Number of allowed domains (enabled)', examples: [4] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  denied: z
                    .object({
                      total: z
                        .int()
                        .meta({ description: 'Number of denied domains (total)', examples: [4] })
                        .exactOptional(),
                      enabled: z
                        .int()
                        .meta({ description: 'Number of denied domains (enabled)', examples: [2] })
                        .exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              regex: z
                .object({
                  allowed: z
                    .object({
                      total: z
                        .int()
                        .meta({
                          description: 'Number of allowed regex filters (total)',
                          examples: [67906],
                        })
                        .exactOptional(),
                      enabled: z
                        .int()
                        .meta({
                          description: 'Number of allowed regex filters (enabled)',
                          examples: [4],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  denied: z
                    .object({
                      total: z
                        .int()
                        .meta({
                          description: 'Number of denied regex filters (total)',
                          examples: [10],
                        })
                        .exactOptional(),
                      enabled: z
                        .int()
                        .meta({
                          description: 'Number of denied regex filters (enabled)',
                          examples: [2],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          privacy_level: z
            .int()
            .meta({ description: 'Currently used privacy level', examples: [0] })
            .exactOptional(),
          query_frequency: z
            .number()
            .meta({ description: 'Average number of queries per second', examples: [1.1] })
            .exactOptional(),
          clients: z
            .object({
              total: z
                .int()
                .meta({
                  description: 'Number of clients FTL has seen in its lfetime',
                  examples: [10],
                })
                .exactOptional(),
              active: z
                .int()
                .meta({ description: 'Number of clients actively using FTL', examples: [8] })
                .exactOptional(),
            })
            .exactOptional(),
          pid: z
            .int()
            .meta({ description: 'PID of FTL process', examples: [1234] })
            .exactOptional(),
          uptime: z
            .number()
            .meta({ description: 'Uptime of FTL in milliseconds', examples: [123456789] })
            .exactOptional(),
          '%mem': z
            .number()
            .meta({ description: 'Percentage of total RAM memory used by FTL', examples: [0.1] })
            .exactOptional(),
          '%cpu': z
            .number()
            .meta({
              description: 'Percentage of total CPU used by FTL (ten seconds average)',
              examples: [1.2],
            })
            .exactOptional(),
          allow_destructive: z
            .boolean()
            .meta({
              description: 'Whether or not FTL is allowed to perform destructive actions',
              examples: [true],
            })
            .exactOptional(),
          dnsmasq: z
            .object({
              dns_cache_inserted: z
                .int()
                .meta({ description: 'Number of inserted entries in DNS cache', examples: [8] })
                .exactOptional(),
              dns_cache_live_freed: z
                .int()
                .meta({ description: 'Number of freed live entries in DNS cache', examples: [0] })
                .exactOptional(),
              dns_queries_forwarded: z
                .int()
                .meta({ description: 'Number of forwarded DNS queries', examples: [2] })
                .exactOptional(),
              dns_auth_answered: z
                .int()
                .meta({
                  description: 'Number of DNS queries for authoritative zones',
                  examples: [0],
                })
                .exactOptional(),
              dns_local_answered: z
                .int()
                .meta({
                  description: 'Number of DNS queries answered from local cache',
                  examples: [74],
                })
                .exactOptional(),
              dns_stale_answered: z
                .int()
                .meta({
                  description: 'Number of DNS queries answered from local cache (stale entries)',
                  examples: [0],
                })
                .exactOptional(),
              dns_unanswered: z
                .int()
                .meta({ description: 'Number of unanswered DNS queries', examples: [0] })
                .exactOptional(),
              bootp: z
                .int()
                .meta({ description: 'Number of BOOTP requests', examples: [0] })
                .exactOptional(),
              pxe: z
                .int()
                .meta({ description: 'Number of PXE requests', examples: [0] })
                .exactOptional(),
              dhcp_ack: z
                .int()
                .meta({ description: 'Number of DHCP ACK', examples: [0] })
                .exactOptional(),
              dhcp_decline: z
                .int()
                .meta({ description: 'Number of DHCP DECLINE', examples: [0] })
                .exactOptional(),
              dhcp_discover: z
                .int()
                .meta({ description: 'Number of DHCP DISCOVER', examples: [0] })
                .exactOptional(),
              dhcp_inform: z
                .int()
                .meta({ description: 'Number of DHCP INFORM', examples: [0] })
                .exactOptional(),
              dhcp_nak: z
                .int()
                .meta({ description: 'Number of DHCP NAK', examples: [0] })
                .exactOptional(),
              dhcp_offer: z
                .int()
                .meta({ description: 'Number of DHCP OFFER', examples: [0] })
                .exactOptional(),
              dhcp_release: z
                .int()
                .meta({ description: 'Number of DHCP RELEASE', examples: [0] })
                .exactOptional(),
              dhcp_request: z
                .int()
                .meta({ description: 'Number of DHCP REQUEST', examples: [0] })
                .exactOptional(),
              noanswer: z
                .int()
                .meta({
                  description: 'Number of DHCP requests without answer (rapid commit)',
                  examples: [0],
                })
                .exactOptional(),
              leases_allocated_4: z
                .int()
                .meta({ description: 'Number of allocated IPv4 leases', examples: [0] })
                .exactOptional(),
              leases_pruned_4: z
                .int()
                .meta({ description: 'Number of pruned IPv4 leases', examples: [0] })
                .exactOptional(),
              leases_allocated_6: z
                .int()
                .meta({ description: 'Number of allocated IPv6 leases', examples: [0] })
                .exactOptional(),
              leases_pruned_6: z
                .int()
                .meta({ description: 'Number of pruned IPv6 leases', examples: [0] })
                .exactOptional(),
              tcp_connections: z
                .int()
                .meta({ description: 'Number of dedicated TCP workers', examples: [0] })
                .exactOptional(),
              dhcp_leasequery: z
                .int()
                .meta({ description: 'Number of DHCP lease queries', examples: [0] })
                .exactOptional(),
              dhcp_lease_unassigned: z
                .int()
                .meta({ description: 'Number of DHCP lease unassigned', examples: [0] })
                .exactOptional(),
              dhcp_lease_actve: z
                .int()
                .meta({ description: 'Number of DHCP lease active', examples: [0] })
                .exactOptional(),
              dhcp_lease_unknown: z
                .int()
                .meta({ description: 'Number of DHCP lease unknown', examples: [0] })
                .exactOptional(),
              dnssec_max_crypto_use: z
                .int()
                .meta({ description: 'DNSSEC per-query crypto work HWM', examples: [0] })
                .exactOptional(),
              dnssec_max_sig_fail: z
                .int()
                .meta({ description: 'DNSSEC per-RRSet signature fails HWM', examples: [0] })
                .exactOptional(),
              dnssec_max_work: z
                .int()
                .meta({ description: 'DNSSEC per-query subqueries HWM', examples: [0] })
                .exactOptional(),
            })
            .meta({ description: 'Metrics from the embedded dnsmasq resolver' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getInfoHostHandler = defineHandler({
  response: z.intersection(
    z.object({
      host: z
        .object({
          uname: z
            .object({
              domainname: z
                .string()
                .meta({ examples: ['(none)'] })
                .exactOptional(),
              machine: z
                .string()
                .meta({ examples: ['x86_64'] })
                .exactOptional(),
              nodename: z
                .string()
                .meta({ examples: ['raspberrypi'] })
                .exactOptional(),
              release: z
                .string()
                .meta({ examples: ['5.15.0-52-generic'] })
                .exactOptional(),
              sysname: z
                .string()
                .meta({ examples: ['Linux'] })
                .exactOptional(),
              version: z
                .string()
                .meta({ examples: ['#58-Ubuntu SMP Thu Oct 13 08:03:55 UTC 2022'] })
                .exactOptional(),
            })
            .exactOptional(),
          model: z
            .string()
            .nullable()
            .meta({
              description: 'Device model (if available, `null` otherwise)',
              examples: ['Raspberry Pi Model 4B'],
            })
            .exactOptional(),
          dmi: z
            .object({
              bios: z
                .object({
                  vendor: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'BIOS vendor (if available, `null` otherwise)',
                      examples: ['American Megatrends Inc.'],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              board: z
                .object({
                  name: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Board name (if available, `null` otherwise)',
                      examples: ['Raspberry Pi 4 Model B Rev 1.4'],
                    })
                    .exactOptional(),
                  vendor: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Board vendor (if available, `null` otherwise)',
                      examples: ['Raspberry Pi Foundation'],
                    })
                    .exactOptional(),
                  version: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Board version (if available, `null` otherwise)',
                      examples: ['0x14'],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              product: z
                .object({
                  name: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Product name (if available, `null` otherwise)',
                      examples: ['Raspberry Pi 4 Model B Rev 1.4'],
                    })
                    .exactOptional(),
                  version: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Product version (if available, `null` otherwise)',
                      examples: ['0x14'],
                    })
                    .exactOptional(),
                  family: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Product family (if available, `null` otherwise)',
                      examples: ['Raspberry Pi 4 Model B Rev 1.4'],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              sys: z
                .object({
                  vendor: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'System vendor (if available, `null` otherwise)',
                      examples: ['Raspberry Pi Foundation'],
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getInfoSensorsHandler = defineHandler({
  response: z.intersection(
    z.object({
      sensors: z
        .object({
          list: z
            .array(
              z.object({
                name: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Description of temperature sensor (if available, `null` otherwise)',
                  })
                  .exactOptional(),
                path: z
                  .string()
                  .meta({ description: 'Short path of temperature sensor' })
                  .exactOptional(),
                source: z
                  .string()
                  .meta({ description: 'Path-like device description' })
                  .exactOptional(),
                temps: z
                  .array(
                    z.object({
                      name: z
                        .string()
                        .nullable()
                        .meta({
                          description:
                            'Description of temperature sensor (if available, `null` otherwise)',
                        })
                        .exactOptional(),
                      value: z.number().meta({ description: 'Sensor value' }).exactOptional(),
                      max: z
                        .number()
                        .nullable()
                        .meta({
                          description: 'Maximum sensor value (if available, `null` otherwise)',
                        })
                        .exactOptional(),
                      crit: z
                        .number()
                        .nullable()
                        .meta({
                          description: 'Critical sensor value (if available, `null` otherwise)',
                        })
                        .exactOptional(),
                      sensor: z
                        .string()
                        .meta({ description: 'Short path of temperature sensor' })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              }),
            )
            .meta({
              description: 'Sensor information (temperature)',
              examples: [
                [
                  {
                    name: 'amdgpu',
                    path: 'hwmon1',
                    source: 'devices/pci0000:00/0000:00:08.1/0000:05:00.0',
                    temps: [{ name: 'edge', value: 40, max: null, crit: null, sensor: 'temp1' }],
                  },
                  {
                    name: 'nct6793',
                    path: 'hwmon2',
                    source: 'devices/platform/nct6775.656',
                    temps: [
                      {
                        name: 'SMBUSMASTER 0',
                        value: 59.5,
                        max: null,
                        crit: null,
                        sensor: 'temp1',
                      },
                      { name: 'CPUTIN', value: 40, max: null, crit: null, sensor: 'temp2' },
                    ],
                  },
                  {
                    name: 'k10temp',
                    path: 'hwmon3',
                    source: 'devices/pci0000:00/0000:00:18.3',
                    temps: [
                      { name: 'Tdie', value: 58.875, max: 70, crit: null, sensor: 'temp1' },
                      { name: 'Tctl', value: 58.875, max: null, crit: null, sensor: 'temp2' },
                    ],
                  },
                  {
                    name: 'coretemp',
                    path: 'hwmon4',
                    source: 'devices/platform/coretemp.0',
                    temps: [
                      { name: 'Package id 0', value: 48, max: 100, crit: 100, sensor: 'temp1' },
                      { name: 'Core 0', value: 48, max: 100, crit: 100, sensor: 'temp2' },
                      { name: 'Core 1', value: 47, max: 100, crit: 100, sensor: 'temp3' },
                    ],
                  },
                ],
              ],
            })
            .exactOptional(),
          cpu_temp: z
            .number()
            .nullable()
            .meta({
              description:
                'CPU temperature (best guess, may be *null* if no sensor can be reliably identified, please report if you encounter this)',
              examples: [48],
            })
            .exactOptional(),
          hot_limit: z
            .number()
            .meta({
              description:
                "Limit defined in FTL's config beyond which the CPU should be considered hot",
              examples: [60],
            })
            .exactOptional(),
          unit: z
            .string()
            .meta({ description: 'Sensor value unit', examples: ['C'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getInfoVersionHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf2),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getInfoMessagesHandler = defineHandler({
  response: z.intersection(
    z.object({
      messages: z
        .array(
          z.object({
            id: z
              .int()
              .meta({ description: 'ID of message', examples: [3] })
              .exactOptional(),
            timestamp: z
              .number()
              .meta({ description: 'Unix timestamp of message', examples: [123456789.123] })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'Message type', examples: ['SUBNET'] })
              .exactOptional(),
            plain: z
              .string()
              .meta({
                description: 'Plain message',
                examples: ['Rate-limiting 192.168.2.42 for at least 5 seconds'],
              })
              .exactOptional(),
            html: z
              .string()
              .meta({
                description: 'HTML-formatted message',
                examples: [
                  'Client <code>192.168.2.42</code> has been rate-limited for at least 5 seconds (current limit: 1000 queries per 60 seconds)',
                ],
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const deleteInfoMessagesMessageIdHandler = defineHandler({
  param: z.object({
    message_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getInfoMessagesCountHandler = defineHandler({
  response: z.intersection(
    z.object({
      count: z
        .int()
        .meta({ description: 'Number of items', examples: [42] })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getInfoMetricsHandler = defineHandler({
  response: z.intersection(
    z.object({
      metrics: z
        .object({
          dns: z
            .object({
              cache: z
                .object({
                  size: z.int().meta({ description: 'Cache size' }).exactOptional(),
                  inserted: z
                    .int()
                    .meta({ description: 'Number of inserted entries' })
                    .exactOptional(),
                  evicted: z
                    .int()
                    .meta({ description: 'Number of evicted entries' })
                    .exactOptional(),
                  expired: z
                    .int()
                    .meta({ description: 'Number of expired entries' })
                    .exactOptional(),
                  immortal: z
                    .int()
                    .meta({ description: 'Number of immortal entries' })
                    .exactOptional(),
                  content: z
                    .array(
                      z.object({
                        type: z
                          .int()
                          .meta({ description: 'RR type of cache entry' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'RR name of cache entry' })
                          .exactOptional(),
                        count: z
                          .object({
                            valid: z
                              .int()
                              .meta({ description: 'Number of valid cache entries' })
                              .exactOptional(),
                            stale: z
                              .int()
                              .meta({ description: 'Number of stale cache entries' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Number of cache entries for this RR type' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Array of valid DNS cache entries' })
                    .exactOptional(),
                })
                .meta({ description: 'Cache information' })
                .exactOptional(),
              replies: z
                .object({
                  forwarded: z
                    .int()
                    .meta({ description: 'Number of forwarded queries' })
                    .exactOptional(),
                  unanswered: z
                    .int()
                    .meta({ description: 'Number of unanswered queries' })
                    .exactOptional(),
                  local: z
                    .int()
                    .meta({ description: 'Number of queries answered from local cache' })
                    .exactOptional(),
                  optimized: z
                    .int()
                    .meta({
                      description: 'Number of queries answered from local cache (stale entries)',
                    })
                    .exactOptional(),
                  auth: z
                    .int()
                    .meta({ description: 'Number of queries for authoritative zones' })
                    .exactOptional(),
                  sum: z.int().meta({ description: 'Total number of queries' }).exactOptional(),
                })
                .exactOptional(),
            })
            .meta({ description: 'DNS metrics' })
            .exactOptional(),
          dhcp: z
            .object({
              ack: z.int().meta({ description: 'Number of DHCP ACKs' }).exactOptional(),
              nak: z.int().meta({ description: 'Number of DHCP NAKs' }).exactOptional(),
              decline: z.int().meta({ description: 'Number of DHCP declines' }).exactOptional(),
              offer: z.int().meta({ description: 'Number of DHCP offers' }).exactOptional(),
              discover: z.int().meta({ description: 'Number of DHCP discovers' }).exactOptional(),
              inform: z.int().meta({ description: 'Number of DHCP informs' }).exactOptional(),
              request: z.int().meta({ description: 'Number of DHCP requests' }).exactOptional(),
              release: z.int().meta({ description: 'Number of DHCP releases' }).exactOptional(),
              noanswer: z
                .int()
                .meta({ description: 'Number of DHCP requests without answer' })
                .exactOptional(),
              bootp: z.int().meta({ description: 'Number of BOOTP requests' }).exactOptional(),
              pxe: z.int().meta({ description: 'Number of PXE requests' }).exactOptional(),
              leases: z
                .object({
                  allocated_4: z
                    .int()
                    .meta({ description: 'Number of allocated IPv4 leases' })
                    .exactOptional(),
                  pruned_4: z
                    .int()
                    .meta({ description: 'Number of pruned IPv4 leases' })
                    .exactOptional(),
                  allocated_6: z
                    .int()
                    .meta({ description: 'Number of allocated IPv6 leases' })
                    .exactOptional(),
                  pruned_6: z
                    .int()
                    .meta({ description: 'Number of pruned IPv6 leases' })
                    .exactOptional(),
                })
                .meta({ description: 'DHCP leases' })
                .exactOptional(),
            })
            .meta({ description: 'DHCP metrics' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getInfoLoginHandler = defineHandler({
  response: z.intersection(
    z.object({
      https_port: z
        .int()
        .meta({ description: 'HTTPS port of the Pi-hole webserver (0 if disabled)' })
        .exactOptional(),
      dns: z
        .boolean()
        .meta({
          description: 'Whether the DNS server is up and running. False only in failed state',
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getLogsDnsmasqHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getLogsFtlHandler = defineHandler({
  query: z.object({
    nextID: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      log: z
        .array(
          z.object({
            timestamp: z
              .number()
              .meta({ description: 'Unix timestamp of log line creation (server time)' })
              .exactOptional(),
            message: z.string().meta({ description: 'Log line content' }).exactOptional(),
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
              { timestamp: 1611729969, message: 'started, version pi-hole-2.84 cachesize 10000' },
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
        .meta({ description: 'Next ID to query if checking for new log lines', examples: [229] })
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
})

export const getLogsWebserverHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getEndpointsHandler = defineHandler({
  response: z.intersection(
    z.object({
      endpoints: z
        .object({
          get: z
            .array(
              z.object({
                uri: z.string().meta({ description: 'URI' }).exactOptional(),
                parameters: z.string().meta({ description: 'Parameters' }).exactOptional(),
              }),
            )
            .meta({
              examples: [
                [
                  { uri: '/api/dns/blocking', parameters: '' },
                  { uri: '/api/dns/cache', parameters: '' },
                  { uri: '/api/dns/port', parameters: '' },
                  { uri: '/api/domains', parameters: '' },
                  { uri: '/api/groups', parameters: '' },
                  { uri: '/api/lists', parameters: '' },
                ],
              ],
            })
            .exactOptional(),
          post: z
            .array(
              z.object({
                uri: z.string().meta({ description: 'URI' }).exactOptional(),
                parameters: z.string().meta({ description: 'Parameters' }).exactOptional(),
              }),
            )
            .meta({
              examples: [
                [
                  { uri: '/api/dns/blocking', parameters: '' },
                  { uri: '/api/dns/cache', parameters: '' },
                  { uri: '/api/dns/port', parameters: '' },
                  { uri: '/api/domains', parameters: '' },
                  { uri: '/api/groups', parameters: '' },
                  { uri: '/api/lists', parameters: '' },
                ],
              ],
            })
            .exactOptional(),
          put: z
            .array(
              z.object({
                uri: z.string().meta({ description: 'URI' }).exactOptional(),
                parameters: z.string().meta({ description: 'Parameters' }).exactOptional(),
              }),
            )
            .meta({
              examples: [
                [
                  { uri: '/api/dns/blocking', parameters: '' },
                  { uri: '/api/dns/cache', parameters: '' },
                  { uri: '/api/dns/port', parameters: '' },
                  { uri: '/api/domains', parameters: '' },
                  { uri: '/api/groups', parameters: '' },
                  { uri: '/api/lists', parameters: '' },
                ],
              ],
            })
            .exactOptional(),
          patch: z
            .array(
              z.object({
                uri: z.string().meta({ description: 'URI' }).exactOptional(),
                parameters: z.string().meta({ description: 'Parameters' }).exactOptional(),
              }),
            )
            .meta({
              examples: [
                [
                  { uri: '/api/dns/blocking', parameters: '' },
                  { uri: '/api/dns/cache', parameters: '' },
                  { uri: '/api/dns/port', parameters: '' },
                  { uri: '/api/domains', parameters: '' },
                  { uri: '/api/groups', parameters: '' },
                  { uri: '/api/lists', parameters: '' },
                ],
              ],
            })
            .exactOptional(),
          delete: z
            .array(
              z.object({
                uri: z.string().meta({ description: 'URI' }).exactOptional(),
                parameters: z.string().meta({ description: 'Parameters' }).exactOptional(),
              }),
            )
            .meta({
              examples: [
                [
                  { uri: '/api/dns/blocking', parameters: '' },
                  { uri: '/api/dns/cache', parameters: '' },
                  { uri: '/api/dns/port', parameters: '' },
                  { uri: '/api/domains', parameters: '' },
                  { uri: '/api/groups', parameters: '' },
                  { uri: '/api/lists', parameters: '' },
                ],
              ],
            })
            .exactOptional(),
        })
        .meta({ description: 'Endpoints' })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getConfigHandler = defineHandler({
  query: z.object({
    detailed: z
      .stringbool()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  response: z.intersection(
    z.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const patchConfigHandler = defineHandler({
  query: z.object({
    restart: z
      .stringbool()
      .default(true)
      .meta({ examples: [true] })
      .exactOptional(),
  }),
  json: z.intersection(
    z.object({
      config: z
        .object({
          dns: z
            .object({
              upstreams: z.array(z.string()).exactOptional(),
              CNAMEdeepInspect: z.boolean().exactOptional(),
              blockESNI: z.boolean().exactOptional(),
              EDNS0ECS: z.boolean().exactOptional(),
              ignoreLocalhost: z.boolean().exactOptional(),
              showDNSSEC: z.boolean().exactOptional(),
              analyzeOnlyAandAAAA: z.boolean().exactOptional(),
              piholePTR: z.string().exactOptional(),
              replyWhenBusy: z.string().exactOptional(),
              blockTTL: z.int().exactOptional(),
              hosts: z.array(z.string()).exactOptional(),
              domainNeeded: z.boolean().exactOptional(),
              expandHosts: z.boolean().exactOptional(),
              domain: z
                .object({ name: z.string().exactOptional(), local: z.boolean().exactOptional() })
                .exactOptional(),
              bogusPriv: z.boolean().exactOptional(),
              dnssec: z.boolean().exactOptional(),
              interface: z.string().exactOptional(),
              hostRecord: z.string().exactOptional(),
              listeningMode: z.string().exactOptional(),
              queryLogging: z.boolean().exactOptional(),
              cnameRecords: z.array(z.string()).exactOptional(),
              port: z.int().exactOptional(),
              localise: z.boolean().exactOptional(),
              cache: z
                .object({
                  size: z.int().exactOptional(),
                  optimizer: z.int().exactOptional(),
                  upstreamBlockedTTL: z.int().exactOptional(),
                  rrtype: z.string().exactOptional(),
                })
                .exactOptional(),
              revServers: z.array(z.string()).exactOptional(),
              blocking: z
                .object({
                  active: z.boolean().exactOptional(),
                  mode: z.string().exactOptional(),
                  edns: z.string().exactOptional(),
                })
                .exactOptional(),
              specialDomains: z
                .object({
                  mozillaCanary: z.boolean().exactOptional(),
                  iCloudPrivateRelay: z.boolean().exactOptional(),
                  designatedResolver: z.boolean().exactOptional(),
                })
                .exactOptional(),
              reply: z
                .object({
                  host: z
                    .object({
                      force4: z.boolean().exactOptional(),
                      force6: z.boolean().exactOptional(),
                      IPv4: z.string().exactOptional(),
                      IPv6: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  blocking: z
                    .object({
                      force4: z.boolean().exactOptional(),
                      force6: z.boolean().exactOptional(),
                      IPv4: z.string().exactOptional(),
                      IPv6: z.string().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
              rateLimit: z
                .object({ count: z.int().exactOptional(), interval: z.int().exactOptional() })
                .exactOptional(),
            })
            .exactOptional(),
          dhcp: z
            .object({
              active: z.boolean().exactOptional(),
              start: z.string().exactOptional(),
              end: z.string().exactOptional(),
              router: z.string().exactOptional(),
              netmask: z.string().exactOptional(),
              leaseTime: z.string().exactOptional(),
              ipv6: z.boolean().exactOptional(),
              rapidCommit: z.boolean().exactOptional(),
              multiDNS: z.boolean().exactOptional(),
              logging: z.boolean().exactOptional(),
              ignoreUnknownClients: z.boolean().exactOptional(),
              hosts: z.array(z.string()).exactOptional(),
            })
            .exactOptional(),
          ntp: z
            .object({
              ipv4: z
                .object({
                  active: z.boolean().exactOptional(),
                  address: z.string().exactOptional(),
                })
                .exactOptional(),
              ipv6: z
                .object({
                  active: z.boolean().exactOptional(),
                  address: z.string().exactOptional(),
                })
                .exactOptional(),
              sync: z
                .object({
                  active: z.boolean().exactOptional(),
                  server: z.string().exactOptional(),
                  interval: z.int().exactOptional(),
                  count: z.int().exactOptional(),
                  rtc: z
                    .object({
                      set: z.boolean().exactOptional(),
                      device: z.string().exactOptional(),
                      utc: z.boolean().exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          resolver: z
            .object({
              resolveIPv4: z.boolean().exactOptional(),
              resolveIPv6: z.boolean().exactOptional(),
              macNames: z.boolean().exactOptional(),
              networkNames: z.boolean().exactOptional(),
              refreshNames: z.string().exactOptional(),
            })
            .exactOptional(),
          database: z
            .object({
              DBimport: z.boolean().exactOptional(),
              maxDBdays: z.int().exactOptional(),
              DBinterval: z.int().exactOptional(),
              useWAL: z.boolean().exactOptional(),
              forceDisk: z.boolean().exactOptional(),
              network: z
                .object({
                  parseARPcache: z.boolean().exactOptional(),
                  expire: z.int().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          webserver: z
            .object({
              domain: z.string().exactOptional(),
              acl: z.string().exactOptional(),
              port: z.string().exactOptional(),
              threads: z.int().exactOptional(),
              headers: z.array(z.string()).exactOptional(),
              serve_all: z.boolean().exactOptional(),
              advancedOpts: z.array(z.string()).exactOptional(),
              session: z
                .object({ timeout: z.int().exactOptional(), restore: z.boolean().exactOptional() })
                .exactOptional(),
              tls: z
                .object({ cert: z.string().exactOptional(), validity: z.int().exactOptional() })
                .exactOptional(),
              paths: z
                .object({
                  webroot: z.string().exactOptional(),
                  webhome: z.string().exactOptional(),
                  prefix: z.string().exactOptional(),
                })
                .exactOptional(),
              interface: z
                .object({ boxed: z.boolean().exactOptional(), theme: z.string().exactOptional() })
                .exactOptional(),
              api: z
                .object({
                  max_sessions: z.int().exactOptional(),
                  prettyJSON: z.boolean().exactOptional(),
                  password: z
                    .string()
                    .meta({
                      description:
                        '*Note:* Special write-only property used to change the password via the API.\n',
                    })
                    .exactOptional(),
                  pwhash: z.string().exactOptional(),
                  totp_secret: z.string().exactOptional(),
                  app_pwhash: z.string().exactOptional(),
                  app_sudo: z.boolean().exactOptional(),
                  cli_pw: z.boolean().exactOptional(),
                  excludeClients: z.array(z.string()).exactOptional(),
                  excludeDomains: z.array(z.string()).exactOptional(),
                  maxHistory: z.int().exactOptional(),
                  maxClients: z.int().exactOptional(),
                  client_history_global_max: z.boolean().exactOptional(),
                  allow_destructive: z.boolean().exactOptional(),
                  temp: z
                    .object({ limit: z.number().exactOptional(), unit: z.string().exactOptional() })
                    .exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          files: z
            .object({
              pid: z.string().exactOptional(),
              database: z.string().exactOptional(),
              tmp_db: z.string().exactOptional(),
              gravity: z.string().exactOptional(),
              gravity_tmp: z.string().exactOptional(),
              macvendor: z.string().exactOptional(),
              pcap: z.string().exactOptional(),
              log: z
                .object({
                  ftl: z.string().exactOptional(),
                  dnsmasq: z.string().exactOptional(),
                  webserver: z.string().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          misc: z
            .object({
              nice: z.int().exactOptional(),
              delay_startup: z.int().exactOptional(),
              addr2line: z.boolean().exactOptional(),
              etc_dnsmasq_d: z.boolean().exactOptional(),
              privacylevel: z.int().exactOptional(),
              dnsmasq_lines: z.array(z.string()).exactOptional(),
              extraLogging: z.boolean().exactOptional(),
              readOnly: z.boolean().exactOptional(),
              normalizeCPU: z.boolean().exactOptional(),
              hide_dnsmasq_warn: z.boolean().exactOptional(),
              hide_connection_error: z.boolean().exactOptional(),
              check: z
                .object({
                  load: z.boolean().exactOptional(),
                  shmem: z.int().exactOptional(),
                  disk: z.int().exactOptional(),
                })
                .exactOptional(),
            })
            .exactOptional(),
          debug: z
            .object({
              database: z.boolean().exactOptional(),
              networking: z.boolean().exactOptional(),
              locks: z.boolean().exactOptional(),
              queries: z.boolean().exactOptional(),
              flags: z.boolean().exactOptional(),
              shmem: z.boolean().exactOptional(),
              gc: z.boolean().exactOptional(),
              arp: z.boolean().exactOptional(),
              regex: z.boolean().exactOptional(),
              api: z.boolean().exactOptional(),
              tls: z.boolean().exactOptional(),
              overtime: z.boolean().exactOptional(),
              status: z.boolean().exactOptional(),
              caps: z.boolean().exactOptional(),
              dnssec: z.boolean().exactOptional(),
              vectors: z.boolean().exactOptional(),
              resolver: z.boolean().exactOptional(),
              edns0: z.boolean().exactOptional(),
              clients: z.boolean().exactOptional(),
              aliasclients: z.boolean().exactOptional(),
              events: z.boolean().exactOptional(),
              helper: z.boolean().exactOptional(),
              config: z.boolean().exactOptional(),
              inotify: z.boolean().exactOptional(),
              webserver: z.boolean().exactOptional(),
              extra: z.boolean().exactOptional(),
              reserved: z.boolean().exactOptional(),
              ntp: z.boolean().exactOptional(),
              netlink: z.boolean().exactOptional(),
              timing: z.boolean().exactOptional(),
              performance: z.boolean().exactOptional(),
              all: z.boolean().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
  response: z.intersection(
    z.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getConfigPropertiesHandler = defineHandler({
  response: z.intersection(
    z.object({
      config: z
        .object({
          read_only: z
            .array(
              z.object({
                key: z
                  .string()
                  .meta({ description: 'The name of the read-only property' })
                  .exactOptional(),
                reason: z
                  .string()
                  .meta({
                    description: 'The reason why this property is read-only (machine-readable)',
                  })
                  .exactOptional(),
                description: z
                  .string()
                  .meta({ description: 'A human-readable description of the read-only reason' })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getConfigElementHandler = defineHandler({
  param: z.object({ element: z.string() }),
  response: z.intersection(
    z.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const putConfigElementValueHandler = defineHandler({
  param: z.object({ value: z.string() }),
})

export const deleteConfigElementValueHandler = defineHandler({})

export const getNetworkDevicesHandler = defineHandler({
  query: z.object({
    max_devices: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    max_addresses: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      devices: z
        .array(
          z.object({
            id: z
              .int()
              .meta({ description: 'Device network table ID', examples: [1] })
              .exactOptional(),
            hwaddr: z
              .string()
              .meta({ description: 'MAC address of this device', examples: ['00:11:22:33:44:55'] })
              .exactOptional(),
            interface: z
              .string()
              .meta({ description: 'Interface this device is connected to', examples: ['enp2s0'] })
              .exactOptional(),
            firstSeen: z
              .int()
              .meta({
                description: 'Unix timestamp when this device was first seen by your Pi-hole',
                examples: [1664623620],
              })
              .exactOptional(),
            lastQuery: z
              .int()
              .meta({
                description:
                  'Unix timestamp when your Pi-hole received the last query from this device',
                examples: [1664688620],
              })
              .exactOptional(),
            numQueries: z
              .int()
              .meta({
                description: 'Total number of queries your Pi-hole has received from this device',
                examples: [585462],
              })
              .exactOptional(),
            macVendor: z
              .string()
              .nullable()
              .meta({
                description: "Vendor name associated with the device's MAC address (if available)",
                examples: ['Digital Data Communications Asia Co.,Ltd'],
              })
              .exactOptional(),
            ips: z
              .array(
                z.object({
                  ip: z
                    .string()
                    .meta({
                      description: 'Associated IP address (can be IPv4 or IPv6)',
                      examples: ['192.168.1.51'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Associated hostname (can be null)',
                      examples: ['ubuntu-server'],
                    })
                    .exactOptional(),
                  lastSeen: z
                    .int()
                    .meta({
                      description:
                        'Unix timestamp when your Pi-hole has seen this address the last time',
                      examples: [1664688620],
                    })
                    .exactOptional(),
                  nameUpdated: z
                    .int()
                    .meta({
                      description: 'Unix timestamp when device updated its hostname the last time',
                      examples: [1664688620],
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          }),
        )
        .meta({ description: 'Array of devices' })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const deleteNetworkDevicesDeviceIdHandler = defineHandler({
  param: z.object({
    device_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getNetworkGatewayHandler = defineHandler({
  response: z.intersection(
    z.object({
      gateway: z
        .array(
          z.object({
            family: z.string().meta({ description: 'Address family' }).exactOptional(),
            interface: z
              .string()
              .nullable()
              .meta({
                description:
                  'Interface name (`null` for a multipath default route without a single outgoing interface)',
              })
              .exactOptional(),
            address: z
              .string()
              .nullable()
              .meta({
                description:
                  'Gateway address (`null` if the default route has no gateway address, e.g. a route via a point-to-point interface)',
              })
              .exactOptional(),
            local: z
              .array(z.string())
              .meta({ description: 'Local interface addresses' })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            [
              {
                family: 'inet',
                interface: 'eth0',
                address: '192.168.0.1',
                local: ['192.168.0.22'],
              },
              {
                family: 'inet6',
                interface: 'eth0',
                address: 'fe80::3587:2fff:f11a:1',
                local: ['fe80::3587:2fff:f11a:4321'],
              },
            ],
          ],
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getNetworkRoutesHandler = defineHandler({
  query: z.object({ detailed: z.stringbool().exactOptional() }),
  response: z.intersection(
    z.object({
      routes: z
        .array(
          z.object({
            gateway: z.string().meta({ description: 'Gateway address' }).exactOptional(),
            family: z
              .enum(['inet', 'inet6', 'link', 'mpls', 'bridge', '???'])
              .meta({ description: 'Address family' })
              .exactOptional(),
            table: z
              .int()
              .meta({
                description:
                  'Routing table ID (0 = unspecified, 253 = default, 254 = local, 255 = local, other = user-defined)',
              })
              .exactOptional(),
            protocol: z.string().meta({ description: 'Routing protocol' }).exactOptional(),
            scope: z.string().meta({ description: 'Routing scope' }).exactOptional(),
            type: z.string().meta({ description: 'Routing type' }).exactOptional(),
            flags: z
              .array(z.string())
              .meta({ description: 'Array of route flags' })
              .exactOptional(),
            oif: z.string().meta({ description: 'Outgoing interface' }).exactOptional(),
            iif: z.string().meta({ description: 'Incoming interface' }).exactOptional(),
            dst: z
              .string()
              .meta({ description: 'Destination address (or "default" for the default route)' })
              .exactOptional(),
            src: z.string().meta({ description: 'Source address' }).exactOptional(),
            prefsrc: z.string().meta({ description: 'Preferred source address' }).exactOptional(),
            priority: z.int().meta({ description: 'Route priority' }).exactOptional(),
            pref: z.int().meta({ description: 'Route preference' }).exactOptional(),
          }),
        )
        .meta({
          description: 'Array of routes',
          examples: [
            [
              {
                family: 'inet',
                table: 254,
                protocol: 'static',
                scope: 'universe',
                type: 'unicast',
                flags: [],
                gateway: '192.168.0.1',
                oif: 'eth0',
              },
              {
                family: 'inet',
                table: 254,
                protocol: 'boot',
                scope: 'link',
                type: 'unicast',
                flags: [],
                dst: '10.1.0.0',
                oif: 'wg0',
              },
              {
                family: 'inet',
                table: 255,
                protocol: 'kernel',
                scope: 'host',
                type: 'local',
                flags: [],
                dst: '127.0.0.1',
                prefsrc: '127.0.0.1',
                oif: 'lo',
              },
              {
                family: 'inet6',
                table: 255,
                protocol: 'kernel',
                scope: 'universe',
                type: 'local',
                flags: [],
                dst: '::1',
                priority: 0,
                oif: 'eth0',
              },
              {
                family: 'inet6',
                table: 254,
                protocol: 'static',
                scope: 'universe',
                type: 'unicast',
                flags: [],
                gateway: 'fe80::3587:2fff:f11a:4321',
                oif: 'eth0',
              },
              {
                family: 'inet6',
                table: 255,
                protocol: 'kernel',
                scope: 'universe',
                type: 'multicast',
                flags: [],
                dst: 'fd00:4711::',
                priority: 5,
                oif: 'wg0',
              },
            ],
          ],
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getNetworkInterfacesHandler = defineHandler({
  response: z.intersection(
    z.object({
      interfaces: z
        .array(
          z.object({
            name: z.string().meta({ description: 'Interface name' }).exactOptional(),
            speed: z
              .int()
              .nullable()
              .meta({ description: 'Speed of the interface in Mbit/s (`null` if not applicable)' })
              .exactOptional(),
            carrier: z
              .boolean()
              .meta({ description: 'Whether the interface is connected' })
              .exactOptional(),
            type: z.string().meta({ description: 'Type of the interface' }).exactOptional(),
            flags: z
              .array(z.string())
              .meta({ description: 'Array of address flags' })
              .exactOptional(),
            state: z.string().meta({ description: 'State of the interface' }).exactOptional(),
            proto_down: z
              .boolean()
              .meta({ description: 'Whether the interface is administratively down' })
              .exactOptional(),
            address: z.string().meta({ description: 'Interface hardware address' }).exactOptional(),
            broadcast: z
              .string()
              .meta({ description: 'Interface broadcast address' })
              .exactOptional(),
            perm_address: z
              .string()
              .meta({ description: 'Interface permanent hardware address' })
              .exactOptional(),
            stats: z
              .object({
                rx_bytes: z
                  .object({
                    value: z
                      .number()
                      .meta({ description: 'Number of received bytes' })
                      .exactOptional(),
                    unit: z
                      .string()
                      .meta({ description: 'Unit of the received bytes' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Interface received bytes' })
                  .exactOptional(),
                tx_bytes: z
                  .object({
                    value: z
                      .number()
                      .meta({ description: 'Number of transmitted bytes' })
                      .exactOptional(),
                    unit: z
                      .string()
                      .meta({ description: 'Unit of the transmitted bytes' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Interface transmitted bytes' })
                  .exactOptional(),
              })
              .exactOptional(),
            addresses: z
              .array(
                z.object({
                  address: z.string().meta({ description: 'Interface address' }).exactOptional(),
                  address_type: z
                    .string()
                    .meta({ description: 'Type of the interface address' })
                    .exactOptional(),
                  broadcast: z
                    .string()
                    .meta({ description: 'Interface broadcast address' })
                    .exactOptional(),
                  broadcast_type: z
                    .string()
                    .meta({ description: 'Type of the broadcast address' })
                    .exactOptional(),
                  local: z.string().meta({ description: 'Local address' }).exactOptional(),
                  local_type: z
                    .string()
                    .meta({ description: 'Type of the local address' })
                    .exactOptional(),
                  label: z.string().meta({ description: 'Interface label' }).exactOptional(),
                  family: z
                    .enum(['inet', 'inet6', 'link', 'mpls', 'bridge', '???'])
                    .meta({ description: 'Address family' })
                    .exactOptional(),
                  flags: z
                    .array(z.string())
                    .meta({ description: 'Array of address flags' })
                    .exactOptional(),
                  prefixlen: z
                    .int()
                    .meta({ description: 'Prefix length of the interface address' })
                    .exactOptional(),
                  scope: z.string().meta({ description: 'Address scope' }).exactOptional(),
                  prefered: z
                    .int()
                    .meta({
                      description: 'Preferred lifetime of the address (`4294967295` = forever)',
                    })
                    .exactOptional(),
                  valid: z
                    .int()
                    .meta({ description: 'Valid lifetime of the address (`4294967295` = forever)' })
                    .exactOptional(),
                  cstamp: z
                    .number()
                    .meta({ description: 'Creation timestamp of the address' })
                    .exactOptional(),
                  tstamp: z
                    .number()
                    .meta({ description: 'Updated timestamp of the address' })
                    .exactOptional(),
                }),
              )
              .nullable()
              .meta({ description: 'Array of associated IPv addresses' })
              .exactOptional(),
          }),
        )
        .meta({
          description: 'Interface information',
          examples: [
            [
              {
                name: 'lo',
                speed: null,
                type: 'loopback',
                flags: ['up', 'loopback', 'running', 'lower_up'],
                state: 'unknown',
                carrier: true,
                address: '00:00:00:00:00:00',
                broadcast: '00:00:00:00:00:00',
                stats: {
                  rx_bytes: { value: 81.6571641, unit: 'MB' },
                  tx_bytes: { value: 648.818, unit: 'MB' },
                },
                addresses: [
                  {
                    address: '127.0.0.1',
                    address_type: 'loopback',
                    local: '127.0.0.1',
                    local_type: 'loopback',
                    family: 'inet',
                    scope: 'host',
                    flags: ['permanent'],
                    prefixlen: 8,
                    label: 'lo',
                    prefered: 4294967295,
                    valid: 4294967295,
                    cstamp: 1720989931,
                    tstamp: 1720989931,
                  },
                  {
                    address: '::1',
                    address_type: 'loopback',
                    local: '::1',
                    local_type: 'loopback',
                    family: 'inet6',
                    scope: 'host',
                    flags: ['permanent'],
                    prefixlen: 128,
                    label: 'lo',
                    prefered: 4294967295,
                    valid: 4294967295,
                    cstamp: 1720989931.1,
                    tstamp: 1720989931.1,
                  },
                ],
              },
              {
                name: 'eth0',
                speed: 1000,
                type: 'ether',
                flags: ['up', 'broadcast', 'running', 'multicast', 'lower_up'],
                state: 'up',
                carrier: true,
                address: '00:11:22:33:44:55',
                broadcast: 'ff:ff:ff:ff:ff:ff',
                perm_address: '00:11:22:33:44:55',
                stats: {
                  rx_bytes: { value: 15.5585, unit: 'GB' },
                  tx_bytes: { value: 1.55858, unit: 'GB' },
                },
                addresses: [
                  {
                    address: '192.168.0.123',
                    address_type: 'private',
                    local: '192.168.0.123',
                    local_type: 'private',
                    family: 'inet',
                    scope: 'universe',
                    flags: ['permanent'],
                    prefixlen: 24,
                    label: 'eth0',
                    prefered: 4294967295,
                    valid: 4294967295,
                    cstamp: 1720989931.1,
                    tstamp: 1720989931.1,
                  },
                  {
                    address: '2001:db8::1234:5678:9abc:def0',
                    address_type: 'global (GUA)',
                    family: 'inet6',
                    scope: 'universe',
                    flags: [],
                    prefixlen: 64,
                    label: 'eth0',
                    prefered: 3461,
                    valid: 7061,
                    cstamp: 2789057.25,
                    tstamp: 2789057.25,
                  },
                  {
                    address: 'fd29:db8::1234:5678:9abc:def0',
                    address_type: 'site-local (ULA)',
                    family: 'inet6',
                    scope: 'universe',
                    flags: [],
                    prefixlen: 64,
                    label: 'eth0',
                    prefered: 3461,
                    valid: 7061,
                    cstamp: 1720989931.1,
                    tstamp: 1720989931.1,
                  },
                  {
                    address: 'fe80::1234:5678:9abc:def0',
                    address_type: 'link-local (LL)',
                    family: 'inet6',
                    scope: 'link',
                    flags: ['permanent'],
                    prefixlen: 64,
                    label: 'eth0',
                    prefered: 4294967295,
                    valid: 4294967295,
                    cstamp: 1720989931.1,
                    tstamp: 1720989931.1,
                  },
                ],
              },
              {
                name: 'wg0',
                speed: null,
                type: 'none',
                flags: ['up', 'pointopoint', 'running', 'noarp', 'lower_up'],
                state: 'unknown',
                carrier: true,
                stats: {
                  rx_bytes: { value: 458.44598, unit: 'MB' },
                  tx_bytes: { value: 5.5895, unit: 'MB' },
                },
                addresses: [
                  {
                    address: '10.1.0.1',
                    address_type: 'private',
                    local: '10.1.0.1',
                    local_type: 'private',
                    family: 'inet',
                    scope: 'universe',
                    flags: ['permanent'],
                    prefixlen: 24,
                    label: 'wg0',
                    prefered: 4294967295,
                    valid: 4294967295,
                    cstamp: 1720989931.1,
                    tstamp: 1720989931.1,
                  },
                  {
                    address: 'fd00:4711::1',
                    address_type: 'site-local (ULA)',
                    family: 'inet6',
                    scope: 'global',
                    flags: ['permanent'],
                    prefixlen: 64,
                    label: 'wg0',
                    prefered: 4294967295,
                    valid: 4294967295,
                    cstamp: 1720989931.1,
                    tstamp: 1720989931.1,
                  },
                ],
              },
            ],
          ],
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getTeleporterHandler = defineHandler({})

export const postTeleporterHandler = defineHandler({
  form: z.object({
    file: z.file().exactOptional(),
    import: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .object({
            config: z
              .stringbool()
              .meta({ description: 'Import Pi-hole configuration', examples: [true] })
              .exactOptional(),
            dhcp_leases: z
              .stringbool()
              .meta({ description: 'Import Pi-hole DHCP leases', examples: [true] })
              .exactOptional(),
            gravity: z
              .object({
                group: z
                  .stringbool()
                  .meta({ description: "Import Pi-hole's groups table", examples: [true] })
                  .exactOptional(),
                adlist: z
                  .stringbool()
                  .meta({ description: "Import Pi-hole's adlist table", examples: [true] })
                  .exactOptional(),
                adlist_by_group: z
                  .stringbool()
                  .meta({
                    description: "Import Pi-hole's table relating adlist entries to groups",
                    examples: [true],
                  })
                  .exactOptional(),
                domainlist: z
                  .stringbool()
                  .meta({ description: "Import Pi-hole's domainlist table", examples: [true] })
                  .exactOptional(),
                domainlist_by_group: z
                  .stringbool()
                  .meta({
                    description: "Import Pi-hole's table relating domainlist entries to groups",
                    examples: [true],
                  })
                  .exactOptional(),
                client: z
                  .stringbool()
                  .meta({ description: "Import Pi-hole's client table", examples: [true] })
                  .exactOptional(),
                client_by_group: z
                  .stringbool()
                  .meta({
                    description: "Import Pi-hole's table relating client entries to groups",
                    examples: [true],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'A JSON object of files to import. If omitted, all files will be imported.',
          }),
      )
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      files: z
        .array(z.string())
        .meta({ description: 'Files (and gravity tables) imported from the archive' })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postActionGravityHandler = defineHandler({
  query: z.object({
    color: z
      .stringbool()
      .default(false)
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postActionRestartdnsHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postActionFlushLogsHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postActionFlushArpHandler = defineHandler({
  response: z.intersection(
    z.object({
      status: z
        .string()
        .meta({ description: 'Key indicating the status of the request', examples: ['success'] })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const postActionFlushNetworkHandler = defineHandler({
  response: z.intersection(
    z.lazy(() => Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getDhcpLeasesHandler = defineHandler({
  response: z.intersection(
    z.object({
      leases: z
        .array(
          z.object({
            expires: z
              .int()
              .meta({
                description: 'Expiration time (0 = infinite lease, never expires)',
                examples: [1675671991],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Hostname', examples: ['raspberrypi'] })
              .exactOptional(),
            hwaddr: z
              .string()
              .meta({ description: 'Hardware (MAC) address', examples: ['00:00:00:00:00:00'] })
              .exactOptional(),
            ip: z
              .string()
              .meta({ description: 'IP address', examples: ['192.168.2.111'] })
              .exactOptional(),
            clientid: z
              .string()
              .meta({ description: 'Client ID', examples: ['00:00:00:00:00:00'] })
              .exactOptional(),
          }),
        )
        .meta({ description: 'DHCP leases' })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const deleteDhcpLeasesIpHandler = defineHandler({ param: z.object({ ip: z.string() }) })

export const getSearchDomainHandler = defineHandler({
  param: z.object({
    domain: z
      .string()
      .default('')
      .meta({ examples: ['doubleclick.net'] }),
  }),
  query: z.object({
    partial: z
      .stringbool()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
    N: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .meta({ examples: [20] })
      .exactOptional(),
    debug: z
      .stringbool()
      .default(false)
      .meta({ examples: [false] })
      .exactOptional(),
  }),
  response: z.intersection(
    z.object({
      search: z
        .object({
          domains: z
            .array(
              z.object({
                domain: z
                  .string()
                  .meta({ examples: ['blockeddomain.com'] })
                  .exactOptional(),
                comment: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Optional comment',
                    examples: ['I needed to block this because of XYZ'],
                  })
                  .exactOptional(),
                enabled: z
                  .boolean()
                  .meta({ description: 'Whether this entry is enabled', examples: [true] })
                  .exactOptional(),
                type: z
                  .enum(['allow', 'deny'])
                  .meta({ description: 'String specifying domain type', examples: ['allow'] })
                  .exactOptional(),
                kind: z
                  .enum(['exact', 'regex'])
                  .meta({ description: 'String specifying domain kind', examples: ['exact'] })
                  .exactOptional(),
                id: z
                  .int()
                  .meta({ description: 'Database ID', examples: [7] })
                  .exactOptional(),
                date_added: z
                  .int()
                  .meta({ description: 'Unix timestamp of addition', examples: [1664624500] })
                  .exactOptional(),
                date_modified: z
                  .int()
                  .meta({
                    description: 'Unix timestamp of last modification',
                    examples: [1664624500],
                  })
                  .exactOptional(),
                groups: z
                  .array(z.int())
                  .meta({
                    description: 'Array of IDs corresponding to associated groups',
                    examples: [[0, 1, 2]],
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          gravity: z
            .array(
              z.object({
                domain: z
                  .string()
                  .meta({ examples: ['doubleclick.net'] })
                  .exactOptional(),
                address: z
                  .string()
                  .meta({
                    description: 'Address of the list this domain was found on',
                    examples: ['https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts'],
                  })
                  .exactOptional(),
                comment: z
                  .string()
                  .nullable()
                  .meta({
                    description: 'Optional comment of the list',
                    examples: ['I needed to block this because of XYZ'],
                  })
                  .exactOptional(),
                enabled: z
                  .boolean()
                  .meta({ description: 'Whether this list is enabled', examples: [true] })
                  .exactOptional(),
                id: z
                  .int()
                  .meta({ description: 'Database ID of the associated list', examples: [0] })
                  .exactOptional(),
                type: z
                  .enum(['allow', 'block'])
                  .meta({ description: 'String specifying list type' })
                  .exactOptional(),
                date_added: z
                  .int()
                  .meta({ description: 'Unix timestamp of list addition', examples: [1664624500] })
                  .exactOptional(),
                date_modified: z
                  .int()
                  .meta({
                    description: 'Unix timestamp of last list modification',
                    examples: [1664624500],
                  })
                  .exactOptional(),
                date_updated: z
                  .int()
                  .meta({
                    description: 'Unix timestamp of last local update of this list',
                    examples: [1664624500],
                  })
                  .exactOptional(),
                number: z
                  .int()
                  .meta({ description: 'Number of entries in the list', examples: [7] })
                  .exactOptional(),
                invalid_domains: z
                  .int()
                  .meta({ description: 'Number of invalid domains in the list', examples: [0] })
                  .exactOptional(),
                abp_entries: z
                  .int()
                  .meta({ description: 'Number of ABP entries in the list', examples: [0] })
                  .exactOptional(),
                status: z
                  .int()
                  .meta({ description: 'Status of the list', examples: [1] })
                  .exactOptional(),
                groups: z
                  .array(z.int())
                  .meta({
                    description: 'Array of IDs corresponding to associated groups',
                    examples: [[0, 1, 2]],
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          parameters: z
            .object({
              partial: z
                .boolean()
                .meta({
                  description:
                    'Whether partial matching was requested. Note that partial matching may not find complex regex entries.',
                  examples: [false],
                })
                .exactOptional(),
              N: z
                .int()
                .meta({
                  description: 'Maximum number of results to be returned (per type)',
                  examples: [20],
                })
                .exactOptional(),
              domain: z
                .string()
                .meta({
                  description: '(Part of) domain to be searched for',
                  examples: ['doubleclick.net'],
                })
                .exactOptional(),
              debug: z
                .boolean()
                .meta({ description: 'Whether debug information was requested', examples: [false] })
                .exactOptional(),
            })
            .exactOptional(),
          results: z
            .object({
              domains: z
                .object({
                  exact: z
                    .int()
                    .meta({ description: 'Number of exactly matching domains', examples: [1] })
                    .exactOptional(),
                  regex: z
                    .int()
                    .meta({ description: 'Number of regex matching domains', examples: [2] })
                    .exactOptional(),
                })
                .exactOptional(),
              gravity: z
                .object({
                  allow: z
                    .int()
                    .meta({ description: 'Number of allow matches (antigravity)', examples: [0] })
                    .exactOptional(),
                  block: z
                    .int()
                    .meta({ description: 'Number of block matches (gravity)', examples: [1] })
                    .exactOptional(),
                })
                .exactOptional(),
              total: z
                .int()
                .meta({ description: 'Total number of matches', examples: [4] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})

export const getDocsHandler = defineHandler({})

export const getPaddHandler = defineHandler({
  query: z.object({ full: z.stringbool().exactOptional() }),
  response: z.intersection(
    z.intersection(
      z.intersection(
        z.object({
          recent_blocked: z
            .string()
            .nullable()
            .meta({ description: 'Most recent blocked domain', examples: ['bad.example.com'] })
            .exactOptional(),
          top_domain: z
            .string()
            .nullable()
            .meta({ description: 'Most requested domain', examples: ['good.example.com'] })
            .exactOptional(),
          top_blocked: z
            .string()
            .nullable()
            .meta({ description: 'Most blocked domain', examples: ['bad.example.com'] })
            .exactOptional(),
          top_client: z
            .string()
            .nullable()
            .meta({ description: 'Most active client', examples: ['localhost'] })
            .exactOptional(),
          active_clients: z
            .int()
            .meta({ description: 'Number of active clients', examples: [22] })
            .exactOptional(),
          gravity_size: z
            .int()
            .meta({ description: 'Gravity list size', examples: [225382] })
            .exactOptional(),
          blocking: z
            .string()
            .meta({ description: 'Blocking status', examples: ['enabled'] })
            .exactOptional(),
          queries: z
            .object({
              total: z
                .int()
                .meta({
                  description: 'Total number of queries within the last 24 hours',
                  examples: [92258],
                })
                .exactOptional(),
              blocked: z
                .int()
                .meta({ description: 'Number of blocked queries', examples: [4784] })
                .exactOptional(),
              percent_blocked: z
                .number()
                .meta({ description: 'Percentage of blocked queries', examples: [5.18] })
                .exactOptional(),
              query_frequency: z
                .number()
                .meta({ description: 'Average number of queries per second', examples: [1.1] })
                .exactOptional(),
            })
            .exactOptional(),
          cache: z
            .object({
              size: z
                .int()
                .meta({ description: 'Total cache size', examples: [10000] })
                .exactOptional(),
              inserted: z
                .int()
                .meta({ description: 'Number of inserted cache entries', examples: [233] })
                .exactOptional(),
              evicted: z
                .int()
                .meta({ description: 'Number of evicted cache entries', examples: [0] })
                .exactOptional(),
            })
            .exactOptional(),
          iface: z
            .object({
              v4: z
                .object({
                  addr: z
                    .string()
                    .nullable()
                    .meta({ description: 'Primary address', examples: ['192.168.2.11'] })
                    .exactOptional(),
                  rx_bytes: z
                    .object({
                      value: z
                        .number()
                        .meta({ examples: [76.46] })
                        .exactOptional(),
                      unit: z
                        .string()
                        .meta({ examples: ['G'] })
                        .exactOptional(),
                    })
                    .meta({ description: 'Received bytes' })
                    .exactOptional(),
                  tx_bytes: z
                    .object({
                      value: z
                        .number()
                        .meta({ examples: [68.58] })
                        .exactOptional(),
                      unit: z
                        .string()
                        .meta({ examples: ['G'] })
                        .exactOptional(),
                    })
                    .meta({ description: 'Transmitted bytes' })
                    .exactOptional(),
                  num_addrs: z
                    .int()
                    .meta({ description: 'Number of addresses on the interface', examples: [1] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Interface name', examples: ['eth0'] })
                    .exactOptional(),
                  gw_addr: z
                    .string()
                    .nullable()
                    .meta({ description: 'Gateway address', examples: ['192.168.2.1'] })
                    .exactOptional(),
                })
                .meta({ description: 'IPv4 interface' })
                .exactOptional(),
              v6: z
                .object({
                  addr: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Primary address',
                      examples: ['fe80::b0e4:1b1e:7b7d:5855'],
                    })
                    .exactOptional(),
                  num_addrs: z
                    .int()
                    .meta({ description: 'Number of addresses on the interface', examples: [3] })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'Interface name', examples: ['eth0'] })
                    .exactOptional(),
                  gw_addr: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Gateway address',
                      examples: ['fe80::b0e4:1b1e:7b7d:1b1e'],
                    })
                    .exactOptional(),
                })
                .meta({ description: 'IPv6 interface' })
                .exactOptional(),
            })
            .meta({ description: 'Default interfaces' })
            .exactOptional(),
          node_name: z
            .string()
            .meta({ description: "Pi-hole host's name", examples: ['pihole'] })
            .exactOptional(),
          host_model: z
            .string()
            .nullable()
            .meta({ description: 'Host model', examples: ['Raspberry Pi 3 Model B Plus Rev 1.3'] })
            .exactOptional(),
          config: z
            .object({
              dhcp_active: z
                .boolean()
                .meta({ description: 'DHCP server status', examples: [true] })
                .exactOptional(),
              dhcp_start: z
                .string()
                .meta({ description: 'DHCP start address', examples: ['192.168.0.1'] })
                .exactOptional(),
              dhcp_end: z
                .string()
                .meta({ description: 'DHCP end address', examples: ['192.168.0.254'] })
                .exactOptional(),
              dhcp_ipv6: z
                .boolean()
                .meta({ description: 'DHCPv6 server status', examples: [false] })
                .exactOptional(),
              dns_domain: z
                .string()
                .meta({ description: 'DNS domain', examples: ['lan'] })
                .exactOptional(),
              dns_port: z
                .int()
                .meta({ description: 'DNS port', examples: [53] })
                .exactOptional(),
              dns_num_upstreams: z
                .int()
                .meta({ description: 'Number of upstream DNS servers', examples: [1] })
                .exactOptional(),
              dns_dnssec: z
                .boolean()
                .meta({ description: 'DNSSEC status', examples: [true] })
                .exactOptional(),
              dns_revServer_active: z
                .boolean()
                .meta({ description: 'Reverse DNS server status', examples: [false] })
                .exactOptional(),
              privacy_level: z
                .int()
                .meta({ description: 'Privacy level', examples: [0] })
                .exactOptional(),
            })
            .meta({ description: 'Pi-hole configuration (excerpt)' })
            .exactOptional(),
          '%cpu': z
            .number()
            .meta({ description: 'CPU usage', examples: [0] })
            .exactOptional(),
          '%mem': z
            .number()
            .meta({ description: 'Memory usage', examples: [1.5] })
            .exactOptional(),
          pid: z
            .int()
            .meta({ description: "FTL's process ID", examples: [1639] })
            .exactOptional(),
          sensors: z
            .object({
              cpu_temp: z
                .number()
                .nullable()
                .meta({ description: 'CPU temperature', examples: [45] })
                .exactOptional(),
              hot_limit: z
                .number()
                .meta({ description: 'Temperature limit', examples: [80] })
                .exactOptional(),
              unit: z
                .string()
                .meta({ description: 'Temperature unit', examples: ['C'] })
                .exactOptional(),
            })
            .exactOptional(),
        }),
        z.object({
          system: z
            .object({
              uptime: z
                .int()
                .meta({
                  description: 'How long the system has been running (seconds)',
                  examples: [67906],
                })
                .exactOptional(),
              memory: z
                .object({
                  ram: z
                    .object({
                      total: z
                        .int()
                        .meta({ description: 'Total RAM', examples: [10317877] })
                        .exactOptional(),
                      free: z
                        .int()
                        .meta({ description: 'Total free RAM', examples: [308736] })
                        .exactOptional(),
                      used: z
                        .int()
                        .meta({ description: 'Used RAM', examples: [8920416] })
                        .exactOptional(),
                      available: z
                        .int()
                        .meta({ description: 'Total available RAM', examples: [972304] })
                        .exactOptional(),
                      '%used': z
                        .number()
                        .meta({ description: 'Used RAM in percent', examples: [26.854] })
                        .exactOptional(),
                    })
                    .meta({ description: 'RAM' })
                    .exactOptional(),
                  swap: z
                    .object({
                      total: z
                        .int()
                        .meta({ description: 'Total swap', examples: [10317877] })
                        .exactOptional(),
                      used: z
                        .int()
                        .meta({ description: 'Used swap', examples: [8920416] })
                        .exactOptional(),
                      free: z
                        .int()
                        .meta({ description: 'Total free swap memory', examples: [308736] })
                        .exactOptional(),
                      '%used': z
                        .number()
                        .meta({ description: 'Used swap in percent', examples: [1.67] })
                        .exactOptional(),
                    })
                    .meta({ description: 'swap memory' })
                    .exactOptional(),
                })
                .meta({ description: 'Memory info given in kilobytes' })
                .exactOptional(),
              procs: z
                .int()
                .meta({ description: 'Number of current processes', examples: [1452] })
                .exactOptional(),
              cpu: z
                .object({
                  nprocs: z
                    .int()
                    .meta({ description: 'Number of available processors', examples: [8] })
                    .exactOptional(),
                  '%cpu': z
                    .number()
                    .meta({
                      description:
                        'Total CPU usage in percent (may be higher than 100% on multi-core systems and negative if the value cannot be computed)',
                      examples: [0],
                    })
                    .exactOptional(),
                  load: z
                    .object({
                      raw: z
                        .array(z.number())
                        .meta({ description: 'raw values', examples: [[0.58, 0.65, 0.67]] })
                        .exactOptional(),
                      percent: z
                        .array(z.number())
                        .meta({ description: 'raw values', examples: [[7.25, 8.125, 8.375]] })
                        .exactOptional(),
                    })
                    .meta({ description: '1, 5, and 15 minute load averages' })
                    .exactOptional(),
                })
                .meta({ description: 'CPU info' })
                .exactOptional(),
              ftl: z
                .object({
                  '%mem': z
                    .number()
                    .meta({
                      description: 'Percentage of total RAM memory used by FTL',
                      examples: [0.1],
                    })
                    .exactOptional(),
                  '%cpu': z
                    .number()
                    .meta({ description: 'Percentage of total CPU used by FTL', examples: [1.2] })
                    .exactOptional(),
                })
                .meta({ description: 'FTL process info' })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
      z.object({
        version: z
          .object({
            core: z
              .object({
                local: z
                  .object({
                    branch: z
                      .string()
                      .nullable()
                      .meta({ description: 'Local Pi-hole Core branch', examples: ['development'] })
                      .exactOptional(),
                    version: z
                      .string()
                      .nullable()
                      .meta({ description: 'Local Pi-hole Core version', examples: ['v6.1'] })
                      .exactOptional(),
                    hash: z
                      .string()
                      .nullable()
                      .meta({ description: 'Local Pi-hole Core hash', examples: ['955e36a9'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                remote: z
                  .object({
                    version: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Remote (Github) Pi-hole Core version (null if on custom branch)',
                        examples: ['v6.1'],
                      })
                      .exactOptional(),
                    hash: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'Remote (Github) Pi-hole Core hash',
                        examples: ['955e36a9'],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            web: z
              .object({
                local: z
                  .object({
                    branch: z
                      .string()
                      .nullable()
                      .meta({ description: 'Local Pi-hole Web branch', examples: ['devel'] })
                      .exactOptional(),
                    version: z
                      .string()
                      .nullable()
                      .meta({ description: 'Local Pi-hole Web version', examples: ['v6.1'] })
                      .exactOptional(),
                    hash: z
                      .string()
                      .nullable()
                      .meta({ description: 'Local Pi-hole Web hash', examples: ['f69f7e88'] })
                      .exactOptional(),
                  })
                  .exactOptional(),
                remote: z
                  .object({
                    version: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Remote (Github) Pi-hole Web version (null if on custom branch)',
                        examples: ['v6.1'],
                      })
                      .exactOptional(),
                    hash: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'Remote (Github) Pi-hole Web hash',
                        examples: ['f69f7e88'],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            ftl: z
              .object({
                local: z
                  .object({
                    branch: z
                      .string()
                      .nullable()
                      .meta({ description: 'Local Pi-hole FTL branch', examples: ['development'] })
                      .exactOptional(),
                    version: z
                      .string()
                      .nullable()
                      .meta({ description: 'Local Pi-hole FTL version', examples: ['v6.1'] })
                      .exactOptional(),
                    hash: z
                      .string()
                      .nullable()
                      .meta({ description: 'Local Pi-hole FTL hash', examples: ['64441ed6-dirty'] })
                      .exactOptional(),
                    date: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'Build time of your local Pi-hole FTL',
                        examples: ['2023-01-09 20:25:24 +0100'],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
                remote: z
                  .object({
                    version: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Remote (Github) Pi-hole FTL version (null if on custom branch)',
                        examples: ['v6.1'],
                      })
                      .exactOptional(),
                    hash: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'Remote (Github) Pi-hole FTL hash',
                        examples: ['64441ed6'],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
            docker: z
              .object({
                local: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Local Pi-hole Docker image version (`null` if not running in Docker)',
                    examples: ['v6.1'],
                  })
                  .exactOptional(),
                remote: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Remote (Docker Hub) Pi-hole Docker image version (`null` if not running in Docker)',
                    examples: ['v6.1'],
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ),
})
