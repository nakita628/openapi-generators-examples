import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const resellerHandler = new Hono()
  .get('/reseller', (c) => { throw new Error('Not implemented') })
  .put(
    '/reseller',
    sValidator(
      'json',
      v.pipe(
        v.object({
          allow_public_signups: v.pipe(v.number(), v.description('Allow public signups.')),
          colour_navigation: v.pipe(v.string(), v.description('Colour navigation.')),
          company_name: v.pipe(v.string(), v.description('Company name.')),
          default_margin: v.pipe(v.number(), v.description('Default margin.')),
          default_margin_numbers: v.pipe(v.number(), v.description('Default margin numbers.')),
          logo_url_dark: v.pipe(v.string(), v.description('Logo URL (dark)')),
          logo_url_light: v.pipe(v.string(), v.description('Logo URL (light)')),
          subdomain: v.pipe(v.string(), v.description('Subdomain.')),
          trial_balance: v.pipe(v.number(), v.description('Trial balance.')),
        }),
        v.metadata({
          examples: [
            {
              allow_public_signups: 1,
              colour_navigation: '#9999FF',
              company_name: 'MyCompany',
              default_margin: 100,
              default_margin_numbers: 150,
              logo_url_dark: 'http://yourdomain.com/dark',
              logo_url_light: 'http://yourdomain.com/light',
              subdomain: 'subdomain',
              trial_balance: 50,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reseller/accounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/reseller/accounts',
    sValidator(
      'json',
      v.pipe(
        v.object({
          account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
          country: v.pipe(v.string(), v.description('Client country.')),
          password: v.pipe(v.string(), v.description('Your password.')),
          user_email: v.pipe(v.string(), v.description('Your email.')),
          user_first_name: v.pipe(v.string(), v.description('Your first name.')),
          user_last_name: v.pipe(v.string(), v.description('Your last name.')),
          user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
          username: v.pipe(v.string(), v.description('Your username.')),
        }),
        v.metadata({
          examples: [
            {
              account_name: 'The Awesome Company',
              country: 'US',
              password: 'pass',
              user_email: 'johndoe2@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1002',
              username: 'johndoe2',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reseller/accounts-public',
    sValidator(
      'json',
      v.pipe(
        v.object({
          account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
          country: v.pipe(v.string(), v.description('Client country.')),
          password: v.pipe(v.string(), v.description('Your password.')),
          reseller_user_id: v.pipe(v.number(), v.description('Reseller User ID.')),
          user_email: v.pipe(v.string(), v.description('Your email.')),
          user_first_name: v.pipe(v.string(), v.description('Your first name.')),
          user_last_name: v.pipe(v.string(), v.description('Your last name.')),
          user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
          username: v.pipe(v.string(), v.description('Your username.')),
        }),
        v.metadata({
          examples: [
            {
              account_name: 'The Awesome Company',
              country: 'AU',
              password: 'pass',
              reseller_user_id: 1,
              user_email: 'johnis@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Awesome',
              user_phone: '+61261063270',
              username: 'john_awesome',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reseller/accounts/:client_user_id',
    sValidator(
      'param',
      v.object({
        client_user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/reseller/accounts/:client_user_id',
    sValidator(
      'param',
      v.object({
        client_user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
          country: v.pipe(v.string(), v.description('Client country.')),
          password: v.pipe(v.string(), v.description('Your password.')),
          user_email: v.pipe(v.string(), v.description('Your email.')),
          user_first_name: v.pipe(v.string(), v.description('Your first name.')),
          user_last_name: v.pipe(v.string(), v.description('Your last name.')),
          user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
          username: v.pipe(v.string(), v.description('Your username.')),
        }),
        v.metadata({
          examples: [
            {
              account_name: 'The Awesome Company',
              country: 'US',
              password: 'pass',
              user_email: 'johndoe2@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1002',
              username: 'johndoe2',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/reseller/transfer-credit',
    sValidator(
      'json',
      v.pipe(
        v.object({
          balance: v.pipe(v.number(), v.description('Your amount.')),
          client_user_id: v.pipe(v.string(), v.description('Your client user id.')),
          currency: v.pipe(v.string(), v.description('Your currency.')),
        }),
        v.metadata({ examples: [{ balance: 12, client_user_id: 60, currency: 'USD' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reseller/:subdomain', sValidator('param', v.object({ subdomain: v.string() })), (c) => { throw new Error('Not implemented') })
