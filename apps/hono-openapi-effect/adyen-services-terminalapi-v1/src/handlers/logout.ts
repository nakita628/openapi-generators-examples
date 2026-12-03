import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { LogoutRequestSchema, LogoutResponseSchema } from '../components'

export const logoutHandler = new Hono().post(
  '/logout',
  describeRoute({
    description: 'Empty.\nContent of the Logout Request message.',
    summary: 'Logout Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(LogoutResponseSchema)) },
        },
        description:
          'It conveys the result of the Logout.\nContent of the Logout Response message.',
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(LogoutRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
