import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const verifyPasswordChangeHandler = new Hono().post(
  '/verifyPasswordChange',
  sValidator(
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
