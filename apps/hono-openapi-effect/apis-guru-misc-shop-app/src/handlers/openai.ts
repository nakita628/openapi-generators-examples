import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { SearchResponseSchema } from '../components'

export const openaiHandler = new Hono()
  .get(
    '/openai/details',
    describeRoute({
      operationId: 'details',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
          description: 'OK',
        },
        '503': { description: 'Service Unavailable' },
      },
      summary: 'Return more details about a list of products.',
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ ids: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/openai/search',
    describeRoute({
      operationId: 'search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
          description: 'OK',
        },
        '503': { description: 'Service Unavailable' },
      },
      summary: 'Search for products',
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          price_min: Schema.optionalKey(
            Schema.String.check(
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
          ),
          price_max: Schema.optionalKey(
            Schema.String.check(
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
          ),
          similar_to_id: Schema.optionalKey(Schema.String),
          num_results: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
