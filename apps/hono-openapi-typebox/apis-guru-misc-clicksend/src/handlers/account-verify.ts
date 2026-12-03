import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const accountVerifyHandler = new Hono()
  .put(
    '/account-verify/send',
    describeRoute({
      description: '',
      operationId: 'Send account activation token',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      activation_token: '547850',
                      country: 'US',
                      type: 'sms',
                      user_phone: '+13523944199',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Verification sent.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ basic: [] }],
      summary: 'Send account activation token',
      tags: ['Account'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            country: Type.Optional(Type.String()),
            type: Type.Optional(Type.String()),
            user_phone: Type.Optional(Type.String()),
          },
          { examples: [{ country: 'US', type: 'sms', user_phone: '352-394-4199' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account-verify/verify/:activation_token',
    describeRoute({
      description: '',
      operationId: 'Verify new account',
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
                        access_contacts: 0,
                        access_reporting: 1,
                        access_settings: 1,
                        access_smpp: 0,
                        access_users: 1,
                        api_key: 'FD3259F9D0A35548682ACEA84A6FF26A',
                        api_username: '1',
                        email: '1@test.com',
                        first_name: 'John',
                        last_name: 'Doe',
                        mobile: '+639171234501',
                        sms_deidentify_message: 0,
                        subaccount_id: 1,
                        user_id: 1,
                      },
                      account: 1,
                      account_billing_email: '1@test.com',
                      account_billing_mobile: null,
                      account_name: null,
                      active: 1,
                      auto_recharge: 0,
                      auto_recharge_amount: '20.00',
                      balance: '4.041500',
                      banned: 0,
                      country: 'US',
                      default_country_sms: 'US',
                      delivery_to: null,
                      low_credit_amount: '1.50',
                      reply_to: '1@test.com',
                      setting_beta: 0,
                      setting_email_sms_subject: 0,
                      setting_fix_sender_id: 1,
                      setting_unicode_sms: 0,
                      unsubscribe_mail: 0,
                      user_email: '1@test.com',
                      user_first_name: 'John',
                      user_id: 1,
                      user_last_name: 'Doe',
                      user_phone: '+13523944199',
                      username: '1',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: "You're account has been verified.",
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Verify new account',
      tags: ['Account'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ activation_token: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
