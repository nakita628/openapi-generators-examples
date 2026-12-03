import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AnchoreImageTagSummaryListSchema, ApiErrorResponseSchema } from '../components'

export const summariesHandler = new Hono().get(
  '/summaries/imagetags',
  describeRoute({
    description: 'List all image tags visible to the user',
    operationId: 'list_imagetags',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AnchoreImageTagSummaryListSchema)),
          },
        },
        description: 'successful operation',
      },
      '500': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApiErrorResponseSchema)),
          },
        },
        description: 'Internal Error',
      },
    },
    summary: 'List all visible image digests and tags',
    tags: ['Summaries'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        image_status: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['all', 'active', 'deleting']))),
        ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['active']))),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-anchore-account': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
