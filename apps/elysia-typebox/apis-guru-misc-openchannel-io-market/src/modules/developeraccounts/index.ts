import { Elysia, t } from 'elysia'
import { DeveloperaccountsModel } from './model'

export const developeraccounts = new Elysia()
  .get('/developerAccounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: DeveloperaccountsModel.getDeveloperAccountsQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: 'Returns a paginated list of developerAccounts',
      description:
        '- Results are paginated and the default is value is 1000 if no limit is provided\n',
      operationId: 'getDeveloperAccounts',
    },
  })
  .get('/developerAccounts/:developerAccountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeveloperaccountsModel.getDeveloperAccountsByDeveloperAccountIdParams,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: 'Returns a single developer account',
      operationId: 'getDeveloperAccountsByDeveloperAccountId',
    },
  })
  .post('/developerAccounts/:developerAccountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DeveloperaccountsModel.postDeveloperAccountsByDeveloperAccountIdParams,
    query: DeveloperaccountsModel.postDeveloperAccountsByDeveloperAccountIdQuery,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: "Updates the developer account or adds the developer account if it doesn't exist",
      operationId: 'postDeveloperAccountsByDeveloperAccountId',
    },
  })
  .delete('/developerAccounts/:developerAccountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: DeveloperaccountsModel.deleteDeveloperAccountsByDeveloperAccountIdParams,
    response: { 400: t.Void(), default: t.Void() },
    detail: {
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: 'Removes the developer account',
      operationId: 'deleteDeveloperAccountsByDeveloperAccountId',
    },
  })
  .patch('/developerAccounts/:developerAccountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DeveloperaccountsModel.patchDeveloperAccountsByDeveloperAccountIdParams,
    query: DeveloperaccountsModel.patchDeveloperAccountsByDeveloperAccountIdQuery,
    response: { 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['developerAccounts : Find and modify developer accounts'],
      summary: 'Updates the developer account fields',
      operationId: 'patchDeveloperAccountsByDeveloperAccountId',
    },
  })
