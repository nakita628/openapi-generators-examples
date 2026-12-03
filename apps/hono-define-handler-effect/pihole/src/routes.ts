import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const QuerySidSecurityScheme = { type: 'apiKey', in: 'query', name: 'sid' }
export const CookieSidSecurityScheme = { type: 'apiKey', in: 'cookie', name: 'sid' }
export const HeaderSidSecurityScheme = { type: 'apiKey', in: 'header', name: 'sid' }
export const XHeaderSidSecurityScheme = { type: 'apiKey', in: 'header', name: 'X-FTL-SID' }
export const QueryPasswordSecurityScheme = { type: 'apiKey', in: 'query', name: 'password' }

export const getAuthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        session: Schema.Struct({
          valid: Schema.Boolean.annotate({
            description: 'Valid session indicator (client is authenticated)',
          }),
          totp: Schema.Boolean.annotate({
            description: 'Whether 2FA (TOTP) is enabled on this Pi-hole',
          }),
          sid: Schema.NullOr(Schema.String).annotate({ description: 'Session ID' }),
          csrf: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'CSRF token' }),
          ),
          validity: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Remaining lifetime of this session unless refreshed (seconds)',
          }),
          message: Schema.NullOr(Schema.String).annotate({
            description: 'Human-readable message describing the session status',
          }),
        }).annotate({ description: 'Session object' }),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postAuthHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      password: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Password to be used for login',
          jsonSchemaExamples: ['abcdef'],
        }),
      ),
      totp: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Time-based one-time password (TOTP) token, required when 2FA is enabled',
          jsonSchemaExamples: [123456],
        }),
      ),
    }).annotate({ description: 'Password to be sent to the API' }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(() => Paths1authGetResponses200ContentApplication1jsonSchemaAllOf0)
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const deleteAuthHandler = defineHandler({})

export const deleteAuthSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getAuthSessionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        sessions: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(Schema.Number.annotate({ description: 'Session ID' })),
              current_session: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Indicator if this is the current session',
                }),
              ),
              valid: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Valid session indicator (existing sessions may be invalid due to timeout)',
                }),
              ),
              tls: Schema.optionalKey(
                Schema.Struct({
                  login: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicator if TLS (end-to-end encryption) has been used during login for this session',
                    }),
                  ),
                  mixed: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Indicator if TLS (end-to-end encryption) is used only partially for this session',
                    }),
                  ),
                }).annotate({ description: 'TLS (end-to-end encryption) information' }),
              ),
              app: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicator if this session was initiated using an application password',
                }),
              ),
              cli: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Indicator if this session was initiated using the command-line interface (CLI)',
                }),
              ),
              login_at: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Timestamp of login (seconds since epoch)',
                }),
              ),
              last_active: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Timestamp of last activity (seconds since epoch)',
                }),
              ),
              valid_until: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Timestamp of session expiration (seconds since epoch)',
                }),
              ),
              remote_addr: Schema.optionalKey(
                Schema.String.annotate({ description: 'IP address of the client' }),
              ),
              user_agent: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'User agent of the client (optional)',
                }),
              ),
              x_forwarded_for: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'IP address of the client (if behind a proxy, optional)',
                }),
              ),
            }).annotate({ description: 'Session object' }),
          ).annotate({
            jsonSchemaExamples: [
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
      }).annotate({ description: 'List of all current sessions' })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getAuthTotpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        totp: Schema.optionalKey(
          Schema.Struct({
            type: Schema.optionalKey(Schema.String),
            account: Schema.optionalKey(Schema.String),
            issuer: Schema.optionalKey(Schema.String),
            algorithm: Schema.optionalKey(Schema.String),
            digits: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            secret: Schema.optionalKey(Schema.String),
            codes: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          }),
        ),
      }).annotate({ description: 'TOTP secret suggestion' })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getAuthAppHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        app: Schema.optionalKey(
          Schema.Struct({
            password: Schema.optionalKey(Schema.String),
            hash: Schema.optionalKey(Schema.String),
          }).annotate({
            jsonSchemaExamples: [
              {
                password: '7ua0rHPZixX6B3bTa5o4Dv08iyEIm/2q9qgLrF9MNVw=',
                hash: '$BALLOON-SHA256$v=1$s=1024,t=32$4ERwJD4XucRP4PcDHNLiAg==$kSy0Eou8RUVtK2UTbc5MCpItV8YC3VRuoGhoENxSQ2I=',
              },
            ],
          }),
        ),
      }).annotate({ description: 'Application password' })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getStatsSummaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        queries: Schema.optionalKey(
          Schema.Struct({
            total: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of queries',
                jsonSchemaExamples: [7497],
              }),
            ),
            blocked: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of blocked queries',
                jsonSchemaExamples: [3465],
              }),
            ),
            percent_blocked: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Percent of blocked queries',
                jsonSchemaExamples: [34.5],
              }),
            ),
            unique_domains: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of unique domains FTL knows',
                jsonSchemaExamples: [445],
              }),
            ),
            forwarded: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of queries that have been forwarded upstream',
                jsonSchemaExamples: [4574],
              }),
            ),
            cached: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of queries replied to from cache or local configuration',
                jsonSchemaExamples: [9765],
              }),
            ),
            frequency: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Average number of queries per second',
                jsonSchemaExamples: [1.1],
              }),
            ),
            types: Schema.optionalKey(
              Schema.Struct({
                A: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type A queries',
                    jsonSchemaExamples: [3643],
                  }),
                ),
                AAAA: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type AAAA queries',
                    jsonSchemaExamples: [123],
                  }),
                ),
                ANY: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type ANY queries',
                    jsonSchemaExamples: [3423],
                  }),
                ),
                SRV: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type SRV queries',
                    jsonSchemaExamples: [345],
                  }),
                ),
                SOA: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type SOA queries',
                    jsonSchemaExamples: [7567],
                  }),
                ),
                PTR: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type PTR queries',
                    jsonSchemaExamples: [456],
                  }),
                ),
                TXT: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type TXT queries',
                    jsonSchemaExamples: [85],
                  }),
                ),
                NAPTR: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type NAPTR queries',
                    jsonSchemaExamples: [346],
                  }),
                ),
                MX: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type MX queries',
                    jsonSchemaExamples: [457],
                  }),
                ),
                DS: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type DS queries',
                    jsonSchemaExamples: [456],
                  }),
                ),
                RRSIG: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type RRSIG queries',
                    jsonSchemaExamples: [345],
                  }),
                ),
                DNSKEY: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type DNSKEY queries',
                    jsonSchemaExamples: [55],
                  }),
                ),
                NS: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type NS queries',
                    jsonSchemaExamples: [868],
                  }),
                ),
                SVCB: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type SVCB queries',
                    jsonSchemaExamples: [645],
                  }),
                ),
                HTTPS: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type HTTPS queries',
                    jsonSchemaExamples: [4],
                  }),
                ),
                OTHER: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Queries of remaining types',
                    jsonSchemaExamples: [845],
                  }),
                ),
              }).annotate({ description: 'Number of individual queries' }),
            ),
            status: Schema.optionalKey(
              Schema.Struct({
                UNKNOWN: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type UNKNOWN queries',
                    jsonSchemaExamples: [3],
                  }),
                ),
                GRAVITY: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type GRAVITY queries',
                    jsonSchemaExamples: [72],
                  }),
                ),
                FORWARDED: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type FORWARDED queries',
                    jsonSchemaExamples: [533],
                  }),
                ),
                CACHE: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type CACHE queries',
                    jsonSchemaExamples: [32],
                  }),
                ),
                REGEX: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type REGEX queries',
                    jsonSchemaExamples: [84],
                  }),
                ),
                DENYLIST: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type DENYLIST queries',
                    jsonSchemaExamples: [31],
                  }),
                ),
                EXTERNAL_BLOCKED_IP: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type EXTERNAL_BLOCKED_IP queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                EXTERNAL_BLOCKED_NULL: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type EXTERNAL_BLOCKED_NULL queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                EXTERNAL_BLOCKED_NXRA: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type EXTERNAL_BLOCKED_NXRA queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                GRAVITY_CNAME: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type GRAVITY_CNAME queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                REGEX_CNAME: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type REGEX_CNAME queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                DENYLIST_CNAME: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type DENYLIST_CNAME queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                RETRIED: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type RETRIED queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                RETRIED_DNSSEC: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type RETRIED_DNSSEC queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                IN_PROGRESS: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type IN_PROGRESS queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                DBBUSY: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type DBBUSY queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                SPECIAL_DOMAIN: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type SPECIAL_DOMAIN queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                CACHE_STALE: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type CACHE_STALE queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                EXTERNAL_BLOCKED_EDE15: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type EXTERNAL_BLOCKED_EDE15 queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
              }).annotate({ description: 'Number of individual queries (by status)' }),
            ),
            replies: Schema.optionalKey(
              Schema.Struct({
                UNKNOWN: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type UNKNOWN replies',
                    jsonSchemaExamples: [3],
                  }),
                ),
                NODATA: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type NODATA replies',
                    jsonSchemaExamples: [72],
                  }),
                ),
                NXDOMAIN: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type NXDOMAIN replies',
                    jsonSchemaExamples: [533],
                  }),
                ),
                CNAME: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type CNAME replies',
                    jsonSchemaExamples: [32],
                  }),
                ),
                IP: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type IP replies',
                    jsonSchemaExamples: [84],
                  }),
                ),
                DOMAIN: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type DOMAIN replies',
                    jsonSchemaExamples: [31],
                  }),
                ),
                RRNAME: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type RRNAME replies',
                    jsonSchemaExamples: [0],
                  }),
                ),
                SERVFAIL: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type SERVFAIL replies',
                    jsonSchemaExamples: [0],
                  }),
                ),
                REFUSED: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type REFUSED replies',
                    jsonSchemaExamples: [0],
                  }),
                ),
                NOTIMP: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type NOTIMP replies',
                    jsonSchemaExamples: [0],
                  }),
                ),
                OTHER: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type OTHER replies',
                    jsonSchemaExamples: [0],
                  }),
                ),
                DNSSEC: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type DNSSEC replies',
                    jsonSchemaExamples: [31],
                  }),
                ),
                NONE: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type NONE replies',
                    jsonSchemaExamples: [0],
                  }),
                ),
                BLOB: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Type BLOB replies',
                    jsonSchemaExamples: [0],
                  }),
                ),
              }).annotate({ description: 'Number of individual replies' }),
            ),
          }),
        ),
        clients: Schema.optionalKey(
          Schema.Struct({
            active: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of active clients (seen in the last 24 hours)',
                jsonSchemaExamples: [10],
              }),
            ),
            total: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of clients seen by FTL',
                jsonSchemaExamples: [22],
              }),
            ),
          }),
        ),
        gravity: Schema.optionalKey(
          Schema.Struct({
            domains_being_blocked: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: "Number of domain on your Pi-hole's gravity list",
                jsonSchemaExamples: [104756],
              }),
            ),
            last_update: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Unix timestamp of last gravity update (may be `0` if unknown)',
                jsonSchemaExamples: [1725194639],
              }),
            ),
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getStatsDatabaseSummaryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        sum_queries: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of queries',
            jsonSchemaExamples: [29160],
          }),
        ),
        sum_blocked: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of blocked queries',
            jsonSchemaExamples: [6379],
          }),
        ),
        percent_blocked: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Percentage of blocked queries',
            jsonSchemaExamples: [21.9],
          }),
        ),
        total_clients: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of clients',
            jsonSchemaExamples: [10],
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getStatsUpstreamsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        upstreams: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              ip: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: "Upstream destination's IP address (can be either IPv4 or IPv6)",
                  jsonSchemaExamples: ['127.0.0.1'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: "Upstream destination's hostname (if available)",
                  jsonSchemaExamples: ['localhost'],
                }),
              ),
              port: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "Upstream destination's destination port (-1 if not applicable, e.g., for the local cache)",
                  jsonSchemaExamples: [53],
                }),
              ),
              count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of queries this upstream destination has been used for',
                  jsonSchemaExamples: [65445],
                }),
              ),
              statistics: Schema.optionalKey(
                Schema.Struct({
                  response: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Average response time of this upstream destination in seconds (0 if not applicable)',
                      jsonSchemaExamples: [0.0254856],
                    }),
                  ),
                  variance: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Standard deviation of the average response time (0 if not applicable)',
                      jsonSchemaExamples: [0.02058],
                    }),
                  ),
                }),
              ),
            }),
          ).annotate({ description: 'Array of upstream destinations' }),
        ),
        forwarded_queries: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of forwarded queries',
            jsonSchemaExamples: [6379],
          }),
        ),
        total_queries: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of queries',
            jsonSchemaExamples: [29160],
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getStatsDatabaseUpstreamsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1stats1upstreamsGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getStatsTopDomainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      blocked: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        domains: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              domain: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Requested domain',
                  jsonSchemaExamples: ['pi-hole.net'],
                }),
              ),
              count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of times this domain has been requested',
                  jsonSchemaExamples: [8516],
                }),
              ),
            }),
          ).annotate({ description: 'Array of domains' }),
        ),
        total_queries: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of queries',
            jsonSchemaExamples: [29160],
          }),
        ),
        blocked_queries: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of blocked queries',
            jsonSchemaExamples: [6379],
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getStatsDatabaseTopDomainsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1stats1topDomainsGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getStatsTopClientsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        clients: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              ip: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Client IP address (can be either IPv4 or IPv6)',
                  jsonSchemaExamples: ['192.168.0.44'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Client hostname (if available)',
                  jsonSchemaExamples: ['raspberrypi.lan'],
                }),
              ),
              count: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of queries this client has made',
                  jsonSchemaExamples: [5896],
                }),
              ),
            }),
          ).annotate({ description: 'Array of clients' }),
        ),
        total_queries: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of queries',
            jsonSchemaExamples: [29160],
          }),
        ),
        blocked_queries: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of blocked queries',
            jsonSchemaExamples: [6379],
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getStatsDatabaseTopClientsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1stats1topClientsGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getStatsQueryTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        types: Schema.optionalKey(
          Schema.Struct({
            A: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type A queries',
                jsonSchemaExamples: [18268],
              }),
            ),
            AAAA: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type AAAA queries',
                jsonSchemaExamples: [2332],
              }),
            ),
            ANY: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type ANY queries',
                jsonSchemaExamples: [0],
              }),
            ),
            SRV: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type SRV queries',
                jsonSchemaExamples: [6],
              }),
            ),
            SOA: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type SOA queries',
                jsonSchemaExamples: [44],
              }),
            ),
            PTR: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type PTR queries',
                jsonSchemaExamples: [389],
              }),
            ),
            TXT: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type TXT queries',
                jsonSchemaExamples: [0],
              }),
            ),
            NAPTR: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type NAPTR queries',
                jsonSchemaExamples: [1],
              }),
            ),
            MX: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type MX queries',
                jsonSchemaExamples: [109],
              }),
            ),
            DS: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type DS queries',
                jsonSchemaExamples: [596],
              }),
            ),
            RRSIG: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type RRSIG queries',
                jsonSchemaExamples: [25],
              }),
            ),
            DNSKEY: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type DNSKEY queries',
                jsonSchemaExamples: [240],
              }),
            ),
            NS: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type NS queries',
                jsonSchemaExamples: [18],
              }),
            ),
            SVCB: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type SVCB queries',
                jsonSchemaExamples: [0],
              }),
            ),
            HTTPS: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type HTTPS queries',
                jsonSchemaExamples: [11],
              }),
            ),
            OTHER: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Type OTHER queries',
                jsonSchemaExamples: [0],
              }),
            ),
          }).annotate({ description: 'Number of individual query types' }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getStatsDatabaseQueryTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1stats1queryTypesGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getStatsRecentBlockedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        blocked: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'List of blocked domains',
            jsonSchemaExamples: [['doubleclick.net']],
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getHistoryHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        history: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              timestamp: Schema.optionalKey(Schema.Number.annotate({ description: 'Timestamp' })),
              total: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total number of queries',
                }),
              ),
              cached: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of cached queries',
                }),
              ),
              blocked: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of blocked queries',
                }),
              ),
              forwarded: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of forwarded queries',
                }),
              ),
            }),
          ).annotate({
            description: 'Data array',
            jsonSchemaExamples: [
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
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getHistoryClientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      N: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        clients: Schema.optionalKey(
          Schema.Record(
            Schema.String,
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Client name' }),
              ),
              total: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total number of queries',
                }),
              ),
            }),
          ).annotate({
            description: 'Data corresponding to the individual clients',
            jsonSchemaExamples: [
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
        history: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              timestamp: Schema.optionalKey(Schema.Number.annotate({ description: 'Timestamp' })),
              data: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of queries for the corresponding client',
                  }),
                ).annotate({ description: 'Data corresponding to the individual clients' }),
              ),
            }),
          ).annotate({
            description: 'Data array',
            jsonSchemaExamples: [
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
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getHistoryDatabaseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      until: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1historyGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getHistoryDatabaseClientsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1history1clientsGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getQueriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      until: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      length: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      start: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      domain: Schema.optionalKey(Schema.String),
      client_ip: Schema.optionalKey(Schema.String),
      client_name: Schema.optionalKey(Schema.String),
      upstream: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      reply: Schema.optionalKey(Schema.String),
      dnssec: Schema.optionalKey(Schema.String),
      disk: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        queries: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Query ID in the long-term database',
                }),
              ),
              time: Schema.optionalKey(Schema.Number.annotate({ description: 'Timestamp' })),
              type: Schema.optionalKey(Schema.String.annotate({ description: 'Query type' })),
              domain: Schema.optionalKey(Schema.String.annotate({ description: 'Queried domain' })),
              cname: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Domain blocked during deep CNAME inspection',
                }),
              ),
              status: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Query status' }),
              ),
              client: Schema.optionalKey(
                Schema.Struct({
                  ip: Schema.optionalKey(
                    Schema.String.annotate({ description: "Requesting client's IP address" }),
                  ),
                  name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: "Requesting client's hostname (if available)",
                    }),
                  ),
                }),
              ),
              dnssec: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'DNSSEC status' }),
              ),
              reply: Schema.optionalKey(
                Schema.Struct({
                  type: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({ description: 'Reply type' }),
                  ),
                  time: Schema.optionalKey(
                    Schema.Number.annotate({
                      description:
                        'Time until the response was received (seconds, 0 if not available)',
                    }),
                  ),
                }),
              ),
              list_id: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description:
                    'ID of corresponding database table (adlist for anti-/gravity, else domainlist) (`NULL` if N/A)',
                }),
              ),
              upstream: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'IP or name + port of upstream server',
                }),
              ),
              ede: Schema.optionalKey(
                Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({ description: 'EDE code' }),
                  ),
                  text: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'EDE message (if available)',
                    }),
                  ),
                }).annotate({ description: 'Extended DNS Error (EDE) information' }),
              ),
            }),
          ).annotate({
            description: 'Data array',
            jsonSchemaExamples: [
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
        cursor: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'Database ID of most recent query to show (null when there are no queries to show, e.g., at privacy level 3)',
            jsonSchemaExamples: [175881],
          }),
        ),
        recordsTotal: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of available queries',
            jsonSchemaExamples: [1234],
          }),
        ),
        recordsFiltered: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of available queries after filtering',
            jsonSchemaExamples: [1234],
          }),
        ),
        draw: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'DataTables-specific integer (echos input value)',
            jsonSchemaExamples: [1],
          }),
        ),
        earliest_timestamp: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Earliest timestamp of queries in in-memory database (Unix time)',
            jsonSchemaExamples: [1581900000],
          }),
        ),
        earliest_timestamp_disk: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Earliest timestamp of queries in on-disk database (Unix time)',
            jsonSchemaExamples: [1580000000],
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getQueriesSuggestionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        suggestions: Schema.optionalKey(
          Schema.Struct({
            domain: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array of suggested domains',
                jsonSchemaExamples: [['pi-hole.net', 'amazon.com']],
              }),
            ),
            client_ip: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array of suggested client IP addresses',
              }),
            ),
            client_name: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array of suggested client names',
              }),
            ),
            upstream: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'Array of suggested upstreams' }),
            ),
            type: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array of suggested query types',
              }),
            ),
            status: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array of suggested query statuses',
              }),
            ),
            reply: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array of suggested query replies',
              }),
            ),
            dnssec: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Array of suggested DNSSEC statuses',
              }),
            ),
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getDnsBlockingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        blocking: Schema.optionalKey(
          Schema.Literals(['enabled', 'disabled', 'failed', 'unknown']).annotate({
            description: 'Blocking status',
            jsonSchemaExamples: ['enabled'],
          }),
        ),
      })
      const M1 = Schema.suspend(
        () => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
      )
      const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postDnsBlockingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        blocking: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description: 'Blocking status',
          jsonSchemaExamples: [true],
        }),
      }).fields,
      ...Schema.Struct({
        timer: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description: 'Remaining seconds until blocking mode is automatically changed',
            jsonSchemaExamples: [15],
          }),
        ),
      }).fields,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1dns1blockingGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Schema.suspend(
        () => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
      )
      const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getDomainsTypeKindDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
})

export const putDomainsTypeKindDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = (() => {
        const M0 = Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals(['allow', 'deny']).annotate({
              description: 'String specifying domain type',
              jsonSchemaExamples: ['allow'],
            }),
          ),
        })
        const M1 = Schema.Struct({
          kind: Schema.optionalKey(
            Schema.Literals(['exact', 'regex']).annotate({
              description: 'String specifying domain kind',
              jsonSchemaExamples: ['exact'],
            }),
          ),
        })
        const M2 = Schema.suspend(
          () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1,
        )
        const M3 = Schema.suspend(
          () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2,
        )
        const M4 = Schema.suspend(
          () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3,
        )
        const isAll = (
          input: unknown,
        ): input is typeof M0.Type &
          typeof M1.Type &
          typeof M2.Type &
          typeof M3.Type &
          typeof M4.Type =>
          Schema.is(M0)(input) &&
          Schema.is(M1)(input) &&
          Schema.is(M2)(input) &&
          Schema.is(M3)(input) &&
          Schema.is(M4)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
                Schema.decodeUnknownEffect(M2)(input),
                Schema.decodeUnknownEffect(M3)(input),
                Schema.decodeUnknownEffect(M4)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })()
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Schema.suspend(
        () => Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf1,
      )
      const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const deleteDomainsTypeKindDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
})

export const getDomainsTypeKindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.Literals(['exact', 'regex']) })),
})

export const postDomainsTypeKindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.Literals(['exact', 'regex']) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        domain: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: 'Domain',
              jsonSchemaExamples: ['testdomain.com'],
            }),
            Schema.Array(Schema.String).annotate({
              description: 'array of domains',
              jsonSchemaExamples: [['testdomain.com', 'otherdomain.de']],
            }),
          ]),
        ),
      }).fields,
      ...Schema.Struct({
        comment: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
          .annotate({
            description: 'User-provided free-text comment for this domain',
            jsonSchemaExamples: ['Some comment describing this domain'],
          }),
      }).fields,
      ...Schema.Struct({
        groups: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Array of group IDs',
          }),
        ),
      }).fields,
      ...Schema.Struct({
        enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description: 'Status of domain',
        }),
      }).fields,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        domains: Schema.optionalKey(
          Schema.Array(
            (() => {
              const M0 = Schema.Struct({
                domain: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesDomainOneOf0,
                  ),
                ),
              })
              const M1 = Schema.Struct({
                unicode: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Unicode domain (may be different from `domain` if punycode-encoding is used)',
                    jsonSchemaExamples: ['äbc.com'],
                  }),
                ),
              })
              const M2 = Schema.suspend(
                () =>
                  Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf0,
              )
              const M3 = Schema.suspend(
                () =>
                  Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
              )
              const M4 = Schema.suspend(
                () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1,
              )
              const M5 = Schema.suspend(
                () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2,
              )
              const M6 = Schema.suspend(
                () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3,
              )
              const M7 = Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Database ID',
                    readOnly: true,
                  }),
                ),
                date_added: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unix timestamp of domain addition',
                    readOnly: true,
                  }),
                ),
                date_modified: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unix timestamp of last domain modification',
                    readOnly: true,
                  }),
                ),
              })
              const isAll = (
                input: unknown,
              ): input is typeof M0.Type &
                typeof M1.Type &
                typeof M2.Type &
                typeof M3.Type &
                typeof M4.Type &
                typeof M5.Type &
                typeof M6.Type &
                typeof M7.Type =>
                Schema.is(M0)(input) &&
                Schema.is(M1)(input) &&
                Schema.is(M2)(input) &&
                Schema.is(M3)(input) &&
                Schema.is(M4)(input) &&
                Schema.is(M5)(input) &&
                Schema.is(M6)(input) &&
                Schema.is(M7)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                      Schema.decodeUnknownEffect(M2)(input),
                      Schema.decodeUnknownEffect(M3)(input),
                      Schema.decodeUnknownEffect(M4)(input),
                      Schema.decodeUnknownEffect(M5)(input),
                      Schema.decodeUnknownEffect(M6)(input),
                      Schema.decodeUnknownEffect(M7)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ).annotate({ description: 'Array of domains' }),
        ),
      })
      const M1 = Schema.Struct({
        processed: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              success: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Domain that was added to the database',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Array of domains that were successfully added to the database.\n',
                }),
              ),
              errors: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Domain that could not be added to the database',
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Error message' }),
                    ),
                  }),
                ).annotate({ description: 'Array of errors that occurred during processing.\n' }),
              ),
            }),
          ).annotate({
            description:
              'Object containing the number of domains that were successfully\nadded to the database and the number of domains that could not be\nadded to the database.\n',
            jsonSchemaExamples: [
              {
                success: [{ item: 'example.com' }, { item: 'example3.com' }],
                errors: [{ item: 'example2.com', error: 'The item is already present' }],
              },
            ],
          }),
        ),
      })
      const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getDomainsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['allow', 'deny']) })),
})

export const getDomainsHandler = defineHandler({})

export const postDomainsBatchDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        item: Schema.String.annotate({
          description: 'Domain to delete',
          jsonSchemaExamples: ['example.com'],
        }),
        type: Schema.Literals(['allow', 'deny']).annotate({
          description: 'Type of domain to delete',
          jsonSchemaExamples: ['allow'],
        }),
        kind: Schema.Literals(['exact', 'regex']).annotate({
          description: 'Kind of domain to delete',
          jsonSchemaExamples: ['exact'],
        }),
      }),
    ),
  ),
})

export const getGroupsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const putGroupsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        name: Schema.optionalKey(
          Schema.suspend(
            () =>
              Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesNameOneOf0,
          ),
        ),
      })
      const M1 = Schema.suspend(
        () => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1,
      )
      const M2 = Schema.suspend(
        () => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2,
      )
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Schema.suspend(
        () => Paths1groupsPostResponses201ContentApplication1jsonSchemaAllOf1,
      )
      const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const deleteGroupsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const getGroupsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        groups: Schema.optionalKey(
          Schema.Array(
            (() => {
              const M0 = Schema.suspend(
                () => Paths1groups1NamePutRequestBodyContentApplication1jsonSchemaAllOf0,
              )
              const M1 = Schema.suspend(
                () => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf1,
              )
              const M2 = Schema.suspend(
                () => Paths1groupsPostRequestBodyContentApplication1jsonSchemaAllOf2,
              )
              const M3 = Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Database ID',
                    jsonSchemaExamples: [1],
                    readOnly: true,
                  }),
                ),
                date_added: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unix timestamp of item addition',
                    jsonSchemaExamples: [1611239095],
                    readOnly: true,
                  }),
                ),
                date_modified: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unix timestamp of last item modification',
                    jsonSchemaExamples: [1611239099],
                    readOnly: true,
                  }),
                ),
              })
              const isAll = (
                input: unknown,
              ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
                Schema.is(M0)(input) &&
                Schema.is(M1)(input) &&
                Schema.is(M2)(input) &&
                Schema.is(M3)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                      Schema.decodeUnknownEffect(M2)(input),
                      Schema.decodeUnknownEffect(M3)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postGroupsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        name: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: 'Group name',
              jsonSchemaExamples: ['test_group'],
            }),
            Schema.Array(Schema.String).annotate({
              description: 'array of group names',
              jsonSchemaExamples: [['test1', 'test2', 'test3']],
            }),
          ]),
        ),
      }).fields,
      ...Schema.Struct({
        comment: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
          .annotate({
            description: 'User-provided free-text comment for this group',
            jsonSchemaExamples: ['Some comment for this group'],
          }),
      }).fields,
      ...Schema.Struct({
        enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description: 'Status of item',
          jsonSchemaExamples: [true],
        }),
      }).fields,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1groupsGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Schema.Struct({
        processed: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              success: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Group that was added to the database',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Array of groups that were successfully added to the database.\n',
                }),
              ),
              errors: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Group that could not be added to the database',
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Error message' }),
                    ),
                  }),
                ).annotate({ description: 'Array of errors that occurred during processing.\n' }),
              ),
            }),
          ).annotate({
            description:
              'Object containing the number of groups that were successfully\nadded to the database and the number of groups that could not be\nadded to the database.\n',
            jsonSchemaExamples: [
              {
                success: [{ item: 'Home-Automation' }, { item: 'Children' }],
                errors: [{ item: 'Garden', error: 'The item is already present' }],
              },
            ],
          }),
        ),
      })
      const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postGroupsBatchDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({ item: Schema.String.annotate({ description: 'group name' }) }),
    ).annotate({ jsonSchemaExamples: [[{ item: 'test1' }, { item: 'test2' }]] }),
  ),
})

export const getClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const putClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = (() => {
        const M0 = Schema.suspend(
          () => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
        )
        const M1 = Schema.suspend(
          () => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2,
        )
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })()
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Schema.suspend(
        () => Paths1clientsPostResponses201ContentApplication1jsonSchemaAllOf1,
      )
      const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const deleteClientsClientHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String })),
})

export const getClientsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        clients: Schema.optionalKey(
          Schema.Array(
            (() => {
              const M0 = Schema.Struct({
                client: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf0PropertiesClientOneOf0,
                  ),
                ),
              })
              const M1 = Schema.suspend(
                () => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
              )
              const M2 = Schema.suspend(
                () => Paths1clientsPostRequestBodyContentApplication1jsonSchemaAllOf0AllOf2,
              )
              const M3 = Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Database ID',
                    jsonSchemaExamples: [1],
                    readOnly: true,
                  }),
                ),
                date_added: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unix timestamp of item addition',
                    jsonSchemaExamples: [1611239095],
                    readOnly: true,
                  }),
                ),
                date_modified: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unix timestamp of last item modification',
                    jsonSchemaExamples: [1611239099],
                    readOnly: true,
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'hostname (only if available)',
                    jsonSchemaExamples: ['localhost'],
                    readOnly: true,
                  }),
                ),
              })
              const isAll = (
                input: unknown,
              ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
                Schema.is(M0)(input) &&
                Schema.is(M1)(input) &&
                Schema.is(M2)(input) &&
                Schema.is(M3)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                      Schema.decodeUnknownEffect(M2)(input),
                      Schema.decodeUnknownEffect(M3)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ).annotate({ description: 'Array of clients' }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postClientsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        ...Schema.Struct({
          client: Schema.optionalKey(
            Schema.Union([
              Schema.String.annotate({
                description: 'client IP / MAC / hostname / interface',
                jsonSchemaExamples: ['127.0.0.1'],
              }),
              Schema.Array(Schema.String).annotate({
                description: 'array of client IPs / MACs / hostnames / interfaces',
                jsonSchemaExamples: [['127.0.0.1', '192.168.2.12']],
              }),
            ]),
          ),
        }).fields,
        ...Schema.Struct({
          comment: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description: 'User-provided free-text comment for this client',
              jsonSchemaExamples: ['Some comment for this client'],
            }),
        }).fields,
        ...Schema.Struct({
          groups: Schema.Array(Schema.Number.check(Schema.isInt()))
            .pipe(Schema.withDecodingDefault(Effect.succeed([0])))
            .annotate({ description: 'Array of group IDs' }),
        }).fields,
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1clientsGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Schema.Struct({
        processed: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              success: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Client that was added to the database',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Array of clients that were successfully added to the database.\n',
                }),
              ),
              errors: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Client that could not be added to the database',
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Error message' }),
                    ),
                  }),
                ).annotate({ description: 'Array of errors that occurred during processing.\n' }),
              ),
            }),
          ).annotate({
            description:
              'Object containing the number of clients that were successfully\nadded to the database and the number of clients that could not be\nadded to the database.\n',
            jsonSchemaExamples: [
              {
                success: [{ item: '127.0.0.1' }, { item: '::1' }],
                errors: [{ item: '192.168.2.5', error: 'The item is already present' }],
              },
            ],
          }),
        ),
      })
      const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getClientsSuggestionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        clients: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              hwaddr: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  jsonSchemaExamples: ['12:34:56:78:9A:BC'],
                }),
              ),
              macVendor: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Espressif Inc.'] }),
              ),
              lastQuery: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1683305917] }),
              ),
              addresses: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Comma-separated list of IP addresses',
                  jsonSchemaExamples: ['127.0.0.1,::1'],
                }),
              ),
              names: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Comma-separated list of hostnames (if available)',
                  jsonSchemaExamples: ['localhost,ip6-localhost'],
                }),
              ),
            }),
          ),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postClientsBatchDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        item: Schema.String.annotate({ description: 'client IP / MAC / hostname / interface' }),
      }),
    ).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ list: Schema.String })),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0)
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const putListsListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1)
      const M1 = Schema.Struct({
        type: Schema.optionalKey(
          Schema.Literals(['allow', 'block']).annotate({
            description: 'Type of list',
            jsonSchemaExamples: ['block'],
          }),
        ),
      })
      const M2 = Schema.suspend(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2)
      const M3 = Schema.suspend(() => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3)
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0)
      const M1 = Schema.suspend(
        () => Paths1listsPostResponses201ContentApplication1jsonSchemaAllOf1,
      )
      const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const deleteListsListHandler = defineHandler({})

export const getListsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['allow', 'block'])) }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        lists: Schema.optionalKey(
          Schema.Array(
            (() => {
              const M0 = Schema.Struct({
                address: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesAddressOneOf0,
                  ),
                ),
              })
              const M1 = Schema.suspend(
                () => Paths1lists1ListPutRequestBodyContentApplication1jsonSchemaAllOf1,
              )
              const M2 = Schema.suspend(
                () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1,
              )
              const M3 = Schema.suspend(
                () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2,
              )
              const M4 = Schema.suspend(
                () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3,
              )
              const M5 = Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Database ID',
                    jsonSchemaExamples: [1],
                    readOnly: true,
                  }),
                ),
                date_added: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unix timestamp of item addition',
                    jsonSchemaExamples: [1611239095],
                    readOnly: true,
                  }),
                ),
                date_modified: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unix timestamp of last item modification',
                    jsonSchemaExamples: [1611239099],
                    readOnly: true,
                  }),
                ),
                date_updated: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unix timestamp of last update of list content',
                    jsonSchemaExamples: [1608435667],
                    readOnly: true,
                  }),
                ),
                number: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of VALID domains on this list',
                    jsonSchemaExamples: [20566],
                    readOnly: true,
                  }),
                ),
                invalid_domains: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of INVALID domains on this list',
                    jsonSchemaExamples: [0],
                    readOnly: true,
                  }),
                ),
                abp_entries: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of ABP entries on this list',
                    jsonSchemaExamples: [0],
                    readOnly: true,
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'List status',
                    jsonSchemaExamples: [2],
                    readOnly: true,
                  }),
                ),
              })
              const isAll = (
                input: unknown,
              ): input is typeof M0.Type &
                typeof M1.Type &
                typeof M2.Type &
                typeof M3.Type &
                typeof M4.Type &
                typeof M5.Type =>
                Schema.is(M0)(input) &&
                Schema.is(M1)(input) &&
                Schema.is(M2)(input) &&
                Schema.is(M3)(input) &&
                Schema.is(M4)(input) &&
                Schema.is(M5)(input)
              return Schema.Unknown.pipe(
                Schema.decodeTo(Schema.declare(isAll), {
                  decode: SchemaGetter.transformEffect((input) =>
                    Effect.all([
                      Schema.decodeUnknownEffect(M0)(input),
                      Schema.decodeUnknownEffect(M1)(input),
                      Schema.decodeUnknownEffect(M2)(input),
                      Schema.decodeUnknownEffect(M3)(input),
                      Schema.decodeUnknownEffect(M4)(input),
                      Schema.decodeUnknownEffect(M5)(input),
                    ]).pipe(
                      Effect.mapError((error) => error.issue),
                      Effect.flatMap((values) => {
                        const merged = values.every(
                          (value) =>
                            typeof value === 'object' && value !== null && !Array.isArray(value),
                        )
                          ? Object.assign({}, ...values)
                          : values[0]
                        return isAll(merged)
                          ? Effect.succeed(merged)
                          : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                      }),
                    ),
                  ),
                  encode: SchemaGetter.passthrough({ strict: false }),
                }),
              )
            })(),
          ).annotate({ description: 'Array of lists' }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postListsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['allow', 'block']) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        address: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: 'Address of the list',
              jsonSchemaExamples: ['https://hosts-file.net/ad_servers.txt'],
            }),
            Schema.Array(Schema.String).annotate({
              description: 'array of list addresses',
              jsonSchemaExamples: [['https://hosts-file.net/ad_servers.txt']],
            }),
          ]),
        ),
      }).fields,
      ...Schema.Struct({
        comment: Schema.NullOr(Schema.String)
          .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
          .annotate({
            description: 'User-provided free-text comment for this list',
            jsonSchemaExamples: ['Some comment for this list'],
          }),
      }).fields,
      ...Schema.Struct({
        groups: Schema.Array(Schema.Number.check(Schema.isInt()))
          .pipe(Schema.withDecodingDefault(Effect.succeed([0])))
          .annotate({ description: 'Array of group IDs' }),
      }).fields,
      ...Schema.Struct({
        enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
          description: 'Status of domain',
          jsonSchemaExamples: [true],
        }),
      }).fields,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(() => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0)
      const M1 = Schema.Struct({
        processed: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              success: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'List that was added to the database',
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Array of lists that were successfully added to the database.\n',
                }),
              ),
              errors: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    item: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'List that could not be added to the database',
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Error message' }),
                    ),
                  }),
                ).annotate({ description: 'Array of errors that occurred during processing.\n' }),
              ),
            }),
          ).annotate({
            description:
              'Object containing the number of lists that were successfully\nadded to the database and the number of lists that could not be\nadded to the database.\n',
            jsonSchemaExamples: [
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
      })
      const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postListsBatchDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        item: Schema.optionalKey(Schema.String.annotate({ description: 'group name' })),
        type: Schema.optionalKey(
          Schema.Literals(['allow', 'block']).annotate({ description: 'Type of list' }),
        ),
      }),
    ).annotate({
      jsonSchemaExamples: [
        [
          { item: 'https://hosts-file.net/ad_servers.txt', type: 'block' },
          { item: 'https://hosts-file.net/ad_servers2.txt', type: 'block' },
        ],
      ],
    }),
  ),
})

export const getInfoClientHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        remote_addr: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Address of requesting client',
            jsonSchemaExamples: ['127.0.0.1'],
          }),
        ),
      })
      const M1 = Schema.Struct({
        http_version: Schema.optionalKey(
          Schema.String.annotate({
            description: 'HTTP version of request',
            jsonSchemaExamples: ['1.1'],
          }),
        ),
      })
      const M2 = Schema.Struct({
        method: Schema.optionalKey(
          Schema.String.annotate({ description: 'Request method', jsonSchemaExamples: ['GET'] }),
        ),
      })
      const M3 = Schema.Struct({
        headers: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String.annotate({ description: 'Header name' })),
              value: Schema.optionalKey(Schema.String.annotate({ description: 'Header value' })),
            }),
          ).annotate({
            description: 'Request headers',
            jsonSchemaExamples: [
              [
                { name: 'Accept', value: 'application/json' },
                { name: 'Connection', value: 'keep-alive' },
                { name: 'Pragma', value: 'no-cache' },
              ],
            ],
          }),
        ),
      })
      const M4 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type &
        typeof M1.Type &
        typeof M2.Type &
        typeof M3.Type &
        typeof M4.Type =>
        Schema.is(M0)(input) &&
        Schema.is(M1)(input) &&
        Schema.is(M2)(input) &&
        Schema.is(M3)(input) &&
        Schema.is(M4)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
              Schema.decodeUnknownEffect(M4)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getInfoSystemHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(() => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf1)
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getInfoDatabaseHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Database size in bytes',
            jsonSchemaExamples: [3690496],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Database file type',
            jsonSchemaExamples: ['Regular file'],
          }),
        ),
        mode: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Database file mode',
            jsonSchemaExamples: ['rw-r--r--'],
          }),
        ),
        atime: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Timestamp of last access',
            jsonSchemaExamples: [1611742120],
          }),
        ),
        mtime: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Timestamp of last modification',
            jsonSchemaExamples: [1611742120],
          }),
        ),
        ctime: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Timestamp of last status change',
            jsonSchemaExamples: [1611742120],
          }),
        ),
        owner: Schema.optionalKey(
          Schema.Struct({
            user: Schema.optionalKey(
              Schema.Struct({
                uid: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'UID of database owner',
                    jsonSchemaExamples: [998],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of database owner (user)',
                    jsonSchemaExamples: ['pihole'],
                  }),
                ),
                info: Schema.optionalKey(
                  Schema.String.annotate({ description: 'User info', jsonSchemaExamples: [''] }),
                ),
              }),
            ),
            group: Schema.optionalKey(
              Schema.Struct({
                gid: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'GID of database owner',
                    jsonSchemaExamples: [998],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Name of database owner (group)',
                    jsonSchemaExamples: ['pihole'],
                  }),
                ),
              }),
            ),
          }),
        ),
        queries: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of queries in in-memory database',
            jsonSchemaExamples: [536956],
          }),
        ),
        earliest_timestamp: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Unix timestamp of the earliest query in the in-memory database (Defaults to 0.0 if no queries are stored in memory)',
            jsonSchemaExamples: [1611742120.5],
          }),
        ),
        queries_disk: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of queries in on-disk database',
            jsonSchemaExamples: [1234567],
          }),
        ),
        earliest_timestamp_disk: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Unix timestamp of the earliest query in the on-disk database (Defaults to 0.0 if no queries are stored on disk)',
            jsonSchemaExamples: [1608450520.3],
          }),
        ),
        sqlite_version: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Version of embedded SQLite3 engine',
            jsonSchemaExamples: ['3.34.0'],
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getInfoFtlHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        ftl: Schema.optionalKey(
          Schema.Struct({
            database: Schema.optionalKey(
              Schema.Struct({
                gravity: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of collected exact domains on blocking lists',
                    jsonSchemaExamples: [67906],
                  }),
                ),
                antigravity: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of collected exact domains on allowing lists',
                    jsonSchemaExamples: [0],
                  }),
                ),
                groups: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of groups',
                    jsonSchemaExamples: [6],
                  }),
                ),
                lists: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of lists',
                    jsonSchemaExamples: [1],
                  }),
                ),
                clients: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of configured clients',
                    jsonSchemaExamples: [5],
                  }),
                ),
                domains: Schema.optionalKey(
                  Schema.Struct({
                    allowed: Schema.optionalKey(
                      Schema.Struct({
                        total: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of allowed domains (total)',
                            jsonSchemaExamples: [67906],
                          }),
                        ),
                        enabled: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of allowed domains (enabled)',
                            jsonSchemaExamples: [4],
                          }),
                        ),
                      }),
                    ),
                    denied: Schema.optionalKey(
                      Schema.Struct({
                        total: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of denied domains (total)',
                            jsonSchemaExamples: [4],
                          }),
                        ),
                        enabled: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of denied domains (enabled)',
                            jsonSchemaExamples: [2],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                regex: Schema.optionalKey(
                  Schema.Struct({
                    allowed: Schema.optionalKey(
                      Schema.Struct({
                        total: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of allowed regex filters (total)',
                            jsonSchemaExamples: [67906],
                          }),
                        ),
                        enabled: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of allowed regex filters (enabled)',
                            jsonSchemaExamples: [4],
                          }),
                        ),
                      }),
                    ),
                    denied: Schema.optionalKey(
                      Schema.Struct({
                        total: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of denied regex filters (total)',
                            jsonSchemaExamples: [10],
                          }),
                        ),
                        enabled: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of denied regex filters (enabled)',
                            jsonSchemaExamples: [2],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              }),
            ),
            privacy_level: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Currently used privacy level',
                jsonSchemaExamples: [0],
              }),
            ),
            query_frequency: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Average number of queries per second',
                jsonSchemaExamples: [1.1],
              }),
            ),
            clients: Schema.optionalKey(
              Schema.Struct({
                total: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of clients FTL has seen in its lfetime',
                    jsonSchemaExamples: [10],
                  }),
                ),
                active: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of clients actively using FTL',
                    jsonSchemaExamples: [8],
                  }),
                ),
              }),
            ),
            pid: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'PID of FTL process',
                jsonSchemaExamples: [1234],
              }),
            ),
            uptime: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Uptime of FTL in milliseconds',
                jsonSchemaExamples: [123456789],
              }),
            ),
            '%mem': Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Percentage of total RAM memory used by FTL',
                jsonSchemaExamples: [0.1],
              }),
            ),
            '%cpu': Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Percentage of total CPU used by FTL (ten seconds average)',
                jsonSchemaExamples: [1.2],
              }),
            ),
            allow_destructive: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether or not FTL is allowed to perform destructive actions',
                jsonSchemaExamples: [true],
              }),
            ),
            dnsmasq: Schema.optionalKey(
              Schema.Struct({
                dns_cache_inserted: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of inserted entries in DNS cache',
                    jsonSchemaExamples: [8],
                  }),
                ),
                dns_cache_live_freed: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of freed live entries in DNS cache',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dns_queries_forwarded: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of forwarded DNS queries',
                    jsonSchemaExamples: [2],
                  }),
                ),
                dns_auth_answered: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DNS queries for authoritative zones',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dns_local_answered: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DNS queries answered from local cache',
                    jsonSchemaExamples: [74],
                  }),
                ),
                dns_stale_answered: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DNS queries answered from local cache (stale entries)',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dns_unanswered: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of unanswered DNS queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                bootp: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of BOOTP requests',
                    jsonSchemaExamples: [0],
                  }),
                ),
                pxe: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of PXE requests',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_ack: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP ACK',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_decline: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP DECLINE',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_discover: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP DISCOVER',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_inform: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP INFORM',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_nak: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP NAK',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_offer: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP OFFER',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_release: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP RELEASE',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_request: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP REQUEST',
                    jsonSchemaExamples: [0],
                  }),
                ),
                noanswer: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP requests without answer (rapid commit)',
                    jsonSchemaExamples: [0],
                  }),
                ),
                leases_allocated_4: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of allocated IPv4 leases',
                    jsonSchemaExamples: [0],
                  }),
                ),
                leases_pruned_4: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of pruned IPv4 leases',
                    jsonSchemaExamples: [0],
                  }),
                ),
                leases_allocated_6: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of allocated IPv6 leases',
                    jsonSchemaExamples: [0],
                  }),
                ),
                leases_pruned_6: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of pruned IPv6 leases',
                    jsonSchemaExamples: [0],
                  }),
                ),
                tcp_connections: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of dedicated TCP workers',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_leasequery: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP lease queries',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_lease_unassigned: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP lease unassigned',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_lease_actve: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP lease active',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dhcp_lease_unknown: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP lease unknown',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dnssec_max_crypto_use: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'DNSSEC per-query crypto work HWM',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dnssec_max_sig_fail: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'DNSSEC per-RRSet signature fails HWM',
                    jsonSchemaExamples: [0],
                  }),
                ),
                dnssec_max_work: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'DNSSEC per-query subqueries HWM',
                    jsonSchemaExamples: [0],
                  }),
                ),
              }).annotate({ description: 'Metrics from the embedded dnsmasq resolver' }),
            ),
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getInfoHostHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        host: Schema.optionalKey(
          Schema.Struct({
            uname: Schema.optionalKey(
              Schema.Struct({
                domainname: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['(none)'] }),
                ),
                machine: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['x86_64'] }),
                ),
                nodename: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['raspberrypi'] }),
                ),
                release: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['5.15.0-52-generic'] }),
                ),
                sysname: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Linux'] }),
                ),
                version: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['#58-Ubuntu SMP Thu Oct 13 08:03:55 UTC 2022'],
                  }),
                ),
              }),
            ),
            model: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Device model (if available, `null` otherwise)',
                jsonSchemaExamples: ['Raspberry Pi Model 4B'],
              }),
            ),
            dmi: Schema.optionalKey(
              Schema.Struct({
                bios: Schema.optionalKey(
                  Schema.Struct({
                    vendor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'BIOS vendor (if available, `null` otherwise)',
                        jsonSchemaExamples: ['American Megatrends Inc.'],
                      }),
                    ),
                  }),
                ),
                board: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Board name (if available, `null` otherwise)',
                        jsonSchemaExamples: ['Raspberry Pi 4 Model B Rev 1.4'],
                      }),
                    ),
                    vendor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Board vendor (if available, `null` otherwise)',
                        jsonSchemaExamples: ['Raspberry Pi Foundation'],
                      }),
                    ),
                    version: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Board version (if available, `null` otherwise)',
                        jsonSchemaExamples: ['0x14'],
                      }),
                    ),
                  }),
                ),
                product: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Product name (if available, `null` otherwise)',
                        jsonSchemaExamples: ['Raspberry Pi 4 Model B Rev 1.4'],
                      }),
                    ),
                    version: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Product version (if available, `null` otherwise)',
                        jsonSchemaExamples: ['0x14'],
                      }),
                    ),
                    family: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Product family (if available, `null` otherwise)',
                        jsonSchemaExamples: ['Raspberry Pi 4 Model B Rev 1.4'],
                      }),
                    ),
                  }),
                ),
                sys: Schema.optionalKey(
                  Schema.Struct({
                    vendor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'System vendor (if available, `null` otherwise)',
                        jsonSchemaExamples: ['Raspberry Pi Foundation'],
                      }),
                    ),
                  }),
                ),
              }),
            ),
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getInfoSensorsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        sensors: Schema.optionalKey(
          Schema.Struct({
            list: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description:
                        'Description of temperature sensor (if available, `null` otherwise)',
                    }),
                  ),
                  path: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Short path of temperature sensor' }),
                  ),
                  source: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Path-like device description' }),
                  ),
                  temps: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        name: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description:
                              'Description of temperature sensor (if available, `null` otherwise)',
                          }),
                        ),
                        value: Schema.optionalKey(
                          Schema.Number.annotate({ description: 'Sensor value' }),
                        ),
                        max: Schema.optionalKey(
                          Schema.NullOr(Schema.Number).annotate({
                            description: 'Maximum sensor value (if available, `null` otherwise)',
                          }),
                        ),
                        crit: Schema.optionalKey(
                          Schema.NullOr(Schema.Number).annotate({
                            description: 'Critical sensor value (if available, `null` otherwise)',
                          }),
                        ),
                        sensor: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Short path of temperature sensor',
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ).annotate({
                description: 'Sensor information (temperature)',
                jsonSchemaExamples: [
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
            cpu_temp: Schema.optionalKey(
              Schema.NullOr(Schema.Number).annotate({
                description:
                  'CPU temperature (best guess, may be *null* if no sensor can be reliably identified, please report if you encounter this)',
                jsonSchemaExamples: [48],
              }),
            ),
            hot_limit: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  "Limit defined in FTL's config beyond which the CPU should be considered hot",
                jsonSchemaExamples: [60],
              }),
            ),
            unit: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Sensor value unit',
                jsonSchemaExamples: ['C'],
              }),
            ),
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getInfoVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(() => Paths1paddGetResponses200ContentApplication1jsonSchemaAllOf2)
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getInfoMessagesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        messages: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'ID of message',
                  jsonSchemaExamples: [3],
                }),
              ),
              timestamp: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Unix timestamp of message',
                  jsonSchemaExamples: [123456789.123],
                }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Message type',
                  jsonSchemaExamples: ['SUBNET'],
                }),
              ),
              plain: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Plain message',
                  jsonSchemaExamples: ['Rate-limiting 192.168.2.42 for at least 5 seconds'],
                }),
              ),
              html: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'HTML-formatted message',
                  jsonSchemaExamples: [
                    'Client <code>192.168.2.42</code> has been rate-limited for at least 5 seconds (current limit: 1000 queries per 60 seconds)',
                  ],
                }),
              ),
            }),
          ),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const deleteInfoMessagesMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      message_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getInfoMessagesCountHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of items',
            jsonSchemaExamples: [42],
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getInfoMetricsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        metrics: Schema.optionalKey(
          Schema.Struct({
            dns: Schema.optionalKey(
              Schema.Struct({
                cache: Schema.optionalKey(
                  Schema.Struct({
                    size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({ description: 'Cache size' }),
                    ),
                    inserted: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of inserted entries',
                      }),
                    ),
                    evicted: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of evicted entries',
                      }),
                    ),
                    expired: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of expired entries',
                      }),
                    ),
                    immortal: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of immortal entries',
                      }),
                    ),
                    content: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          type: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'RR type of cache entry',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'RR name of cache entry' }),
                          ),
                          count: Schema.optionalKey(
                            Schema.Struct({
                              valid: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of valid cache entries',
                                }),
                              ),
                              stale: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of stale cache entries',
                                }),
                              ),
                            }).annotate({
                              description: 'Number of cache entries for this RR type',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Array of valid DNS cache entries' }),
                    ),
                  }).annotate({ description: 'Cache information' }),
                ),
                replies: Schema.optionalKey(
                  Schema.Struct({
                    forwarded: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of forwarded queries',
                      }),
                    ),
                    unanswered: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of unanswered queries',
                      }),
                    ),
                    local: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of queries answered from local cache',
                      }),
                    ),
                    optimized: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of queries answered from local cache (stale entries)',
                      }),
                    ),
                    auth: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of queries for authoritative zones',
                      }),
                    ),
                    sum: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total number of queries',
                      }),
                    ),
                  }),
                ),
              }).annotate({ description: 'DNS metrics' }),
            ),
            dhcp: Schema.optionalKey(
              Schema.Struct({
                ack: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP ACKs',
                  }),
                ),
                nak: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP NAKs',
                  }),
                ),
                decline: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP declines',
                  }),
                ),
                offer: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP offers',
                  }),
                ),
                discover: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP discovers',
                  }),
                ),
                inform: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP informs',
                  }),
                ),
                request: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP requests',
                  }),
                ),
                release: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP releases',
                  }),
                ),
                noanswer: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of DHCP requests without answer',
                  }),
                ),
                bootp: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of BOOTP requests',
                  }),
                ),
                pxe: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of PXE requests',
                  }),
                ),
                leases: Schema.optionalKey(
                  Schema.Struct({
                    allocated_4: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of allocated IPv4 leases',
                      }),
                    ),
                    pruned_4: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of pruned IPv4 leases',
                      }),
                    ),
                    allocated_6: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of allocated IPv6 leases',
                      }),
                    ),
                    pruned_6: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of pruned IPv6 leases',
                      }),
                    ),
                  }).annotate({ description: 'DHCP leases' }),
                ),
              }).annotate({ description: 'DHCP metrics' }),
            ),
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getInfoLoginHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        https_port: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'HTTPS port of the Pi-hole webserver (0 if disabled)',
          }),
        ),
        dns: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the DNS server is up and running. False only in failed state',
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getLogsDnsmasqHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getLogsFtlHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      nextID: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        log: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              timestamp: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'Unix timestamp of log line creation (server time)',
                }),
              ),
              message: Schema.optionalKey(
                Schema.String.annotate({ description: 'Log line content' }),
              ),
              prio: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Log line priority (if available)',
                }),
              ),
            }),
          ).annotate({
            description: 'Request headers',
            jsonSchemaExamples: [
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
        nextID: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Next ID to query if checking for new log lines',
            jsonSchemaExamples: [229],
          }),
        ),
        pid: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Process ID of FTL. When this changes, FTL was restarted and nextID should be reset to 0.',
            jsonSchemaExamples: [2258],
          }),
        ),
        file: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Path to respective log file on disk',
            jsonSchemaExamples: ['/var/log/pihole/pihole.log'],
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getLogsWebserverHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1logs1ftlGetResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getEndpointsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        endpoints: Schema.optionalKey(
          Schema.Struct({
            get: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI' })),
                  parameters: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Parameters' }),
                  ),
                }),
              ).annotate({
                jsonSchemaExamples: [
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
            post: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI' })),
                  parameters: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Parameters' }),
                  ),
                }),
              ).annotate({
                jsonSchemaExamples: [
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
            put: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI' })),
                  parameters: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Parameters' }),
                  ),
                }),
              ).annotate({
                jsonSchemaExamples: [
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
            patch: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI' })),
                  parameters: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Parameters' }),
                  ),
                }),
              ).annotate({
                jsonSchemaExamples: [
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
            delete: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  uri: Schema.optionalKey(Schema.String.annotate({ description: 'URI' })),
                  parameters: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Parameters' }),
                  ),
                }),
              ).annotate({
                jsonSchemaExamples: [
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
          }).annotate({ description: 'Endpoints' }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      detailed: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [false] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const patchConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      restart: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
        .annotate({ jsonSchemaExamples: [true] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        config: Schema.optionalKey(
          Schema.Struct({
            dns: Schema.optionalKey(
              Schema.Struct({
                upstreams: Schema.optionalKey(Schema.Array(Schema.String)),
                CNAMEdeepInspect: Schema.optionalKey(Schema.Boolean),
                blockESNI: Schema.optionalKey(Schema.Boolean),
                EDNS0ECS: Schema.optionalKey(Schema.Boolean),
                ignoreLocalhost: Schema.optionalKey(Schema.Boolean),
                showDNSSEC: Schema.optionalKey(Schema.Boolean),
                analyzeOnlyAandAAAA: Schema.optionalKey(Schema.Boolean),
                piholePTR: Schema.optionalKey(Schema.String),
                replyWhenBusy: Schema.optionalKey(Schema.String),
                blockTTL: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                hosts: Schema.optionalKey(Schema.Array(Schema.String)),
                domainNeeded: Schema.optionalKey(Schema.Boolean),
                expandHosts: Schema.optionalKey(Schema.Boolean),
                domain: Schema.optionalKey(
                  Schema.Struct({
                    name: Schema.optionalKey(Schema.String),
                    local: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                bogusPriv: Schema.optionalKey(Schema.Boolean),
                dnssec: Schema.optionalKey(Schema.Boolean),
                interface: Schema.optionalKey(Schema.String),
                hostRecord: Schema.optionalKey(Schema.String),
                listeningMode: Schema.optionalKey(Schema.String),
                queryLogging: Schema.optionalKey(Schema.Boolean),
                cnameRecords: Schema.optionalKey(Schema.Array(Schema.String)),
                port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                localise: Schema.optionalKey(Schema.Boolean),
                cache: Schema.optionalKey(
                  Schema.Struct({
                    size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    optimizer: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    upstreamBlockedTTL: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    rrtype: Schema.optionalKey(Schema.String),
                  }),
                ),
                revServers: Schema.optionalKey(Schema.Array(Schema.String)),
                blocking: Schema.optionalKey(
                  Schema.Struct({
                    active: Schema.optionalKey(Schema.Boolean),
                    mode: Schema.optionalKey(Schema.String),
                    edns: Schema.optionalKey(Schema.String),
                  }),
                ),
                specialDomains: Schema.optionalKey(
                  Schema.Struct({
                    mozillaCanary: Schema.optionalKey(Schema.Boolean),
                    iCloudPrivateRelay: Schema.optionalKey(Schema.Boolean),
                    designatedResolver: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                reply: Schema.optionalKey(
                  Schema.Struct({
                    host: Schema.optionalKey(
                      Schema.Struct({
                        force4: Schema.optionalKey(Schema.Boolean),
                        force6: Schema.optionalKey(Schema.Boolean),
                        IPv4: Schema.optionalKey(Schema.String),
                        IPv6: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    blocking: Schema.optionalKey(
                      Schema.Struct({
                        force4: Schema.optionalKey(Schema.Boolean),
                        force6: Schema.optionalKey(Schema.Boolean),
                        IPv4: Schema.optionalKey(Schema.String),
                        IPv6: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
                rateLimit: Schema.optionalKey(
                  Schema.Struct({
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    interval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              }),
            ),
            dhcp: Schema.optionalKey(
              Schema.Struct({
                active: Schema.optionalKey(Schema.Boolean),
                start: Schema.optionalKey(Schema.String),
                end: Schema.optionalKey(Schema.String),
                router: Schema.optionalKey(Schema.String),
                netmask: Schema.optionalKey(Schema.String),
                leaseTime: Schema.optionalKey(Schema.String),
                ipv6: Schema.optionalKey(Schema.Boolean),
                rapidCommit: Schema.optionalKey(Schema.Boolean),
                multiDNS: Schema.optionalKey(Schema.Boolean),
                logging: Schema.optionalKey(Schema.Boolean),
                ignoreUnknownClients: Schema.optionalKey(Schema.Boolean),
                hosts: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ),
            ntp: Schema.optionalKey(
              Schema.Struct({
                ipv4: Schema.optionalKey(
                  Schema.Struct({
                    active: Schema.optionalKey(Schema.Boolean),
                    address: Schema.optionalKey(Schema.String),
                  }),
                ),
                ipv6: Schema.optionalKey(
                  Schema.Struct({
                    active: Schema.optionalKey(Schema.Boolean),
                    address: Schema.optionalKey(Schema.String),
                  }),
                ),
                sync: Schema.optionalKey(
                  Schema.Struct({
                    active: Schema.optionalKey(Schema.Boolean),
                    server: Schema.optionalKey(Schema.String),
                    interval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    rtc: Schema.optionalKey(
                      Schema.Struct({
                        set: Schema.optionalKey(Schema.Boolean),
                        device: Schema.optionalKey(Schema.String),
                        utc: Schema.optionalKey(Schema.Boolean),
                      }),
                    ),
                  }),
                ),
              }),
            ),
            resolver: Schema.optionalKey(
              Schema.Struct({
                resolveIPv4: Schema.optionalKey(Schema.Boolean),
                resolveIPv6: Schema.optionalKey(Schema.Boolean),
                macNames: Schema.optionalKey(Schema.Boolean),
                networkNames: Schema.optionalKey(Schema.Boolean),
                refreshNames: Schema.optionalKey(Schema.String),
              }),
            ),
            database: Schema.optionalKey(
              Schema.Struct({
                DBimport: Schema.optionalKey(Schema.Boolean),
                maxDBdays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                DBinterval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                useWAL: Schema.optionalKey(Schema.Boolean),
                forceDisk: Schema.optionalKey(Schema.Boolean),
                network: Schema.optionalKey(
                  Schema.Struct({
                    parseARPcache: Schema.optionalKey(Schema.Boolean),
                    expire: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              }),
            ),
            webserver: Schema.optionalKey(
              Schema.Struct({
                domain: Schema.optionalKey(Schema.String),
                acl: Schema.optionalKey(Schema.String),
                port: Schema.optionalKey(Schema.String),
                threads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                headers: Schema.optionalKey(Schema.Array(Schema.String)),
                serve_all: Schema.optionalKey(Schema.Boolean),
                advancedOpts: Schema.optionalKey(Schema.Array(Schema.String)),
                session: Schema.optionalKey(
                  Schema.Struct({
                    timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    restore: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
                tls: Schema.optionalKey(
                  Schema.Struct({
                    cert: Schema.optionalKey(Schema.String),
                    validity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
                paths: Schema.optionalKey(
                  Schema.Struct({
                    webroot: Schema.optionalKey(Schema.String),
                    webhome: Schema.optionalKey(Schema.String),
                    prefix: Schema.optionalKey(Schema.String),
                  }),
                ),
                interface: Schema.optionalKey(
                  Schema.Struct({
                    boxed: Schema.optionalKey(Schema.Boolean),
                    theme: Schema.optionalKey(Schema.String),
                  }),
                ),
                api: Schema.optionalKey(
                  Schema.Struct({
                    max_sessions: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    prettyJSON: Schema.optionalKey(Schema.Boolean),
                    password: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          '*Note:* Special write-only property used to change the password via the API.\n',
                      }),
                    ),
                    pwhash: Schema.optionalKey(Schema.String),
                    totp_secret: Schema.optionalKey(Schema.String),
                    app_pwhash: Schema.optionalKey(Schema.String),
                    app_sudo: Schema.optionalKey(Schema.Boolean),
                    cli_pw: Schema.optionalKey(Schema.Boolean),
                    excludeClients: Schema.optionalKey(Schema.Array(Schema.String)),
                    excludeDomains: Schema.optionalKey(Schema.Array(Schema.String)),
                    maxHistory: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    maxClients: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    client_history_global_max: Schema.optionalKey(Schema.Boolean),
                    allow_destructive: Schema.optionalKey(Schema.Boolean),
                    temp: Schema.optionalKey(
                      Schema.Struct({
                        limit: Schema.optionalKey(Schema.Number),
                        unit: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  }),
                ),
              }),
            ),
            files: Schema.optionalKey(
              Schema.Struct({
                pid: Schema.optionalKey(Schema.String),
                database: Schema.optionalKey(Schema.String),
                tmp_db: Schema.optionalKey(Schema.String),
                gravity: Schema.optionalKey(Schema.String),
                gravity_tmp: Schema.optionalKey(Schema.String),
                macvendor: Schema.optionalKey(Schema.String),
                pcap: Schema.optionalKey(Schema.String),
                log: Schema.optionalKey(
                  Schema.Struct({
                    ftl: Schema.optionalKey(Schema.String),
                    dnsmasq: Schema.optionalKey(Schema.String),
                    webserver: Schema.optionalKey(Schema.String),
                  }),
                ),
              }),
            ),
            misc: Schema.optionalKey(
              Schema.Struct({
                nice: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                delay_startup: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                addr2line: Schema.optionalKey(Schema.Boolean),
                etc_dnsmasq_d: Schema.optionalKey(Schema.Boolean),
                privacylevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                dnsmasq_lines: Schema.optionalKey(Schema.Array(Schema.String)),
                extraLogging: Schema.optionalKey(Schema.Boolean),
                readOnly: Schema.optionalKey(Schema.Boolean),
                normalizeCPU: Schema.optionalKey(Schema.Boolean),
                hide_dnsmasq_warn: Schema.optionalKey(Schema.Boolean),
                hide_connection_error: Schema.optionalKey(Schema.Boolean),
                check: Schema.optionalKey(
                  Schema.Struct({
                    load: Schema.optionalKey(Schema.Boolean),
                    shmem: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    disk: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ),
              }),
            ),
            debug: Schema.optionalKey(
              Schema.Struct({
                database: Schema.optionalKey(Schema.Boolean),
                networking: Schema.optionalKey(Schema.Boolean),
                locks: Schema.optionalKey(Schema.Boolean),
                queries: Schema.optionalKey(Schema.Boolean),
                flags: Schema.optionalKey(Schema.Boolean),
                shmem: Schema.optionalKey(Schema.Boolean),
                gc: Schema.optionalKey(Schema.Boolean),
                arp: Schema.optionalKey(Schema.Boolean),
                regex: Schema.optionalKey(Schema.Boolean),
                api: Schema.optionalKey(Schema.Boolean),
                tls: Schema.optionalKey(Schema.Boolean),
                overtime: Schema.optionalKey(Schema.Boolean),
                status: Schema.optionalKey(Schema.Boolean),
                caps: Schema.optionalKey(Schema.Boolean),
                dnssec: Schema.optionalKey(Schema.Boolean),
                vectors: Schema.optionalKey(Schema.Boolean),
                resolver: Schema.optionalKey(Schema.Boolean),
                edns0: Schema.optionalKey(Schema.Boolean),
                clients: Schema.optionalKey(Schema.Boolean),
                aliasclients: Schema.optionalKey(Schema.Boolean),
                events: Schema.optionalKey(Schema.Boolean),
                helper: Schema.optionalKey(Schema.Boolean),
                config: Schema.optionalKey(Schema.Boolean),
                inotify: Schema.optionalKey(Schema.Boolean),
                webserver: Schema.optionalKey(Schema.Boolean),
                extra: Schema.optionalKey(Schema.Boolean),
                reserved: Schema.optionalKey(Schema.Boolean),
                ntp: Schema.optionalKey(Schema.Boolean),
                netlink: Schema.optionalKey(Schema.Boolean),
                timing: Schema.optionalKey(Schema.Boolean),
                performance: Schema.optionalKey(Schema.Boolean),
                all: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getConfigPropertiesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        config: Schema.optionalKey(
          Schema.Struct({
            read_only: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  key: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The name of the read-only property' }),
                  ),
                  reason: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The reason why this property is read-only (machine-readable)',
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'A human-readable description of the read-only reason',
                    }),
                  ),
                }),
              ),
            ),
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getConfigElementHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ element: Schema.String })),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1configPatchRequestBodyContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const putConfigElementValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.String })),
})

export const deleteConfigElementValueHandler = defineHandler({})

export const getNetworkDevicesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      max_devices: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      max_addresses: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        devices: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Device network table ID',
                  jsonSchemaExamples: [1],
                }),
              ),
              hwaddr: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'MAC address of this device',
                  jsonSchemaExamples: ['00:11:22:33:44:55'],
                }),
              ),
              interface: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Interface this device is connected to',
                  jsonSchemaExamples: ['enp2s0'],
                }),
              ),
              firstSeen: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Unix timestamp when this device was first seen by your Pi-hole',
                  jsonSchemaExamples: [1664623620],
                }),
              ),
              lastQuery: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Unix timestamp when your Pi-hole received the last query from this device',
                  jsonSchemaExamples: [1664688620],
                }),
              ),
              numQueries: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Total number of queries your Pi-hole has received from this device',
                  jsonSchemaExamples: [585462],
                }),
              ),
              macVendor: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "Vendor name associated with the device's MAC address (if available)",
                  jsonSchemaExamples: ['Digital Data Communications Asia Co.,Ltd'],
                }),
              ),
              ips: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    ip: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Associated IP address (can be IPv4 or IPv6)',
                        jsonSchemaExamples: ['192.168.1.51'],
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Associated hostname (can be null)',
                        jsonSchemaExamples: ['ubuntu-server'],
                      }),
                    ),
                    lastSeen: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Unix timestamp when your Pi-hole has seen this address the last time',
                        jsonSchemaExamples: [1664688620],
                      }),
                    ),
                    nameUpdated: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Unix timestamp when device updated its hostname the last time',
                        jsonSchemaExamples: [1664688620],
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ).annotate({ description: 'Array of devices' }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const deleteNetworkDevicesDeviceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      device_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getNetworkGatewayHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        gateway: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              family: Schema.optionalKey(Schema.String.annotate({ description: 'Address family' })),
              interface: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Interface name (`null` for a multipath default route without a single outgoing interface)',
                }),
              ),
              address: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Gateway address (`null` if the default route has no gateway address, e.g. a route via a point-to-point interface)',
                }),
              ),
              local: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'Local interface addresses' }),
              ),
            }),
          ).annotate({
            jsonSchemaExamples: [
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
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getNetworkRoutesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      detailed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        routes: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              gateway: Schema.optionalKey(
                Schema.String.annotate({ description: 'Gateway address' }),
              ),
              family: Schema.optionalKey(
                Schema.Literals(['inet', 'inet6', 'link', 'mpls', 'bridge', '???']).annotate({
                  description: 'Address family',
                }),
              ),
              table: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Routing table ID (0 = unspecified, 253 = default, 254 = local, 255 = local, other = user-defined)',
                }),
              ),
              protocol: Schema.optionalKey(
                Schema.String.annotate({ description: 'Routing protocol' }),
              ),
              scope: Schema.optionalKey(Schema.String.annotate({ description: 'Routing scope' })),
              type: Schema.optionalKey(Schema.String.annotate({ description: 'Routing type' })),
              flags: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'Array of route flags' }),
              ),
              oif: Schema.optionalKey(
                Schema.String.annotate({ description: 'Outgoing interface' }),
              ),
              iif: Schema.optionalKey(
                Schema.String.annotate({ description: 'Incoming interface' }),
              ),
              dst: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Destination address (or "default" for the default route)',
                }),
              ),
              src: Schema.optionalKey(Schema.String.annotate({ description: 'Source address' })),
              prefsrc: Schema.optionalKey(
                Schema.String.annotate({ description: 'Preferred source address' }),
              ),
              priority: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Route priority' }),
              ),
              pref: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'Route preference' }),
              ),
            }),
          ).annotate({
            description: 'Array of routes',
            jsonSchemaExamples: [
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
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getNetworkInterfacesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        interfaces: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String.annotate({ description: 'Interface name' })),
              speed: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Speed of the interface in Mbit/s (`null` if not applicable)',
                }),
              ),
              carrier: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Whether the interface is connected' }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({ description: 'Type of the interface' }),
              ),
              flags: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({ description: 'Array of address flags' }),
              ),
              state: Schema.optionalKey(
                Schema.String.annotate({ description: 'State of the interface' }),
              ),
              proto_down: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the interface is administratively down',
                }),
              ),
              address: Schema.optionalKey(
                Schema.String.annotate({ description: 'Interface hardware address' }),
              ),
              broadcast: Schema.optionalKey(
                Schema.String.annotate({ description: 'Interface broadcast address' }),
              ),
              perm_address: Schema.optionalKey(
                Schema.String.annotate({ description: 'Interface permanent hardware address' }),
              ),
              stats: Schema.optionalKey(
                Schema.Struct({
                  rx_bytes: Schema.optionalKey(
                    Schema.Struct({
                      value: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'Number of received bytes' }),
                      ),
                      unit: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Unit of the received bytes' }),
                      ),
                    }).annotate({ description: 'Interface received bytes' }),
                  ),
                  tx_bytes: Schema.optionalKey(
                    Schema.Struct({
                      value: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'Number of transmitted bytes' }),
                      ),
                      unit: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Unit of the transmitted bytes' }),
                      ),
                    }).annotate({ description: 'Interface transmitted bytes' }),
                  ),
                }),
              ),
              addresses: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Array(
                    Schema.Struct({
                      address: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Interface address' }),
                      ),
                      address_type: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Type of the interface address' }),
                      ),
                      broadcast: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Interface broadcast address' }),
                      ),
                      broadcast_type: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Type of the broadcast address' }),
                      ),
                      local: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Local address' }),
                      ),
                      local_type: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Type of the local address' }),
                      ),
                      label: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Interface label' }),
                      ),
                      family: Schema.optionalKey(
                        Schema.Literals([
                          'inet',
                          'inet6',
                          'link',
                          'mpls',
                          'bridge',
                          '???',
                        ]).annotate({ description: 'Address family' }),
                      ),
                      flags: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({
                          description: 'Array of address flags',
                        }),
                      ),
                      prefixlen: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Prefix length of the interface address',
                        }),
                      ),
                      scope: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Address scope' }),
                      ),
                      prefered: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Preferred lifetime of the address (`4294967295` = forever)',
                        }),
                      ),
                      valid: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Valid lifetime of the address (`4294967295` = forever)',
                        }),
                      ),
                      cstamp: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'Creation timestamp of the address',
                        }),
                      ),
                      tstamp: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'Updated timestamp of the address' }),
                      ),
                    }),
                  ),
                ).annotate({ description: 'Array of associated IPv addresses' }),
              ),
            }),
          ).annotate({
            description: 'Interface information',
            jsonSchemaExamples: [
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
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getTeleporterHandler = defineHandler({})

export const postTeleporterHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(Schema.instanceOf(File)),
      import: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.Struct({
                config: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Import Pi-hole configuration',
                      jsonSchemaExamples: [true],
                    }),
                ),
                dhcp_leases: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'Import Pi-hole DHCP leases',
                      jsonSchemaExamples: [true],
                    }),
                ),
                gravity: Schema.optionalKey(
                  Schema.Struct({
                    group: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description: "Import Pi-hole's groups table",
                          jsonSchemaExamples: [true],
                        }),
                    ),
                    adlist: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description: "Import Pi-hole's adlist table",
                          jsonSchemaExamples: [true],
                        }),
                    ),
                    adlist_by_group: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description: "Import Pi-hole's table relating adlist entries to groups",
                          jsonSchemaExamples: [true],
                        }),
                    ),
                    domainlist: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description: "Import Pi-hole's domainlist table",
                          jsonSchemaExamples: [true],
                        }),
                    ),
                    domainlist_by_group: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description:
                            "Import Pi-hole's table relating domainlist entries to groups",
                          jsonSchemaExamples: [true],
                        }),
                    ),
                    client: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description: "Import Pi-hole's client table",
                          jsonSchemaExamples: [true],
                        }),
                    ),
                    client_by_group: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      )
                        .pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        )
                        .annotate({
                          description: "Import Pi-hole's table relating client entries to groups",
                          jsonSchemaExamples: [true],
                        }),
                    ),
                  }),
                ),
              }),
            ),
          ),
        ).annotate({
          description: 'A JSON object of files to import. If omitted, all files will be imported.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        files: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'Files (and gravity tables) imported from the archive',
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postActionGravityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      color: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [true] }),
    }),
  ),
})

export const postActionRestartdnsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postActionFlushLogsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postActionFlushArpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        status: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Key indicating the status of the request',
            jsonSchemaExamples: ['success'],
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postActionFlushNetworkHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.suspend(
        () => Paths1action1flush1arpPostResponses200ContentApplication1jsonSchemaAllOf0,
      )
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getDhcpLeasesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        leases: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              expires: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Expiration time (0 = infinite lease, never expires)',
                  jsonSchemaExamples: [1675671991],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Hostname',
                  jsonSchemaExamples: ['raspberrypi'],
                }),
              ),
              hwaddr: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Hardware (MAC) address',
                  jsonSchemaExamples: ['00:00:00:00:00:00'],
                }),
              ),
              ip: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'IP address',
                  jsonSchemaExamples: ['192.168.2.111'],
                }),
              ),
              clientid: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Client ID',
                  jsonSchemaExamples: ['00:00:00:00:00:00'],
                }),
              ),
            }),
          ).annotate({ description: 'DHCP leases' }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const deleteDhcpLeasesIpHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ip: Schema.String })),
})

export const getSearchDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))).annotate({
        jsonSchemaExamples: ['doubleclick.net'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      partial: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [false] }),
      N: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
        .annotate({ jsonSchemaExamples: [20] }),
      debug: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [false] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        search: Schema.optionalKey(
          Schema.Struct({
            domains: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  domain: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['blockeddomain.com'] }),
                  ),
                  comment: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Optional comment',
                      jsonSchemaExamples: ['I needed to block this because of XYZ'],
                    }),
                  ),
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether this entry is enabled',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals(['allow', 'deny']).annotate({
                      description: 'String specifying domain type',
                      jsonSchemaExamples: ['allow'],
                    }),
                  ),
                  kind: Schema.optionalKey(
                    Schema.Literals(['exact', 'regex']).annotate({
                      description: 'String specifying domain kind',
                      jsonSchemaExamples: ['exact'],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Database ID',
                      jsonSchemaExamples: [7],
                    }),
                  ),
                  date_added: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Unix timestamp of addition',
                      jsonSchemaExamples: [1664624500],
                    }),
                  ),
                  date_modified: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Unix timestamp of last modification',
                      jsonSchemaExamples: [1664624500],
                    }),
                  ),
                  groups: Schema.optionalKey(
                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Array of IDs corresponding to associated groups',
                      jsonSchemaExamples: [[0, 1, 2]],
                    }),
                  ),
                }),
              ),
            ),
            gravity: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  domain: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['doubleclick.net'] }),
                  ),
                  address: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Address of the list this domain was found on',
                      jsonSchemaExamples: [
                        'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                      ],
                    }),
                  ),
                  comment: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Optional comment of the list',
                      jsonSchemaExamples: ['I needed to block this because of XYZ'],
                    }),
                  ),
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Whether this list is enabled',
                      jsonSchemaExamples: [true],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Database ID of the associated list',
                      jsonSchemaExamples: [0],
                    }),
                  ),
                  type: Schema.optionalKey(
                    Schema.Literals(['allow', 'block']).annotate({
                      description: 'String specifying list type',
                    }),
                  ),
                  date_added: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Unix timestamp of list addition',
                      jsonSchemaExamples: [1664624500],
                    }),
                  ),
                  date_modified: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Unix timestamp of last list modification',
                      jsonSchemaExamples: [1664624500],
                    }),
                  ),
                  date_updated: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Unix timestamp of last local update of this list',
                      jsonSchemaExamples: [1664624500],
                    }),
                  ),
                  number: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of entries in the list',
                      jsonSchemaExamples: [7],
                    }),
                  ),
                  invalid_domains: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of invalid domains in the list',
                      jsonSchemaExamples: [0],
                    }),
                  ),
                  abp_entries: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of ABP entries in the list',
                      jsonSchemaExamples: [0],
                    }),
                  ),
                  status: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Status of the list',
                      jsonSchemaExamples: [1],
                    }),
                  ),
                  groups: Schema.optionalKey(
                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Array of IDs corresponding to associated groups',
                      jsonSchemaExamples: [[0, 1, 2]],
                    }),
                  ),
                }),
              ),
            ),
            parameters: Schema.optionalKey(
              Schema.Struct({
                partial: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether partial matching was requested. Note that partial matching may not find complex regex entries.',
                    jsonSchemaExamples: [false],
                  }),
                ),
                N: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Maximum number of results to be returned (per type)',
                    jsonSchemaExamples: [20],
                  }),
                ),
                domain: Schema.optionalKey(
                  Schema.String.annotate({
                    description: '(Part of) domain to be searched for',
                    jsonSchemaExamples: ['doubleclick.net'],
                  }),
                ),
                debug: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Whether debug information was requested',
                    jsonSchemaExamples: [false],
                  }),
                ),
              }),
            ),
            results: Schema.optionalKey(
              Schema.Struct({
                domains: Schema.optionalKey(
                  Schema.Struct({
                    exact: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of exactly matching domains',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                    regex: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of regex matching domains',
                        jsonSchemaExamples: [2],
                      }),
                    ),
                  }),
                ),
                gravity: Schema.optionalKey(
                  Schema.Struct({
                    allow: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of allow matches (antigravity)',
                        jsonSchemaExamples: [0],
                      }),
                    ),
                    block: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of block matches (gravity)',
                        jsonSchemaExamples: [1],
                      }),
                    ),
                  }),
                ),
                total: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Total number of matches',
                    jsonSchemaExamples: [4],
                  }),
                ),
              }),
            ),
          }),
        ),
      })
      const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getDocsHandler = defineHandler({})

export const getPaddHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      full: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        recent_blocked: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Most recent blocked domain',
            jsonSchemaExamples: ['bad.example.com'],
          }),
        ),
        top_domain: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Most requested domain',
            jsonSchemaExamples: ['good.example.com'],
          }),
        ),
        top_blocked: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Most blocked domain',
            jsonSchemaExamples: ['bad.example.com'],
          }),
        ),
        top_client: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Most active client',
            jsonSchemaExamples: ['localhost'],
          }),
        ),
        active_clients: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of active clients',
            jsonSchemaExamples: [22],
          }),
        ),
        gravity_size: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Gravity list size',
            jsonSchemaExamples: [225382],
          }),
        ),
        blocking: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Blocking status',
            jsonSchemaExamples: ['enabled'],
          }),
        ),
        queries: Schema.optionalKey(
          Schema.Struct({
            total: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of queries within the last 24 hours',
                jsonSchemaExamples: [92258],
              }),
            ),
            blocked: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of blocked queries',
                jsonSchemaExamples: [4784],
              }),
            ),
            percent_blocked: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Percentage of blocked queries',
                jsonSchemaExamples: [5.18],
              }),
            ),
            query_frequency: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Average number of queries per second',
                jsonSchemaExamples: [1.1],
              }),
            ),
          }),
        ),
        cache: Schema.optionalKey(
          Schema.Struct({
            size: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total cache size',
                jsonSchemaExamples: [10000],
              }),
            ),
            inserted: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of inserted cache entries',
                jsonSchemaExamples: [233],
              }),
            ),
            evicted: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of evicted cache entries',
                jsonSchemaExamples: [0],
              }),
            ),
          }),
        ),
        iface: Schema.optionalKey(
          Schema.Struct({
            v4: Schema.optionalKey(
              Schema.Struct({
                addr: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Primary address',
                    jsonSchemaExamples: ['192.168.2.11'],
                  }),
                ),
                rx_bytes: Schema.optionalKey(
                  Schema.Struct({
                    value: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [76.46] }),
                    ),
                    unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G'] })),
                  }).annotate({ description: 'Received bytes' }),
                ),
                tx_bytes: Schema.optionalKey(
                  Schema.Struct({
                    value: Schema.optionalKey(
                      Schema.Number.annotate({ jsonSchemaExamples: [68.58] }),
                    ),
                    unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['G'] })),
                  }).annotate({ description: 'Transmitted bytes' }),
                ),
                num_addrs: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of addresses on the interface',
                    jsonSchemaExamples: [1],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Interface name',
                    jsonSchemaExamples: ['eth0'],
                  }),
                ),
                gw_addr: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Gateway address',
                    jsonSchemaExamples: ['192.168.2.1'],
                  }),
                ),
              }).annotate({ description: 'IPv4 interface' }),
            ),
            v6: Schema.optionalKey(
              Schema.Struct({
                addr: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Primary address',
                    jsonSchemaExamples: ['fe80::b0e4:1b1e:7b7d:5855'],
                  }),
                ),
                num_addrs: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of addresses on the interface',
                    jsonSchemaExamples: [3],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Interface name',
                    jsonSchemaExamples: ['eth0'],
                  }),
                ),
                gw_addr: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Gateway address',
                    jsonSchemaExamples: ['fe80::b0e4:1b1e:7b7d:1b1e'],
                  }),
                ),
              }).annotate({ description: 'IPv6 interface' }),
            ),
          }).annotate({ description: 'Default interfaces' }),
        ),
        node_name: Schema.optionalKey(
          Schema.String.annotate({
            description: "Pi-hole host's name",
            jsonSchemaExamples: ['pihole'],
          }),
        ),
        host_model: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Host model',
            jsonSchemaExamples: ['Raspberry Pi 3 Model B Plus Rev 1.3'],
          }),
        ),
        config: Schema.optionalKey(
          Schema.Struct({
            dhcp_active: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'DHCP server status',
                jsonSchemaExamples: [true],
              }),
            ),
            dhcp_start: Schema.optionalKey(
              Schema.String.annotate({
                description: 'DHCP start address',
                jsonSchemaExamples: ['192.168.0.1'],
              }),
            ),
            dhcp_end: Schema.optionalKey(
              Schema.String.annotate({
                description: 'DHCP end address',
                jsonSchemaExamples: ['192.168.0.254'],
              }),
            ),
            dhcp_ipv6: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'DHCPv6 server status',
                jsonSchemaExamples: [false],
              }),
            ),
            dns_domain: Schema.optionalKey(
              Schema.String.annotate({ description: 'DNS domain', jsonSchemaExamples: ['lan'] }),
            ),
            dns_port: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'DNS port',
                jsonSchemaExamples: [53],
              }),
            ),
            dns_num_upstreams: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of upstream DNS servers',
                jsonSchemaExamples: [1],
              }),
            ),
            dns_dnssec: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'DNSSEC status', jsonSchemaExamples: [true] }),
            ),
            dns_revServer_active: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Reverse DNS server status',
                jsonSchemaExamples: [false],
              }),
            ),
            privacy_level: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Privacy level',
                jsonSchemaExamples: [0],
              }),
            ),
          }).annotate({ description: 'Pi-hole configuration (excerpt)' }),
        ),
        '%cpu': Schema.optionalKey(
          Schema.Number.annotate({ description: 'CPU usage', jsonSchemaExamples: [0] }),
        ),
        '%mem': Schema.optionalKey(
          Schema.Number.annotate({ description: 'Memory usage', jsonSchemaExamples: [1.5] }),
        ),
        pid: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "FTL's process ID",
            jsonSchemaExamples: [1639],
          }),
        ),
        sensors: Schema.optionalKey(
          Schema.Struct({
            cpu_temp: Schema.optionalKey(
              Schema.NullOr(Schema.Number).annotate({
                description: 'CPU temperature',
                jsonSchemaExamples: [45],
              }),
            ),
            hot_limit: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'Temperature limit',
                jsonSchemaExamples: [80],
              }),
            ),
            unit: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Temperature unit',
                jsonSchemaExamples: ['C'],
              }),
            ),
          }),
        ),
      })
      const M1 = Schema.Struct({
        system: Schema.optionalKey(
          Schema.Struct({
            uptime: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'How long the system has been running (seconds)',
                jsonSchemaExamples: [67906],
              }),
            ),
            memory: Schema.optionalKey(
              Schema.Struct({
                ram: Schema.optionalKey(
                  Schema.Struct({
                    total: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total RAM',
                        jsonSchemaExamples: [10317877],
                      }),
                    ),
                    free: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total free RAM',
                        jsonSchemaExamples: [308736],
                      }),
                    ),
                    used: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Used RAM',
                        jsonSchemaExamples: [8920416],
                      }),
                    ),
                    available: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total available RAM',
                        jsonSchemaExamples: [972304],
                      }),
                    ),
                    '%used': Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Used RAM in percent',
                        jsonSchemaExamples: [26.854],
                      }),
                    ),
                  }).annotate({ description: 'RAM' }),
                ),
                swap: Schema.optionalKey(
                  Schema.Struct({
                    total: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total swap',
                        jsonSchemaExamples: [10317877],
                      }),
                    ),
                    used: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Used swap',
                        jsonSchemaExamples: [8920416],
                      }),
                    ),
                    free: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total free swap memory',
                        jsonSchemaExamples: [308736],
                      }),
                    ),
                    '%used': Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Used swap in percent',
                        jsonSchemaExamples: [1.67],
                      }),
                    ),
                  }).annotate({ description: 'swap memory' }),
                ),
              }).annotate({ description: 'Memory info given in kilobytes' }),
            ),
            procs: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Number of current processes',
                jsonSchemaExamples: [1452],
              }),
            ),
            cpu: Schema.optionalKey(
              Schema.Struct({
                nprocs: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of available processors',
                    jsonSchemaExamples: [8],
                  }),
                ),
                '%cpu': Schema.optionalKey(
                  Schema.Number.annotate({
                    description:
                      'Total CPU usage in percent (may be higher than 100% on multi-core systems and negative if the value cannot be computed)',
                    jsonSchemaExamples: [0],
                  }),
                ),
                load: Schema.optionalKey(
                  Schema.Struct({
                    raw: Schema.optionalKey(
                      Schema.Array(Schema.Number).annotate({
                        description: 'raw values',
                        jsonSchemaExamples: [[0.58, 0.65, 0.67]],
                      }),
                    ),
                    percent: Schema.optionalKey(
                      Schema.Array(Schema.Number).annotate({
                        description: 'raw values',
                        jsonSchemaExamples: [[7.25, 8.125, 8.375]],
                      }),
                    ),
                  }).annotate({ description: '1, 5, and 15 minute load averages' }),
                ),
              }).annotate({ description: 'CPU info' }),
            ),
            ftl: Schema.optionalKey(
              Schema.Struct({
                '%mem': Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Percentage of total RAM memory used by FTL',
                    jsonSchemaExamples: [0.1],
                  }),
                ),
                '%cpu': Schema.optionalKey(
                  Schema.Number.annotate({
                    description: 'Percentage of total CPU used by FTL',
                    jsonSchemaExamples: [1.2],
                  }),
                ),
              }).annotate({ description: 'FTL process info' }),
            ),
          }),
        ),
      })
      const M2 = Schema.Struct({
        version: Schema.optionalKey(
          Schema.Struct({
            core: Schema.optionalKey(
              Schema.Struct({
                local: Schema.optionalKey(
                  Schema.Struct({
                    branch: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Local Pi-hole Core branch',
                        jsonSchemaExamples: ['development'],
                      }),
                    ),
                    version: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Local Pi-hole Core version',
                        jsonSchemaExamples: ['v6.1'],
                      }),
                    ),
                    hash: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Local Pi-hole Core hash',
                        jsonSchemaExamples: ['955e36a9'],
                      }),
                    ),
                  }),
                ),
                remote: Schema.optionalKey(
                  Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Remote (Github) Pi-hole Core version (null if on custom branch)',
                        jsonSchemaExamples: ['v6.1'],
                      }),
                    ),
                    hash: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Remote (Github) Pi-hole Core hash',
                        jsonSchemaExamples: ['955e36a9'],
                      }),
                    ),
                  }),
                ),
              }),
            ),
            web: Schema.optionalKey(
              Schema.Struct({
                local: Schema.optionalKey(
                  Schema.Struct({
                    branch: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Local Pi-hole Web branch',
                        jsonSchemaExamples: ['devel'],
                      }),
                    ),
                    version: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Local Pi-hole Web version',
                        jsonSchemaExamples: ['v6.1'],
                      }),
                    ),
                    hash: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Local Pi-hole Web hash',
                        jsonSchemaExamples: ['f69f7e88'],
                      }),
                    ),
                  }),
                ),
                remote: Schema.optionalKey(
                  Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Remote (Github) Pi-hole Web version (null if on custom branch)',
                        jsonSchemaExamples: ['v6.1'],
                      }),
                    ),
                    hash: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Remote (Github) Pi-hole Web hash',
                        jsonSchemaExamples: ['f69f7e88'],
                      }),
                    ),
                  }),
                ),
              }),
            ),
            ftl: Schema.optionalKey(
              Schema.Struct({
                local: Schema.optionalKey(
                  Schema.Struct({
                    branch: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Local Pi-hole FTL branch',
                        jsonSchemaExamples: ['development'],
                      }),
                    ),
                    version: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Local Pi-hole FTL version',
                        jsonSchemaExamples: ['v6.1'],
                      }),
                    ),
                    hash: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Local Pi-hole FTL hash',
                        jsonSchemaExamples: ['64441ed6-dirty'],
                      }),
                    ),
                    date: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Build time of your local Pi-hole FTL',
                        jsonSchemaExamples: ['2023-01-09 20:25:24 +0100'],
                      }),
                    ),
                  }),
                ),
                remote: Schema.optionalKey(
                  Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Remote (Github) Pi-hole FTL version (null if on custom branch)',
                        jsonSchemaExamples: ['v6.1'],
                      }),
                    ),
                    hash: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Remote (Github) Pi-hole FTL hash',
                        jsonSchemaExamples: ['64441ed6'],
                      }),
                    ),
                  }),
                ),
              }),
            ),
            docker: Schema.optionalKey(
              Schema.Struct({
                local: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Local Pi-hole Docker image version (`null` if not running in Docker)',
                    jsonSchemaExamples: ['v6.1'],
                  }),
                ),
                remote: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Remote (Docker Hub) Pi-hole Docker image version (`null` if not running in Docker)',
                    jsonSchemaExamples: ['v6.1'],
                  }),
                ),
              }),
            ),
          }),
        ),
      })
      const M3 = Paths1authDeleteResponses404ContentApplication1jsonSchema
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})
