import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const subaccountsHandler = new Hono()
  .get('/subaccounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/subaccounts',
    tbValidator(
      'json',
      Type.Object(
        {
          access_billing: Type.Optional(
            Type.Number({ description: 'Your access billing flag value, must be 1 or 0.' }),
          ),
          access_contacts: Type.Optional(
            Type.Number({ description: 'Your access contacts flag value, must be 1 or 0.' }),
          ),
          access_reporting: Type.Optional(
            Type.Number({ description: 'Your access reporting flag value, must be 1 or 0.' }),
          ),
          access_settings: Type.Optional(
            Type.Number({ description: 'Your access settings flag value, must be 1 or 0.' }),
          ),
          access_users: Type.Optional(
            Type.Number({ description: 'Your access users flag value, must be 1 or 0.' }),
          ),
          api_username: Type.String({ description: 'Your new api username.' }),
          email: Type.String({ description: 'Your new email.' }),
          first_name: Type.String({ description: 'Your firstname.' }),
          last_name: Type.String({ description: 'Your lastname.' }),
          password: Type.String({ description: 'Your new password.' }),
          phone_number: Type.String({ description: 'Your phone number in E.164 format.' }),
          share_campaigns: Type.Optional(
            Type.Number({ description: 'Your share campaigns flag value, must be 1 or 0.' }),
          ),
        },
        {
          examples: [
            {
              api_username: 'nameP99',
              email: 'testvrq@gmail.com',
              first_name: 'FirstnameeGPqV',
              last_name: 'LastnamePvjJp',
              password: 'pass',
              phone_number: '941-751-3278',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subaccounts/:subaccount_id',
    tbValidator('param', Type.Object({ subaccount_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subaccounts/:subaccount_id',
    tbValidator(
      'param',
      Type.Object({
        subaccount_id: Codec(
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
          access_billing: Type.Optional(
            Type.Number({ description: 'Your access billing flag value, must be 1 or 0.' }),
          ),
          access_contacts: Type.Optional(
            Type.Number({ description: 'Your access contacts flag value, must be 1 or 0.' }),
          ),
          access_reporting: Type.Optional(
            Type.Number({ description: 'Your access reporting flag value, must be 1 or 0.' }),
          ),
          access_settings: Type.Optional(
            Type.Number({ description: 'Your access settings flag value, must be 1 or 0.' }),
          ),
          access_users: Type.Optional(
            Type.Number({ description: 'Your access users flag value, must be 1 or 0.' }),
          ),
          email: Type.Optional(Type.String({ description: 'Your new email.' })),
          first_name: Type.Optional(Type.String({ description: 'Your firstname.' })),
          last_name: Type.Optional(Type.String({ description: 'Your lastname.' })),
          password: Type.Optional(Type.String({ description: 'Your new password.' })),
          phone_number: Type.Optional(
            Type.String({ description: 'Your phone number in E.164 format.' }),
          ),
          share_campaigns: Type.Optional(
            Type.Number({ description: 'Your share campaigns flag value, must be 1 or 0.' }),
          ),
        },
        {
          examples: [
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subaccounts/:subaccount_id',
    tbValidator(
      'param',
      Type.Object({
        subaccount_id: Codec(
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
    '/subaccounts/:subaccount_id/regen-api-key',
    tbValidator(
      'param',
      Type.Object({
        subaccount_id: Codec(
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
