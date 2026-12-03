import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    operationId: 'Balance',
    responses: {
      '200': {
        content: {
          'text/plain': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({ jsonSchemaExamples: [12.34] }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['balance'],
  }),
  (c) => { throw new Error('Not implemented') },
)
