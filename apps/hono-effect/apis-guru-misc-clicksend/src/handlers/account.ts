import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .put(
    '/account',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
          country: Schema.String.annotate({ description: 'Your country.' }),
          password: Schema.String.annotate({ description: 'Your password.' }),
          private_uploads: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Set the private uploads flag. 0 or 1 only.' }),
          ),
          setting_sms_hide_business_name: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Set the private uploads flag. 0 or 1 only.' }),
          ),
          setting_sms_hide_your_number: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Set the private uploads flag. 0 or 1 only.' }),
          ),
          timezone: Schema.String.annotate({ description: 'Timezone.' }),
          user_email: Schema.String.annotate({ description: 'Your email.' }),
          user_first_name: Schema.String.annotate({ description: 'Your first name.' }),
          user_last_name: Schema.String.annotate({ description: 'Your last name.' }),
          user_phone: Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
          username: Schema.String.annotate({ description: 'Your username.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              account_name: 'The Awesome Company',
              country: 'AU',
              password: 'pass',
              private_uploads: 1,
              setting_sms_hide_business_name: 1,
              setting_sms_hide_your_number: 0,
              timezone: 'Australia/Melbourne',
              user_email: 'johndoe@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1002',
              username: 'johndoe',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
          country: Schema.String.annotate({ description: 'Your country.' }),
          password: Schema.String.annotate({ description: 'Your password.' }),
          user_email: Schema.String.annotate({ description: 'Your email.' }),
          user_first_name: Schema.String.annotate({ description: 'Your first name.' }),
          user_last_name: Schema.String.annotate({ description: 'Your last name.' }),
          user_phone: Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
          username: Schema.String.annotate({ description: 'Your username.' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              account_name: 'The Awesome Company',
              country: 'US',
              password: 'pass',
              user_email: 'johndoe1@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1001',
              username: 'johndoe1',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/usage/:year/:month/:type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          year: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          month: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          type: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
