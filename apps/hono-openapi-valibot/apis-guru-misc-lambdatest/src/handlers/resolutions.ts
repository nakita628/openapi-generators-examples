import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { AccessDeniedSchema, ResolutionsSchema } from '../components'

export const resolutionsHandler = new Hono().get(
  '/resolutions',
  describeRoute({
    description: 'Fetch all available resolution on different OS',
    operationId: 'Resolutions',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ResolutionsSchema) } },
        description: 'successful operation',
      },
      '401': {
        content: { 'application/json': { schema: resolver(AccessDeniedSchema) } },
        description: 'Access denied. Auth error.',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Fetch all available resolution on different OS',
    tags: ['Get Resolutions'],
  }),
  (c) => { throw new Error('Not implemented') },
)
