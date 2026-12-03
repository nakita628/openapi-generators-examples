import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { RateLimitResponseResponse, BadRequestResponseResponse } from '../components'

export const reauthenticateHandler = new Hono().post(
  '/reauthenticate',
  describeRoute({
    summary:
      'Reauthenticates the possession of an email or phone number for the purpose of password change.',
    description:
      "For a password to be changed on a user account, the user's email or phone number needs to be confirmed before they are allowed to set a new password. This requirement is configurable. This API sends a confirmation email or SMS message. A nonce in this message can be provided in `PUT /user` to change the password on the account.\n",
    tags: ['user'],
    security: [{ APIKeyAuth: [], UserAuth: [] }],
    responses: {
      '200': {
        description: "A One-Time Password was sent to the user's email or phone.",
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
        },
      },
      '400': BadRequestResponseResponse,
      '429': RateLimitResponseResponse,
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
