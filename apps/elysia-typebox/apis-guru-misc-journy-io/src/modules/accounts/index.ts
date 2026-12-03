import { Elysia } from 'elysia'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .delete('/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountsModel.deleteAccountBody,
    response: {
      202: AccountsModel.deleteAccountResponse202,
      400: AccountsModel.deleteAccountResponse400,
      401: AccountsModel.deleteAccountResponse401,
      403: AccountsModel.deleteAccountResponse403,
      429: AccountsModel.deleteAccountResponse429,
      500: AccountsModel.deleteAccountResponse500,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Delete account',
      description: 'Endpoint used to delete an account.',
      operationId: 'deleteAccount',
    },
  })
  .post('/accounts/upsert', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountsModel.upsertAccountBody,
    response: {
      201: AccountsModel.upsertAccountResponse201,
      400: AccountsModel.upsertAccountResponse400,
      401: AccountsModel.upsertAccountResponse401,
      403: AccountsModel.upsertAccountResponse403,
      429: AccountsModel.upsertAccountResponse429,
      500: AccountsModel.upsertAccountResponse500,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Create or update account',
      description: 'Endpoint used to create or update an account.',
      operationId: 'upsertAccount',
    },
  })
  .post('/accounts/users/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountsModel.addUserToAccountBody,
    response: {
      201: AccountsModel.addUserToAccountResponse201,
      400: AccountsModel.addUserToAccountResponse400,
      401: AccountsModel.addUserToAccountResponse401,
      429: AccountsModel.addUserToAccountResponse429,
      500: AccountsModel.addUserToAccountResponse500,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Add users to an account',
      description: 'You can add up to 100 users to an account.',
      operationId: 'addUserToAccount',
    },
  })
  .post('/accounts/users/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountsModel.removeUserFromAccountBody,
    response: {
      204: AccountsModel.removeUserFromAccountResponse204,
      400: AccountsModel.removeUserFromAccountResponse400,
      401: AccountsModel.removeUserFromAccountResponse401,
      429: AccountsModel.removeUserFromAccountResponse429,
      500: AccountsModel.removeUserFromAccountResponse500,
    },
    detail: {
      tags: ['Accounts'],
      summary: 'Remove user from account',
      description:
        'You can remove up to 100 users from an account.\n\nWhen removing a user, the user will still be stored in journy.io, but marked as "removed".\n',
      operationId: 'removeUserFromAccount',
    },
  })
