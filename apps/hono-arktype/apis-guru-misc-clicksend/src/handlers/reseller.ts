import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const resellerHandler = new Hono()
  .get('/reseller', (c) => { throw new Error('Not implemented') })
  .put(
    '/reseller',
    sValidator(
      'json',
      type({
        allow_public_signups: type('number').describe('Allow public signups.'),
        colour_navigation: type('string').describe('Colour navigation.'),
        company_name: type('string').describe('Company name.'),
        default_margin: type('number').describe('Default margin.'),
        default_margin_numbers: type('number').describe('Default margin numbers.'),
        logo_url_dark: type('string').describe('Logo URL (dark)'),
        logo_url_light: type('string').describe('Logo URL (light)'),
        subdomain: type('string').describe('Subdomain.'),
        trial_balance: type('number').describe('Trial balance.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reseller/accounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/reseller/accounts',
    sValidator(
      'json',
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Client country.'),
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
  .post(
    '/reseller/accounts-public',
    sValidator(
      'json',
      type({
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Client country.'),
        password: type('string').describe('Your password.'),
        reseller_user_id: type('number').describe('Reseller User ID.'),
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
    '/reseller/accounts/:client_user_id',
    sValidator(
      'param',
      type({
        client_user_id: type('string').pipe((data, ctx) => {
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
    '/reseller/accounts/:client_user_id',
    sValidator(
      'param',
      type({
        client_user_id: type('string').pipe((data, ctx) => {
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
        account_name: type('string').describe('Your delivery to value.'),
        country: type('string').describe('Client country.'),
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
  .put(
    '/reseller/transfer-credit',
    sValidator(
      'json',
      type({
        balance: type('number').describe('Your amount.'),
        client_user_id: type('string').describe('Your client user id.'),
        currency: type('string').describe('Your currency.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reseller/:subdomain', sValidator('param', type({ subdomain: 'string' })), (c) => { throw new Error('Not implemented') })
