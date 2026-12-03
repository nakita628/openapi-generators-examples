import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const analyticsHandler = new Hono().get(
  '/analytics/preview',
  describeRoute({
    tags: ['Analytics'],
    summary: 'Get Analytics Preview',
    description:
      '**Access:** Admin role required.\n\nGet the analytics report Frigate would send next, without sending it.',
    operationId: 'get_analytics_preview_analytics_preview_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
    security: [{ frigateAdminAuth: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
