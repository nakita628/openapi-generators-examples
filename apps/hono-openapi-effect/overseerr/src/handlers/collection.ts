import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { CollectionSchema } from '../components'

export const collectionHandler = new Hono().get(
  '/collection/:collectionId',
  describeRoute({
    summary: 'Get collection details',
    description: 'Returns full collection details in a JSON object.',
    tags: ['collection'],
    responses: {
      '200': {
        description: 'Collection details',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(CollectionSchema)) },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        collectionId: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [537982] }),
      }),
    ),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
