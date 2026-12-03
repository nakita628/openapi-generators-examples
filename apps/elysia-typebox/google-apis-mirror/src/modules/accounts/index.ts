import { Elysia, t } from 'elysia'
import { AccountSchema, AuthTokenSchema, UserDataSchema } from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({ Account: AccountSchema, AuthToken: AuthTokenSchema, UserData: UserDataSchema })
  .post('/accounts/:userToken/:accountType/:accountName', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.mirrorAccountsInsertParams,
    query: AccountsModel.mirrorAccountsInsertQuery,
    body: 'Account',
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description: 'Inserts a new account for a user',
      operationId: 'mirror.accounts.insert',
    },
  })
