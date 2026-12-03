import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const forgotPasswordHandler = new Hono()
  .put(
    '/forgot-password',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ description: 'Your username.' }),
        }).annotate({ jsonSchemaExamples: [{ username: '0F6pKiiuca' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/forgot-password/verify',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activation_token: Schema.String.annotate({ description: 'Your email activation token.' }),
          password: Schema.String.annotate({ description: 'Your new password.' }),
          subaccount_id: Schema.Number.annotate({ description: 'Your subaccount id.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
              password: '0F6pKiiuca',
              subaccount_id: 54,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
