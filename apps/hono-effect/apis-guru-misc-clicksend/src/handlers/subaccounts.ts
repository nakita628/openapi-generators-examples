import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const subaccountsHandler = new Hono()
  .get('/subaccounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/subaccounts',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_billing: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access billing flag value, must be 1 or 0.',
            }),
          ),
          access_contacts: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access contacts flag value, must be 1 or 0.',
            }),
          ),
          access_reporting: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access reporting flag value, must be 1 or 0.',
            }),
          ),
          access_settings: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access settings flag value, must be 1 or 0.',
            }),
          ),
          access_users: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access users flag value, must be 1 or 0.',
            }),
          ),
          api_username: Schema.String.annotate({ description: 'Your new api username.' }),
          email: Schema.String.annotate({ description: 'Your new email.' }),
          first_name: Schema.String.annotate({ description: 'Your firstname.' }),
          last_name: Schema.String.annotate({ description: 'Your lastname.' }),
          password: Schema.String.annotate({ description: 'Your new password.' }),
          phone_number: Schema.String.annotate({
            description: 'Your phone number in E.164 format.',
          }),
          share_campaigns: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your share campaigns flag value, must be 1 or 0.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              api_username: 'nameP99',
              email: 'testvrq@gmail.com',
              first_name: 'FirstnameeGPqV',
              last_name: 'LastnamePvjJp',
              password: 'pass',
              phone_number: '941-751-3278',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subaccounts/:subaccount_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ subaccount_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subaccounts/:subaccount_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subaccount_id: Schema.String.check(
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
          access_billing: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access billing flag value, must be 1 or 0.',
            }),
          ),
          access_contacts: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access contacts flag value, must be 1 or 0.',
            }),
          ),
          access_reporting: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access reporting flag value, must be 1 or 0.',
            }),
          ),
          access_settings: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access settings flag value, must be 1 or 0.',
            }),
          ),
          access_users: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your access users flag value, must be 1 or 0.',
            }),
          ),
          email: Schema.optionalKey(Schema.String.annotate({ description: 'Your new email.' })),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your firstname.' }),
          ),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: 'Your lastname.' })),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your new password.' }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your phone number in E.164 format.' }),
          ),
          share_campaigns: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Your share campaigns flag value, must be 1 or 0.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              access_billing: 1,
              access_contacts: 1,
              access_email: 1,
              access_fax: 1,
              access_mms: 1,
              access_post: 1,
              access_reporting: 1,
              access_reseller: 1,
              access_settings: 1,
              access_sms: 1,
              access_users: 1,
              access_voice: 1,
              email: 'testfP0.updated@gmail.com',
              first_name: 'FirstnameKvdRZUpdated',
              last_name: 'LastnameHUPYGUpdated',
              notes: null,
              password: 'pass',
              phone_number: '+19417519130',
              share_campaigns: 0,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subaccounts/:subaccount_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subaccount_id: Schema.String.check(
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
    '/subaccounts/:subaccount_id/regen-api-key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subaccount_id: Schema.String.check(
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
