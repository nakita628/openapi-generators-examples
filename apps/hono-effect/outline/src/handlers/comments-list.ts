import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { PaginationSchema, SortingSchema } from '../components'

export const commentsListHandler = new Hono().post(
  '/comments.list',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      (() => {
        const M0 = PaginationSchema
        const M1 = SortingSchema
        const M2 = Schema.Struct({
          documentId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Filter to a specific document',
            }),
          ),
          collectionId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Filter to a specific collection',
            }),
          ),
          includeAnchorText: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Include the document text that the comment is anchored to, if any, in the response.',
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
