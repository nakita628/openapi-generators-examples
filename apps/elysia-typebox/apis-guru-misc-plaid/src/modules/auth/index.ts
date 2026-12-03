import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  AccountBalanceSchema,
  AccountBaseSchema,
  AccountSubtypeSchema,
  AccountTypeSchema,
  AuthGetNumbersSchema,
  AuthGetRequestSchema,
  AuthGetRequestOptionsSchema,
  AuthGetResponseSchema,
  ItemSchema,
  NumbersACHSchema,
  NumbersBACSSchema,
  NumbersEFTSchema,
  NumbersInternationalSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  ProductsSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { AuthModel } from './model'

export const auth = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    AccountBalance: AccountBalanceSchema,
    AccountBase: AccountBaseSchema,
    AccountSubtype: AccountSubtypeSchema,
    AccountType: AccountTypeSchema,
    AuthGetNumbers: AuthGetNumbersSchema,
    AuthGetRequest: AuthGetRequestSchema,
    AuthGetRequestOptions: AuthGetRequestOptionsSchema,
    AuthGetResponse: AuthGetResponseSchema,
    Item: ItemSchema,
    NumbersACH: NumbersACHSchema,
    NumbersBACS: NumbersBACSSchema,
    NumbersEFT: NumbersEFTSchema,
    NumbersInternational: NumbersInternationalSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    Products: ProductsSchema,
    RequestID: RequestIDSchema,
  })
  .post('/auth/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthGetRequest',
    response: { 200: 'AuthGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve auth data',
      description:
        "The `/auth/get` endpoint returns the bank account and bank identification numbers (such as routing numbers, for US accounts) associated with an Item's checking and savings accounts, along with high-level account data and balances when available.\n\nNote: This request may take some time to complete if `auth` was not specified as an initial product when creating the Item. This is because Plaid must communicate directly with the institution to retrieve the data.\n\nVersioning note: In API version 2017-03-08, the schema of the `numbers` object returned by this endpoint is substantially different. For details, see [Plaid API versioning](https://plaid.com/docs/api/versioning/#version-2018-05-22).",
      operationId: 'authGet',
    },
  })
