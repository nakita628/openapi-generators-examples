import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchemaSchema)) },
        },
      },
      '400': BadRequestResponseResponse,
      '422': {
        description: 'User already exists and has confirmed their address.',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchemaSchema)) },
        },
      },
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({ email: Schema.String, data: Schema.optionalKey(Schema.Struct({})) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
