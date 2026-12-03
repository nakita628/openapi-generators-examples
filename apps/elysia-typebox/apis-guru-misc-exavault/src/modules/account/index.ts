import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountAttributesSchema,
  AccountResponseSchema,
  BrandingSettingsSchema,
  PlanDetailsSchema,
  QuotaSchema,
  UserSchema,
  UserAttributesSchema,
  UserPermissionsSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    Account: AccountSchema,
    AccountAttributes: AccountAttributesSchema,
    AccountResponse: AccountResponseSchema,
    BrandingSettings: BrandingSettingsSchema,
    PlanDetails: PlanDetailsSchema,
    Quota: QuotaSchema,
    User: UserSchema,
    UserAttributes: UserAttributesSchema,
    UserPermissions: UserPermissionsSchema,
  })
  .get('/account', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getAccountQuery,
    headers: AccountModel.getAccountHeaders,
    response: { 200: 'AccountResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Get account settings',
      description:
        'Get settings for your account, such as current space usage, webhooks settings, welcome email content and IP address restrictions.',
      operationId: 'getAccount',
    },
  })
  .patch('/account', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountModel.updateAccountHeaders,
    body: AccountModel.updateAccountBody,
    response: { 200: 'AccountResponse' },
    detail: {
      tags: ['Account'],
      summary: 'Update account settings',
      description:
        'Update account settings, such as welcome email content, IP address restrictions, webhooks settings and secure password requirements.\n\n**Notes**\n\n- You must have [admin-level access](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to change account settings.',
      operationId: 'updateAccount',
    },
  })
