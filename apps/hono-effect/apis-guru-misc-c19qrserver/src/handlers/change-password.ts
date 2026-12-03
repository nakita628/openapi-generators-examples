import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const changePasswordHandler = new Hono().post(
  '/changePassword',
  sValidator(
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
