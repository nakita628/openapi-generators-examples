import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .put(
    '/account',
    tbValidator(
      'json',
      Type.Object(
        {
          account_name: Type.String({ description: 'Your delivery to value.' }),
          country: Type.String({ description: 'Your country.' }),
          password: Type.String({ description: 'Your password.' }),
          private_uploads: Type.Optional(
            Type.Number({ description: 'Set the private uploads flag. 0 or 1 only.' }),
          ),
          setting_sms_hide_business_name: Type.Optional(
            Type.Number({ description: 'Set the private uploads flag. 0 or 1 only.' }),
          ),
          setting_sms_hide_your_number: Type.Optional(
            Type.Number({ description: 'Set the private uploads flag. 0 or 1 only.' }),
          ),
          timezone: Type.String({ description: 'Timezone.' }),
          user_email: Type.String({ description: 'Your email.' }),
          user_first_name: Type.String({ description: 'Your first name.' }),
          user_last_name: Type.String({ description: 'Your last name.' }),
          user_phone: Type.String({ description: 'Your phone number in E.164 format.' }),
          username: Type.String({ description: 'Your username.' }),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account',
    tbValidator(
      'json',
      Type.Object(
        {
          account_name: Type.String({ description: 'Your delivery to value.' }),
          country: Type.String({ description: 'Your country.' }),
          password: Type.String({ description: 'Your password.' }),
          user_email: Type.String({ description: 'Your email.' }),
          user_first_name: Type.String({ description: 'Your first name.' }),
          user_last_name: Type.String({ description: 'Your last name.' }),
          user_phone: Type.String({ description: 'Your phone number in E.164 format.' }),
          username: Type.String({ description: 'Your username.' }),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/usage/:year/:month/:type',
    tbValidator(
      'param',
      Type.Object({
        year: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        month: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        type: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
