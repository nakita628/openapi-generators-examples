import { t, type UnwrapSchema } from 'elysia'

export const AccountModel = {
  UpdateAccountBody: t.Object(
    {
      account_name: t.String({ description: 'Your delivery to value.' }),
      country: t.String({ description: 'Your country.' }),
      password: t.String({ description: 'Your password.' }),
      private_uploads: t.Optional(
        t.Number({ description: 'Set the private uploads flag. 0 or 1 only.' }),
      ),
      setting_sms_hide_business_name: t.Optional(
        t.Number({ description: 'Set the private uploads flag. 0 or 1 only.' }),
      ),
      setting_sms_hide_your_number: t.Optional(
        t.Number({ description: 'Set the private uploads flag. 0 or 1 only.' }),
      ),
      timezone: t.String({ description: 'Timezone.' }),
      user_email: t.String({ description: 'Your email.' }),
      user_first_name: t.String({ description: 'Your first name.' }),
      user_last_name: t.String({ description: 'Your last name.' }),
      user_phone: t.String({ description: 'Your phone number in E.164 format.' }),
      username: t.String({ description: 'Your username.' }),
    },
    {
      example: {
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
    },
  ),
  CreateANewAccountBody: t.Object(
    {
      account_name: t.String({ description: 'Your delivery to value.' }),
      country: t.String({ description: 'Your country.' }),
      password: t.String({ description: 'Your password.' }),
      user_email: t.String({ description: 'Your email.' }),
      user_first_name: t.String({ description: 'Your first name.' }),
      user_last_name: t.String({ description: 'Your last name.' }),
      user_phone: t.String({ description: 'Your phone number in E.164 format.' }),
      username: t.String({ description: 'Your username.' }),
    },
    {
      example: {
        account_name: 'The Awesome Company',
        country: 'US',
        password: 'pass',
        user_email: 'johndoe1@awesome.com',
        user_first_name: 'John',
        user_last_name: 'Doe',
        user_phone: '518-481-1001',
        username: 'johndoe1',
      },
    },
  ),
  AccountUsageParams: t.Object({ year: t.Number(), month: t.Number(), type: t.String() }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
