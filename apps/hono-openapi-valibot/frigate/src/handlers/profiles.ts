import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const profilesHandler = new Hono().get(
  '/profiles',
  describeRoute({
    tags: ['App'],
    summary: 'Get Profiles',
    description:
      '**Access:** Any authenticated user.\n\nList all available profiles and the currently active profile.',
    operationId: 'get_profiles_profiles_get',
    responses: {
      '200': {
        description: 'Successful Response',
        content: { 'application/json': { schema: {} } },
      },
    },
    security: [{ frigateUserAuth: [] }],
  }),
  (c) => { throw new Error('Not implemented') },
)
