import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const resellerHandler = new Hono()
  .get('/reseller', (c) => { throw new Error('Not implemented') })
  .put(
    '/reseller',
    tbValidator(
      'json',
      Type.Object(
        {
          allow_public_signups: Type.Number({ description: 'Allow public signups.' }),
          colour_navigation: Type.String({ description: 'Colour navigation.' }),
          company_name: Type.String({ description: 'Company name.' }),
          default_margin: Type.Number({ description: 'Default margin.' }),
          default_margin_numbers: Type.Number({ description: 'Default margin numbers.' }),
          logo_url_dark: Type.String({ description: 'Logo URL (dark)' }),
          logo_url_light: Type.String({ description: 'Logo URL (light)' }),
          subdomain: Type.String({ description: 'Subdomain.' }),
          trial_balance: Type.Number({ description: 'Trial balance.' }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reseller/accounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/reseller/accounts',
    tbValidator(
      'json',
      Type.Object(
        {
          account_name: Type.String({ description: 'Your delivery to value.' }),
          country: Type.String({ description: 'Client country.' }),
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
              user_email: 'johndoe2@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1002',
              username: 'johndoe2',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reseller/accounts-public',
    tbValidator(
      'json',
      Type.Object(
        {
          account_name: Type.String({ description: 'Your delivery to value.' }),
          country: Type.String({ description: 'Client country.' }),
          password: Type.String({ description: 'Your password.' }),
          reseller_user_id: Type.Number({ description: 'Reseller User ID.' }),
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
              reseller_user_id: 1,
              user_email: 'johnis@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Awesome',
              user_phone: '+61261063270',
              username: 'john_awesome',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reseller/accounts/:client_user_id',
    tbValidator(
      'param',
      Type.Object({
        client_user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/reseller/accounts/:client_user_id',
    tbValidator(
      'param',
      Type.Object({
        client_user_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          account_name: Type.String({ description: 'Your delivery to value.' }),
          country: Type.String({ description: 'Client country.' }),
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
              user_email: 'johndoe2@awesome.com',
              user_first_name: 'John',
              user_last_name: 'Doe',
              user_phone: '518-481-1002',
              username: 'johndoe2',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/reseller/transfer-credit',
    tbValidator(
      'json',
      Type.Object(
        {
          balance: Type.Number({ description: 'Your amount.' }),
          client_user_id: Type.String({ description: 'Your client user id.' }),
          currency: Type.String({ description: 'Your currency.' }),
        },
        { examples: [{ balance: 12, client_user_id: 60, currency: 'USD' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reseller/:subdomain',
    tbValidator('param', Type.Object({ subdomain: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
