import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const clientsHandler = new Hono()
  .get(
    '/clients/:client',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/clients/:client',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/clients/:client',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ client: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/clients', (c) => { throw new Error('Not implemented') })
  .post(
    '/clients',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/clients/_suggestions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
