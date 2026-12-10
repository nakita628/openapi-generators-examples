import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { TagsCollectionSchema } from '../components'

export const tagsHandler = new Hono().get(
  '/tags',
  describeRoute({
    tags: ['Tags'],
    summary: 'List Tags',
    operationId: 'listTags',
    description: 'Returns an array of Tag objects',
    responses: {
      '200': {
        description: 'Tags collection',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(TagsCollectionSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        filter: Schema.optionalKey(Schema.Struct({})),
        sort_by: Schema.optionalKey(Schema.Struct({})),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
