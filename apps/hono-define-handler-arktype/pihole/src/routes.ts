import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const QuerySidSecurityScheme = { type: 'apiKey', in: 'query', name: 'sid' }
export const CookieSidSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'sid' }
export const HeaderSidSecurityScheme = { type: 'apiKey', in: 'header', name: 'sid' }
export const XHeaderSidSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-FTL-SID' }
export const QueryPasswordSecurityScheme = { type: 'apiKey', in: 'query', name: 'password' }

export const getAuthHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        session: type({
          valid: type('boolean').describe('Valid session indicator (client is authenticated)'),
          totp: type('boolean').describe('Whether 2FA (TOTP) is enabled on this Pi-hole'),
          sid: type('string | null').describe('Session ID'),
          'csrf?': type('string | null').describe('CSRF token'),
          validity: type('number.integer').describe(
            'Remaining lifetime of this session unless refreshed (seconds)',
          ),
          message: type('string | null').describe(
            'Human-readable message describing the session status',
          ),
        }).describe('Session object'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postAuthHandler = defineHandler({
  json: {
    '~standard': type({
      'password?': type('string').describe('Password to be used for login'),
      'totp?': type('number.integer').describe(
        'Time-based one-time password (TOTP) token, required when 2FA is enabled',
      ),
    }).describe('Password to be sent to the API')['~standard'],
  },
  response: {
    '~standard': type(Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const deleteAuthHandler = defineHandler({})

export const deleteAuthSessionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getAuthSessionsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'sessions?': type(
          type({
            'id?': type('number').describe('Session ID'),
            'current_session?': type('boolean').describe(
              'Indicator if this is the current session',
            ),
            'valid?': type('boolean').describe(
              'Valid session indicator (existing sessions may be invalid due to timeout)',
            ),
            'tls?': type({
              'login?': type('boolean').describe(
                'Indicator if TLS (end-to-end encryption) has been used during login for this session',
              ),
              'mixed?': type('boolean').describe(
                'Indicator if TLS (end-to-end encryption) is used only partially for this session',
              ),
            }).describe('TLS (end-to-end encryption) information'),
            'app?': type('boolean').describe(
              'Indicator if this session was initiated using an application password',
            ),
            'cli?': type('boolean').describe(
              'Indicator if this session was initiated using the command-line interface (CLI)',
            ),
            'login_at?': type('number.integer').describe(
              'Timestamp of login (seconds since epoch)',
            ),
            'last_active?': type('number.integer').describe(
              'Timestamp of last activity (seconds since epoch)',
            ),
            'valid_until?': type('number.integer').describe(
              'Timestamp of session expiration (seconds since epoch)',
            ),
            'remote_addr?': type('string').describe('IP address of the client'),
            'user_agent?': type('string | null').describe('User agent of the client (optional)'),
            'x_forwarded_for?': type('string | null').describe(
              'IP address of the client (if behind a proxy, optional)',
            ),
          }).describe('Session object'),
        ).array(),
      }).describe('List of all current sessions'),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getAuthTotpHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'totp?': type({
          'type?': 'string',
          'account?': 'string',
          'issuer?': 'string',
          'algorithm?': 'string',
          'digits?': 'number.integer',
          'period?': 'number.integer',
          'offset?': 'number.integer',
          'secret?': 'string',
          'codes?': 'number.integer[]',
        }),
      }).describe('TOTP secret suggestion'),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getAuthAppHandler = defineHandler({
  response: {
    '~standard': type(
      type({ 'app?': type({ 'password?': 'string', 'hash?': 'string' }) }).describe(
        'Application password',
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getStatsSummaryHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'queries?': type({
          'total?': type('number.integer').describe('Total number of queries'),
          'blocked?': type('number.integer').describe('Number of blocked queries'),
          'percent_blocked?': type('number').describe('Percent of blocked queries'),
          'unique_domains?': type('number.integer').describe('Number of unique domains FTL knows'),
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
            'GRAVITY_CNAME?': type('number.integer').describe('Type GRAVITY_CNAME queries'),
            'REGEX_CNAME?': type('number.integer').describe('Type REGEX_CNAME queries'),
            'DENYLIST_CNAME?': type('number.integer').describe('Type DENYLIST_CNAME queries'),
            'RETRIED?': type('number.integer').describe('Type RETRIED queries'),
            'RETRIED_DNSSEC?': type('number.integer').describe('Type RETRIED_DNSSEC queries'),
            'IN_PROGRESS?': type('number.integer').describe('Type IN_PROGRESS queries'),
            'DBBUSY?': type('number.integer').describe('Type DBBUSY queries'),
            'SPECIAL_DOMAIN?': type('number.integer').describe('Type SPECIAL_DOMAIN queries'),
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
          'total?': type('number.integer').describe('Total number of clients seen by FTL'),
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
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getStatsDatabaseSummaryHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'sum_queries?': type('number.integer').describe('Total number of queries'),
        'sum_blocked?': type('number.integer').describe('Total number of blocked queries'),
        'percent_blocked?': type('number').describe('Percentage of blocked queries'),
        'total_clients?': type('number.integer').describe('Total number of clients'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getStatsUpstreamsHandler = defineHandler({
  response: {
    '~standard': type(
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
        'forwarded_queries?': type('number.integer').describe('Number of forwarded queries'),
        'total_queries?': type('number.integer').describe('Total number of queries'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getStatsDatabaseUpstreamsHandler = defineHandler({
  response: {
    '~standard': type(Paths1stats1upstreamsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getStatsTopDomainsHandler = defineHandler({
  query: {
    '~standard': type({
      'blocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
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
        'blocked_queries?': type('number.integer').describe('Number of blocked queries'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getStatsDatabaseTopDomainsHandler = defineHandler({
  response: {
    '~standard': type(Paths1stats1topDomainsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getStatsTopClientsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'clients?': type(
          type({
            'ip?': type('string').describe('Client IP address (can be either IPv4 or IPv6)'),
            'name?': type('string').describe('Client hostname (if available)'),
            'count?': type('number.integer').describe('Number of queries this client has made'),
          }),
        )
          .array()
          .describe('Array of clients'),
        'total_queries?': type('number.integer').describe('Total number of queries'),
        'blocked_queries?': type('number.integer').describe('Number of blocked queries'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getStatsDatabaseTopClientsHandler = defineHandler({
  response: {
    '~standard': type(Paths1stats1topClientsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getStatsQueryTypesHandler = defineHandler({
  response: {
    '~standard': type(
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
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getStatsDatabaseQueryTypesHandler = defineHandler({
  response: {
    '~standard': type(Paths1stats1queryTypesGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getStatsRecentBlockedHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ 'blocked?': type('string[]').describe('List of blocked domains') }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getHistoryHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'history?': type(
          type({
            'timestamp?': type('number').describe('Timestamp'),
            'total?': type('number.integer').describe('Total number of queries'),
            'cached?': type('number.integer').describe('Number of cached queries'),
            'blocked?': type('number.integer').describe('Number of blocked queries'),
            'forwarded?': type('number.integer').describe('Number of forwarded queries'),
          }),
        )
          .array()
          .describe('Data array'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getHistoryClientsHandler = defineHandler({
  query: {
    '~standard': type({
      'N?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'clients?': type({
          '[string]': type({
            'name?': type('string | null').describe('Client name'),
            'total?': type('number.integer').describe('Total number of queries'),
          }),
        }).describe('Data corresponding to the individual clients'),
        'history?': type(
          type({
            'timestamp?': type('number').describe('Timestamp'),
            'data?': type({
              '[string]': type('number.integer').describe(
                'Number of queries for the corresponding client',
              ),
            }).describe('Data corresponding to the individual clients'),
          }),
        )
          .array()
          .describe('Data array'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getHistoryDatabaseHandler = defineHandler({
  query: {
    '~standard': type({
      from: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      until: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(Paths1historyGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getHistoryDatabaseClientsHandler = defineHandler({
  response: {
    '~standard': type(Paths1history1clientsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getQueriesHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'queries?': type(
          type({
            'id?': type('number.integer').describe('Query ID in the long-term database'),
            'time?': type('number').describe('Timestamp'),
            'type?': type('string').describe('Query type'),
            'domain?': type('string').describe('Queried domain'),
            'cname?': type('string | null').describe('Domain blocked during deep CNAME inspection'),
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
            'upstream?': type('string | null').describe('IP or name + port of upstream server'),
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
        'recordsTotal?': type('number.integer').describe('Total number of available queries'),
        'recordsFiltered?': type('number.integer').describe(
          'Number of available queries after filtering',
        ),
        'draw?': type('number.integer').describe('DataTables-specific integer (echos input value)'),
        'earliest_timestamp?': type('number').describe(
          'Earliest timestamp of queries in in-memory database (Unix time)',
        ),
        'earliest_timestamp_disk?': type('number').describe(
          'Earliest timestamp of queries in on-disk database (Unix time)',
        ),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getQueriesSuggestionsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'suggestions?': type({
          'domain?': type('string[]').describe('Array of suggested domains'),
          'client_ip?': type('string[]').describe('Array of suggested client IP addresses'),
          'client_name?': type('string[]').describe('Array of suggested client names'),
          'upstream?': type('string[]').describe('Array of suggested upstreams'),
          'type?': type('string[]').describe('Array of suggested query types'),
          'status?': type('string[]').describe('Array of suggested query statuses'),
          'reply?': type('string[]').describe('Array of suggested query replies'),
          'dnssec?': type('string[]').describe('Array of suggested DNSSEC statuses'),
        }),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getDnsBlockingHandler = defineHandler({
  response: {
    '~standard': type(
      type(
        type({
          'blocking?': type("'enabled' | 'disabled' | 'failed' | 'unknown'").describe(
            'Blocking status',
          ),
        }),
      ).and(Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postDnsBlockingHandler = defineHandler({
  json: {
    '~standard': type(type({ 'blocking?': type('boolean').describe('Blocking status') })).and(
      type({
        'timer?': type('number | null').describe(
          'Remaining seconds until blocking mode is automatically changed',
        ),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type(
      type(Paths1dns1blockingGetResponses200ContentApplication1jsonSchemaAllOf0).and(
        Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getDomainsTypeKindDomainHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
})

export const putDomainsTypeKindDomainHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type({ 'type?': type("'allow' | 'deny'").describe('String specifying domain type') }),
            ).and(
              type({
                'kind?': type("'exact' | 'regex'").describe('String specifying domain kind'),
              }),
            ),
          ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1),
        ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2),
      ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
  response: {
    '~standard': type(
      type(Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf0).and(
        Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf1,
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const deleteDomainsTypeKindDomainHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
})

export const getDomainsTypeKindHandler = defineHandler({
  param: { '~standard': type({ kind: "'exact' | 'regex'" })['~standard'] },
})

export const postDomainsTypeKindHandler = defineHandler({
  param: { '~standard': type({ kind: "'exact' | 'regex'" })['~standard'] },
  json: {
    '~standard': type(
      type(
        type(
          type({
            'domain?': type(type('string').describe('Domain')).or(
              type('string[]').describe('array of domains'),
            ),
          }),
        ).and(
          type({
            'comment?': type('string | null').describe(
              'User-provided free-text comment for this domain',
            ),
          }),
        ),
      ).and(type({ 'groups?': type('number.integer[]').describe('Array of group IDs') })),
    ).and(type({ 'enabled?': type('boolean').describe('Status of domain') }))['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'domains?': type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type({
                            'domain?':
                              Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesDomainOneOf0,
                          }),
                        ).and(
                          type({
                            'unicode?': type('string').describe(
                              'Unicode domain (may be different from `domain` if punycode-encoding is used)',
                            ),
                          }),
                        ),
                      ).and(
                        Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf0,
                      ),
                    ).and(
                      Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
                    ),
                  ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1),
                ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2),
              ).and(Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3),
            ).and(
              type({
                'id?': type('number.integer').describe('Database ID'),
                'date_added?': type('number.integer').describe('Unix timestamp of domain addition'),
                'date_modified?': type('number.integer').describe(
                  'Unix timestamp of last domain modification',
                ),
              }),
            ),
          )
            .array()
            .describe('Array of domains'),
        }),
      ).and(
        type({
          'processed?': type(
            type({
              'success?': type(
                type({ 'item?': type('string').describe('Domain that was added to the database') }),
              )
                .array()
                .describe('Array of domains that were successfully added to the database.\n'),
              'errors?': type(
                type({
                  'item?': type('string').describe(
                    'Domain that could not be added to the database',
                  ),
                  'error?': type('string').describe('Error message'),
                }),
              )
                .array()
                .describe('Array of errors that occurred during processing.\n'),
            }),
          )
            .or('null')
            .describe(
              'Object containing the number of domains that were successfully\nadded to the database and the number of domains that could not be\nadded to the database.\n',
            ),
        }),
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getDomainsTypeHandler = defineHandler({
  param: { '~standard': type({ type: "'allow' | 'deny'" })['~standard'] },
})

export const getDomainsHandler = defineHandler({})

export const postDomainsBatchDeleteHandler = defineHandler({
  json: {
    '~standard': type(
      type({
        item: type('string').describe('Domain to delete'),
        type: type("'allow' | 'deny'").describe('Type of domain to delete'),
        kind: type("'exact' | 'regex'").describe('Kind of domain to delete'),
      }),
    ).array()['~standard'],
  },
})

export const getGroupsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: {
    '~standard': type(Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const putGroupsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type(
        type({
          'name?':
            Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesNameOneOf0,
        }),
      ).and(Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1),
    ).and(Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2)['~standard'],
  },
  response: {
    '~standard': type(
      type(Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
        Paths1groupsPostResponses201ContentApplication1jsonSchemaAllOf1,
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const deleteGroupsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const getGroupsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'groups?': type(
          type(
            type(
              type(Paths1groups1NamePutRequestBodyContentApplication1jsonSchemaAllOf0).and(
                Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1,
              ),
            ).and(Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2),
          ).and(
            type({
              'id?': type('number.integer').describe('Database ID'),
              'date_added?': type('number.integer').describe('Unix timestamp of item addition'),
              'date_modified?': type('number.integer').describe(
                'Unix timestamp of last item modification',
              ),
            }),
          ),
        ).array(),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postGroupsHandler = defineHandler({
  json: {
    '~standard': type(
      type(
        type({
          'name?': type(type('string').describe('Group name')).or(
            type('string[]').describe('array of group names'),
          ),
        }),
      ).and(
        type({
          'comment?': type('string | null').describe(
            'User-provided free-text comment for this group',
          ),
        }),
      ),
    ).and(type({ 'enabled?': type('boolean').describe('Status of item') }))['~standard'],
  },
  response: {
    '~standard': type(
      type(Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
        type({
          'processed?': type(
            type({
              'success?': type(
                type({ 'item?': type('string').describe('Group that was added to the database') }),
              )
                .array()
                .describe('Array of groups that were successfully added to the database.\n'),
              'errors?': type(
                type({
                  'item?': type('string').describe('Group that could not be added to the database'),
                  'error?': type('string').describe('Error message'),
                }),
              )
                .array()
                .describe('Array of errors that occurred during processing.\n'),
            }),
          )
            .or('null')
            .describe(
              'Object containing the number of groups that were successfully\nadded to the database and the number of groups that could not be\nadded to the database.\n',
            ),
        }),
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postGroupsBatchDeleteHandler = defineHandler({
  json: {
    '~standard': type(type({ item: type('string').describe('group name') })).array()['~standard'],
  },
})

export const getClientsClientHandler = defineHandler({
  param: { '~standard': type({ client: 'string' })['~standard'] },
  response: {
    '~standard': type(Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const putClientsClientHandler = defineHandler({
  param: { '~standard': type({ client: 'string' })['~standard'] },
  json: {
    '~standard': type(
      type(Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1).and(
        Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2,
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
  response: {
    '~standard': type(
      type(Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
        Paths1clientsPostResponses201ContentApplication1jsonSchemaAllOf1,
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const deleteClientsClientHandler = defineHandler({
  param: { '~standard': type({ client: 'string' })['~standard'] },
})

export const getClientsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'clients?': type(
          type(
            type(
              type(
                type({
                  'client?':
                    Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf0PropertiesClientOneOf0,
                }),
              ).and(Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1),
            ).and(Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2),
          ).and(
            type({
              'id?': type('number.integer').describe('Database ID'),
              'date_added?': type('number.integer').describe('Unix timestamp of item addition'),
              'date_modified?': type('number.integer').describe(
                'Unix timestamp of last item modification',
              ),
              'name?': type('string | null').describe('hostname (only if available)'),
            }),
          ),
        )
          .array()
          .describe('Array of clients'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postClientsHandler = defineHandler({
  json: {
    '~standard': type(
      type(
        type(
          type({
            'client?': type(type('string').describe('client IP / MAC / hostname / interface')).or(
              type('string[]').describe('array of client IPs / MACs / hostnames / interfaces'),
            ),
          }),
        ).and(
          type({
            'comment?': type('string | null').describe(
              'User-provided free-text comment for this client',
            ),
          }),
        ),
      ).and(type({ 'groups?': type('number.integer[]').describe('Array of group IDs') })),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
  response: {
    '~standard': type(
      type(Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
        type({
          'processed?': type(
            type({
              'success?': type(
                type({ 'item?': type('string').describe('Client that was added to the database') }),
              )
                .array()
                .describe('Array of clients that were successfully added to the database.\n'),
              'errors?': type(
                type({
                  'item?': type('string').describe(
                    'Client that could not be added to the database',
                  ),
                  'error?': type('string').describe('Error message'),
                }),
              )
                .array()
                .describe('Array of errors that occurred during processing.\n'),
            }),
          )
            .or('null')
            .describe(
              'Object containing the number of clients that were successfully\nadded to the database and the number of clients that could not be\nadded to the database.\n',
            ),
        }),
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getClientsSuggestionsHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'clients?': type(
          type({
            'hwaddr?': 'string | null',
            'macVendor?': 'string | null',
            'lastQuery?': 'number.integer',
            'addresses?': type('string | null').describe('Comma-separated list of IP addresses'),
            'names?': type('string | null').describe(
              'Comma-separated list of hostnames (if available)',
            ),
          }),
        ).array(),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postClientsBatchDeleteHandler = defineHandler({
  json: {
    '~standard': type(
      type({ item: type('string').describe('client IP / MAC / hostname / interface') }),
    ).array()['~standard'],
  },
})

export const getListsListHandler = defineHandler({
  param: { '~standard': type({ list: 'string' })['~standard'] },
  response: {
    '~standard': type(Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const putListsListHandler = defineHandler({
  json: {
    '~standard': type(
      type(
        type(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1).and(
          type({ 'type?': type("'allow' | 'block'").describe('Type of list') }),
        ),
      ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
    ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3)['~standard'],
  },
  response: {
    '~standard': type(
      type(Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
        Paths1listsPostResponses201ContentApplication1jsonSchemaAllOf1,
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const deleteListsListHandler = defineHandler({})

export const getListsHandler = defineHandler({
  query: { '~standard': type({ 'type?': "'allow' | 'block'" })['~standard'] },
  response: {
    '~standard': type(
      type({
        'lists?': type(
          type(
            type(
              type(
                type(
                  type(
                    type({
                      'address?':
                        Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesAddressOneOf0,
                    }),
                  ).and(Paths1lists1ListPutRequestBodyContentApplication1jsonSchemaAllOf1),
                ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1),
              ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2),
            ).and(Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3),
          ).and(
            type({
              'id?': type('number.integer').describe('Database ID'),
              'date_added?': type('number.integer').describe('Unix timestamp of item addition'),
              'date_modified?': type('number.integer').describe(
                'Unix timestamp of last item modification',
              ),
              'date_updated?': type('number.integer').describe(
                'Unix timestamp of last update of list content',
              ),
              'number?': type('number.integer').describe('Number of VALID domains on this list'),
              'invalid_domains?': type('number.integer').describe(
                'Number of INVALID domains on this list',
              ),
              'abp_entries?': type('number.integer').describe('Number of ABP entries on this list'),
              'status?': type('number.integer').describe('List status'),
            }),
          ),
        )
          .array()
          .describe('Array of lists'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postListsHandler = defineHandler({
  query: { '~standard': type({ type: "'allow' | 'block'" })['~standard'] },
  json: {
    '~standard': type(
      type(
        type(
          type({
            'address?': type(type('string').describe('Address of the list')).or(
              type('string[]').describe('array of list addresses'),
            ),
          }),
        ).and(
          type({
            'comment?': type('string | null').describe(
              'User-provided free-text comment for this list',
            ),
          }),
        ),
      ).and(type({ 'groups?': type('number.integer[]').describe('Array of group IDs') })),
    ).and(type({ 'enabled?': type('boolean').describe('Status of domain') }))['~standard'],
  },
  response: {
    '~standard': type(
      type(Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0).and(
        type({
          'processed?': type(
            type({
              'success?': type(
                type({ 'item?': type('string').describe('List that was added to the database') }),
              )
                .array()
                .describe('Array of lists that were successfully added to the database.\n'),
              'errors?': type(
                type({
                  'item?': type('string').describe('List that could not be added to the database'),
                  'error?': type('string').describe('Error message'),
                }),
              )
                .array()
                .describe('Array of errors that occurred during processing.\n'),
            }),
          )
            .or('null')
            .describe(
              'Object containing the number of lists that were successfully\nadded to the database and the number of lists that could not be\nadded to the database.\n',
            ),
        }),
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postListsBatchDeleteHandler = defineHandler({
  json: {
    '~standard': type(
      type({
        'item?': type('string').describe('group name'),
        'type?': type("'allow' | 'block'").describe('Type of list'),
      }),
    ).array()['~standard'],
  },
})

export const getInfoClientHandler = defineHandler({
  response: {
    '~standard': type(
      type(
        type(
          type(
            type({ 'remote_addr?': type('string').describe('Address of requesting client') }),
          ).and(type({ 'http_version?': type('string').describe('HTTP version of request') })),
        ).and(type({ 'method?': type('string').describe('Request method') })),
      ).and(
        type({
          'headers?': type(
            type({
              'name?': type('string').describe('Header name'),
              'value?': type('string').describe('Header value'),
            }),
          )
            .array()
            .describe('Request headers'),
        }),
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getInfoSystemHandler = defineHandler({
  response: {
    '~standard': type(Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf1).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getInfoDatabaseHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'size?': type('number.integer').describe('Database size in bytes'),
        'type?': type('string').describe('Database file type'),
        'mode?': type('string').describe('Database file mode'),
        'atime?': type('number.integer').describe('Timestamp of last access'),
        'mtime?': type('number.integer').describe('Timestamp of last modification'),
        'ctime?': type('number.integer').describe('Timestamp of last status change'),
        'owner?': type({
          'user?': type({
            'uid?': type('number.integer').describe('UID of database owner'),
            'name?': type('string').describe('Name of database owner (user)'),
            'info?': type('string').describe('User info'),
          }),
          'group?': type({
            'gid?': type('number.integer').describe('GID of database owner'),
            'name?': type('string').describe('Name of database owner (group)'),
          }),
        }),
        'queries?': type('number.integer').describe('Number of queries in in-memory database'),
        'earliest_timestamp?': type('number').describe(
          'Unix timestamp of the earliest query in the in-memory database (Defaults to 0.0 if no queries are stored in memory)',
        ),
        'queries_disk?': type('number.integer').describe('Number of queries in on-disk database'),
        'earliest_timestamp_disk?': type('number').describe(
          'Unix timestamp of the earliest query in the on-disk database (Defaults to 0.0 if no queries are stored on disk)',
        ),
        'sqlite_version?': type('string').describe('Version of embedded SQLite3 engine'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getInfoFtlHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'ftl?': type({
          'database?': type({
            'gravity?': type('number.integer').describe(
              'Number of collected exact domains on blocking lists',
            ),
            'antigravity?': type('number.integer').describe(
              'Number of collected exact domains on allowing lists',
            ),
            'groups?': type('number.integer').describe('Number of groups'),
            'lists?': type('number.integer').describe('Number of lists'),
            'clients?': type('number.integer').describe('Number of configured clients'),
            'domains?': type({
              'allowed?': type({
                'total?': type('number.integer').describe('Number of allowed domains (total)'),
                'enabled?': type('number.integer').describe('Number of allowed domains (enabled)'),
              }),
              'denied?': type({
                'total?': type('number.integer').describe('Number of denied domains (total)'),
                'enabled?': type('number.integer').describe('Number of denied domains (enabled)'),
              }),
            }),
            'regex?': type({
              'allowed?': type({
                'total?': type('number.integer').describe(
                  'Number of allowed regex filters (total)',
                ),
                'enabled?': type('number.integer').describe(
                  'Number of allowed regex filters (enabled)',
                ),
              }),
              'denied?': type({
                'total?': type('number.integer').describe('Number of denied regex filters (total)'),
                'enabled?': type('number.integer').describe(
                  'Number of denied regex filters (enabled)',
                ),
              }),
            }),
          }),
          'privacy_level?': type('number.integer').describe('Currently used privacy level'),
          'query_frequency?': type('number').describe('Average number of queries per second'),
          'clients?': type({
            'total?': type('number.integer').describe(
              'Number of clients FTL has seen in its lfetime',
            ),
            'active?': type('number.integer').describe('Number of clients actively using FTL'),
          }),
          'pid?': type('number.integer').describe('PID of FTL process'),
          'uptime?': type('number').describe('Uptime of FTL in milliseconds'),
          '%mem?': type('number').describe('Percentage of total RAM memory used by FTL'),
          '%cpu?': type('number').describe(
            'Percentage of total CPU used by FTL (ten seconds average)',
          ),
          'allow_destructive?': type('boolean').describe(
            'Whether or not FTL is allowed to perform destructive actions',
          ),
          'dnsmasq?': type({
            'dns_cache_inserted?': type('number.integer').describe(
              'Number of inserted entries in DNS cache',
            ),
            'dns_cache_live_freed?': type('number.integer').describe(
              'Number of freed live entries in DNS cache',
            ),
            'dns_queries_forwarded?': type('number.integer').describe(
              'Number of forwarded DNS queries',
            ),
            'dns_auth_answered?': type('number.integer').describe(
              'Number of DNS queries for authoritative zones',
            ),
            'dns_local_answered?': type('number.integer').describe(
              'Number of DNS queries answered from local cache',
            ),
            'dns_stale_answered?': type('number.integer').describe(
              'Number of DNS queries answered from local cache (stale entries)',
            ),
            'dns_unanswered?': type('number.integer').describe('Number of unanswered DNS queries'),
            'bootp?': type('number.integer').describe('Number of BOOTP requests'),
            'pxe?': type('number.integer').describe('Number of PXE requests'),
            'dhcp_ack?': type('number.integer').describe('Number of DHCP ACK'),
            'dhcp_decline?': type('number.integer').describe('Number of DHCP DECLINE'),
            'dhcp_discover?': type('number.integer').describe('Number of DHCP DISCOVER'),
            'dhcp_inform?': type('number.integer').describe('Number of DHCP INFORM'),
            'dhcp_nak?': type('number.integer').describe('Number of DHCP NAK'),
            'dhcp_offer?': type('number.integer').describe('Number of DHCP OFFER'),
            'dhcp_release?': type('number.integer').describe('Number of DHCP RELEASE'),
            'dhcp_request?': type('number.integer').describe('Number of DHCP REQUEST'),
            'noanswer?': type('number.integer').describe(
              'Number of DHCP requests without answer (rapid commit)',
            ),
            'leases_allocated_4?': type('number.integer').describe(
              'Number of allocated IPv4 leases',
            ),
            'leases_pruned_4?': type('number.integer').describe('Number of pruned IPv4 leases'),
            'leases_allocated_6?': type('number.integer').describe(
              'Number of allocated IPv6 leases',
            ),
            'leases_pruned_6?': type('number.integer').describe('Number of pruned IPv6 leases'),
            'tcp_connections?': type('number.integer').describe('Number of dedicated TCP workers'),
            'dhcp_leasequery?': type('number.integer').describe('Number of DHCP lease queries'),
            'dhcp_lease_unassigned?': type('number.integer').describe(
              'Number of DHCP lease unassigned',
            ),
            'dhcp_lease_actve?': type('number.integer').describe('Number of DHCP lease active'),
            'dhcp_lease_unknown?': type('number.integer').describe('Number of DHCP lease unknown'),
            'dnssec_max_crypto_use?': type('number.integer').describe(
              'DNSSEC per-query crypto work HWM',
            ),
            'dnssec_max_sig_fail?': type('number.integer').describe(
              'DNSSEC per-RRSet signature fails HWM',
            ),
            'dnssec_max_work?': type('number.integer').describe('DNSSEC per-query subqueries HWM'),
          }).describe('Metrics from the embedded dnsmasq resolver'),
        }),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getInfoHostHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'host?': type({
          'uname?': type({
            'domainname?': 'string',
            'machine?': 'string',
            'nodename?': 'string',
            'release?': 'string',
            'sysname?': 'string',
            'version?': 'string',
          }),
          'model?': type('string | null').describe('Device model (if available, `null` otherwise)'),
          'dmi?': type({
            'bios?': type({
              'vendor?': type('string | null').describe(
                'BIOS vendor (if available, `null` otherwise)',
              ),
            }),
            'board?': type({
              'name?': type('string | null').describe(
                'Board name (if available, `null` otherwise)',
              ),
              'vendor?': type('string | null').describe(
                'Board vendor (if available, `null` otherwise)',
              ),
              'version?': type('string | null').describe(
                'Board version (if available, `null` otherwise)',
              ),
            }),
            'product?': type({
              'name?': type('string | null').describe(
                'Product name (if available, `null` otherwise)',
              ),
              'version?': type('string | null').describe(
                'Product version (if available, `null` otherwise)',
              ),
              'family?': type('string | null').describe(
                'Product family (if available, `null` otherwise)',
              ),
            }),
            'sys?': type({
              'vendor?': type('string | null').describe(
                'System vendor (if available, `null` otherwise)',
              ),
            }),
          }),
        }),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getInfoSensorsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'sensors?': type({
          'list?': type(
            type({
              'name?': type('string | null').describe(
                'Description of temperature sensor (if available, `null` otherwise)',
              ),
              'path?': type('string').describe('Short path of temperature sensor'),
              'source?': type('string').describe('Path-like device description'),
              'temps?': type(
                type({
                  'name?': type('string | null').describe(
                    'Description of temperature sensor (if available, `null` otherwise)',
                  ),
                  'value?': type('number').describe('Sensor value'),
                  'max?': type('number | null').describe(
                    'Maximum sensor value (if available, `null` otherwise)',
                  ),
                  'crit?': type('number | null').describe(
                    'Critical sensor value (if available, `null` otherwise)',
                  ),
                  'sensor?': type('string').describe('Short path of temperature sensor'),
                }),
              ).array(),
            }),
          )
            .array()
            .describe('Sensor information (temperature)'),
          'cpu_temp?': type('number | null').describe(
            'CPU temperature (best guess, may be *null* if no sensor can be reliably identified, please report if you encounter this)',
          ),
          'hot_limit?': type('number').describe(
            "Limit defined in FTL's config beyond which the CPU should be considered hot",
          ),
          'unit?': type('string').describe('Sensor value unit'),
        }),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getInfoVersionHandler = defineHandler({
  response: {
    '~standard': type(Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf2).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getInfoMessagesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'messages?': type(
          type({
            'id?': type('number.integer').describe('ID of message'),
            'timestamp?': type('number').describe('Unix timestamp of message'),
            'type?': type('string').describe('Message type'),
            'plain?': type('string').describe('Plain message'),
            'html?': type('string').describe('HTML-formatted message'),
          }),
        ).array(),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const deleteInfoMessagesMessageIdHandler = defineHandler({
  param: {
    '~standard': type({
      message_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getInfoMessagesCountHandler = defineHandler({
  response: {
    '~standard': type(type({ 'count?': type('number.integer').describe('Number of items') })).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getInfoMetricsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'metrics?': type({
          'dns?': type({
            'cache?': type({
              'size?': type('number.integer').describe('Cache size'),
              'inserted?': type('number.integer').describe('Number of inserted entries'),
              'evicted?': type('number.integer').describe('Number of evicted entries'),
              'expired?': type('number.integer').describe('Number of expired entries'),
              'immortal?': type('number.integer').describe('Number of immortal entries'),
              'content?': type(
                type({
                  'type?': type('number.integer').describe('RR type of cache entry'),
                  'name?': type('string').describe('RR name of cache entry'),
                  'count?': type({
                    'valid?': type('number.integer').describe('Number of valid cache entries'),
                    'stale?': type('number.integer').describe('Number of stale cache entries'),
                  }).describe('Number of cache entries for this RR type'),
                }),
              )
                .array()
                .describe('Array of valid DNS cache entries'),
            }).describe('Cache information'),
            'replies?': type({
              'forwarded?': type('number.integer').describe('Number of forwarded queries'),
              'unanswered?': type('number.integer').describe('Number of unanswered queries'),
              'local?': type('number.integer').describe(
                'Number of queries answered from local cache',
              ),
              'optimized?': type('number.integer').describe(
                'Number of queries answered from local cache (stale entries)',
              ),
              'auth?': type('number.integer').describe('Number of queries for authoritative zones'),
              'sum?': type('number.integer').describe('Total number of queries'),
            }),
          }).describe('DNS metrics'),
          'dhcp?': type({
            'ack?': type('number.integer').describe('Number of DHCP ACKs'),
            'nak?': type('number.integer').describe('Number of DHCP NAKs'),
            'decline?': type('number.integer').describe('Number of DHCP declines'),
            'offer?': type('number.integer').describe('Number of DHCP offers'),
            'discover?': type('number.integer').describe('Number of DHCP discovers'),
            'inform?': type('number.integer').describe('Number of DHCP informs'),
            'request?': type('number.integer').describe('Number of DHCP requests'),
            'release?': type('number.integer').describe('Number of DHCP releases'),
            'noanswer?': type('number.integer').describe('Number of DHCP requests without answer'),
            'bootp?': type('number.integer').describe('Number of BOOTP requests'),
            'pxe?': type('number.integer').describe('Number of PXE requests'),
            'leases?': type({
              'allocated_4?': type('number.integer').describe('Number of allocated IPv4 leases'),
              'pruned_4?': type('number.integer').describe('Number of pruned IPv4 leases'),
              'allocated_6?': type('number.integer').describe('Number of allocated IPv6 leases'),
              'pruned_6?': type('number.integer').describe('Number of pruned IPv6 leases'),
            }).describe('DHCP leases'),
          }).describe('DHCP metrics'),
        }),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getInfoLoginHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'https_port?': type('number.integer').describe(
          'HTTPS port of the Pi-hole webserver (0 if disabled)',
        ),
        'dns?': type('boolean').describe(
          'Whether the DNS server is up and running. False only in failed state',
        ),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getLogsDnsmasqHandler = defineHandler({
  response: {
    '~standard': type(Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getLogsFtlHandler = defineHandler({
  query: {
    '~standard': type({
      'nextID?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'log?': type(
          type({
            'timestamp?': type('number').describe(
              'Unix timestamp of log line creation (server time)',
            ),
            'message?': type('string').describe('Log line content'),
            'prio?': type('string | null').describe('Log line priority (if available)'),
          }),
        )
          .array()
          .describe('Request headers'),
        'nextID?': type('number.integer').describe(
          'Next ID to query if checking for new log lines',
        ),
        'pid?': type('number.integer').describe(
          'Process ID of FTL. When this changes, FTL was restarted and nextID should be reset to 0.',
        ),
        'file?': type('string').describe('Path to respective log file on disk'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getLogsWebserverHandler = defineHandler({
  response: {
    '~standard': type(Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getEndpointsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'endpoints?': type({
          'get?': type(
            type({
              'uri?': type('string').describe('URI'),
              'parameters?': type('string').describe('Parameters'),
            }),
          ).array(),
          'post?': type(
            type({
              'uri?': type('string').describe('URI'),
              'parameters?': type('string').describe('Parameters'),
            }),
          ).array(),
          'put?': type(
            type({
              'uri?': type('string').describe('URI'),
              'parameters?': type('string').describe('Parameters'),
            }),
          ).array(),
          'patch?': type(
            type({
              'uri?': type('string').describe('URI'),
              'parameters?': type('string').describe('Parameters'),
            }),
          ).array(),
          'delete?': type(
            type({
              'uri?': type('string').describe('URI'),
              'parameters?': type('string').describe('Parameters'),
            }),
          ).array(),
        }).describe('Endpoints'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const patchConfigHandler = defineHandler({
  query: {
    '~standard': type({
      'restart?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'config?': type({
          'dns?': type({
            'upstreams?': 'string[]',
            'CNAMEdeepInspect?': 'boolean',
            'blockESNI?': 'boolean',
            'EDNS0ECS?': 'boolean',
            'ignoreLocalhost?': 'boolean',
            'showDNSSEC?': 'boolean',
            'analyzeOnlyAandAAAA?': 'boolean',
            'piholePTR?': 'string',
            'replyWhenBusy?': 'string',
            'blockTTL?': 'number.integer',
            'hosts?': 'string[]',
            'domainNeeded?': 'boolean',
            'expandHosts?': 'boolean',
            'domain?': type({ 'name?': 'string', 'local?': 'boolean' }),
            'bogusPriv?': 'boolean',
            'dnssec?': 'boolean',
            'interface?': 'string',
            'hostRecord?': 'string',
            'listeningMode?': 'string',
            'queryLogging?': 'boolean',
            'cnameRecords?': 'string[]',
            'port?': 'number.integer',
            'localise?': 'boolean',
            'cache?': type({
              'size?': 'number.integer',
              'optimizer?': 'number.integer',
              'upstreamBlockedTTL?': 'number.integer',
              'rrtype?': 'string',
            }),
            'revServers?': 'string[]',
            'blocking?': type({ 'active?': 'boolean', 'mode?': 'string', 'edns?': 'string' }),
            'specialDomains?': type({
              'mozillaCanary?': 'boolean',
              'iCloudPrivateRelay?': 'boolean',
              'designatedResolver?': 'boolean',
            }),
            'reply?': type({
              'host?': type({
                'force4?': 'boolean',
                'force6?': 'boolean',
                'IPv4?': 'string',
                'IPv6?': 'string',
              }),
              'blocking?': type({
                'force4?': 'boolean',
                'force6?': 'boolean',
                'IPv4?': 'string',
                'IPv6?': 'string',
              }),
            }),
            'rateLimit?': type({ 'count?': 'number.integer', 'interval?': 'number.integer' }),
          }),
          'dhcp?': type({
            'active?': 'boolean',
            'start?': 'string',
            'end?': 'string',
            'router?': 'string',
            'netmask?': 'string',
            'leaseTime?': 'string',
            'ipv6?': 'boolean',
            'rapidCommit?': 'boolean',
            'multiDNS?': 'boolean',
            'logging?': 'boolean',
            'ignoreUnknownClients?': 'boolean',
            'hosts?': 'string[]',
          }),
          'ntp?': type({
            'ipv4?': type({ 'active?': 'boolean', 'address?': 'string' }),
            'ipv6?': type({ 'active?': 'boolean', 'address?': 'string' }),
            'sync?': type({
              'active?': 'boolean',
              'server?': 'string',
              'interval?': 'number.integer',
              'count?': 'number.integer',
              'rtc?': type({ 'set?': 'boolean', 'device?': 'string', 'utc?': 'boolean' }),
            }),
          }),
          'resolver?': type({
            'resolveIPv4?': 'boolean',
            'resolveIPv6?': 'boolean',
            'macNames?': 'boolean',
            'networkNames?': 'boolean',
            'refreshNames?': 'string',
          }),
          'database?': type({
            'DBimport?': 'boolean',
            'maxDBdays?': 'number.integer',
            'DBinterval?': 'number.integer',
            'useWAL?': 'boolean',
            'forceDisk?': 'boolean',
            'network?': type({ 'parseARPcache?': 'boolean', 'expire?': 'number.integer' }),
          }),
          'webserver?': type({
            'domain?': 'string',
            'acl?': 'string',
            'port?': 'string',
            'threads?': 'number.integer',
            'headers?': 'string[]',
            'serve_all?': 'boolean',
            'advancedOpts?': 'string[]',
            'session?': type({ 'timeout?': 'number.integer', 'restore?': 'boolean' }),
            'tls?': type({ 'cert?': 'string', 'validity?': 'number.integer' }),
            'paths?': type({ 'webroot?': 'string', 'webhome?': 'string', 'prefix?': 'string' }),
            'interface?': type({ 'boxed?': 'boolean', 'theme?': 'string' }),
            'api?': type({
              'max_sessions?': 'number.integer',
              'prettyJSON?': 'boolean',
              'password?': type('string').describe(
                '*Note:* Special write-only property used to change the password via the API.\n',
              ),
              'pwhash?': 'string',
              'totp_secret?': 'string',
              'app_pwhash?': 'string',
              'app_sudo?': 'boolean',
              'cli_pw?': 'boolean',
              'excludeClients?': 'string[]',
              'excludeDomains?': 'string[]',
              'maxHistory?': 'number.integer',
              'maxClients?': 'number.integer',
              'client_history_global_max?': 'boolean',
              'allow_destructive?': 'boolean',
              'temp?': type({ 'limit?': 'number', 'unit?': 'string' }),
            }),
          }),
          'files?': type({
            'pid?': 'string',
            'database?': 'string',
            'tmp_db?': 'string',
            'gravity?': 'string',
            'gravity_tmp?': 'string',
            'macvendor?': 'string',
            'pcap?': 'string',
            'log?': type({ 'ftl?': 'string', 'dnsmasq?': 'string', 'webserver?': 'string' }),
          }),
          'misc?': type({
            'nice?': 'number.integer',
            'delay_startup?': 'number.integer',
            'addr2line?': 'boolean',
            'etc_dnsmasq_d?': 'boolean',
            'privacylevel?': 'number.integer',
            'dnsmasq_lines?': 'string[]',
            'extraLogging?': 'boolean',
            'readOnly?': 'boolean',
            'normalizeCPU?': 'boolean',
            'hide_dnsmasq_warn?': 'boolean',
            'hide_connection_error?': 'boolean',
            'check?': type({
              'load?': 'boolean',
              'shmem?': 'number.integer',
              'disk?': 'number.integer',
            }),
          }),
          'debug?': type({
            'database?': 'boolean',
            'networking?': 'boolean',
            'locks?': 'boolean',
            'queries?': 'boolean',
            'flags?': 'boolean',
            'shmem?': 'boolean',
            'gc?': 'boolean',
            'arp?': 'boolean',
            'regex?': 'boolean',
            'api?': 'boolean',
            'tls?': 'boolean',
            'overtime?': 'boolean',
            'status?': 'boolean',
            'caps?': 'boolean',
            'dnssec?': 'boolean',
            'vectors?': 'boolean',
            'resolver?': 'boolean',
            'edns0?': 'boolean',
            'clients?': 'boolean',
            'aliasclients?': 'boolean',
            'events?': 'boolean',
            'helper?': 'boolean',
            'config?': 'boolean',
            'inotify?': 'boolean',
            'webserver?': 'boolean',
            'extra?': 'boolean',
            'reserved?': 'boolean',
            'ntp?': 'boolean',
            'netlink?': 'boolean',
            'timing?': 'boolean',
            'performance?': 'boolean',
            'all?': 'boolean',
          }),
        }),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
  response: {
    '~standard': type(Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const getConfigPropertiesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'config?': type({
          'read_only?': type(
            type({
              'key?': type('string').describe('The name of the read-only property'),
              'reason?': type('string').describe(
                'The reason why this property is read-only (machine-readable)',
              ),
              'description?': type('string').describe(
                'A human-readable description of the read-only reason',
              ),
            }),
          ).array(),
        }),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getConfigElementHandler = defineHandler({
  param: { '~standard': type({ element: 'string' })['~standard'] },
  response: {
    '~standard': type(Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0).and(
      Paths1authDeleteResponses404ContentApplication1jsonSchema,
    )['~standard'],
  },
})

export const putConfigElementValueHandler = defineHandler({
  param: { '~standard': type({ value: 'string' })['~standard'] },
})

export const deleteConfigElementValueHandler = defineHandler({})

export const getNetworkDevicesHandler = defineHandler({
  query: {
    '~standard': type({
      'max_devices?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_addresses?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'devices?': type(
          type({
            'id?': type('number.integer').describe('Device network table ID'),
            'hwaddr?': type('string').describe('MAC address of this device'),
            'interface?': type('string').describe('Interface this device is connected to'),
            'firstSeen?': type('number.integer').describe(
              'Unix timestamp when this device was first seen by your Pi-hole',
            ),
            'lastQuery?': type('number.integer').describe(
              'Unix timestamp when your Pi-hole received the last query from this device',
            ),
            'numQueries?': type('number.integer').describe(
              'Total number of queries your Pi-hole has received from this device',
            ),
            'macVendor?': type('string | null').describe(
              "Vendor name associated with the device's MAC address (if available)",
            ),
            'ips?': type(
              type({
                'ip?': type('string').describe('Associated IP address (can be IPv4 or IPv6)'),
                'name?': type('string | null').describe('Associated hostname (can be null)'),
                'lastSeen?': type('number.integer').describe(
                  'Unix timestamp when your Pi-hole has seen this address the last time',
                ),
                'nameUpdated?': type('number.integer').describe(
                  'Unix timestamp when device updated its hostname the last time',
                ),
              }),
            ).array(),
          }),
        )
          .array()
          .describe('Array of devices'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const deleteNetworkDevicesDeviceIdHandler = defineHandler({
  param: {
    '~standard': type({
      device_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getNetworkGatewayHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'gateway?': type(
          type({
            'family?': type('string').describe('Address family'),
            'interface?': type('string | null').describe(
              'Interface name (`null` for a multipath default route without a single outgoing interface)',
            ),
            'address?': type('string | null').describe(
              'Gateway address (`null` if the default route has no gateway address, e.g. a route via a point-to-point interface)',
            ),
            'local?': type('string[]').describe('Local interface addresses'),
          }),
        ).array(),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getNetworkRoutesHandler = defineHandler({
  query: {
    '~standard': type({
      'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'routes?': type(
          type({
            'gateway?': type('string').describe('Gateway address'),
            'family?': type("'inet' | 'inet6' | 'link' | 'mpls' | 'bridge' | '???'").describe(
              'Address family',
            ),
            'table?': type('number.integer').describe(
              'Routing table ID (0 = unspecified, 253 = default, 254 = local, 255 = local, other = user-defined)',
            ),
            'protocol?': type('string').describe('Routing protocol'),
            'scope?': type('string').describe('Routing scope'),
            'type?': type('string').describe('Routing type'),
            'flags?': type('string[]').describe('Array of route flags'),
            'oif?': type('string').describe('Outgoing interface'),
            'iif?': type('string').describe('Incoming interface'),
            'dst?': type('string').describe(
              'Destination address (or "default" for the default route)',
            ),
            'src?': type('string').describe('Source address'),
            'prefsrc?': type('string').describe('Preferred source address'),
            'priority?': type('number.integer').describe('Route priority'),
            'pref?': type('number.integer').describe('Route preference'),
          }),
        )
          .array()
          .describe('Array of routes'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getNetworkInterfacesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'interfaces?': type(
          type({
            'name?': type('string').describe('Interface name'),
            'speed?': type('number.integer | null').describe(
              'Speed of the interface in Mbit/s (`null` if not applicable)',
            ),
            'carrier?': type('boolean').describe('Whether the interface is connected'),
            'type?': type('string').describe('Type of the interface'),
            'flags?': type('string[]').describe('Array of address flags'),
            'state?': type('string').describe('State of the interface'),
            'proto_down?': type('boolean').describe(
              'Whether the interface is administratively down',
            ),
            'address?': type('string').describe('Interface hardware address'),
            'broadcast?': type('string').describe('Interface broadcast address'),
            'perm_address?': type('string').describe('Interface permanent hardware address'),
            'stats?': type({
              'rx_bytes?': type({
                'value?': type('number').describe('Number of received bytes'),
                'unit?': type('string').describe('Unit of the received bytes'),
              }).describe('Interface received bytes'),
              'tx_bytes?': type({
                'value?': type('number').describe('Number of transmitted bytes'),
                'unit?': type('string').describe('Unit of the transmitted bytes'),
              }).describe('Interface transmitted bytes'),
            }),
            'addresses?': type(
              type(
                type({
                  'address?': type('string').describe('Interface address'),
                  'address_type?': type('string').describe('Type of the interface address'),
                  'broadcast?': type('string').describe('Interface broadcast address'),
                  'broadcast_type?': type('string').describe('Type of the broadcast address'),
                  'local?': type('string').describe('Local address'),
                  'local_type?': type('string').describe('Type of the local address'),
                  'label?': type('string').describe('Interface label'),
                  'family?': type("'inet' | 'inet6' | 'link' | 'mpls' | 'bridge' | '???'").describe(
                    'Address family',
                  ),
                  'flags?': type('string[]').describe('Array of address flags'),
                  'prefixlen?': type('number.integer').describe(
                    'Prefix length of the interface address',
                  ),
                  'scope?': type('string').describe('Address scope'),
                  'prefered?': type('number.integer').describe(
                    'Preferred lifetime of the address (`4294967295` = forever)',
                  ),
                  'valid?': type('number.integer').describe(
                    'Valid lifetime of the address (`4294967295` = forever)',
                  ),
                  'cstamp?': type('number').describe('Creation timestamp of the address'),
                  'tstamp?': type('number').describe('Updated timestamp of the address'),
                }),
              ).array(),
            )
              .or('null')
              .describe('Array of associated IPv addresses'),
          }),
        )
          .array()
          .describe('Interface information'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getTeleporterHandler = defineHandler({})

export const postTeleporterHandler = defineHandler({
  form: {
    '~standard': type({
      'file?': 'File',
      'import?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type({
            'config?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Import Pi-hole configuration'),
            'dhcp_leases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Import Pi-hole DHCP leases'),
            'gravity?': type({
              'group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe("Import Pi-hole's groups table"),
              'adlist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe("Import Pi-hole's adlist table"),
              'adlist_by_group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe("Import Pi-hole's table relating adlist entries to groups"),
              'domainlist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe("Import Pi-hole's domainlist table"),
              'domainlist_by_group?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              )
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe("Import Pi-hole's table relating domainlist entries to groups"),
              'client?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe("Import Pi-hole's client table"),
              'client_by_group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe("Import Pi-hole's table relating client entries to groups"),
            }),
          }),
        )
          .or('null')
          .describe('A JSON object of files to import. If omitted, all files will be imported.'),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'files?': type('string[]').describe('Files (and gravity tables) imported from the archive'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postActionGravityHandler = defineHandler({
  query: {
    '~standard': type({
      'color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postActionRestartdnsHandler = defineHandler({
  response: {
    '~standard': type(
      Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0,
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postActionFlushLogsHandler = defineHandler({
  response: {
    '~standard': type(
      Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0,
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postActionFlushArpHandler = defineHandler({
  response: {
    '~standard': type(
      type({ 'status?': type('string').describe('Key indicating the status of the request') }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const postActionFlushNetworkHandler = defineHandler({
  response: {
    '~standard': type(
      Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0,
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getDhcpLeasesHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'leases?': type(
          type({
            'expires?': type('number.integer').describe(
              'Expiration time (0 = infinite lease, never expires)',
            ),
            'name?': type('string').describe('Hostname'),
            'hwaddr?': type('string').describe('Hardware (MAC) address'),
            'ip?': type('string').describe('IP address'),
            'clientid?': type('string').describe('Client ID'),
          }),
        )
          .array()
          .describe('DHCP leases'),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const deleteDhcpLeasesIpHandler = defineHandler({
  param: { '~standard': type({ ip: 'string' })['~standard'] },
})

export const getSearchDomainHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'partial?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'N?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'search?': type({
          'domains?': type(
            type({
              'domain?': 'string',
              'comment?': type('string | null').describe('Optional comment'),
              'enabled?': type('boolean').describe('Whether this entry is enabled'),
              'type?': type("'allow' | 'deny'").describe('String specifying domain type'),
              'kind?': type("'exact' | 'regex'").describe('String specifying domain kind'),
              'id?': type('number.integer').describe('Database ID'),
              'date_added?': type('number.integer').describe('Unix timestamp of addition'),
              'date_modified?': type('number.integer').describe(
                'Unix timestamp of last modification',
              ),
              'groups?': type('number.integer[]').describe(
                'Array of IDs corresponding to associated groups',
              ),
            }),
          ).array(),
          'gravity?': type(
            type({
              'domain?': 'string',
              'address?': type('string').describe('Address of the list this domain was found on'),
              'comment?': type('string | null').describe('Optional comment of the list'),
              'enabled?': type('boolean').describe('Whether this list is enabled'),
              'id?': type('number.integer').describe('Database ID of the associated list'),
              'type?': type("'allow' | 'block'").describe('String specifying list type'),
              'date_added?': type('number.integer').describe('Unix timestamp of list addition'),
              'date_modified?': type('number.integer').describe(
                'Unix timestamp of last list modification',
              ),
              'date_updated?': type('number.integer').describe(
                'Unix timestamp of last local update of this list',
              ),
              'number?': type('number.integer').describe('Number of entries in the list'),
              'invalid_domains?': type('number.integer').describe(
                'Number of invalid domains in the list',
              ),
              'abp_entries?': type('number.integer').describe('Number of ABP entries in the list'),
              'status?': type('number.integer').describe('Status of the list'),
              'groups?': type('number.integer[]').describe(
                'Array of IDs corresponding to associated groups',
              ),
            }),
          ).array(),
          'parameters?': type({
            'partial?': type('boolean').describe(
              'Whether partial matching was requested. Note that partial matching may not find complex regex entries.',
            ),
            'N?': type('number.integer').describe(
              'Maximum number of results to be returned (per type)',
            ),
            'domain?': type('string').describe('(Part of) domain to be searched for'),
            'debug?': type('boolean').describe('Whether debug information was requested'),
          }),
          'results?': type({
            'domains?': type({
              'exact?': type('number.integer').describe('Number of exactly matching domains'),
              'regex?': type('number.integer').describe('Number of regex matching domains'),
            }),
            'gravity?': type({
              'allow?': type('number.integer').describe('Number of allow matches (antigravity)'),
              'block?': type('number.integer').describe('Number of block matches (gravity)'),
            }),
            'total?': type('number.integer').describe('Total number of matches'),
          }),
        }),
      }),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})

export const getDocsHandler = defineHandler({})

export const getPaddHandler = defineHandler({
  query: {
    '~standard': type({
      'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(
          type({
            'recent_blocked?': type('string | null').describe('Most recent blocked domain'),
            'top_domain?': type('string | null').describe('Most requested domain'),
            'top_blocked?': type('string | null').describe('Most blocked domain'),
            'top_client?': type('string | null').describe('Most active client'),
            'active_clients?': type('number.integer').describe('Number of active clients'),
            'gravity_size?': type('number.integer').describe('Gravity list size'),
            'blocking?': type('string').describe('Blocking status'),
            'queries?': type({
              'total?': type('number.integer').describe(
                'Total number of queries within the last 24 hours',
              ),
              'blocked?': type('number.integer').describe('Number of blocked queries'),
              'percent_blocked?': type('number').describe('Percentage of blocked queries'),
              'query_frequency?': type('number').describe('Average number of queries per second'),
            }),
            'cache?': type({
              'size?': type('number.integer').describe('Total cache size'),
              'inserted?': type('number.integer').describe('Number of inserted cache entries'),
              'evicted?': type('number.integer').describe('Number of evicted cache entries'),
            }),
            'iface?': type({
              'v4?': type({
                'addr?': type('string | null').describe('Primary address'),
                'rx_bytes?': type({ 'value?': 'number', 'unit?': 'string' }).describe(
                  'Received bytes',
                ),
                'tx_bytes?': type({ 'value?': 'number', 'unit?': 'string' }).describe(
                  'Transmitted bytes',
                ),
                'num_addrs?': type('number.integer').describe(
                  'Number of addresses on the interface',
                ),
                'name?': type('string').describe('Interface name'),
                'gw_addr?': type('string | null').describe('Gateway address'),
              }).describe('IPv4 interface'),
              'v6?': type({
                'addr?': type('string | null').describe('Primary address'),
                'num_addrs?': type('number.integer').describe(
                  'Number of addresses on the interface',
                ),
                'name?': type('string').describe('Interface name'),
                'gw_addr?': type('string | null').describe('Gateway address'),
              }).describe('IPv6 interface'),
            }).describe('Default interfaces'),
            'node_name?': type('string').describe("Pi-hole host's name"),
            'host_model?': type('string | null').describe('Host model'),
            'config?': type({
              'dhcp_active?': type('boolean').describe('DHCP server status'),
              'dhcp_start?': type('string').describe('DHCP start address'),
              'dhcp_end?': type('string').describe('DHCP end address'),
              'dhcp_ipv6?': type('boolean').describe('DHCPv6 server status'),
              'dns_domain?': type('string').describe('DNS domain'),
              'dns_port?': type('number.integer').describe('DNS port'),
              'dns_num_upstreams?': type('number.integer').describe(
                'Number of upstream DNS servers',
              ),
              'dns_dnssec?': type('boolean').describe('DNSSEC status'),
              'dns_revServer_active?': type('boolean').describe('Reverse DNS server status'),
              'privacy_level?': type('number.integer').describe('Privacy level'),
            }).describe('Pi-hole configuration (excerpt)'),
            '%cpu?': type('number').describe('CPU usage'),
            '%mem?': type('number').describe('Memory usage'),
            'pid?': type('number.integer').describe("FTL's process ID"),
            'sensors?': type({
              'cpu_temp?': type('number | null').describe('CPU temperature'),
              'hot_limit?': type('number').describe('Temperature limit'),
              'unit?': type('string').describe('Temperature unit'),
            }),
          }),
        ).and(
          type({
            'system?': type({
              'uptime?': type('number.integer').describe(
                'How long the system has been running (seconds)',
              ),
              'memory?': type({
                'ram?': type({
                  'total?': type('number.integer').describe('Total RAM'),
                  'free?': type('number.integer').describe('Total free RAM'),
                  'used?': type('number.integer').describe('Used RAM'),
                  'available?': type('number.integer').describe('Total available RAM'),
                  '%used?': type('number').describe('Used RAM in percent'),
                }).describe('RAM'),
                'swap?': type({
                  'total?': type('number.integer').describe('Total swap'),
                  'used?': type('number.integer').describe('Used swap'),
                  'free?': type('number.integer').describe('Total free swap memory'),
                  '%used?': type('number').describe('Used swap in percent'),
                }).describe('swap memory'),
              }).describe('Memory info given in kilobytes'),
              'procs?': type('number.integer').describe('Number of current processes'),
              'cpu?': type({
                'nprocs?': type('number.integer').describe('Number of available processors'),
                '%cpu?': type('number').describe(
                  'Total CPU usage in percent (may be higher than 100% on multi-core systems and negative if the value cannot be computed)',
                ),
                'load?': type({
                  'raw?': type('number[]').describe('raw values'),
                  'percent?': type('number[]').describe('raw values'),
                }).describe('1, 5, and 15 minute load averages'),
              }).describe('CPU info'),
              'ftl?': type({
                '%mem?': type('number').describe('Percentage of total RAM memory used by FTL'),
                '%cpu?': type('number').describe('Percentage of total CPU used by FTL'),
              }).describe('FTL process info'),
            }),
          }),
        ),
      ).and(
        type({
          'version?': type({
            'core?': type({
              'local?': type({
                'branch?': type('string | null').describe('Local Pi-hole Core branch'),
                'version?': type('string | null').describe('Local Pi-hole Core version'),
                'hash?': type('string | null').describe('Local Pi-hole Core hash'),
              }),
              'remote?': type({
                'version?': type('string | null').describe(
                  'Remote (Github) Pi-hole Core version (null if on custom branch)',
                ),
                'hash?': type('string | null').describe('Remote (Github) Pi-hole Core hash'),
              }),
            }),
            'web?': type({
              'local?': type({
                'branch?': type('string | null').describe('Local Pi-hole Web branch'),
                'version?': type('string | null').describe('Local Pi-hole Web version'),
                'hash?': type('string | null').describe('Local Pi-hole Web hash'),
              }),
              'remote?': type({
                'version?': type('string | null').describe(
                  'Remote (Github) Pi-hole Web version (null if on custom branch)',
                ),
                'hash?': type('string | null').describe('Remote (Github) Pi-hole Web hash'),
              }),
            }),
            'ftl?': type({
              'local?': type({
                'branch?': type('string | null').describe('Local Pi-hole FTL branch'),
                'version?': type('string | null').describe('Local Pi-hole FTL version'),
                'hash?': type('string | null').describe('Local Pi-hole FTL hash'),
                'date?': type('string | null').describe('Build time of your local Pi-hole FTL'),
              }),
              'remote?': type({
                'version?': type('string | null').describe(
                  'Remote (Github) Pi-hole FTL version (null if on custom branch)',
                ),
                'hash?': type('string | null').describe('Remote (Github) Pi-hole FTL hash'),
              }),
            }),
            'docker?': type({
              'local?': type('string | null').describe(
                'Local Pi-hole Docker image version (`null` if not running in Docker)',
              ),
              'remote?': type('string | null').describe(
                'Remote (Docker Hub) Pi-hole Docker image version (`null` if not running in Docker)',
              ),
            }),
          }),
        }),
      ),
    ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema)['~standard'],
  },
})
