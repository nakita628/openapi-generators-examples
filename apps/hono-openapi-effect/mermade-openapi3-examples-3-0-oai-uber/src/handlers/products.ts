import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ProductListSchema, ErrorSchema } from '../components'

export const productsHandler = new Hono().get(
  '/products',
  describeRoute({
    summary: 'Product Types',
    description:
      'The Products endpoint returns information about the Uber products offered at a given location. The response includes the display name and other details about each product, and lists the products in the proper display order.',
    security: [{ apikey: [] }],
    tags: ['Products'],
    responses: {
      '200': {
        description: 'An array of products',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProductListSchema)) },
        },
      },
      default: {
        description: 'Unexpected error',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        latitude: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
        longitude: Schema.String.check(
          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        ).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
