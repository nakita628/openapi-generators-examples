import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { PaginationSchema, SortingSchema } from '../components'

export const documentsDraftsHandler = new Hono().post(
  '/documents.drafts',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      (() => {
        const M0 = PaginationSchema
        const M1 = SortingSchema
        const M2 = Schema.Struct({
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'A collection to search within',
            }),
          ),
          dateFilter: Schema.optionalKey(
            Schema.Literals(['day', 'week', 'month', 'year']).annotate({
              description:
                'Any documents that have not been updated within the specified period will be filtered out',
              jsonSchemaExamples: ['month'],
            }),
          ),
        })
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
  ),
  (c) => { throw new Error('Not implemented') },
)
