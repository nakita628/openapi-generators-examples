import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const profileHandler = new Hono()
  .get(
    '/profile',
    describeRoute({
      tags: ['Auth'],
      summary: 'Get user profile',
      description:
        "**Access:** Any authenticated user.\n\nReturns the current authenticated user's profile including username, role, and allowed cameras. This endpoint requires authentication and returns information about the user's permissions.",
      operationId: 'profile_profile_get',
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
  .get(
    '/profile/active',
    describeRoute({
      tags: ['App'],
      summary: 'Get Active Profile',
      description: '**Access:** Admin role required.\n\nGet the currently active profile.',
      operationId: 'get_active_profile_profile_active_get',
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
