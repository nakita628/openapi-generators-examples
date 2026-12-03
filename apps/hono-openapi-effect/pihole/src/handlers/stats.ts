import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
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
                              description:
                                'Number of queries replied to from cache or local configuration',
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
                            }).annotate({
                              description: 'Number of individual queries (by status)',
                            }),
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
                              description:
                                'Unix timestamp of last gravity update (may be `0` if unknown)',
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                Schema.toStandardSchemaV1(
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      upstreams: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            ip: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  "Upstream destination's IP address (can be either IPv4 or IPv6)",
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
                                description:
                                  'Number of queries this upstream destination has been used for',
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                Schema.toStandardSchemaV1(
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                Schema.toStandardSchemaV1(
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () =>
                        Paths1stats1topDomainsGetResponses200ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                Schema.toStandardSchemaV1(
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () =>
                        Paths1stats1topClientsGetResponses200ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                Schema.toStandardSchemaV1(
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () =>
                        Paths1stats1queryTypesGetResponses200ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                Schema.toStandardSchemaV1(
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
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
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
