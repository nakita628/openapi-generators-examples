import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const QuerySidSecurityScheme = { type: 'apiKey', in: 'query', name: 'sid' }
export const CookieSidSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'sid' }
export const HeaderSidSecurityScheme = { type: 'apiKey', in: 'header', name: 'sid' }
export const XHeaderSidSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-FTL-SID' }
export const QueryPasswordSecurityScheme = { type: 'apiKey', in: 'query', name: 'password' }

export const getAuthHandler = defineHandler({
  response: v.intersect([
    v.object({
      session: v.pipe(
        v.object({
          valid: v.pipe(
            v.boolean(),
            v.description('Valid session indicator (client is authenticated)'),
          ),
          totp: v.pipe(v.boolean(), v.description('Whether 2FA (TOTP) is enabled on this Pi-hole')),
          sid: v.pipe(v.nullable(v.string()), v.description('Session ID')),
          csrf: v.optional(v.pipe(v.nullable(v.string()), v.description('CSRF token'))),
          validity: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Remaining lifetime of this session unless refreshed (seconds)'),
          ),
          message: v.pipe(
            v.nullable(v.string()),
            v.description('Human-readable message describing the session status'),
          ),
        }),
        v.description('Session object'),
      ),
    }),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postAuthHandler = defineHandler({
  json: v.pipe(
    v.partial(
      v.object({
        password: v.pipe(
          v.string(),
          v.description('Password to be used for login'),
          v.metadata({ examples: ['abcdef'] }),
        ),
        totp: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Time-based one-time password (TOTP) token, required when 2FA is enabled'),
          v.metadata({ examples: [123456] }),
        ),
      }),
    ),
    v.description('Password to be sent to the API'),
  ),
  response: v.intersect([
    v.lazy(() => Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const deleteAuthHandler = defineHandler({})

export const deleteAuthSessionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getAuthSessionsHandler = defineHandler({
  response: v.intersect([
    v.pipe(
      v.partial(
        v.object({
          sessions: v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    id: v.pipe(v.number(), v.description('Session ID')),
                    current_session: v.pipe(
                      v.boolean(),
                      v.description('Indicator if this is the current session'),
                    ),
                    valid: v.pipe(
                      v.boolean(),
                      v.description(
                        'Valid session indicator (existing sessions may be invalid due to timeout)',
                      ),
                    ),
                    tls: v.pipe(
                      v.partial(
                        v.object({
                          login: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicator if TLS (end-to-end encryption) has been used during login for this session',
                            ),
                          ),
                          mixed: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicator if TLS (end-to-end encryption) is used only partially for this session',
                            ),
                          ),
                        }),
                      ),
                      v.description('TLS (end-to-end encryption) information'),
                    ),
                    app: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicator if this session was initiated using an application password',
                      ),
                    ),
                    cli: v.pipe(
                      v.boolean(),
                      v.description(
                        'Indicator if this session was initiated using the command-line interface (CLI)',
                      ),
                    ),
                    login_at: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Timestamp of login (seconds since epoch)'),
                    ),
                    last_active: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Timestamp of last activity (seconds since epoch)'),
                    ),
                    valid_until: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Timestamp of session expiration (seconds since epoch)'),
                    ),
                    remote_addr: v.pipe(v.string(), v.description('IP address of the client')),
                    user_agent: v.pipe(
                      v.nullable(v.string()),
                      v.description('User agent of the client (optional)'),
                    ),
                    x_forwarded_for: v.pipe(
                      v.nullable(v.string()),
                      v.description('IP address of the client (if behind a proxy, optional)'),
                    ),
                  }),
                ),
                v.description('Session object'),
              ),
            ),
            v.metadata({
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
            }),
          ),
        }),
      ),
      v.description('List of all current sessions'),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getAuthTotpHandler = defineHandler({
  response: v.intersect([
    v.pipe(
      v.partial(
        v.object({
          totp: v.partial(
            v.object({
              type: v.string(),
              account: v.string(),
              issuer: v.string(),
              algorithm: v.string(),
              digits: v.pipe(v.number(), v.integer()),
              period: v.pipe(v.number(), v.integer()),
              offset: v.pipe(v.number(), v.integer()),
              secret: v.string(),
              codes: v.array(v.pipe(v.number(), v.integer())),
            }),
          ),
        }),
      ),
      v.description('TOTP secret suggestion'),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getAuthAppHandler = defineHandler({
  response: v.intersect([
    v.pipe(
      v.partial(
        v.object({
          app: v.pipe(
            v.partial(v.object({ password: v.string(), hash: v.string() })),
            v.metadata({
              examples: [
                {
                  password: '7ua0rHPZixX6B3bTa5o4Dv08iyEIm/2q9qgLrF9MNVw=',
                  hash: '$BALLOON-SHA256$v=1$s=1024,t=32$4ERwJD4XucRP4PcDHNLiAg==$kSy0Eou8RUVtK2UTbc5MCpItV8YC3VRuoGhoENxSQ2I=',
                },
              ],
            }),
          ),
        }),
      ),
      v.description('Application password'),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getStatsSummaryHandler = defineHandler({
  response: v.intersect([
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
              v.description('Number of queries replied to from cache or local configuration'),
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
              v.description('Unix timestamp of last gravity update (may be `0` if unknown)'),
              v.metadata({ examples: [1725194639] }),
            ),
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getStatsDatabaseSummaryHandler = defineHandler({
  response: v.intersect([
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
})

export const getStatsUpstreamsHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        upstreams: v.pipe(
          v.array(
            v.partial(
              v.object({
                ip: v.pipe(
                  v.nullable(v.string()),
                  v.description("Upstream destination's IP address (can be either IPv4 or IPv6)"),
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
                  v.description('Number of queries this upstream destination has been used for'),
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
})

export const getStatsDatabaseUpstreamsHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1stats1upstreamsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getStatsTopDomainsHandler = defineHandler({
  query: v.partial(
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
  response: v.intersect([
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
})

export const getStatsDatabaseTopDomainsHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1stats1topDomainsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getStatsTopClientsHandler = defineHandler({
  response: v.intersect([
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
})

export const getStatsDatabaseTopClientsHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1stats1topClientsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getStatsQueryTypesHandler = defineHandler({
  response: v.intersect([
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
})

export const getStatsDatabaseQueryTypesHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1stats1queryTypesGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getStatsRecentBlockedHandler = defineHandler({
  query: v.partial(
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
  response: v.intersect([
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
})

export const getHistoryHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        history: v.pipe(
          v.array(
            v.partial(
              v.object({
                timestamp: v.pipe(v.number(), v.description('Timestamp')),
                total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of queries'),
                ),
                cached: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of cached queries'),
                ),
                blocked: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of blocked queries'),
                ),
                forwarded: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of forwarded queries'),
                ),
              }),
            ),
          ),
          v.description('Data array'),
          v.metadata({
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
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getHistoryClientsHandler = defineHandler({
  query: v.partial(
    v.object({
      N: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.intersect([
    v.partial(
      v.object({
        clients: v.pipe(
          v.record(
            v.string(),
            v.partial(
              v.object({
                name: v.pipe(v.nullable(v.string()), v.description('Client name')),
                total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of queries'),
                ),
              }),
            ),
          ),
          v.description('Data corresponding to the individual clients'),
          v.metadata({
            examples: [
              {
                '127.0.0.1': { name: 'localhost', total: 13428 },
                '::1': { name: 'ip6-localnet', total: 2100 },
                '192.168.1.1': { name: null, total: 254 },
                '::': { name: 'pi.hole', total: 29 },
                '0.0.0.0': { name: 'other clients', total: 14 },
              },
            ],
          }),
        ),
        history: v.pipe(
          v.array(
            v.partial(
              v.object({
                timestamp: v.pipe(v.number(), v.description('Timestamp')),
                data: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of queries for the corresponding client'),
                    ),
                  ),
                  v.description('Data corresponding to the individual clients'),
                ),
              }),
            ),
          ),
          v.description('Data array'),
          v.metadata({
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
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getHistoryDatabaseHandler = defineHandler({
  query: v.object({
    from: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    until: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.intersect([
    v.lazy(() => Paths1historyGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getHistoryDatabaseClientsHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1history1clientsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getQueriesHandler = defineHandler({
  query: v.object({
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
  response: v.intersect([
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
                    ip: v.pipe(v.string(), v.description("Requesting client's IP address")),
                    name: v.pipe(
                      v.nullable(v.string()),
                      v.description("Requesting client's hostname (if available)"),
                    ),
                  }),
                ),
                dnssec: v.pipe(v.nullable(v.string()), v.description('DNSSEC status')),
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
                      code: v.pipe(v.pipe(v.number(), v.integer()), v.description('EDE code')),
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
          v.description('Earliest timestamp of queries in in-memory database (Unix time)'),
          v.metadata({ examples: [1581900000] }),
        ),
        earliest_timestamp_disk: v.pipe(
          v.number(),
          v.description('Earliest timestamp of queries in on-disk database (Unix time)'),
          v.metadata({ examples: [1580000000] }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getQueriesSuggestionsHandler = defineHandler({
  response: v.intersect([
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
            upstream: v.pipe(v.array(v.string()), v.description('Array of suggested upstreams')),
            type: v.pipe(v.array(v.string()), v.description('Array of suggested query types')),
            status: v.pipe(v.array(v.string()), v.description('Array of suggested query statuses')),
            reply: v.pipe(v.array(v.string()), v.description('Array of suggested query replies')),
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
})

export const getDnsBlockingHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        blocking: v.pipe(
          v.picklist(['enabled', 'disabled', 'failed', 'unknown']),
          v.description('Blocking status'),
          v.metadata({ examples: ['enabled'] }),
        ),
      }),
    ),
    v.lazy(() => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postDnsBlockingHandler = defineHandler({
  json: v.intersect([
    v.object({
      blocking: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Blocking status'),
        v.metadata({ examples: [true] }),
      ),
    }),
    v.partial(
      v.object({
        timer: v.pipe(
          v.nullable(v.number()),
          v.description('Remaining seconds until blocking mode is automatically changed'),
          v.metadata({ examples: [15] }),
        ),
      }),
    ),
  ]),
  response: v.intersect([
    v.lazy(() => Paths1dns1blockingGetResponses200ContentApplication1jsonSchemaAllOf0),
    v.lazy(() => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getDomainsTypeKindDomainHandler = defineHandler({
  param: v.object({ domain: v.string() }),
})

export const putDomainsTypeKindDomainHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  json: v.intersect([
    v.intersect([
      v.partial(
        v.object({
          type: v.pipe(
            v.picklist(['allow', 'deny']),
            v.description('String specifying domain type'),
            v.metadata({ examples: ['allow'] }),
          ),
        }),
      ),
      v.partial(
        v.object({
          kind: v.pipe(
            v.picklist(['exact', 'regex']),
            v.description('String specifying domain kind'),
            v.metadata({ examples: ['exact'] }),
          ),
        }),
      ),
      v.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1),
      v.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2),
      v.lazy(() => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3),
    ]),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
  response: v.intersect([
    v.lazy(() => Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf0),
    v.lazy(() => Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf1),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const deleteDomainsTypeKindDomainHandler = defineHandler({
  param: v.object({ domain: v.string() }),
})

export const getDomainsTypeKindHandler = defineHandler({
  param: v.object({ kind: v.picklist(['exact', 'regex']) }),
})

export const postDomainsTypeKindHandler = defineHandler({
  param: v.object({ kind: v.picklist(['exact', 'regex']) }),
  json: v.intersect([
    v.partial(
      v.object({
        domain: v.union([
          v.pipe(v.string(), v.description('Domain'), v.metadata({ examples: ['testdomain.com'] })),
          v.pipe(
            v.array(v.string()),
            v.description('array of domains'),
            v.metadata({ examples: [['testdomain.com', 'otherdomain.de']] }),
          ),
        ]),
      }),
    ),
    v.object({
      comment: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description('User-provided free-text comment for this domain'),
        v.metadata({ examples: ['Some comment describing this domain'] }),
      ),
    }),
    v.partial(
      v.object({
        groups: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('Array of group IDs'),
        ),
      }),
    ),
    v.object({ enabled: v.pipe(v.optional(v.boolean(), true), v.description('Status of domain')) }),
  ]),
  response: v.intersect([
    v.partial(
      v.object({
        domains: v.pipe(
          v.array(
            v.intersect([
              v.partial(
                v.object({
                  domain: v.lazy(
                    () =>
                      Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesDomainOneOf0,
                  ),
                }),
              ),
              v.partial(
                v.object({
                  unicode: v.pipe(
                    v.string(),
                    v.description(
                      'Unicode domain (may be different from `domain` if punycode-encoding is used)',
                    ),
                    v.metadata({ examples: ['äbc.com'] }),
                  ),
                }),
              ),
              v.lazy(
                () =>
                  Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf0,
              ),
              v.lazy(
                () =>
                  Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
              ),
              v.lazy(
                () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1,
              ),
              v.lazy(
                () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2,
              ),
              v.lazy(
                () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3,
              ),
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Database ID'),
                    v.metadata({ readOnly: true }),
                  ),
                  date_added: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of domain addition'),
                    v.metadata({ readOnly: true }),
                  ),
                  date_modified: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of last domain modification'),
                    v.metadata({ readOnly: true }),
                  ),
                }),
              ),
            ]),
          ),
          v.description('Array of domains'),
        ),
      }),
    ),
    v.partial(
      v.object({
        processed: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                success: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        item: v.pipe(
                          v.string(),
                          v.description('Domain that was added to the database'),
                        ),
                      }),
                    ),
                  ),
                  v.description('Array of domains that were successfully added to the database.\n'),
                ),
                errors: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        item: v.pipe(
                          v.string(),
                          v.description('Domain that could not be added to the database'),
                        ),
                        error: v.pipe(v.string(), v.description('Error message')),
                      }),
                    ),
                  ),
                  v.description('Array of errors that occurred during processing.\n'),
                ),
              }),
            ),
          ),
          v.description(
            'Object containing the number of domains that were successfully\nadded to the database and the number of domains that could not be\nadded to the database.\n',
          ),
          v.metadata({
            examples: [
              {
                success: [{ item: 'example.com' }, { item: 'example3.com' }],
                errors: [{ item: 'example2.com', error: 'The item is already present' }],
              },
            ],
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getDomainsTypeHandler = defineHandler({
  param: v.object({ type: v.picklist(['allow', 'deny']) }),
})

export const getDomainsHandler = defineHandler({})

export const postDomainsBatchDeleteHandler = defineHandler({
  json: v.array(
    v.object({
      item: v.pipe(
        v.string(),
        v.description('Domain to delete'),
        v.metadata({ examples: ['example.com'] }),
      ),
      type: v.pipe(
        v.picklist(['allow', 'deny']),
        v.description('Type of domain to delete'),
        v.metadata({ examples: ['allow'] }),
      ),
      kind: v.pipe(
        v.picklist(['exact', 'regex']),
        v.description('Kind of domain to delete'),
        v.metadata({ examples: ['exact'] }),
      ),
    }),
  ),
})

export const getGroupsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: v.intersect([
    v.lazy(() => Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const putGroupsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: v.intersect([
    v.partial(
      v.object({
        name: v.lazy(
          () => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesNameOneOf0,
        ),
      }),
    ),
    v.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1),
    v.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2),
  ]),
  response: v.intersect([
    v.lazy(() => Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0),
    v.lazy(() => Paths1groupsPostResponses201ContentApplication1jsonSchemaAllOf1),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const deleteGroupsNameHandler = defineHandler({ param: v.object({ name: v.string() }) })

export const getGroupsHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        groups: v.array(
          v.intersect([
            v.lazy(() => Paths1groups1NamePutRequestBodyContentApplication1jsonSchemaAllOf0),
            v.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1),
            v.lazy(() => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2),
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Database ID'),
                  v.metadata({ examples: [1], readOnly: true }),
                ),
                date_added: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unix timestamp of item addition'),
                  v.metadata({ examples: [1611239095], readOnly: true }),
                ),
                date_modified: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unix timestamp of last item modification'),
                  v.metadata({ examples: [1611239099], readOnly: true }),
                ),
              }),
            ),
          ]),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postGroupsHandler = defineHandler({
  json: v.intersect([
    v.partial(
      v.object({
        name: v.union([
          v.pipe(v.string(), v.description('Group name'), v.metadata({ examples: ['test_group'] })),
          v.pipe(
            v.array(v.string()),
            v.description('array of group names'),
            v.metadata({ examples: [['test1', 'test2', 'test3']] }),
          ),
        ]),
      }),
    ),
    v.object({
      comment: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description('User-provided free-text comment for this group'),
        v.metadata({ examples: ['Some comment for this group'] }),
      ),
    }),
    v.object({
      enabled: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Status of item'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ]),
  response: v.intersect([
    v.lazy(() => Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0),
    v.partial(
      v.object({
        processed: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                success: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        item: v.pipe(
                          v.string(),
                          v.description('Group that was added to the database'),
                        ),
                      }),
                    ),
                  ),
                  v.description('Array of groups that were successfully added to the database.\n'),
                ),
                errors: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        item: v.pipe(
                          v.string(),
                          v.description('Group that could not be added to the database'),
                        ),
                        error: v.pipe(v.string(), v.description('Error message')),
                      }),
                    ),
                  ),
                  v.description('Array of errors that occurred during processing.\n'),
                ),
              }),
            ),
          ),
          v.description(
            'Object containing the number of groups that were successfully\nadded to the database and the number of groups that could not be\nadded to the database.\n',
          ),
          v.metadata({
            examples: [
              {
                success: [{ item: 'Home-Automation' }, { item: 'Children' }],
                errors: [{ item: 'Garden', error: 'The item is already present' }],
              },
            ],
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postGroupsBatchDeleteHandler = defineHandler({
  json: v.pipe(
    v.array(v.object({ item: v.pipe(v.string(), v.description('group name')) })),
    v.metadata({ examples: [[{ item: 'test1' }, { item: 'test2' }]] }),
  ),
})

export const getClientsClientHandler = defineHandler({
  param: v.object({ client: v.string() }),
  response: v.intersect([
    v.lazy(() => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const putClientsClientHandler = defineHandler({
  param: v.object({ client: v.string() }),
  json: v.intersect([
    v.intersect([
      v.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1),
      v.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2),
    ]),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
  response: v.intersect([
    v.lazy(() => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0),
    v.lazy(() => Paths1clientsPostResponses201ContentApplication1jsonSchemaAllOf1),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const deleteClientsClientHandler = defineHandler({ param: v.object({ client: v.string() }) })

export const getClientsHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        clients: v.pipe(
          v.array(
            v.intersect([
              v.partial(
                v.object({
                  client: v.lazy(
                    () =>
                      Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf0PropertiesClientOneOf0,
                  ),
                }),
              ),
              v.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1),
              v.lazy(() => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2),
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Database ID'),
                    v.metadata({ examples: [1], readOnly: true }),
                  ),
                  date_added: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of item addition'),
                    v.metadata({ examples: [1611239095], readOnly: true }),
                  ),
                  date_modified: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of last item modification'),
                    v.metadata({ examples: [1611239099], readOnly: true }),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('hostname (only if available)'),
                    v.metadata({ examples: ['localhost'], readOnly: true }),
                  ),
                }),
              ),
            ]),
          ),
          v.description('Array of clients'),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postClientsHandler = defineHandler({
  json: v.intersect([
    v.intersect([
      v.partial(
        v.object({
          client: v.union([
            v.pipe(
              v.string(),
              v.description('client IP / MAC / hostname / interface'),
              v.metadata({ examples: ['127.0.0.1'] }),
            ),
            v.pipe(
              v.array(v.string()),
              v.description('array of client IPs / MACs / hostnames / interfaces'),
              v.metadata({ examples: [['127.0.0.1', '192.168.2.12']] }),
            ),
          ]),
        }),
      ),
      v.object({
        comment: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('User-provided free-text comment for this client'),
          v.metadata({ examples: ['Some comment for this client'] }),
        ),
      }),
      v.object({
        groups: v.pipe(
          v.optional(v.array(v.pipe(v.number(), v.integer())), [0]),
          v.description('Array of group IDs'),
        ),
      }),
    ]),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
  response: v.intersect([
    v.lazy(() => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0),
    v.partial(
      v.object({
        processed: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                success: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        item: v.pipe(
                          v.string(),
                          v.description('Client that was added to the database'),
                        ),
                      }),
                    ),
                  ),
                  v.description('Array of clients that were successfully added to the database.\n'),
                ),
                errors: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        item: v.pipe(
                          v.string(),
                          v.description('Client that could not be added to the database'),
                        ),
                        error: v.pipe(v.string(), v.description('Error message')),
                      }),
                    ),
                  ),
                  v.description('Array of errors that occurred during processing.\n'),
                ),
              }),
            ),
          ),
          v.description(
            'Object containing the number of clients that were successfully\nadded to the database and the number of clients that could not be\nadded to the database.\n',
          ),
          v.metadata({
            examples: [
              {
                success: [{ item: '127.0.0.1' }, { item: '::1' }],
                errors: [{ item: '192.168.2.5', error: 'The item is already present' }],
              },
            ],
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getClientsSuggestionsHandler = defineHandler({
  query: v.object({
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: v.intersect([
    v.partial(
      v.object({
        clients: v.array(
          v.partial(
            v.object({
              hwaddr: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['12:34:56:78:9A:BC'] }),
              ),
              macVendor: v.pipe(
                v.nullable(v.string()),
                v.metadata({ examples: ['Espressif Inc.'] }),
              ),
              lastQuery: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.metadata({ examples: [1683305917] }),
              ),
              addresses: v.pipe(
                v.nullable(v.string()),
                v.description('Comma-separated list of IP addresses'),
                v.metadata({ examples: ['127.0.0.1,::1'] }),
              ),
              names: v.pipe(
                v.nullable(v.string()),
                v.description('Comma-separated list of hostnames (if available)'),
                v.metadata({ examples: ['localhost,ip6-localhost'] }),
              ),
            }),
          ),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postClientsBatchDeleteHandler = defineHandler({
  json: v.pipe(
    v.array(
      v.object({
        item: v.pipe(v.string(), v.description('client IP / MAC / hostname / interface')),
      }),
    ),
    v.metadata({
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
  ),
})

export const getListsListHandler = defineHandler({
  param: v.object({ list: v.string() }),
  response: v.intersect([
    v.lazy(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const putListsListHandler = defineHandler({
  json: v.intersect([
    v.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1),
    v.partial(
      v.object({
        type: v.pipe(
          v.picklist(['allow', 'block']),
          v.description('Type of list'),
          v.metadata({ examples: ['block'] }),
        ),
      }),
    ),
    v.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
    v.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3),
  ]),
  response: v.intersect([
    v.lazy(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0),
    v.lazy(() => Paths1listsPostResponses201ContentApplication1jsonSchemaAllOf1),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const deleteListsListHandler = defineHandler({})

export const getListsHandler = defineHandler({
  query: v.partial(v.object({ type: v.picklist(['allow', 'block']) })),
  response: v.intersect([
    v.partial(
      v.object({
        lists: v.pipe(
          v.array(
            v.intersect([
              v.partial(
                v.object({
                  address: v.lazy(
                    () =>
                      Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesAddressOneOf0,
                  ),
                }),
              ),
              v.lazy(() => Paths1lists1ListPutRequestBodyContentApplication1jsonSchemaAllOf1),
              v.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1),
              v.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
              v.lazy(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3),
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Database ID'),
                    v.metadata({ examples: [1], readOnly: true }),
                  ),
                  date_added: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of item addition'),
                    v.metadata({ examples: [1611239095], readOnly: true }),
                  ),
                  date_modified: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of last item modification'),
                    v.metadata({ examples: [1611239099], readOnly: true }),
                  ),
                  date_updated: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of last update of list content'),
                    v.metadata({ examples: [1608435667], readOnly: true }),
                  ),
                  number: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of VALID domains on this list'),
                    v.metadata({ examples: [20566], readOnly: true }),
                  ),
                  invalid_domains: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of INVALID domains on this list'),
                    v.metadata({ examples: [0], readOnly: true }),
                  ),
                  abp_entries: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of ABP entries on this list'),
                    v.metadata({ examples: [0], readOnly: true }),
                  ),
                  status: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('List status'),
                    v.metadata({ examples: [2], readOnly: true }),
                  ),
                }),
              ),
            ]),
          ),
          v.description('Array of lists'),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postListsHandler = defineHandler({
  query: v.object({ type: v.picklist(['allow', 'block']) }),
  json: v.intersect([
    v.partial(
      v.object({
        address: v.union([
          v.pipe(
            v.string(),
            v.description('Address of the list'),
            v.metadata({ examples: ['https://hosts-file.net/ad_servers.txt'] }),
          ),
          v.pipe(
            v.array(v.string()),
            v.description('array of list addresses'),
            v.metadata({ examples: [['https://hosts-file.net/ad_servers.txt']] }),
          ),
        ]),
      }),
    ),
    v.object({
      comment: v.pipe(
        v.optional(v.nullable(v.string()), null),
        v.description('User-provided free-text comment for this list'),
        v.metadata({ examples: ['Some comment for this list'] }),
      ),
    }),
    v.object({
      groups: v.pipe(
        v.optional(v.array(v.pipe(v.number(), v.integer())), [0]),
        v.description('Array of group IDs'),
      ),
    }),
    v.object({
      enabled: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Status of domain'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ]),
  response: v.intersect([
    v.lazy(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0),
    v.partial(
      v.object({
        processed: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                success: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        item: v.pipe(
                          v.string(),
                          v.description('List that was added to the database'),
                        ),
                      }),
                    ),
                  ),
                  v.description('Array of lists that were successfully added to the database.\n'),
                ),
                errors: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        item: v.pipe(
                          v.string(),
                          v.description('List that could not be added to the database'),
                        ),
                        error: v.pipe(v.string(), v.description('Error message')),
                      }),
                    ),
                  ),
                  v.description('Array of errors that occurred during processing.\n'),
                ),
              }),
            ),
          ),
          v.description(
            'Object containing the number of lists that were successfully\nadded to the database and the number of lists that could not be\nadded to the database.\n',
          ),
          v.metadata({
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
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postListsBatchDeleteHandler = defineHandler({
  json: v.pipe(
    v.array(
      v.partial(
        v.object({
          item: v.pipe(v.string(), v.description('group name')),
          type: v.pipe(v.picklist(['allow', 'block']), v.description('Type of list')),
        }),
      ),
    ),
    v.metadata({
      examples: [
        [
          { item: 'https://hosts-file.net/ad_servers.txt', type: 'block' },
          { item: 'https://hosts-file.net/ad_servers2.txt', type: 'block' },
        ],
      ],
    }),
  ),
})

export const getInfoClientHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        remote_addr: v.pipe(
          v.string(),
          v.description('Address of requesting client'),
          v.metadata({ examples: ['127.0.0.1'] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        http_version: v.pipe(
          v.string(),
          v.description('HTTP version of request'),
          v.metadata({ examples: ['1.1'] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        method: v.pipe(
          v.string(),
          v.description('Request method'),
          v.metadata({ examples: ['GET'] }),
        ),
      }),
    ),
    v.partial(
      v.object({
        headers: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('Header name')),
                value: v.pipe(v.string(), v.description('Header value')),
              }),
            ),
          ),
          v.description('Request headers'),
          v.metadata({
            examples: [
              [
                { name: 'Accept', value: 'application/json' },
                { name: 'Connection', value: 'keep-alive' },
                { name: 'Pragma', value: 'no-cache' },
              ],
            ],
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getInfoSystemHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf1),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getInfoDatabaseHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Database size in bytes'),
          v.metadata({ examples: [3690496] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('Database file type'),
          v.metadata({ examples: ['Regular file'] }),
        ),
        mode: v.pipe(
          v.string(),
          v.description('Database file mode'),
          v.metadata({ examples: ['rw-r--r--'] }),
        ),
        atime: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Timestamp of last access'),
          v.metadata({ examples: [1611742120] }),
        ),
        mtime: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Timestamp of last modification'),
          v.metadata({ examples: [1611742120] }),
        ),
        ctime: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Timestamp of last status change'),
          v.metadata({ examples: [1611742120] }),
        ),
        owner: v.partial(
          v.object({
            user: v.partial(
              v.object({
                uid: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('UID of database owner'),
                  v.metadata({ examples: [998] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Name of database owner (user)'),
                  v.metadata({ examples: ['pihole'] }),
                ),
                info: v.pipe(
                  v.string(),
                  v.description('User info'),
                  v.metadata({ examples: [''] }),
                ),
              }),
            ),
            group: v.partial(
              v.object({
                gid: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('GID of database owner'),
                  v.metadata({ examples: [998] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Name of database owner (group)'),
                  v.metadata({ examples: ['pihole'] }),
                ),
              }),
            ),
          }),
        ),
        queries: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of queries in in-memory database'),
          v.metadata({ examples: [536956] }),
        ),
        earliest_timestamp: v.pipe(
          v.number(),
          v.description(
            'Unix timestamp of the earliest query in the in-memory database (Defaults to 0.0 if no queries are stored in memory)',
          ),
          v.metadata({ examples: [1611742120.5] }),
        ),
        queries_disk: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of queries in on-disk database'),
          v.metadata({ examples: [1234567] }),
        ),
        earliest_timestamp_disk: v.pipe(
          v.number(),
          v.description(
            'Unix timestamp of the earliest query in the on-disk database (Defaults to 0.0 if no queries are stored on disk)',
          ),
          v.metadata({ examples: [1608450520.3] }),
        ),
        sqlite_version: v.pipe(
          v.string(),
          v.description('Version of embedded SQLite3 engine'),
          v.metadata({ examples: ['3.34.0'] }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getInfoFtlHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        ftl: v.partial(
          v.object({
            database: v.partial(
              v.object({
                gravity: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of collected exact domains on blocking lists'),
                  v.metadata({ examples: [67906] }),
                ),
                antigravity: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of collected exact domains on allowing lists'),
                  v.metadata({ examples: [0] }),
                ),
                groups: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of groups'),
                  v.metadata({ examples: [6] }),
                ),
                lists: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of lists'),
                  v.metadata({ examples: [1] }),
                ),
                clients: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of configured clients'),
                  v.metadata({ examples: [5] }),
                ),
                domains: v.partial(
                  v.object({
                    allowed: v.partial(
                      v.object({
                        total: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of allowed domains (total)'),
                          v.metadata({ examples: [67906] }),
                        ),
                        enabled: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of allowed domains (enabled)'),
                          v.metadata({ examples: [4] }),
                        ),
                      }),
                    ),
                    denied: v.partial(
                      v.object({
                        total: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of denied domains (total)'),
                          v.metadata({ examples: [4] }),
                        ),
                        enabled: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of denied domains (enabled)'),
                          v.metadata({ examples: [2] }),
                        ),
                      }),
                    ),
                  }),
                ),
                regex: v.partial(
                  v.object({
                    allowed: v.partial(
                      v.object({
                        total: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of allowed regex filters (total)'),
                          v.metadata({ examples: [67906] }),
                        ),
                        enabled: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of allowed regex filters (enabled)'),
                          v.metadata({ examples: [4] }),
                        ),
                      }),
                    ),
                    denied: v.partial(
                      v.object({
                        total: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of denied regex filters (total)'),
                          v.metadata({ examples: [10] }),
                        ),
                        enabled: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of denied regex filters (enabled)'),
                          v.metadata({ examples: [2] }),
                        ),
                      }),
                    ),
                  }),
                ),
              }),
            ),
            privacy_level: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Currently used privacy level'),
              v.metadata({ examples: [0] }),
            ),
            query_frequency: v.pipe(
              v.number(),
              v.description('Average number of queries per second'),
              v.metadata({ examples: [1.1] }),
            ),
            clients: v.partial(
              v.object({
                total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of clients FTL has seen in its lfetime'),
                  v.metadata({ examples: [10] }),
                ),
                active: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of clients actively using FTL'),
                  v.metadata({ examples: [8] }),
                ),
              }),
            ),
            pid: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('PID of FTL process'),
              v.metadata({ examples: [1234] }),
            ),
            uptime: v.pipe(
              v.number(),
              v.description('Uptime of FTL in milliseconds'),
              v.metadata({ examples: [123456789] }),
            ),
            '%mem': v.pipe(
              v.number(),
              v.description('Percentage of total RAM memory used by FTL'),
              v.metadata({ examples: [0.1] }),
            ),
            '%cpu': v.pipe(
              v.number(),
              v.description('Percentage of total CPU used by FTL (ten seconds average)'),
              v.metadata({ examples: [1.2] }),
            ),
            allow_destructive: v.pipe(
              v.boolean(),
              v.description('Whether or not FTL is allowed to perform destructive actions'),
              v.metadata({ examples: [true] }),
            ),
            dnsmasq: v.pipe(
              v.partial(
                v.object({
                  dns_cache_inserted: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of inserted entries in DNS cache'),
                    v.metadata({ examples: [8] }),
                  ),
                  dns_cache_live_freed: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of freed live entries in DNS cache'),
                    v.metadata({ examples: [0] }),
                  ),
                  dns_queries_forwarded: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of forwarded DNS queries'),
                    v.metadata({ examples: [2] }),
                  ),
                  dns_auth_answered: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DNS queries for authoritative zones'),
                    v.metadata({ examples: [0] }),
                  ),
                  dns_local_answered: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DNS queries answered from local cache'),
                    v.metadata({ examples: [74] }),
                  ),
                  dns_stale_answered: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Number of DNS queries answered from local cache (stale entries)',
                    ),
                    v.metadata({ examples: [0] }),
                  ),
                  dns_unanswered: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of unanswered DNS queries'),
                    v.metadata({ examples: [0] }),
                  ),
                  bootp: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of BOOTP requests'),
                    v.metadata({ examples: [0] }),
                  ),
                  pxe: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of PXE requests'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_ack: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP ACK'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_decline: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP DECLINE'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_discover: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP DISCOVER'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_inform: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP INFORM'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_nak: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP NAK'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_offer: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP OFFER'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_release: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP RELEASE'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_request: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP REQUEST'),
                    v.metadata({ examples: [0] }),
                  ),
                  noanswer: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP requests without answer (rapid commit)'),
                    v.metadata({ examples: [0] }),
                  ),
                  leases_allocated_4: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of allocated IPv4 leases'),
                    v.metadata({ examples: [0] }),
                  ),
                  leases_pruned_4: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of pruned IPv4 leases'),
                    v.metadata({ examples: [0] }),
                  ),
                  leases_allocated_6: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of allocated IPv6 leases'),
                    v.metadata({ examples: [0] }),
                  ),
                  leases_pruned_6: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of pruned IPv6 leases'),
                    v.metadata({ examples: [0] }),
                  ),
                  tcp_connections: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of dedicated TCP workers'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_leasequery: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP lease queries'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_lease_unassigned: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP lease unassigned'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_lease_actve: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP lease active'),
                    v.metadata({ examples: [0] }),
                  ),
                  dhcp_lease_unknown: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP lease unknown'),
                    v.metadata({ examples: [0] }),
                  ),
                  dnssec_max_crypto_use: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('DNSSEC per-query crypto work HWM'),
                    v.metadata({ examples: [0] }),
                  ),
                  dnssec_max_sig_fail: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('DNSSEC per-RRSet signature fails HWM'),
                    v.metadata({ examples: [0] }),
                  ),
                  dnssec_max_work: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('DNSSEC per-query subqueries HWM'),
                    v.metadata({ examples: [0] }),
                  ),
                }),
              ),
              v.description('Metrics from the embedded dnsmasq resolver'),
            ),
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getInfoHostHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        host: v.partial(
          v.object({
            uname: v.partial(
              v.object({
                domainname: v.pipe(v.string(), v.metadata({ examples: ['(none)'] })),
                machine: v.pipe(v.string(), v.metadata({ examples: ['x86_64'] })),
                nodename: v.pipe(v.string(), v.metadata({ examples: ['raspberrypi'] })),
                release: v.pipe(v.string(), v.metadata({ examples: ['5.15.0-52-generic'] })),
                sysname: v.pipe(v.string(), v.metadata({ examples: ['Linux'] })),
                version: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['#58-Ubuntu SMP Thu Oct 13 08:03:55 UTC 2022'] }),
                ),
              }),
            ),
            model: v.pipe(
              v.nullable(v.string()),
              v.description('Device model (if available, `null` otherwise)'),
              v.metadata({ examples: ['Raspberry Pi Model 4B'] }),
            ),
            dmi: v.partial(
              v.object({
                bios: v.partial(
                  v.object({
                    vendor: v.pipe(
                      v.nullable(v.string()),
                      v.description('BIOS vendor (if available, `null` otherwise)'),
                      v.metadata({ examples: ['American Megatrends Inc.'] }),
                    ),
                  }),
                ),
                board: v.partial(
                  v.object({
                    name: v.pipe(
                      v.nullable(v.string()),
                      v.description('Board name (if available, `null` otherwise)'),
                      v.metadata({ examples: ['Raspberry Pi 4 Model B Rev 1.4'] }),
                    ),
                    vendor: v.pipe(
                      v.nullable(v.string()),
                      v.description('Board vendor (if available, `null` otherwise)'),
                      v.metadata({ examples: ['Raspberry Pi Foundation'] }),
                    ),
                    version: v.pipe(
                      v.nullable(v.string()),
                      v.description('Board version (if available, `null` otherwise)'),
                      v.metadata({ examples: ['0x14'] }),
                    ),
                  }),
                ),
                product: v.partial(
                  v.object({
                    name: v.pipe(
                      v.nullable(v.string()),
                      v.description('Product name (if available, `null` otherwise)'),
                      v.metadata({ examples: ['Raspberry Pi 4 Model B Rev 1.4'] }),
                    ),
                    version: v.pipe(
                      v.nullable(v.string()),
                      v.description('Product version (if available, `null` otherwise)'),
                      v.metadata({ examples: ['0x14'] }),
                    ),
                    family: v.pipe(
                      v.nullable(v.string()),
                      v.description('Product family (if available, `null` otherwise)'),
                      v.metadata({ examples: ['Raspberry Pi 4 Model B Rev 1.4'] }),
                    ),
                  }),
                ),
                sys: v.partial(
                  v.object({
                    vendor: v.pipe(
                      v.nullable(v.string()),
                      v.description('System vendor (if available, `null` otherwise)'),
                      v.metadata({ examples: ['Raspberry Pi Foundation'] }),
                    ),
                  }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getInfoSensorsHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        sensors: v.partial(
          v.object({
            list: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Description of temperature sensor (if available, `null` otherwise)',
                      ),
                    ),
                    path: v.pipe(v.string(), v.description('Short path of temperature sensor')),
                    source: v.pipe(v.string(), v.description('Path-like device description')),
                    temps: v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.nullable(v.string()),
                            v.description(
                              'Description of temperature sensor (if available, `null` otherwise)',
                            ),
                          ),
                          value: v.pipe(v.number(), v.description('Sensor value')),
                          max: v.pipe(
                            v.nullable(v.number()),
                            v.description('Maximum sensor value (if available, `null` otherwise)'),
                          ),
                          crit: v.pipe(
                            v.nullable(v.number()),
                            v.description('Critical sensor value (if available, `null` otherwise)'),
                          ),
                          sensor: v.pipe(
                            v.string(),
                            v.description('Short path of temperature sensor'),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              v.description('Sensor information (temperature)'),
              v.metadata({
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
              }),
            ),
            cpu_temp: v.pipe(
              v.nullable(v.number()),
              v.description(
                'CPU temperature (best guess, may be *null* if no sensor can be reliably identified, please report if you encounter this)',
              ),
              v.metadata({ examples: [48] }),
            ),
            hot_limit: v.pipe(
              v.number(),
              v.description(
                "Limit defined in FTL's config beyond which the CPU should be considered hot",
              ),
              v.metadata({ examples: [60] }),
            ),
            unit: v.pipe(
              v.string(),
              v.description('Sensor value unit'),
              v.metadata({ examples: ['C'] }),
            ),
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getInfoVersionHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf2),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getInfoMessagesHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        messages: v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('ID of message'),
                v.metadata({ examples: [3] }),
              ),
              timestamp: v.pipe(
                v.number(),
                v.description('Unix timestamp of message'),
                v.metadata({ examples: [123456789.123] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('Message type'),
                v.metadata({ examples: ['SUBNET'] }),
              ),
              plain: v.pipe(
                v.string(),
                v.description('Plain message'),
                v.metadata({ examples: ['Rate-limiting 192.168.2.42 for at least 5 seconds'] }),
              ),
              html: v.pipe(
                v.string(),
                v.description('HTML-formatted message'),
                v.metadata({
                  examples: [
                    'Client <code>192.168.2.42</code> has been rate-limited for at least 5 seconds (current limit: 1000 queries per 60 seconds)',
                  ],
                }),
              ),
            }),
          ),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const deleteInfoMessagesMessageIdHandler = defineHandler({
  param: v.object({
    message_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getInfoMessagesCountHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of items'),
          v.metadata({ examples: [42] }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getInfoMetricsHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        metrics: v.partial(
          v.object({
            dns: v.pipe(
              v.partial(
                v.object({
                  cache: v.pipe(
                    v.partial(
                      v.object({
                        size: v.pipe(v.pipe(v.number(), v.integer()), v.description('Cache size')),
                        inserted: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of inserted entries'),
                        ),
                        evicted: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of evicted entries'),
                        ),
                        expired: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of expired entries'),
                        ),
                        immortal: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of immortal entries'),
                        ),
                        content: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                type: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('RR type of cache entry'),
                                ),
                                name: v.pipe(v.string(), v.description('RR name of cache entry')),
                                count: v.pipe(
                                  v.partial(
                                    v.object({
                                      valid: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of valid cache entries'),
                                      ),
                                      stale: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('Number of stale cache entries'),
                                      ),
                                    }),
                                  ),
                                  v.description('Number of cache entries for this RR type'),
                                ),
                              }),
                            ),
                          ),
                          v.description('Array of valid DNS cache entries'),
                        ),
                      }),
                    ),
                    v.description('Cache information'),
                  ),
                  replies: v.partial(
                    v.object({
                      forwarded: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of forwarded queries'),
                      ),
                      unanswered: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of unanswered queries'),
                      ),
                      local: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of queries answered from local cache'),
                      ),
                      optimized: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Number of queries answered from local cache (stale entries)',
                        ),
                      ),
                      auth: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of queries for authoritative zones'),
                      ),
                      sum: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Total number of queries'),
                      ),
                    }),
                  ),
                }),
              ),
              v.description('DNS metrics'),
            ),
            dhcp: v.pipe(
              v.partial(
                v.object({
                  ack: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP ACKs'),
                  ),
                  nak: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP NAKs'),
                  ),
                  decline: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP declines'),
                  ),
                  offer: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP offers'),
                  ),
                  discover: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP discovers'),
                  ),
                  inform: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP informs'),
                  ),
                  request: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP requests'),
                  ),
                  release: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP releases'),
                  ),
                  noanswer: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of DHCP requests without answer'),
                  ),
                  bootp: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of BOOTP requests'),
                  ),
                  pxe: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of PXE requests'),
                  ),
                  leases: v.pipe(
                    v.partial(
                      v.object({
                        allocated_4: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of allocated IPv4 leases'),
                        ),
                        pruned_4: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of pruned IPv4 leases'),
                        ),
                        allocated_6: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of allocated IPv6 leases'),
                        ),
                        pruned_6: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Number of pruned IPv6 leases'),
                        ),
                      }),
                    ),
                    v.description('DHCP leases'),
                  ),
                }),
              ),
              v.description('DHCP metrics'),
            ),
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getInfoLoginHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        https_port: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTPS port of the Pi-hole webserver (0 if disabled)'),
        ),
        dns: v.pipe(
          v.boolean(),
          v.description('Whether the DNS server is up and running. False only in failed state'),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getLogsDnsmasqHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getLogsFtlHandler = defineHandler({
  query: v.partial(
    v.object({
      nextID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.intersect([
    v.partial(
      v.object({
        log: v.pipe(
          v.array(
            v.partial(
              v.object({
                timestamp: v.pipe(
                  v.number(),
                  v.description('Unix timestamp of log line creation (server time)'),
                ),
                message: v.pipe(v.string(), v.description('Log line content')),
                prio: v.pipe(
                  v.nullable(v.string()),
                  v.description('Log line priority (if available)'),
                ),
              }),
            ),
          ),
          v.description('Request headers'),
          v.metadata({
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
          }),
        ),
        nextID: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Next ID to query if checking for new log lines'),
          v.metadata({ examples: [229] }),
        ),
        pid: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Process ID of FTL. When this changes, FTL was restarted and nextID should be reset to 0.',
          ),
          v.metadata({ examples: [2258] }),
        ),
        file: v.pipe(
          v.string(),
          v.description('Path to respective log file on disk'),
          v.metadata({ examples: ['/var/log/pihole/pihole.log'] }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getLogsWebserverHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getEndpointsHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        endpoints: v.pipe(
          v.partial(
            v.object({
              get: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      uri: v.pipe(v.string(), v.description('URI')),
                      parameters: v.pipe(v.string(), v.description('Parameters')),
                    }),
                  ),
                ),
                v.metadata({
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
                }),
              ),
              post: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      uri: v.pipe(v.string(), v.description('URI')),
                      parameters: v.pipe(v.string(), v.description('Parameters')),
                    }),
                  ),
                ),
                v.metadata({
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
                }),
              ),
              put: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      uri: v.pipe(v.string(), v.description('URI')),
                      parameters: v.pipe(v.string(), v.description('Parameters')),
                    }),
                  ),
                ),
                v.metadata({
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
                }),
              ),
              patch: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      uri: v.pipe(v.string(), v.description('URI')),
                      parameters: v.pipe(v.string(), v.description('Parameters')),
                    }),
                  ),
                ),
                v.metadata({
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
                }),
              ),
              delete: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      uri: v.pipe(v.string(), v.description('URI')),
                      parameters: v.pipe(v.string(), v.description('Parameters')),
                    }),
                  ),
                ),
                v.metadata({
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
                }),
              ),
            }),
          ),
          v.description('Endpoints'),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getConfigHandler = defineHandler({
  query: v.object({
    detailed: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  response: v.intersect([
    v.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const patchConfigHandler = defineHandler({
  query: v.object({
    restart: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
  json: v.intersect([
    v.partial(
      v.object({
        config: v.partial(
          v.object({
            dns: v.partial(
              v.object({
                upstreams: v.array(v.string()),
                CNAMEdeepInspect: v.boolean(),
                blockESNI: v.boolean(),
                EDNS0ECS: v.boolean(),
                ignoreLocalhost: v.boolean(),
                showDNSSEC: v.boolean(),
                analyzeOnlyAandAAAA: v.boolean(),
                piholePTR: v.string(),
                replyWhenBusy: v.string(),
                blockTTL: v.pipe(v.number(), v.integer()),
                hosts: v.array(v.string()),
                domainNeeded: v.boolean(),
                expandHosts: v.boolean(),
                domain: v.partial(v.object({ name: v.string(), local: v.boolean() })),
                bogusPriv: v.boolean(),
                dnssec: v.boolean(),
                interface: v.string(),
                hostRecord: v.string(),
                listeningMode: v.string(),
                queryLogging: v.boolean(),
                cnameRecords: v.array(v.string()),
                port: v.pipe(v.number(), v.integer()),
                localise: v.boolean(),
                cache: v.partial(
                  v.object({
                    size: v.pipe(v.number(), v.integer()),
                    optimizer: v.pipe(v.number(), v.integer()),
                    upstreamBlockedTTL: v.pipe(v.number(), v.integer()),
                    rrtype: v.string(),
                  }),
                ),
                revServers: v.array(v.string()),
                blocking: v.partial(
                  v.object({ active: v.boolean(), mode: v.string(), edns: v.string() }),
                ),
                specialDomains: v.partial(
                  v.object({
                    mozillaCanary: v.boolean(),
                    iCloudPrivateRelay: v.boolean(),
                    designatedResolver: v.boolean(),
                  }),
                ),
                reply: v.partial(
                  v.object({
                    host: v.partial(
                      v.object({
                        force4: v.boolean(),
                        force6: v.boolean(),
                        IPv4: v.string(),
                        IPv6: v.string(),
                      }),
                    ),
                    blocking: v.partial(
                      v.object({
                        force4: v.boolean(),
                        force6: v.boolean(),
                        IPv4: v.string(),
                        IPv6: v.string(),
                      }),
                    ),
                  }),
                ),
                rateLimit: v.partial(
                  v.object({
                    count: v.pipe(v.number(), v.integer()),
                    interval: v.pipe(v.number(), v.integer()),
                  }),
                ),
              }),
            ),
            dhcp: v.partial(
              v.object({
                active: v.boolean(),
                start: v.string(),
                end: v.string(),
                router: v.string(),
                netmask: v.string(),
                leaseTime: v.string(),
                ipv6: v.boolean(),
                rapidCommit: v.boolean(),
                multiDNS: v.boolean(),
                logging: v.boolean(),
                ignoreUnknownClients: v.boolean(),
                hosts: v.array(v.string()),
              }),
            ),
            ntp: v.partial(
              v.object({
                ipv4: v.partial(v.object({ active: v.boolean(), address: v.string() })),
                ipv6: v.partial(v.object({ active: v.boolean(), address: v.string() })),
                sync: v.partial(
                  v.object({
                    active: v.boolean(),
                    server: v.string(),
                    interval: v.pipe(v.number(), v.integer()),
                    count: v.pipe(v.number(), v.integer()),
                    rtc: v.partial(
                      v.object({ set: v.boolean(), device: v.string(), utc: v.boolean() }),
                    ),
                  }),
                ),
              }),
            ),
            resolver: v.partial(
              v.object({
                resolveIPv4: v.boolean(),
                resolveIPv6: v.boolean(),
                macNames: v.boolean(),
                networkNames: v.boolean(),
                refreshNames: v.string(),
              }),
            ),
            database: v.partial(
              v.object({
                DBimport: v.boolean(),
                maxDBdays: v.pipe(v.number(), v.integer()),
                DBinterval: v.pipe(v.number(), v.integer()),
                useWAL: v.boolean(),
                forceDisk: v.boolean(),
                network: v.partial(
                  v.object({ parseARPcache: v.boolean(), expire: v.pipe(v.number(), v.integer()) }),
                ),
              }),
            ),
            webserver: v.partial(
              v.object({
                domain: v.string(),
                acl: v.string(),
                port: v.string(),
                threads: v.pipe(v.number(), v.integer()),
                headers: v.array(v.string()),
                serve_all: v.boolean(),
                advancedOpts: v.array(v.string()),
                session: v.partial(
                  v.object({ timeout: v.pipe(v.number(), v.integer()), restore: v.boolean() }),
                ),
                tls: v.partial(
                  v.object({ cert: v.string(), validity: v.pipe(v.number(), v.integer()) }),
                ),
                paths: v.partial(
                  v.object({ webroot: v.string(), webhome: v.string(), prefix: v.string() }),
                ),
                interface: v.partial(v.object({ boxed: v.boolean(), theme: v.string() })),
                api: v.partial(
                  v.object({
                    max_sessions: v.pipe(v.number(), v.integer()),
                    prettyJSON: v.boolean(),
                    password: v.pipe(
                      v.string(),
                      v.description(
                        '*Note:* Special write-only property used to change the password via the API.\n',
                      ),
                    ),
                    pwhash: v.string(),
                    totp_secret: v.string(),
                    app_pwhash: v.string(),
                    app_sudo: v.boolean(),
                    cli_pw: v.boolean(),
                    excludeClients: v.array(v.string()),
                    excludeDomains: v.array(v.string()),
                    maxHistory: v.pipe(v.number(), v.integer()),
                    maxClients: v.pipe(v.number(), v.integer()),
                    client_history_global_max: v.boolean(),
                    allow_destructive: v.boolean(),
                    temp: v.partial(v.object({ limit: v.number(), unit: v.string() })),
                  }),
                ),
              }),
            ),
            files: v.partial(
              v.object({
                pid: v.string(),
                database: v.string(),
                tmp_db: v.string(),
                gravity: v.string(),
                gravity_tmp: v.string(),
                macvendor: v.string(),
                pcap: v.string(),
                log: v.partial(
                  v.object({ ftl: v.string(), dnsmasq: v.string(), webserver: v.string() }),
                ),
              }),
            ),
            misc: v.partial(
              v.object({
                nice: v.pipe(v.number(), v.integer()),
                delay_startup: v.pipe(v.number(), v.integer()),
                addr2line: v.boolean(),
                etc_dnsmasq_d: v.boolean(),
                privacylevel: v.pipe(v.number(), v.integer()),
                dnsmasq_lines: v.array(v.string()),
                extraLogging: v.boolean(),
                readOnly: v.boolean(),
                normalizeCPU: v.boolean(),
                hide_dnsmasq_warn: v.boolean(),
                hide_connection_error: v.boolean(),
                check: v.partial(
                  v.object({
                    load: v.boolean(),
                    shmem: v.pipe(v.number(), v.integer()),
                    disk: v.pipe(v.number(), v.integer()),
                  }),
                ),
              }),
            ),
            debug: v.partial(
              v.object({
                database: v.boolean(),
                networking: v.boolean(),
                locks: v.boolean(),
                queries: v.boolean(),
                flags: v.boolean(),
                shmem: v.boolean(),
                gc: v.boolean(),
                arp: v.boolean(),
                regex: v.boolean(),
                api: v.boolean(),
                tls: v.boolean(),
                overtime: v.boolean(),
                status: v.boolean(),
                caps: v.boolean(),
                dnssec: v.boolean(),
                vectors: v.boolean(),
                resolver: v.boolean(),
                edns0: v.boolean(),
                clients: v.boolean(),
                aliasclients: v.boolean(),
                events: v.boolean(),
                helper: v.boolean(),
                config: v.boolean(),
                inotify: v.boolean(),
                webserver: v.boolean(),
                extra: v.boolean(),
                reserved: v.boolean(),
                ntp: v.boolean(),
                netlink: v.boolean(),
                timing: v.boolean(),
                performance: v.boolean(),
                all: v.boolean(),
              }),
            ),
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
  response: v.intersect([
    v.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getConfigPropertiesHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        config: v.partial(
          v.object({
            read_only: v.array(
              v.partial(
                v.object({
                  key: v.pipe(v.string(), v.description('The name of the read-only property')),
                  reason: v.pipe(
                    v.string(),
                    v.description('The reason why this property is read-only (machine-readable)'),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description('A human-readable description of the read-only reason'),
                  ),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getConfigElementHandler = defineHandler({
  param: v.object({ element: v.string() }),
  response: v.intersect([
    v.lazy(() => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const putConfigElementValueHandler = defineHandler({
  param: v.object({ value: v.string() }),
})

export const deleteConfigElementValueHandler = defineHandler({})

export const getNetworkDevicesHandler = defineHandler({
  query: v.partial(
    v.object({
      max_devices: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      max_addresses: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.intersect([
    v.partial(
      v.object({
        devices: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Device network table ID'),
                  v.metadata({ examples: [1] }),
                ),
                hwaddr: v.pipe(
                  v.string(),
                  v.description('MAC address of this device'),
                  v.metadata({ examples: ['00:11:22:33:44:55'] }),
                ),
                interface: v.pipe(
                  v.string(),
                  v.description('Interface this device is connected to'),
                  v.metadata({ examples: ['enp2s0'] }),
                ),
                firstSeen: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Unix timestamp when this device was first seen by your Pi-hole'),
                  v.metadata({ examples: [1664623620] }),
                ),
                lastQuery: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Unix timestamp when your Pi-hole received the last query from this device',
                  ),
                  v.metadata({ examples: [1664688620] }),
                ),
                numQueries: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Total number of queries your Pi-hole has received from this device',
                  ),
                  v.metadata({ examples: [585462] }),
                ),
                macVendor: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Vendor name associated with the device's MAC address (if available)",
                  ),
                  v.metadata({ examples: ['Digital Data Communications Asia Co.,Ltd'] }),
                ),
                ips: v.array(
                  v.partial(
                    v.object({
                      ip: v.pipe(
                        v.string(),
                        v.description('Associated IP address (can be IPv4 or IPv6)'),
                        v.metadata({ examples: ['192.168.1.51'] }),
                      ),
                      name: v.pipe(
                        v.nullable(v.string()),
                        v.description('Associated hostname (can be null)'),
                        v.metadata({ examples: ['ubuntu-server'] }),
                      ),
                      lastSeen: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Unix timestamp when your Pi-hole has seen this address the last time',
                        ),
                        v.metadata({ examples: [1664688620] }),
                      ),
                      nameUpdated: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Unix timestamp when device updated its hostname the last time',
                        ),
                        v.metadata({ examples: [1664688620] }),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ),
          v.description('Array of devices'),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const deleteNetworkDevicesDeviceIdHandler = defineHandler({
  param: v.object({
    device_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getNetworkGatewayHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        gateway: v.pipe(
          v.array(
            v.partial(
              v.object({
                family: v.pipe(v.string(), v.description('Address family')),
                interface: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Interface name (`null` for a multipath default route without a single outgoing interface)',
                  ),
                ),
                address: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Gateway address (`null` if the default route has no gateway address, e.g. a route via a point-to-point interface)',
                  ),
                ),
                local: v.pipe(v.array(v.string()), v.description('Local interface addresses')),
              }),
            ),
          ),
          v.metadata({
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
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getNetworkRoutesHandler = defineHandler({
  query: v.partial(
    v.object({
      detailed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([
    v.partial(
      v.object({
        routes: v.pipe(
          v.array(
            v.partial(
              v.object({
                gateway: v.pipe(v.string(), v.description('Gateway address')),
                family: v.pipe(
                  v.picklist(['inet', 'inet6', 'link', 'mpls', 'bridge', '???']),
                  v.description('Address family'),
                ),
                table: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Routing table ID (0 = unspecified, 253 = default, 254 = local, 255 = local, other = user-defined)',
                  ),
                ),
                protocol: v.pipe(v.string(), v.description('Routing protocol')),
                scope: v.pipe(v.string(), v.description('Routing scope')),
                type: v.pipe(v.string(), v.description('Routing type')),
                flags: v.pipe(v.array(v.string()), v.description('Array of route flags')),
                oif: v.pipe(v.string(), v.description('Outgoing interface')),
                iif: v.pipe(v.string(), v.description('Incoming interface')),
                dst: v.pipe(
                  v.string(),
                  v.description('Destination address (or "default" for the default route)'),
                ),
                src: v.pipe(v.string(), v.description('Source address')),
                prefsrc: v.pipe(v.string(), v.description('Preferred source address')),
                priority: v.pipe(v.pipe(v.number(), v.integer()), v.description('Route priority')),
                pref: v.pipe(v.pipe(v.number(), v.integer()), v.description('Route preference')),
              }),
            ),
          ),
          v.description('Array of routes'),
          v.metadata({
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
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getNetworkInterfacesHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        interfaces: v.pipe(
          v.array(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('Interface name')),
                speed: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('Speed of the interface in Mbit/s (`null` if not applicable)'),
                ),
                carrier: v.pipe(v.boolean(), v.description('Whether the interface is connected')),
                type: v.pipe(v.string(), v.description('Type of the interface')),
                flags: v.pipe(v.array(v.string()), v.description('Array of address flags')),
                state: v.pipe(v.string(), v.description('State of the interface')),
                proto_down: v.pipe(
                  v.boolean(),
                  v.description('Whether the interface is administratively down'),
                ),
                address: v.pipe(v.string(), v.description('Interface hardware address')),
                broadcast: v.pipe(v.string(), v.description('Interface broadcast address')),
                perm_address: v.pipe(
                  v.string(),
                  v.description('Interface permanent hardware address'),
                ),
                stats: v.partial(
                  v.object({
                    rx_bytes: v.pipe(
                      v.partial(
                        v.object({
                          value: v.pipe(v.number(), v.description('Number of received bytes')),
                          unit: v.pipe(v.string(), v.description('Unit of the received bytes')),
                        }),
                      ),
                      v.description('Interface received bytes'),
                    ),
                    tx_bytes: v.pipe(
                      v.partial(
                        v.object({
                          value: v.pipe(v.number(), v.description('Number of transmitted bytes')),
                          unit: v.pipe(v.string(), v.description('Unit of the transmitted bytes')),
                        }),
                      ),
                      v.description('Interface transmitted bytes'),
                    ),
                  }),
                ),
                addresses: v.pipe(
                  v.nullable(
                    v.array(
                      v.partial(
                        v.object({
                          address: v.pipe(v.string(), v.description('Interface address')),
                          address_type: v.pipe(
                            v.string(),
                            v.description('Type of the interface address'),
                          ),
                          broadcast: v.pipe(
                            v.string(),
                            v.description('Interface broadcast address'),
                          ),
                          broadcast_type: v.pipe(
                            v.string(),
                            v.description('Type of the broadcast address'),
                          ),
                          local: v.pipe(v.string(), v.description('Local address')),
                          local_type: v.pipe(
                            v.string(),
                            v.description('Type of the local address'),
                          ),
                          label: v.pipe(v.string(), v.description('Interface label')),
                          family: v.pipe(
                            v.picklist(['inet', 'inet6', 'link', 'mpls', 'bridge', '???']),
                            v.description('Address family'),
                          ),
                          flags: v.pipe(
                            v.array(v.string()),
                            v.description('Array of address flags'),
                          ),
                          prefixlen: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Prefix length of the interface address'),
                          ),
                          scope: v.pipe(v.string(), v.description('Address scope')),
                          prefered: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'Preferred lifetime of the address (`4294967295` = forever)',
                            ),
                          ),
                          valid: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Valid lifetime of the address (`4294967295` = forever)'),
                          ),
                          cstamp: v.pipe(
                            v.number(),
                            v.description('Creation timestamp of the address'),
                          ),
                          tstamp: v.pipe(
                            v.number(),
                            v.description('Updated timestamp of the address'),
                          ),
                        }),
                      ),
                    ),
                  ),
                  v.description('Array of associated IPv addresses'),
                ),
              }),
            ),
          ),
          v.description('Interface information'),
          v.metadata({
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
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getTeleporterHandler = defineHandler({})

export const postTeleporterHandler = defineHandler({
  form: v.partial(
    v.object({
      file: v.file(),
      import: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.partial(
              v.object({
                config: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Import Pi-hole configuration'),
                  v.metadata({ examples: [true] }),
                ),
                dhcp_leases: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Import Pi-hole DHCP leases'),
                  v.metadata({ examples: [true] }),
                ),
                gravity: v.partial(
                  v.object({
                    group: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description("Import Pi-hole's groups table"),
                      v.metadata({ examples: [true] }),
                    ),
                    adlist: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description("Import Pi-hole's adlist table"),
                      v.metadata({ examples: [true] }),
                    ),
                    adlist_by_group: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description("Import Pi-hole's table relating adlist entries to groups"),
                      v.metadata({ examples: [true] }),
                    ),
                    domainlist: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description("Import Pi-hole's domainlist table"),
                      v.metadata({ examples: [true] }),
                    ),
                    domainlist_by_group: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description("Import Pi-hole's table relating domainlist entries to groups"),
                      v.metadata({ examples: [true] }),
                    ),
                    client: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description("Import Pi-hole's client table"),
                      v.metadata({ examples: [true] }),
                    ),
                    client_by_group: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description("Import Pi-hole's table relating client entries to groups"),
                      v.metadata({ examples: [true] }),
                    ),
                  }),
                ),
              }),
            ),
          ),
        ),
        v.description('A JSON object of files to import. If omitted, all files will be imported.'),
      ),
    }),
  ),
  response: v.intersect([
    v.partial(
      v.object({
        files: v.pipe(
          v.array(v.string()),
          v.description('Files (and gravity tables) imported from the archive'),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postActionGravityHandler = defineHandler({
  query: v.object({
    color: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [true] }),
    ),
  }),
})

export const postActionRestartdnsHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postActionFlushLogsHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postActionFlushArpHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        status: v.pipe(
          v.string(),
          v.description('Key indicating the status of the request'),
          v.metadata({ examples: ['success'] }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const postActionFlushNetworkHandler = defineHandler({
  response: v.intersect([
    v.lazy(() => Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getDhcpLeasesHandler = defineHandler({
  response: v.intersect([
    v.partial(
      v.object({
        leases: v.pipe(
          v.array(
            v.partial(
              v.object({
                expires: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Expiration time (0 = infinite lease, never expires)'),
                  v.metadata({ examples: [1675671991] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Hostname'),
                  v.metadata({ examples: ['raspberrypi'] }),
                ),
                hwaddr: v.pipe(
                  v.string(),
                  v.description('Hardware (MAC) address'),
                  v.metadata({ examples: ['00:00:00:00:00:00'] }),
                ),
                ip: v.pipe(
                  v.string(),
                  v.description('IP address'),
                  v.metadata({ examples: ['192.168.2.111'] }),
                ),
                clientid: v.pipe(
                  v.string(),
                  v.description('Client ID'),
                  v.metadata({ examples: ['00:00:00:00:00:00'] }),
                ),
              }),
            ),
          ),
          v.description('DHCP leases'),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const deleteDhcpLeasesIpHandler = defineHandler({ param: v.object({ ip: v.string() }) })

export const getSearchDomainHandler = defineHandler({
  param: v.object({
    domain: v.pipe(v.optional(v.string(), ''), v.metadata({ examples: ['doubleclick.net'] })),
  }),
  query: v.object({
    partial: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [false] }),
    ),
    N: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '20',
      ),
      v.metadata({ examples: [20], default: 20 }),
    ),
    debug: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      v.metadata({ examples: [false] }),
    ),
  }),
  response: v.intersect([
    v.partial(
      v.object({
        search: v.partial(
          v.object({
            domains: v.array(
              v.partial(
                v.object({
                  domain: v.pipe(v.string(), v.metadata({ examples: ['blockeddomain.com'] })),
                  comment: v.pipe(
                    v.nullable(v.string()),
                    v.description('Optional comment'),
                    v.metadata({ examples: ['I needed to block this because of XYZ'] }),
                  ),
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether this entry is enabled'),
                    v.metadata({ examples: [true] }),
                  ),
                  type: v.pipe(
                    v.picklist(['allow', 'deny']),
                    v.description('String specifying domain type'),
                    v.metadata({ examples: ['allow'] }),
                  ),
                  kind: v.pipe(
                    v.picklist(['exact', 'regex']),
                    v.description('String specifying domain kind'),
                    v.metadata({ examples: ['exact'] }),
                  ),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Database ID'),
                    v.metadata({ examples: [7] }),
                  ),
                  date_added: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of addition'),
                    v.metadata({ examples: [1664624500] }),
                  ),
                  date_modified: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of last modification'),
                    v.metadata({ examples: [1664624500] }),
                  ),
                  groups: v.pipe(
                    v.array(v.pipe(v.number(), v.integer())),
                    v.description('Array of IDs corresponding to associated groups'),
                    v.metadata({ examples: [[0, 1, 2]] }),
                  ),
                }),
              ),
            ),
            gravity: v.array(
              v.partial(
                v.object({
                  domain: v.pipe(v.string(), v.metadata({ examples: ['doubleclick.net'] })),
                  address: v.pipe(
                    v.string(),
                    v.description('Address of the list this domain was found on'),
                    v.metadata({
                      examples: [
                        'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                      ],
                    }),
                  ),
                  comment: v.pipe(
                    v.nullable(v.string()),
                    v.description('Optional comment of the list'),
                    v.metadata({ examples: ['I needed to block this because of XYZ'] }),
                  ),
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether this list is enabled'),
                    v.metadata({ examples: [true] }),
                  ),
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Database ID of the associated list'),
                    v.metadata({ examples: [0] }),
                  ),
                  type: v.pipe(
                    v.picklist(['allow', 'block']),
                    v.description('String specifying list type'),
                  ),
                  date_added: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of list addition'),
                    v.metadata({ examples: [1664624500] }),
                  ),
                  date_modified: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of last list modification'),
                    v.metadata({ examples: [1664624500] }),
                  ),
                  date_updated: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Unix timestamp of last local update of this list'),
                    v.metadata({ examples: [1664624500] }),
                  ),
                  number: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of entries in the list'),
                    v.metadata({ examples: [7] }),
                  ),
                  invalid_domains: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of invalid domains in the list'),
                    v.metadata({ examples: [0] }),
                  ),
                  abp_entries: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of ABP entries in the list'),
                    v.metadata({ examples: [0] }),
                  ),
                  status: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Status of the list'),
                    v.metadata({ examples: [1] }),
                  ),
                  groups: v.pipe(
                    v.array(v.pipe(v.number(), v.integer())),
                    v.description('Array of IDs corresponding to associated groups'),
                    v.metadata({ examples: [[0, 1, 2]] }),
                  ),
                }),
              ),
            ),
            parameters: v.partial(
              v.object({
                partial: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether partial matching was requested. Note that partial matching may not find complex regex entries.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                N: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Maximum number of results to be returned (per type)'),
                  v.metadata({ examples: [20] }),
                ),
                domain: v.pipe(
                  v.string(),
                  v.description('(Part of) domain to be searched for'),
                  v.metadata({ examples: ['doubleclick.net'] }),
                ),
                debug: v.pipe(
                  v.boolean(),
                  v.description('Whether debug information was requested'),
                  v.metadata({ examples: [false] }),
                ),
              }),
            ),
            results: v.partial(
              v.object({
                domains: v.partial(
                  v.object({
                    exact: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of exactly matching domains'),
                      v.metadata({ examples: [1] }),
                    ),
                    regex: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of regex matching domains'),
                      v.metadata({ examples: [2] }),
                    ),
                  }),
                ),
                gravity: v.partial(
                  v.object({
                    allow: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of allow matches (antigravity)'),
                      v.metadata({ examples: [0] }),
                    ),
                    block: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of block matches (gravity)'),
                      v.metadata({ examples: [1] }),
                    ),
                  }),
                ),
                total: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Total number of matches'),
                  v.metadata({ examples: [4] }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})

export const getDocsHandler = defineHandler({})

export const getPaddHandler = defineHandler({
  query: v.partial(
    v.object({
      full: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.intersect([
    v.partial(
      v.object({
        recent_blocked: v.pipe(
          v.nullable(v.string()),
          v.description('Most recent blocked domain'),
          v.metadata({ examples: ['bad.example.com'] }),
        ),
        top_domain: v.pipe(
          v.nullable(v.string()),
          v.description('Most requested domain'),
          v.metadata({ examples: ['good.example.com'] }),
        ),
        top_blocked: v.pipe(
          v.nullable(v.string()),
          v.description('Most blocked domain'),
          v.metadata({ examples: ['bad.example.com'] }),
        ),
        top_client: v.pipe(
          v.nullable(v.string()),
          v.description('Most active client'),
          v.metadata({ examples: ['localhost'] }),
        ),
        active_clients: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of active clients'),
          v.metadata({ examples: [22] }),
        ),
        gravity_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Gravity list size'),
          v.metadata({ examples: [225382] }),
        ),
        blocking: v.pipe(
          v.string(),
          v.description('Blocking status'),
          v.metadata({ examples: ['enabled'] }),
        ),
        queries: v.partial(
          v.object({
            total: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total number of queries within the last 24 hours'),
              v.metadata({ examples: [92258] }),
            ),
            blocked: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of blocked queries'),
              v.metadata({ examples: [4784] }),
            ),
            percent_blocked: v.pipe(
              v.number(),
              v.description('Percentage of blocked queries'),
              v.metadata({ examples: [5.18] }),
            ),
            query_frequency: v.pipe(
              v.number(),
              v.description('Average number of queries per second'),
              v.metadata({ examples: [1.1] }),
            ),
          }),
        ),
        cache: v.partial(
          v.object({
            size: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total cache size'),
              v.metadata({ examples: [10000] }),
            ),
            inserted: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of inserted cache entries'),
              v.metadata({ examples: [233] }),
            ),
            evicted: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of evicted cache entries'),
              v.metadata({ examples: [0] }),
            ),
          }),
        ),
        iface: v.pipe(
          v.partial(
            v.object({
              v4: v.pipe(
                v.partial(
                  v.object({
                    addr: v.pipe(
                      v.nullable(v.string()),
                      v.description('Primary address'),
                      v.metadata({ examples: ['192.168.2.11'] }),
                    ),
                    rx_bytes: v.pipe(
                      v.partial(
                        v.object({
                          value: v.pipe(v.number(), v.metadata({ examples: [76.46] })),
                          unit: v.pipe(v.string(), v.metadata({ examples: ['G'] })),
                        }),
                      ),
                      v.description('Received bytes'),
                    ),
                    tx_bytes: v.pipe(
                      v.partial(
                        v.object({
                          value: v.pipe(v.number(), v.metadata({ examples: [68.58] })),
                          unit: v.pipe(v.string(), v.metadata({ examples: ['G'] })),
                        }),
                      ),
                      v.description('Transmitted bytes'),
                    ),
                    num_addrs: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of addresses on the interface'),
                      v.metadata({ examples: [1] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Interface name'),
                      v.metadata({ examples: ['eth0'] }),
                    ),
                    gw_addr: v.pipe(
                      v.nullable(v.string()),
                      v.description('Gateway address'),
                      v.metadata({ examples: ['192.168.2.1'] }),
                    ),
                  }),
                ),
                v.description('IPv4 interface'),
              ),
              v6: v.pipe(
                v.partial(
                  v.object({
                    addr: v.pipe(
                      v.nullable(v.string()),
                      v.description('Primary address'),
                      v.metadata({ examples: ['fe80::b0e4:1b1e:7b7d:5855'] }),
                    ),
                    num_addrs: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of addresses on the interface'),
                      v.metadata({ examples: [3] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('Interface name'),
                      v.metadata({ examples: ['eth0'] }),
                    ),
                    gw_addr: v.pipe(
                      v.nullable(v.string()),
                      v.description('Gateway address'),
                      v.metadata({ examples: ['fe80::b0e4:1b1e:7b7d:1b1e'] }),
                    ),
                  }),
                ),
                v.description('IPv6 interface'),
              ),
            }),
          ),
          v.description('Default interfaces'),
        ),
        node_name: v.pipe(
          v.string(),
          v.description("Pi-hole host's name"),
          v.metadata({ examples: ['pihole'] }),
        ),
        host_model: v.pipe(
          v.nullable(v.string()),
          v.description('Host model'),
          v.metadata({ examples: ['Raspberry Pi 3 Model B Plus Rev 1.3'] }),
        ),
        config: v.pipe(
          v.partial(
            v.object({
              dhcp_active: v.pipe(
                v.boolean(),
                v.description('DHCP server status'),
                v.metadata({ examples: [true] }),
              ),
              dhcp_start: v.pipe(
                v.string(),
                v.description('DHCP start address'),
                v.metadata({ examples: ['192.168.0.1'] }),
              ),
              dhcp_end: v.pipe(
                v.string(),
                v.description('DHCP end address'),
                v.metadata({ examples: ['192.168.0.254'] }),
              ),
              dhcp_ipv6: v.pipe(
                v.boolean(),
                v.description('DHCPv6 server status'),
                v.metadata({ examples: [false] }),
              ),
              dns_domain: v.pipe(
                v.string(),
                v.description('DNS domain'),
                v.metadata({ examples: ['lan'] }),
              ),
              dns_port: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('DNS port'),
                v.metadata({ examples: [53] }),
              ),
              dns_num_upstreams: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of upstream DNS servers'),
                v.metadata({ examples: [1] }),
              ),
              dns_dnssec: v.pipe(
                v.boolean(),
                v.description('DNSSEC status'),
                v.metadata({ examples: [true] }),
              ),
              dns_revServer_active: v.pipe(
                v.boolean(),
                v.description('Reverse DNS server status'),
                v.metadata({ examples: [false] }),
              ),
              privacy_level: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Privacy level'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
          v.description('Pi-hole configuration (excerpt)'),
        ),
        '%cpu': v.pipe(v.number(), v.description('CPU usage'), v.metadata({ examples: [0] })),
        '%mem': v.pipe(v.number(), v.description('Memory usage'), v.metadata({ examples: [1.5] })),
        pid: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("FTL's process ID"),
          v.metadata({ examples: [1639] }),
        ),
        sensors: v.partial(
          v.object({
            cpu_temp: v.pipe(
              v.nullable(v.number()),
              v.description('CPU temperature'),
              v.metadata({ examples: [45] }),
            ),
            hot_limit: v.pipe(
              v.number(),
              v.description('Temperature limit'),
              v.metadata({ examples: [80] }),
            ),
            unit: v.pipe(
              v.string(),
              v.description('Temperature unit'),
              v.metadata({ examples: ['C'] }),
            ),
          }),
        ),
      }),
    ),
    v.partial(
      v.object({
        system: v.partial(
          v.object({
            uptime: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('How long the system has been running (seconds)'),
              v.metadata({ examples: [67906] }),
            ),
            memory: v.pipe(
              v.partial(
                v.object({
                  ram: v.pipe(
                    v.partial(
                      v.object({
                        total: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total RAM'),
                          v.metadata({ examples: [10317877] }),
                        ),
                        free: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total free RAM'),
                          v.metadata({ examples: [308736] }),
                        ),
                        used: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Used RAM'),
                          v.metadata({ examples: [8920416] }),
                        ),
                        available: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total available RAM'),
                          v.metadata({ examples: [972304] }),
                        ),
                        '%used': v.pipe(
                          v.number(),
                          v.description('Used RAM in percent'),
                          v.metadata({ examples: [26.854] }),
                        ),
                      }),
                    ),
                    v.description('RAM'),
                  ),
                  swap: v.pipe(
                    v.partial(
                      v.object({
                        total: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total swap'),
                          v.metadata({ examples: [10317877] }),
                        ),
                        used: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Used swap'),
                          v.metadata({ examples: [8920416] }),
                        ),
                        free: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total free swap memory'),
                          v.metadata({ examples: [308736] }),
                        ),
                        '%used': v.pipe(
                          v.number(),
                          v.description('Used swap in percent'),
                          v.metadata({ examples: [1.67] }),
                        ),
                      }),
                    ),
                    v.description('swap memory'),
                  ),
                }),
              ),
              v.description('Memory info given in kilobytes'),
            ),
            procs: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of current processes'),
              v.metadata({ examples: [1452] }),
            ),
            cpu: v.pipe(
              v.partial(
                v.object({
                  nprocs: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Number of available processors'),
                    v.metadata({ examples: [8] }),
                  ),
                  '%cpu': v.pipe(
                    v.number(),
                    v.description(
                      'Total CPU usage in percent (may be higher than 100% on multi-core systems and negative if the value cannot be computed)',
                    ),
                    v.metadata({ examples: [0] }),
                  ),
                  load: v.pipe(
                    v.partial(
                      v.object({
                        raw: v.pipe(
                          v.array(v.number()),
                          v.description('raw values'),
                          v.metadata({ examples: [[0.58, 0.65, 0.67]] }),
                        ),
                        percent: v.pipe(
                          v.array(v.number()),
                          v.description('raw values'),
                          v.metadata({ examples: [[7.25, 8.125, 8.375]] }),
                        ),
                      }),
                    ),
                    v.description('1, 5, and 15 minute load averages'),
                  ),
                }),
              ),
              v.description('CPU info'),
            ),
            ftl: v.pipe(
              v.partial(
                v.object({
                  '%mem': v.pipe(
                    v.number(),
                    v.description('Percentage of total RAM memory used by FTL'),
                    v.metadata({ examples: [0.1] }),
                  ),
                  '%cpu': v.pipe(
                    v.number(),
                    v.description('Percentage of total CPU used by FTL'),
                    v.metadata({ examples: [1.2] }),
                  ),
                }),
              ),
              v.description('FTL process info'),
            ),
          }),
        ),
      }),
    ),
    v.partial(
      v.object({
        version: v.partial(
          v.object({
            core: v.partial(
              v.object({
                local: v.partial(
                  v.object({
                    branch: v.pipe(
                      v.nullable(v.string()),
                      v.description('Local Pi-hole Core branch'),
                      v.metadata({ examples: ['development'] }),
                    ),
                    version: v.pipe(
                      v.nullable(v.string()),
                      v.description('Local Pi-hole Core version'),
                      v.metadata({ examples: ['v6.1'] }),
                    ),
                    hash: v.pipe(
                      v.nullable(v.string()),
                      v.description('Local Pi-hole Core hash'),
                      v.metadata({ examples: ['955e36a9'] }),
                    ),
                  }),
                ),
                remote: v.partial(
                  v.object({
                    version: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Remote (Github) Pi-hole Core version (null if on custom branch)',
                      ),
                      v.metadata({ examples: ['v6.1'] }),
                    ),
                    hash: v.pipe(
                      v.nullable(v.string()),
                      v.description('Remote (Github) Pi-hole Core hash'),
                      v.metadata({ examples: ['955e36a9'] }),
                    ),
                  }),
                ),
              }),
            ),
            web: v.partial(
              v.object({
                local: v.partial(
                  v.object({
                    branch: v.pipe(
                      v.nullable(v.string()),
                      v.description('Local Pi-hole Web branch'),
                      v.metadata({ examples: ['devel'] }),
                    ),
                    version: v.pipe(
                      v.nullable(v.string()),
                      v.description('Local Pi-hole Web version'),
                      v.metadata({ examples: ['v6.1'] }),
                    ),
                    hash: v.pipe(
                      v.nullable(v.string()),
                      v.description('Local Pi-hole Web hash'),
                      v.metadata({ examples: ['f69f7e88'] }),
                    ),
                  }),
                ),
                remote: v.partial(
                  v.object({
                    version: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Remote (Github) Pi-hole Web version (null if on custom branch)',
                      ),
                      v.metadata({ examples: ['v6.1'] }),
                    ),
                    hash: v.pipe(
                      v.nullable(v.string()),
                      v.description('Remote (Github) Pi-hole Web hash'),
                      v.metadata({ examples: ['f69f7e88'] }),
                    ),
                  }),
                ),
              }),
            ),
            ftl: v.partial(
              v.object({
                local: v.partial(
                  v.object({
                    branch: v.pipe(
                      v.nullable(v.string()),
                      v.description('Local Pi-hole FTL branch'),
                      v.metadata({ examples: ['development'] }),
                    ),
                    version: v.pipe(
                      v.nullable(v.string()),
                      v.description('Local Pi-hole FTL version'),
                      v.metadata({ examples: ['v6.1'] }),
                    ),
                    hash: v.pipe(
                      v.nullable(v.string()),
                      v.description('Local Pi-hole FTL hash'),
                      v.metadata({ examples: ['64441ed6-dirty'] }),
                    ),
                    date: v.pipe(
                      v.nullable(v.string()),
                      v.description('Build time of your local Pi-hole FTL'),
                      v.metadata({ examples: ['2023-01-09 20:25:24 +0100'] }),
                    ),
                  }),
                ),
                remote: v.partial(
                  v.object({
                    version: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Remote (Github) Pi-hole FTL version (null if on custom branch)',
                      ),
                      v.metadata({ examples: ['v6.1'] }),
                    ),
                    hash: v.pipe(
                      v.nullable(v.string()),
                      v.description('Remote (Github) Pi-hole FTL hash'),
                      v.metadata({ examples: ['64441ed6'] }),
                    ),
                  }),
                ),
              }),
            ),
            docker: v.partial(
              v.object({
                local: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Local Pi-hole Docker image version (`null` if not running in Docker)',
                  ),
                  v.metadata({ examples: ['v6.1'] }),
                ),
                remote: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Remote (Docker Hub) Pi-hole Docker image version (`null` if not running in Docker)',
                  ),
                  v.metadata({ examples: ['v6.1'] }),
                ),
              }),
            ),
          }),
        ),
      }),
    ),
    Paths1authDeleteResponses404ContentApplication1jsonSchema,
  ]),
})
