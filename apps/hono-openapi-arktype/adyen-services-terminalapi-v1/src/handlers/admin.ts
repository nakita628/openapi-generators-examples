import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { AdminRequestSchema, AdminResponseSchema } from '../components'

export const adminHandler = new Hono().post(
  '/admin',
  describeRoute({
    description: 'Empty.\nContent of the Custom Admin Request message.',
    summary: 'Admin Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(AdminResponseSchema) } },
        description:
          'It conveys the result of the Custom Admin.\nContent of the Custom Admin Response message.',
      },
    },
  }),
  validator('json', AdminRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
