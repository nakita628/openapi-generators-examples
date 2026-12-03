import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UnauthorizedResponseResponse } from '../components'

export const logoutHandler = new Hono().post(
  '/logout',
  describeRoute({
    summary: 'Logs out a user.',
    tags: ['auth'],
    security: [{ APIKeyAuth: [], UserAuth: [] }],
    responses: {
      '204': { description: 'No content returned on successful logout.' },
      '401': UnauthorizedResponseResponse,
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ scope: Schema.optionalKey(Schema.Literals(['global', 'local', 'others'])) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
