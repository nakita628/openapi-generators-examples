import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const groupsHandler = new Hono()
  .get(
    '/groups/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/groups/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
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
    '/groups/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups', (c) => { throw new Error('Not implemented') })
  .post(
    '/groups',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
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
            enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
              { description: 'Status of item', jsonSchemaExamples: [true] },
            ),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
