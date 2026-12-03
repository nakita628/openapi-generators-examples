import { Elysia, t } from 'elysia'
import {
  CreateManagedAccountRequestSchema,
  ManagedAccountSchema,
  ManagedAccountBalanceSchema,
  PaginationMetaSchema,
  UnprocessableEntityErrorSchema,
} from '../../components/schemas'
import { ManagedAccountsModel } from './model'

export const managedAccounts = new Elysia()
  .model({
    CreateManagedAccountRequest: CreateManagedAccountRequestSchema,
    ManagedAccount: ManagedAccountSchema,
    ManagedAccountBalance: ManagedAccountBalanceSchema,
    PaginationMeta: PaginationMetaSchema,
    UnprocessableEntityError: UnprocessableEntityErrorSchema,
  })
  .get('/managed_accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ManagedAccountsModel.listManagedAccountsQuery,
    response: { 200: ManagedAccountsModel.listManagedAccountsResponse200, 401: t.Void() },
    detail: {
      tags: ['Managed Accounts'],
      summary: 'Lists accounts managed by the current user.',
      description:
        'Lists the accounts managed by the current user. Users need to be explictly approved by Telnyx in order to become manager accounts.',
      operationId: 'listManagedAccounts',
    },
  })
  .post('/managed_accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateManagedAccountRequest',
    response: {
      200: ManagedAccountsModel.createManagedAccountResponse200,
      401: t.Void(),
      422: ManagedAccountsModel.createManagedAccountResponse422,
    },
    detail: {
      tags: ['Managed Accounts'],
      summary: 'Create a new managed account.',
      description:
        'Create a new managed account owned by the authenticated user. You need to be explictly approved by Telnyx in order to become a manager account.',
      operationId: 'createManagedAccount',
    },
  })
  .get('/managed_accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ManagedAccountsModel.retrieveManagedAccountParams,
    response: {
      200: ManagedAccountsModel.retrieveManagedAccountResponse200,
      401: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['Managed Accounts'],
      summary: 'Retrieve a managed account',
      description: 'Retrieves the details of a single managed account.',
      operationId: 'retrieveManagedAccount',
    },
  })
  .post('/managed_accounts/:id/actions/disable', ({ params }) => { throw new Error('Not implemented') }, {
    params: ManagedAccountsModel.disableManagedAccountParams,
    response: {
      200: ManagedAccountsModel.disableManagedAccountResponse200,
      401: t.Void(),
      404: t.Void(),
      422: ManagedAccountsModel.disableManagedAccountResponse422,
    },
    detail: {
      tags: ['Managed Accounts'],
      summary: 'Disables a managed account',
      description:
        'Disables a managed account, forbidding it to use Telnyx services, including sending or receiving phone calls and SMS messages. Ongoing phone calls will not be affected. The managed account and its sub-users will still be able to log in via the mission control portal.',
      operationId: 'disableManagedAccount',
    },
  })
  .post('/managed_accounts/:id/actions/enable', ({ params }) => { throw new Error('Not implemented') }, {
    params: ManagedAccountsModel.enableManagedAccountParams,
    response: {
      200: ManagedAccountsModel.enableManagedAccountResponse200,
      401: t.Void(),
      404: t.Void(),
      422: ManagedAccountsModel.enableManagedAccountResponse422,
    },
    detail: {
      tags: ['Managed Accounts'],
      summary: 'Enables a managed account',
      description: 'Enables a managed account and its sub-users to use Telnyx services.',
      operationId: 'enableManagedAccount',
    },
  })
