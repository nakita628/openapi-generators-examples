import { t, type UnwrapSchema } from 'elysia'

export const SubaccountsModel = {
  CreateANewSubaccountBody: t.Object(
    {
      access_billing: t.Optional(
        t.Number({ description: 'Your access billing flag value, must be 1 or 0.' }),
      ),
      access_contacts: t.Optional(
        t.Number({ description: 'Your access contacts flag value, must be 1 or 0.' }),
      ),
      access_reporting: t.Optional(
        t.Number({ description: 'Your access reporting flag value, must be 1 or 0.' }),
      ),
      access_settings: t.Optional(
        t.Number({ description: 'Your access settings flag value, must be 1 or 0.' }),
      ),
      access_users: t.Optional(
        t.Number({ description: 'Your access users flag value, must be 1 or 0.' }),
      ),
      api_username: t.String({ description: 'Your new api username.' }),
      email: t.String({ description: 'Your new email.' }),
      first_name: t.String({ description: 'Your firstname.' }),
      last_name: t.String({ description: 'Your lastname.' }),
      password: t.String({ description: 'Your new password.' }),
      phone_number: t.String({ description: 'Your phone number in E.164 format.' }),
      share_campaigns: t.Optional(
        t.Number({ description: 'Your share campaigns flag value, must be 1 or 0.' }),
      ),
    },
    {
      example: {
        api_username: 'nameP99',
        email: 'testvrq@gmail.com',
        first_name: 'FirstnameeGPqV',
        last_name: 'LastnamePvjJp',
        password: 'pass',
        phone_number: '941-751-3278',
      },
    },
  ),
  GetASpecificSubaccountParams: t.Object({ subaccount_id: t.String() }),
  UpdateASpecificSubaccountParams: t.Object({ subaccount_id: t.Number() }),
  UpdateASpecificSubaccountBody: t.Object(
    {
      access_billing: t.Optional(
        t.Number({ description: 'Your access billing flag value, must be 1 or 0.' }),
      ),
      access_contacts: t.Optional(
        t.Number({ description: 'Your access contacts flag value, must be 1 or 0.' }),
      ),
      access_reporting: t.Optional(
        t.Number({ description: 'Your access reporting flag value, must be 1 or 0.' }),
      ),
      access_settings: t.Optional(
        t.Number({ description: 'Your access settings flag value, must be 1 or 0.' }),
      ),
      access_users: t.Optional(
        t.Number({ description: 'Your access users flag value, must be 1 or 0.' }),
      ),
      email: t.Optional(t.String({ description: 'Your new email.' })),
      first_name: t.Optional(t.String({ description: 'Your firstname.' })),
      last_name: t.Optional(t.String({ description: 'Your lastname.' })),
      password: t.Optional(t.String({ description: 'Your new password.' })),
      phone_number: t.Optional(t.String({ description: 'Your phone number in E.164 format.' })),
      share_campaigns: t.Optional(
        t.Number({ description: 'Your share campaigns flag value, must be 1 or 0.' }),
      ),
    },
    {
      example: {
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
    },
  ),
  DeleteASpecificSubaccountParams: t.Object({ subaccount_id: t.Number() }),
  RegenerateAPIKeyParams: t.Object({ subaccount_id: t.Number() }),
} as const

export type SubaccountsModel = {
  [k in keyof typeof SubaccountsModel]: UnwrapSchema<(typeof SubaccountsModel)[k]>
}
