import { Elysia, t } from 'elysia'
import { UseraccountsModel } from './model'

export const useraccounts = new Elysia()
  .get('/userAccounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: UseraccountsModel.getUserAccountsQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['userAccounts : Find and modify user accounts '],
      summary: 'Returns a paginated list of userAccounts',
      description:
        '- Results are paginated and the default is value is 1000 if no limit is provided\n',
      operationId: 'getUserAccounts',
    },
  })
  .get('/userAccounts/:userAccountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UseraccountsModel.getUserAccountsByUserAccountIdParams,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['userAccounts : Find and modify user accounts '],
      summary: 'Returns a single user account',
      operationId: 'getUserAccountsByUserAccountId',
    },
  })
  .post('/userAccounts/:userAccountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UseraccountsModel.postUserAccountsByUserAccountIdParams,
    query: UseraccountsModel.postUserAccountsByUserAccountIdQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['userAccounts : Find and modify user accounts '],
      summary: "Updates the user account or adds the user account if it doesn't exist",
      operationId: 'postUserAccountsByUserAccountId',
    },
  })
  .delete('/userAccounts/:userAccountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UseraccountsModel.deleteUserAccountsByUserAccountIdParams,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['userAccounts : Find and modify user accounts '],
      summary: 'Removes the user account',
      operationId: 'deleteUserAccountsByUserAccountId',
    },
  })
  .patch('/userAccounts/:userAccountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UseraccountsModel.patchUserAccountsByUserAccountIdParams,
    query: UseraccountsModel.patchUserAccountsByUserAccountIdQuery,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['userAccounts : Find and modify user accounts '],
      summary: 'Updates the user account fields',
      operationId: 'patchUserAccountsByUserAccountId',
    },
  })
