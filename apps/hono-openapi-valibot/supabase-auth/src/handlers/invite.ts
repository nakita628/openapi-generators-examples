import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorSchemaSchema, UserSchemaSchema, BadRequestResponseResponse } from '../components'

export const inviteHandler = new Hono().post(
  '/invite',
  describeRoute({
    summary: 'Invite a user by email.',
    description:
      'Sends an invitation email which contains a link that allows the user to sign-in.\n',
    tags: ['admin'],
    security: [{ APIKeyAuth: [] }],
    responses: {
      '200': {
        description: 'An invitation has been sent to the user.',
        content: { 'application/json': { schema: resolver(UserSchemaSchema) } },
      },
      '400': BadRequestResponseResponse,
      '422': {
        description: 'User already exists and has confirmed their address.',
        content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
      },
    },
  }),
  validator('json', v.object({ email: v.string(), data: v.optional(v.object({})) })),
  (c) => { throw new Error('Not implemented') },
)
