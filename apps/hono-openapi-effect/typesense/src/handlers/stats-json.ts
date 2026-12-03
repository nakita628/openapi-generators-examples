import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { APIStatsResponseSchema } from '../components'

export const statsJsonHandler = new Hono().get(
  '/stats.json',
  describeRoute({
    tags: ['operations'],
    summary: 'Get stats about API endpoints.',
    description: 'Retrieve the stats about API endpoints.',
    operationId: 'retrieveAPIStats',
    responses: {
      '200': {
        description: 'Stats fetched.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(APIStatsResponseSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
