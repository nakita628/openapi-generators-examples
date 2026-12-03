import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ProductionCompanySchema } from '../components'

export const networkHandler = new Hono().get(
  '/network/:networkId',
  describeRoute({
    summary: 'Get TV network details',
    description: 'Returns TV network details in a JSON object.',
    tags: ['tmdb'],
    responses: {
      '200': {
        description: 'TV network details',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ProductionCompanySchema)),
          },
        },
      },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        networkId: Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [1] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
