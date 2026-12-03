import { Elysia } from 'elysia'
import { AccountSchema, AccountsListSchema } from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({ Account: AccountSchema, AccountsList: AccountsListSchema })
  .get('/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.adexchangebuyerAccountsListQuery,
    response: { 200: 'AccountsList' },
    detail: {
      tags: ['accounts'],
      description: "Retrieves the authenticated user's list of accounts.",
      operationId: 'adexchangebuyer.accounts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .get('/accounts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adexchangebuyerAccountsGetParams,
    query: AccountsModel.adexchangebuyerAccountsGetQuery,
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description: 'Gets one account by ID.',
      operationId: 'adexchangebuyer.accounts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .put('/accounts/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adexchangebuyerAccountsUpdateParams,
    query: AccountsModel.adexchangebuyerAccountsUpdateQuery,
    body: 'Account',
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description: 'Updates an existing account.',
      operationId: 'adexchangebuyer.accounts.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
  .patch('/accounts/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adexchangebuyerAccountsPatchParams,
    query: AccountsModel.adexchangebuyerAccountsPatchQuery,
    body: 'Account',
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description: 'Updates an existing account. This method supports patch semantics.',
      operationId: 'adexchangebuyer.accounts.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
    },
  })
