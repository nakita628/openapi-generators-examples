import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const nvinfoHandler = new Hono().get(
  '/nvinfo',
  describeRoute({
    tags: ['App'],
    summary: 'Nvinfo',
    operationId: 'nvinfo_nvinfo_get',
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
