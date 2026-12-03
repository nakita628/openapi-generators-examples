import { Elysia, t } from 'elysia'
import {
  ErrorAuthenticationFailedSchema,
  ErrorAuthenticationFailedAccountBalanceSchema,
  ErrorAutoReloadNotEnabledSchema,
  AccountBalanceSchema,
  AccountSettingsSchema,
  RegisterEmailRequestSchema,
  RegisterEmailResponseSchema,
  SuccessSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    ErrorAuthenticationFailed: ErrorAuthenticationFailedSchema,
    ErrorAuthenticationFailedAccountBalance: ErrorAuthenticationFailedAccountBalanceSchema,
    ErrorAutoReloadNotEnabled: ErrorAutoReloadNotEnabledSchema,
    AccountBalance: AccountBalanceSchema,
    AccountSettings: AccountSettingsSchema,
    RegisterEmailRequest: RegisterEmailRequestSchema,
    RegisterEmailResponse: RegisterEmailResponseSchema,
    Success: SuccessSchema,
  })
  .get('/account/get-balance', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getAccountBalanceQuery,
    response: { 200: 'AccountBalance', 401: 'ErrorAuthenticationFailedAccountBalance' },
    detail: {
      tags: ['Balance'],
      summary: 'Get Account Balance',
      description: 'Retrieve the current balance of your Vonage API account',
      operationId: 'getAccountBalance',
    },
  })
  .post('/account/register-sender', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.registerSenderQuery,
    body: 'RegisterEmailRequest',
    response: { 200: 'RegisterEmailResponse' },
    detail: {
      tags: ['Configuration'],
      summary: 'Register an email sender',
      description: 'Register an email sender with an API Key for using email with Verify V2.',
      operationId: 'registerSender',
    },
  })
  .post('/account/settings', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.changeAccountSettingsQuery,
    body: AccountModel.changeAccountSettingsBody,
    response: { 200: 'AccountSettings', 401: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Change Account Settings',
      description:
        'Update the default webhook URLs associated with your account:\n  * Callback URL for incoming SMS messages\n  * Callback URL for delivery receipts\n\nNote that the URLs you provide must be valid and active. Vonage will check that they return a 200 OK response before the setting is saved.',
      operationId: 'changeAccountSettings',
    },
  })
  .post('/account/top-up', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountModel.topUpAccountBalanceQuery,
    body: AccountModel.topUpAccountBalanceBody,
    response: { 200: 'Success', 401: AccountModel.topUpAccountBalanceResponse401 },
    detail: {
      tags: ['Balance'],
      summary: 'Top Up Account Balance',
      description:
        'You can top up your account using this API when you have enabled auto-reload in the dashboard. The amount added by the top-up operation will be the same amount as was added in the payment when auto-reload was enabled.\nYour account balance is checked every 5-10 minutes and if it falls below the threshold and auto-reload is enabled, then it will be topped up automatically. Use this endpoint  if you need to top up at times when your credit may be exhausted more quickly than the auto-reload may occur.',
      operationId: 'topUpAccountBalance',
    },
  })
