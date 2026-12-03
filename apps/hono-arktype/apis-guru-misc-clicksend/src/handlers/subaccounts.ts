import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const subaccountsHandler = new Hono()
  .get('/subaccounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/subaccounts',
    sValidator(
      'json',
      type({
        'access_billing?': type('number').describe(
          'Your access billing flag value, must be 1 or 0.',
        ),
        'access_contacts?': type('number').describe(
          'Your access contacts flag value, must be 1 or 0.',
        ),
        'access_reporting?': type('number').describe(
          'Your access reporting flag value, must be 1 or 0.',
        ),
        'access_settings?': type('number').describe(
          'Your access settings flag value, must be 1 or 0.',
        ),
        'access_users?': type('number').describe('Your access users flag value, must be 1 or 0.'),
        api_username: type('string').describe('Your new api username.'),
        email: type('string').describe('Your new email.'),
        first_name: type('string').describe('Your firstname.'),
        last_name: type('string').describe('Your lastname.'),
        password: type('string').describe('Your new password.'),
        phone_number: type('string').describe('Your phone number in E.164 format.'),
        'share_campaigns?': type('number').describe(
          'Your share campaigns flag value, must be 1 or 0.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subaccounts/:subaccount_id',
    sValidator('param', type({ subaccount_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subaccounts/:subaccount_id',
    sValidator(
      'param',
      type({
        subaccount_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator(
      'json',
      type({
        'access_billing?': type('number').describe(
          'Your access billing flag value, must be 1 or 0.',
        ),
        'access_contacts?': type('number').describe(
          'Your access contacts flag value, must be 1 or 0.',
        ),
        'access_reporting?': type('number').describe(
          'Your access reporting flag value, must be 1 or 0.',
        ),
        'access_settings?': type('number').describe(
          'Your access settings flag value, must be 1 or 0.',
        ),
        'access_users?': type('number').describe('Your access users flag value, must be 1 or 0.'),
        'email?': type('string').describe('Your new email.'),
        'first_name?': type('string').describe('Your firstname.'),
        'last_name?': type('string').describe('Your lastname.'),
        'password?': type('string').describe('Your new password.'),
        'phone_number?': type('string').describe('Your phone number in E.164 format.'),
        'share_campaigns?': type('number').describe(
          'Your share campaigns flag value, must be 1 or 0.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subaccounts/:subaccount_id',
    sValidator(
      'param',
      type({
        subaccount_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subaccounts/:subaccount_id/regen-api-key',
    sValidator(
      'param',
      type({
        subaccount_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
