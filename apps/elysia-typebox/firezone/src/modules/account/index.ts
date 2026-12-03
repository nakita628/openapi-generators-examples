import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountLimitSchema,
  AccountLimitsSchema,
  AccountResponseSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    Account: AccountSchema,
    AccountLimit: AccountLimitSchema,
    AccountLimits: AccountLimitsSchema,
    AccountResponse: AccountResponseSchema,
  })
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AccountResponse',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Account'],
      summary: 'Show Account',
      operationId: 'PortalAPI.AccountController.show',
    },
  })
