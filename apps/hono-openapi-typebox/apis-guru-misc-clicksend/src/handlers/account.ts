import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const accountHandler = new Hono()
  .get(
    '/account',
    describeRoute({
      description: '',
      operationId: 'Get account',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _currency: {
                        currency_name_long: 'Australian Dollars',
                        currency_name_short: 'AUD',
                        currency_prefix_c: 'c',
                        currency_prefix_d: '$',
                      },
                      _subaccount: {
                        access_billing: 1,
                        access_contacts: 0,
                        access_email: 0,
                        access_fax: 0,
                        access_mms: 1,
                        access_post: 0,
                        access_reporting: 1,
                        access_reseller: 0,
                        access_settings: 1,
                        access_sms: 0,
                        access_users: 1,
                        access_voice: 0,
                        api_key: 'IJVEGTCF-VOHU-GSVF-KNKK-XHTARJXMQTXK',
                        api_username: 'KCIHOYEYGM',
                        email: 'ICMGR@VBSPT.com',
                        first_name: 'Firstname40710',
                        last_name: 'Lastname3672',
                        notes: null,
                        phone_number: '+61433333333',
                        share_campaigns: 1,
                        subaccount_id: 1716,
                      },
                      account: 0,
                      account_billing_email: 'XDVXC@SJRJU.com',
                      account_billing_mobile: '+61433333888',
                      account_name: 'FTHCQ~!@#$ %^&*()XQMPO',
                      active: 1,
                      auto_recharge: 0,
                      auto_recharge_amount: '20.00',
                      balance: '1117.461060',
                      balance_commission: '2.330130',
                      banned: 0,
                      country: 'AU',
                      default_country_sms: 'AU',
                      fax_quality: 0,
                      low_credit_amount: '0.00',
                      old_dashboard: 0,
                      private_uploads: 0,
                      setting_email_sms_subject: 0,
                      setting_fix_sender_id: 0,
                      setting_sms_hide_business_name: 1,
                      setting_sms_hide_your_number: 0,
                      setting_sms_message_char_limit: 8,
                      setting_unicode_sms: 0,
                      timezone: 'Australia/Melbourne',
                      user_email: 'PNUMB@VAPXX.com',
                      user_first_name: 'fffff',
                      user_id: 3819,
                      user_last_name: 'llll',
                      user_phone: '+61433333888',
                      username: 'ULXHP',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: "Here's your account",
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get account',
      tags: ['Account'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account',
    describeRoute({
      description: '',
      operationId: 'Update Account',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _currency: {
                        currency_name_long: 'Australian Dollars',
                        currency_name_short: 'AUD',
                        currency_prefix_c: 'c',
                        currency_prefix_d: '$',
                      },
                      _subaccount: null,
                      account: 0,
                      account_billing_email: '1@test.com',
                      account_billing_mobile: '+19171234591',
                      account_name: 'The Awesome Company',
                      active: 1,
                      auto_recharge: 1,
                      auto_recharge_amount: '20.00',
                      balance: '0.592200',
                      balance_commission: '0.299954',
                      banned: 0,
                      country: 'AU',
                      default_country_sms: 'AU',
                      delivery_to: '1@test.com',
                      fax_quality: 0,
                      low_credit_amount: '200.00',
                      old_dashboard: 1,
                      private_uploads: 0,
                      reply_to: '11@test.com',
                      setting_email_sms_subject: 0,
                      setting_fix_sender_id: 1,
                      setting_sms_hide_business_name: 1,
                      setting_sms_hide_your_number: 0,
                      setting_sms_message_char_limit: 8,
                      setting_unicode_sms: 0,
                      timezone: 'Australia/Melbourne',
                      user_email: 'johndoe@awesome.com',
                      user_first_name: 'John',
                      user_id: 1,
                      user_last_name: 'Doe',
                      user_phone: '518-481-1003',
                      username: 'johndoe',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your account has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update Account',
      tags: ['Account'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            account_name: Type.String({ description: 'Your delivery to value.' }),
            country: Type.String({ description: 'Your country.' }),
            password: Type.String({ description: 'Your password.' }),
            private_uploads: Type.Optional(
              Type.Number({ description: 'Set the private uploads flag. 0 or 1 only.' }),
            ),
            setting_sms_hide_business_name: Type.Optional(
              Type.Number({ description: 'Set the private uploads flag. 0 or 1 only.' }),
            ),
            setting_sms_hide_your_number: Type.Optional(
              Type.Number({ description: 'Set the private uploads flag. 0 or 1 only.' }),
            ),
            timezone: Type.String({ description: 'Timezone.' }),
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
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account',
    describeRoute({
      description: "**Note:** *Authentication isn't required to create a new account.*",
      operationId: 'Create a new account',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _currency: {
                        currency_name_long: 'US Dollars',
                        currency_name_short: 'USD',
                        currency_prefix_c: '¢',
                        currency_prefix_d: '$',
                      },
                      _subaccount: {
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
                        api_key: 'F3702045-EB2C-0091-C211-7728048DCAE2',
                        api_username: 'johndoe1',
                        email: 'johndoe1@awesome.com',
                        first_name: 'John',
                        last_name: 'Doe',
                        notes: null,
                        phone_number: '+15184811001',
                        share_campaigns: 0,
                        subaccount_id: 126,
                      },
                      account: 0,
                      account_billing_email: 'johndoe1@awesome.com',
                      account_billing_mobile: '+15184811001',
                      account_name: 'The Awesome Company',
                      active: 0,
                      auto_recharge: 0,
                      auto_recharge_amount: '20.00',
                      balance: '4.998000',
                      balance_commission: '0.299954',
                      banned: 0,
                      country: 'US',
                      default_country_sms: 'US',
                      delivery_to: null,
                      low_credit_amount: '0.00',
                      old_dashboard: 0,
                      reply_to: 'originalemail',
                      setting_email_sms_subject: 0,
                      setting_fix_sender_id: 0,
                      setting_sms_message_char_limit: 6,
                      setting_unicode_sms: 0,
                      timezone: 'Australia/Melbourne',
                      user_email: 'johndoe1@awesome.com',
                      user_first_name: 'John',
                      user_id: 116,
                      user_last_name: 'Doe',
                      user_phone: '+15184811001',
                      username: 'johndoe1',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Successfully created an account.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create a new account',
      tags: ['Account'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            account_name: Type.String({ description: 'Your delivery to value.' }),
            country: Type.String({ description: 'Your country.' }),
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
                user_email: 'johndoe1@awesome.com',
                user_first_name: 'John',
                user_last_name: 'Doe',
                user_phone: '518-481-1001',
                username: 'johndoe1',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/usage/:year/:month/:type',
    describeRoute({
      description: '',
      operationId: 'Account Usage',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      email: [
                        {
                          subaccount_id: 1039,
                          total_count: 3992,
                          total_price: '9.0020',
                          username: 'user1',
                        },
                        {
                          subaccount_id: 1047,
                          total_count: 998,
                          total_price: '0.0000',
                          username: 'user5',
                        },
                      ],
                      email_total: { count: 4990, price: '9.0020' },
                      fax: [
                        {
                          subaccount_id: 1039,
                          total_count: '3.00',
                          total_price: '0.6943',
                          username: 'user1',
                        },
                        {
                          subaccount_id: 1047,
                          total_count: '1.00',
                          total_price: '0.2314',
                          username: 'user5',
                        },
                      ],
                      fax_total: { count: 4, price: '0.9257' },
                      post: [
                        {
                          subaccount_id: 1039,
                          total_count: '10',
                          total_price: '8.5624',
                          username: 'user1',
                        },
                        {
                          subaccount_id: 1047,
                          total_count: '3',
                          total_price: '2.5586',
                          username: 'user5',
                        },
                      ],
                      post_total: { count: 13, price: '11.1210' },
                      sms: [
                        {
                          subaccount_id: 1039,
                          total_count: '29.00',
                          total_price: '2.1337',
                          username: 'gerald',
                        },
                        {
                          subaccount_id: 1047,
                          total_count: '4.00',
                          total_price: '0.3080',
                          username: 'user5',
                        },
                      ],
                      sms_total: { count: 33, price: '2.4417' },
                      voice: [
                        {
                          subaccount_id: 1039,
                          total_count: '6.00',
                          total_price: '0.1980',
                          username: 'user1',
                        },
                        {
                          subaccount_id: 1047,
                          total_count: '1.00',
                          total_price: '0.0330',
                          username: 'user5',
                        },
                      ],
                      voice_total: { count: 7, price: '0.2310' },
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your usage for this month.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Account Usage',
      tags: ['Account'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          year: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          month: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          type: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
