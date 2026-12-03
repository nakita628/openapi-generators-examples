import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const accountHandler = new Hono()
  .get('/account', (c) => { throw new Error('Not implemented') })
  .put(
    '/account',
    sValidator(
      'json',
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Your country.'),
        password: type('string').describe('Your password.'),
        'private_uploads?': type('number').describe('Set the private uploads flag. 0 or 1 only.'),
        'setting_sms_hide_business_name?': type('number').describe(
          'Set the private uploads flag. 0 or 1 only.',
        ),
        'setting_sms_hide_your_number?': type('number').describe(
          'Set the private uploads flag. 0 or 1 only.',
        ),
        timezone: type('string').describe('Timezone.'),
        user_email: type('string').describe('Your email.'),
        user_first_name: type('string').describe('Your first name.'),
        user_last_name: type('string').describe('Your last name.'),
        user_phone: type('string').describe('Your phone number in E.164 format.'),
        username: type('string').describe('Your username.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account',
    sValidator(
      'json',
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Your country.'),
        password: type('string').describe('Your password.'),
        user_email: type('string').describe('Your email.'),
        user_first_name: type('string').describe('Your first name.'),
        user_last_name: type('string').describe('Your last name.'),
        user_phone: type('string').describe('Your phone number in E.164 format.'),
        username: type('string').describe('Your username.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/usage/:year/:month/:type',
    sValidator(
      'param',
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        month: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        type: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
