import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { PetSchema } from '../components'

export const anythingHandler = new Hono().post(
  '/anything',
  describeRoute({
    description:
      'https://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#operationObject',
    deprecated: true,
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(PetSchema))),
          },
        },
      },
      '400': { description: 'Invalid status value' },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        filter: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
        filterLegacy: Schema.optionalKey(Schema.Literals(['active', 'inactive'])),
        status: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['available', 'pending', 'sold'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('available')))
                .annotate({ jsonSchemaDeprecated: true }),
            ),
          ),
        ),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PetSchema)),
  (c) => { throw new Error('Not implemented') },
)
