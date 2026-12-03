import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { AuthResultSchema } from '../components'

export const authHandler = new Hono().get(
  '/auth',
  describeRoute({
    description: 'Request a JWT access token using your obono username and password.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AuthResultSchema)) },
        },
        description:
          'The JWT `accessToken` to use for accessing secured resourced as well as the `registrierkassenUuid` of the corresponding "Registrierkasse".',
      },
    },
    security: [{ basicAuth: [] }],
    tags: ['auth'],
  }),
  (c) => { throw new Error('Not implemented') },
)
