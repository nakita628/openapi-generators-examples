import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { DistributionsResponseSchema } from '../components'

export const distributionsHandler = new Hono().get(
  '/distributions',
  describeRoute({
    operationId: 'get_distributions',
    summary: 'GET /distributions',
    description: 'Distributions of MMR data by bracket and country',
    tags: ['distributions'],
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json; charset=utf-8': {
            schema: resolver(Schema.toStandardSchemaV1(DistributionsResponseSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
