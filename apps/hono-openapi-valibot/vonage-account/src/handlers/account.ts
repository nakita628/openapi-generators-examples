import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(AccountBalanceSchema),
            },
            'application/xml': {
              example:
                '<?xml version="1.0" encoding="UTF-8" standalone="yes"?> <accountBalance>\n  <value>10.17127500</value>\n  <autoReload>false</autoReload>\n</accountBalance>',
              schema: resolver(AccountBalanceSchema),
            },
          },
          description: 'The current balance of your account',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(ErrorAuthenticationFailedAccountBalanceSchema) },
            'application/xml': { schema: resolver(ErrorAuthenticationFailedAccountBalanceSchema) },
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
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
      }),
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
          content: { 'application/json': { schema: resolver(RegisterEmailResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Register an email sender',
      tags: ['Configuration'],
    }),
    validator(
      'query',
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
      }),
    ),
    validator('json', RegisterEmailRequestSchema),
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
              schema: resolver(AccountSettingsSchema),
            },
            'application/xml': {
              example:
                '<?xml version="1.0" encoding="UTF-8" standalone="yes"?> <account-settings>\n  <mo-callback-url>https://example.com/webhooks/inbound-sms</mo-callback-url>\n  <dr-callback-url>https://example.com/webhooks/delivery-receipt</dr-callback-url>\n  <max-outbound-request>30</max-outbound-request>\n  <max-inbound-request>30</max-inbound-request>\n  <max-calls-per-second>30</max-calls-per-second>\n</account-settings>',
              schema: resolver(AccountSettingsSchema),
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
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
      }),
    ),
    validator('form', AccountSettingsRequestSchema),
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
            'application/json': { schema: resolver(SuccessSchema) },
            'application/xml': { schema: resolver(SuccessSchema) },
          },
          description: 'Success',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                v.union([ErrorAuthenticationFailedSchema, ErrorAutoReloadNotEnabledSchema]),
              ),
            },
            'application/xml': {
              schema: resolver(
                v.union([ErrorAuthenticationFailedSchema, ErrorAutoReloadNotEnabledSchema]),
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
      v.object({
        api_key: v.pipe(v.string(), v.metadata({ examples: ['abcd1234'] })),
        api_secret: v.pipe(v.string(), v.metadata({ examples: ['ABCDEFGH01234abc'] })),
      }),
    ),
    validator('form', TopupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
