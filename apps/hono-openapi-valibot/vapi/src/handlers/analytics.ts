import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AnalyticsQueryDTOSchema, AnalyticsQueryResultSchema } from '../components'

export const analyticsHandler = new Hono().post(
  '/analytics',
  describeRoute({
    operationId: 'AnalyticsController_query',
    summary: 'Create Analytics Queries',
    responses: {
      '200': {
        description: '',
        content: { 'application/json': { schema: resolver(v.array(AnalyticsQueryResultSchema)) } },
      },
      '201': { description: '' },
    },
    tags: ['Analytics'],
    security: [{ bearer: [] }],
  }),
  validator('json', AnalyticsQueryDTOSchema),
  (c) => { throw new Error('Not implemented') },
)
