import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const resellerHandler = new Hono()
  .get('/reseller', (c) => { throw new Error('Not implemented') })
  .put(
    '/reseller',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_public_signups: Schema.Number.annotate({ description: 'Allow public signups.' }),
          colour_navigation: Schema.String.annotate({ description: 'Colour navigation.' }),
          company_name: Schema.String.annotate({ description: 'Company name.' }),
          default_margin: Schema.Number.annotate({ description: 'Default margin.' }),
          default_margin_numbers: Schema.Number.annotate({
            description: 'Default margin numbers.',
          }),
          logo_url_dark: Schema.String.annotate({ description: 'Logo URL (dark)' }),
          logo_url_light: Schema.String.annotate({ description: 'Logo URL (light)' }),
          subdomain: Schema.String.annotate({ description: 'Subdomain.' }),
          trial_balance: Schema.Number.annotate({ description: 'Trial balance.' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
          country: Schema.String.annotate({ description: 'Client country.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
          country: Schema.String.annotate({ description: 'Client country.' }),
          password: Schema.String.annotate({ description: 'Your password.' }),
          reseller_user_id: Schema.Number.annotate({ description: 'Reseller User ID.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_user_id: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/reseller/accounts/:client_user_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_user_id: Schema.String.check(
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
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_name: Schema.String.annotate({ description: 'Your delivery to value.' }),
          country: Schema.String.annotate({ description: 'Client country.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balance: Schema.Number.annotate({ description: 'Your amount.' }),
          client_user_id: Schema.String.annotate({ description: 'Your client user id.' }),
          currency: Schema.String.annotate({ description: 'Your currency.' }),
        }).annotate({ jsonSchemaExamples: [{ balance: 12, client_user_id: 60, currency: 'USD' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reseller/:subdomain',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subdomain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
