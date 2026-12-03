import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { AccessDeniedSchema, ProfilesSchema } from '../components'

export const profilesHandler = new Hono().get(
  '/profiles',
  describeRoute({
    description: 'Fetch login profiles',
    operationId: 'Profiles',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ProfilesSchema) } },
        description: 'successful operation',
      },
      '401': {
        content: { 'application/json': { schema: resolver(AccessDeniedSchema) } },
        description: 'Access denied. Auth error.',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Fetch login profiles',
    tags: ['Get Profiles'],
  }),
  (c) => { throw new Error('Not implemented') },
)
