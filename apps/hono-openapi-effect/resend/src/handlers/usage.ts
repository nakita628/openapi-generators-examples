import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { GetUsageResponseSuccessSchema } from '../components'

export const usageHandler = new Hono().get(
  '/usage',
  describeRoute({
    operationId: 'usage/get',
    tags: ['Usage'],
    summary: 'Retrieve account usage',
    description: "Retrieve your account's current usage and plan limits.",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetUsageResponseSuccessSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
