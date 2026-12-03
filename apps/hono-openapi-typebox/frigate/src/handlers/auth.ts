import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const authHandler = new Hono()
  .get(
    '/auth/first_time_login',
    describeRoute({
      tags: ['Auth'],
      summary: 'First Time Login',
      description:
        '**Access:** Public — no authentication required.\n\nReturn whether the admin first-time login help flag is set in config.\n\nThis endpoint is intentionally unauthenticated so the login page can\nquery it before a user is authenticated.',
      operationId: 'first_time_login_auth_first_time_login_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth',
    describeRoute({
      tags: ['Auth'],
      summary: 'Authenticate request',
      description:
        '**Access:** Public — no authentication required.\n\nAuthenticates the current request based on proxy headers or JWT token. This endpoint verifies authentication credentials and manages JWT token refresh. On success, no JSON body is returned; authentication state is communicated via response headers and cookies.',
      operationId: 'auth_auth_get',
      responses: {
        '202': {
          description: 'Authentication Accepted (no response body)',
          content: { 'application/json': { schema: {} } },
          headers: {
            'remote-user': {
              description: 'Authenticated username or "viewer" in proxy-only mode',
              schema: { type: 'string' },
            },
            'remote-role': {
              description: 'Resolved role (e.g., admin, viewer, or custom)',
              schema: { type: 'string' },
            },
            'Set-Cookie': {
              description: 'May include refreshed JWT cookie when applicable',
              schema: { type: 'string' },
            },
          },
        },
        '401': { description: 'Authentication Failed' },
        '403': { description: "Access Denied (proxy user resolved to a default role of 'none')" },
      },
      security: [],
    }),
    (c) => { throw new Error('Not implemented') },
  )
