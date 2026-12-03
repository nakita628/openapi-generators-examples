import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const vainfoHandler = new Hono().get(
  '/vainfo',
  describeRoute({
    tags: ['App'],
    summary: 'Vainfo',
    operationId: 'vainfo_vainfo_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
    security: [{ frigateUserAuth: [] }],
    description: '**Access:** Any authenticated user.',
  }),
  (c) => { throw new Error('Not implemented') },
)
