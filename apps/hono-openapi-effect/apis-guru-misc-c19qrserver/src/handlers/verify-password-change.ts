import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UnauthorizedResponse } from '../components'

export const verifyPasswordChangeHandler = new Hono().post(
  '/verifyPasswordChange',
  describeRoute({
    description:
      'Another endpoint will generate a password reset code for you. You should  use the client app to submit the reset code along with the new password to change your password.\n',
    responses: { '200': { description: 'Success' }, '401': UnauthorizedResponse },
    summary: 'Used for resetting your password when you forgot it',
    tags: ['Passwords'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        guid: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The password reset code',
            jsonSchemaExamples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
          }),
        ),
        password: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The new password',
            jsonSchemaExamples: ['hunter3'],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
