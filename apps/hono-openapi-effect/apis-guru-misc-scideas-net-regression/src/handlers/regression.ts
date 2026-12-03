import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InlineResponse200Schema, RegressionApiBodySchema } from '../components'

export const regressionHandler = new Hono().post(
  '/regression/api',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InlineResponse200Schema)),
          },
        },
        description: 'A JSON array of data',
      },
    },
    summary: 'Returns regression analysis.',
  }),
  validator('json', Schema.toStandardSchemaV1(RegressionApiBodySchema)),
  (c) => { throw new Error('Not implemented') },
)
