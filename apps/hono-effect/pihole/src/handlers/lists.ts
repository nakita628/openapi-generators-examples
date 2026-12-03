import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const listsHandler = new Hono()
  .get(
    '/lists/:list',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ list: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.suspend(
            () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1,
          )
          const M1 = Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literals(['allow', 'block']).annotate({
                description: 'Type of list',
                jsonSchemaExamples: ['block'],
              }),
            ),
          })
          const M2 = Schema.suspend(
            () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2,
          )
          const M3 = Schema.suspend(
            () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3,
          )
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/lists/:list', (c) => { throw new Error('Not implemented') })
  .get(
    '/lists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['allow', 'block'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['allow', 'block']) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
            enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
              { description: 'Status of domain', jsonSchemaExamples: [true] },
            ),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
