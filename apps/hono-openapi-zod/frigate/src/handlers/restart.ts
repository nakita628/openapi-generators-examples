import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const restartHandler = new Hono().post(
  '/restart',
  describeRoute({
    tags: ['App'],
    summary: 'Restart',
    operationId: 'restart_restart_post',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
    security: [{ frigateAdminAuth: [] }],
    description: '**Access:** Admin role required.',
  }),
  (c) => { throw new Error('Not implemented') },
)
