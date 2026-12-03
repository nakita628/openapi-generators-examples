import { Elysia } from 'elysia'
import {
  AccountUnauthorizedSchema,
  AvailableNumbersSchema,
  AvailablenumberSchema,
  CountrySchema,
  ResponseSchema,
  Response420Schema,
  UnauthorizedSchema,
} from '../../components/schemas'
import { NumberModel } from './model'

export const number = new Elysia()
  .model({
    AccountUnauthorized: AccountUnauthorizedSchema,
    AvailableNumbers: AvailableNumbersSchema,
    Availablenumber: AvailablenumberSchema,
    Country: CountrySchema,
    Response: ResponseSchema,
    Response420: Response420Schema,
    Unauthorized: UnauthorizedSchema,
  })
  .post('/number/buy', ({ body }) => { throw new Error('Not implemented') }, {
    body: NumberModel.buyANumberBody,
    response: { 200: 'Response', 401: 'Unauthorized', 420: 'Response420' },
    detail: {
      tags: [],
      summary: 'Buy a number',
      description: 'Request to purchase a specific inbound number.',
      operationId: 'buyANumber',
    },
  })
  .post('/number/cancel', ({ body }) => { throw new Error('Not implemented') }, {
    body: NumberModel.cancelANumberBody,
    response: { 200: 'Response', 401: 'Unauthorized' },
    detail: {
      tags: [],
      summary: 'Cancel a number',
      description: 'Cancel your subscription for a specific inbound number.',
      operationId: 'cancelANumber',
    },
  })
  .get('/number/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: NumberModel.getAvailableNumbersQuery,
    response: { 200: 'AvailableNumbers', 401: 'AccountUnauthorized' },
    detail: {
      tags: [],
      summary: 'Search available numbers',
      description: 'Retrieve inbound numbers that are available for the specified country.',
      operationId: 'getAvailableNumbers',
    },
  })
  .post('/number/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: NumberModel.updateANumberBody,
    response: { 200: 'Response', 401: 'Unauthorized' },
    detail: {
      tags: [],
      summary: 'Update a number',
      description: 'Change the behaviour of a number that you own.',
      operationId: 'updateANumber',
    },
  })
