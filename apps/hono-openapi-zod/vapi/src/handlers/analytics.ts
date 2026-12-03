import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AnalyticsQueryDTOSchema, AnalyticsQueryResultSchema } from '../components'

export const analyticsHandler = new Hono().post(
  '/analytics',
  describeRoute({
    operationId: 'AnalyticsController_query',
    summary: 'Create Analytics Queries',
    responses: {
      '200': {
        description: '',
        content: { 'application/json': { schema: resolver(z.array(AnalyticsQueryResultSchema)) } },
      },
      '201': { description: '' },
    },
    tags: ['Analytics'],
    security: [{ bearer: [] }],
  }),
  validator('json', AnalyticsQueryDTOSchema),
  (c) => { throw new Error('Not implemented') },
)
