import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const queriesHandler = new Hono()
  .get(
    '/queries',
    describeRoute({
      summary: 'Get queries',
      tags: ['Metrics'],
      operationId: 'get_queries',
      description:
        'Request query details.\nQuery parameters may be used to limit the number of results.\n\nBy default, this API callback returns the most recent 100 queries.\nThis can be changed using the parameter `length`.\n\nThis callback allows for fine-grained filtering by various parameters.\nAll query parameters are all optional and can be combined in any way:\n\n- Only show queries *from* a given timestamp on: Use parameter `from`\n- Only show queries *until* a given timestamp: Use parameter `until`\n- Only show queries sent to a specific upstream destination (may also be `cache`, `blocklist`, or `permitted`): Use parameter `upstream`\n- Only show queries for specific domains: Use parameter `domain`\n- Only show queries for specific clients: Use parameter `client`\n\nBy default, the returned queries always start at the most recent query.\nThis can be changed by supplying the parameter `cursor`.\nEach result of this API callback contains a `cursor` pointing the beginning of the next `length` queries chunk.\nThis provides a very fast and lightweight server-side pagination implementation.\n\nIf wildcards are supported for a parameter, you may specify `*` at any position in the parameter to match any number of characters.\n',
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
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Query ID in the long-term database',
                              }),
                            ),
                            time: Schema.optionalKey(
                              Schema.Number.annotate({ description: 'Timestamp' }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Query type' }),
                            ),
                            domain: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Queried domain' }),
                            ),
                            cname: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Domain blocked during deep CNAME inspection',
                              }),
                            ),
                            status: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Query status',
                              }),
                            ),
                            client: Schema.optionalKey(
                              Schema.Struct({
                                ip: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: "Requesting client's IP address",
                                  }),
                                ),
                                name: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: "Requesting client's hostname (if available)",
                                  }),
                                ),
                              }),
                            ),
                            dnssec: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'DNSSEC status',
                              }),
                            ),
                            reply: Schema.optionalKey(
                              Schema.Struct({
                                type: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Reply type',
                                  }),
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
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'EDE code',
                                  }),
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
                          description:
                            'Earliest timestamp of queries in in-memory database (Unix time)',
                          jsonSchemaExamples: [1581900000],
                        }),
                      ),
                      earliest_timestamp_disk: Schema.optionalKey(
                        Schema.Number.annotate({
                          description:
                            'Earliest timestamp of queries in on-disk database (Unix time)',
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
          from: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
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
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/queries/suggestions',
    describeRoute({
      summary: 'Get query filter suggestions',
      tags: ['Metrics'],
      operationId: 'get_suggestions',
      description:
        'This endpoint provides suggestions for filters suitable to be used with /queries\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                            Schema.Array(Schema.String).annotate({
                              description: 'Array of suggested upstreams',
                            }),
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
