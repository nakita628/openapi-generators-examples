import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UnauthorizedResponse } from '../components'

export const changePasswordHandler = new Hono().post(
  '/changePassword',
  describeRoute({
    description: 'Pass in your old password and your new password',
    responses: { '200': { description: 'Success' }, '401': UnauthorizedResponse },
    summary: 'Used for changing your password',
    tags: ['Passwords'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        old_password: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The old (current) password',
            jsonSchemaExamples: ['hunter3'],
          }),
        ),
        password: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The new password',
            jsonSchemaExamples: ['hunter4'],
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
