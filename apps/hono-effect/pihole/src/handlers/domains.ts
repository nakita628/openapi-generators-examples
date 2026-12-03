import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const domainsHandler = new Hono()
  .get(
    '/domains/:type/:kind/:domain',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:type/:kind/:domain',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
    '/domains/:type/:kind/:domain',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type/:kind',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.Literals(['exact', 'regex']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:type/:kind',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.Literals(['exact', 'regex']) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
            enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
              { description: 'Status of domain' },
            ),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['allow', 'deny']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/domains', (c) => { throw new Error('Not implemented') })
