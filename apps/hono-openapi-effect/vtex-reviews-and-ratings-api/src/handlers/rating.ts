import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const ratingHandler = new Hono().get(
  '/rating/:productId',
  describeRoute({
    deprecated: false,
    description: 'Retrieves the rating of a specific product.',
    operationId: 'GetProductRating',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  average: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Avarage rating of the product.',
                      jsonSchemaExamples: [3.86],
                    }),
                  ),
                  totalCount: Schema.optionalKey(
                    Schema.Number.annotate({
                      description: 'Total amount of ranting of the product.',
                      jsonSchemaExamples: [7],
                    }),
                  ),
                }).annotate({
                  description: '',
                  jsonSchemaExamples: [{ average: 3.86, totalCount: 7 }],
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    summary: 'Get Product Rating',
    tags: ['Rating'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ productId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
