import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { AuthResultSchema } from '../components'

export const authHandler = new Hono().get(
  '/auth',
  describeRoute({
    description: 'Request a JWT access token using your obono username and password.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(AuthResultSchema) } },
        description:
          'The JWT `accessToken` to use for accessing secured resourced as well as the `registrierkassenUuid` of the corresponding "Registrierkasse".',
      },
    },
    security: [{ basicAuth: [] }],
    tags: ['auth'],
  }),
  (c) => { throw new Error('Not implemented') },
)
