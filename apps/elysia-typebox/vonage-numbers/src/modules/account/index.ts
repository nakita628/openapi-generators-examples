import { Elysia } from 'elysia'
import {
  AccountUnauthorizedSchema,
  CountrySchema,
  InboundNumbersSchema,
  OwnednumberSchema,
} from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({
    AccountUnauthorized: AccountUnauthorizedSchema,
    Country: CountrySchema,
    InboundNumbers: InboundNumbersSchema,
    Ownednumber: OwnednumberSchema,
  })
  .get('/account/numbers', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountModel.getOwnedNumbersQuery,
    response: { 200: 'InboundNumbers', 401: 'AccountUnauthorized' },
    detail: {
      tags: [],
      summary: 'List the numbers you own',
      description: 'Retrieve all the inbound numbers associated with your Vonage account.',
      operationId: 'getOwnedNumbers',
    },
  })
