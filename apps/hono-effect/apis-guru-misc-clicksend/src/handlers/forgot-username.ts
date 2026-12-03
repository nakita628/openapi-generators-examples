import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const forgotUsernameHandler = new Hono().put(
  '/forgot-username',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        country: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
          }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Your email. This is required if phone_number is not present.',
          }),
        ),
        phone_number: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'Your phone number. This is required if email is not present.',
          }),
        ),
      }).annotate({ jsonSchemaExamples: [{ country: 'US', phone_number: '3108147982' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
