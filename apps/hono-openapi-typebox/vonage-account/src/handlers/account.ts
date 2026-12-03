import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorAuthenticationFailedSchema,
  ErrorAuthenticationFailedAccountBalanceSchema,
  ErrorAutoReloadNotEnabledSchema,
  AccountBalanceSchema,
  AccountSettingsSchema,
  AccountSettingsRequestSchema,
  RegisterEmailRequestSchema,
  RegisterEmailResponseSchema,
  SuccessSchema,
  TopupRequestSchema,
} from '../components'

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
    '/account/get-balance',
    describeRoute({
      description: 'Retrieve the current balance of your Vonage API account',
      operationId: 'getAccountBalance',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: { autoReload: false, value: 10.171275 },
              schema: resolver(toStandardSchemaV1(AccountBalanceSchema)),
            },
            'application/xml': {
              example:
                '<?xml version="1.0" encoding="UTF-8" standalone="yes"?> <accountBalance>\n  <value>10.17127500</value>\n  <autoReload>false</autoReload>\n</accountBalance>',
              schema: resolver(toStandardSchemaV1(AccountBalanceSchema)),
            },
          },
          description: 'The current balance of your account',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorAuthenticationFailedAccountBalanceSchema)),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(ErrorAuthenticationFailedAccountBalanceSchema)),
            },
          },
          description:
            'Not Authorised. You must supply your `api_key` and `api_secret` as query parameters to this request',
        },
      },
      summary: 'Get Account Balance',
      tags: ['Balance'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ examples: ['abcd1234'] }),
          api_secret: Type.String({ examples: ['ABCDEFGH01234abc'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/register-sender',
    describeRoute({
      description: 'Register an email sender with an API Key for using email with Verify V2.',
      operationId: 'registerSender',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RegisterEmailResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Register an email sender',
      tags: ['Configuration'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ examples: ['abcd1234'] }),
          api_secret: Type.String({ examples: ['ABCDEFGH01234abc'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RegisterEmailRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/settings',
    describeRoute({
      description:
        'Update the default webhook URLs associated with your account:\n  * Callback URL for incoming SMS messages\n  * Callback URL for delivery receipts\n\nNote that the URLs you provide must be valid and active. Vonage will check that they return a 200 OK response before the setting is saved.',
      operationId: 'changeAccountSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              example:
                '{\n  "mo-callback-url": "https:\\/\\/example.com\\/webhooks\\/inbound-sms",\n  "dr-callback-url": "https:\\/\\/example.com\\/webhooks\\/delivery-receipt",\n  "max-outbound-request": 30,\n  "max-inbound-request": 30,\n  "max-calls-per-second": 30\n}',
              schema: resolver(toStandardSchemaV1(AccountSettingsSchema)),
            },
            'application/xml': {
              example:
                '<?xml version="1.0" encoding="UTF-8" standalone="yes"?> <account-settings>\n  <mo-callback-url>https://example.com/webhooks/inbound-sms</mo-callback-url>\n  <dr-callback-url>https://example.com/webhooks/delivery-receipt</dr-callback-url>\n  <max-outbound-request>30</max-outbound-request>\n  <max-inbound-request>30</max-inbound-request>\n  <max-calls-per-second>30</max-calls-per-second>\n</account-settings>',
              schema: resolver(toStandardSchemaV1(AccountSettingsSchema)),
            },
          },
          description:
            'OK. Settings were updated if supplied, the details of the current settings are included in the response.',
        },
        '401': {
          description:
            'Not Authorised. You must supply your `api_key` and `api_secret` as query parameters to this request',
        },
      },
      summary: 'Change Account Settings',
      tags: ['Configuration'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ examples: ['abcd1234'] }),
          api_secret: Type.String({ examples: ['ABCDEFGH01234abc'] }),
        }),
      ),
    ),
    validator('form', toStandardSchemaV1(AccountSettingsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/top-up',
    describeRoute({
      description:
        'You can top up your account using this API when you have enabled auto-reload in the dashboard. The amount added by the top-up operation will be the same amount as was added in the payment when auto-reload was enabled.\nYour account balance is checked every 5-10 minutes and if it falls below the threshold and auto-reload is enabled, then it will be topped up automatically. Use this endpoint  if you need to top up at times when your credit may be exhausted more quickly than the auto-reload may occur.',
      externalDocs: {
        description: 'Read more about automatic payments on the Knowledgebase',
        url: 'https://help.nexmo.com/hc/en-us/articles/205603248-How-do-I-set-up-automatic-payments-using-PayPal-or-credit-card-',
      },
      operationId: 'topUpAccountBalance',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SuccessSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(SuccessSchema)) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([ErrorAuthenticationFailedSchema, ErrorAutoReloadNotEnabledSchema]),
                ),
              ),
            },
            'application/xml': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([ErrorAuthenticationFailedSchema, ErrorAutoReloadNotEnabledSchema]),
                ),
              ),
            },
          },
          description: 'Not Authorised',
        },
      },
      summary: 'Top Up Account Balance',
      tags: ['Balance'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          api_key: Type.String({ examples: ['abcd1234'] }),
          api_secret: Type.String({ examples: ['ABCDEFGH01234abc'] }),
        }),
      ),
    ),
    validator('form', toStandardSchemaV1(TopupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
