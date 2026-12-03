import { Elysia } from 'elysia'
import { GetExchangeRateSchema, GetExchangeRateRequestSchema } from '../../components/schemas'
import { GetexchangerateModel } from './model'

export const getexchangerate = new Elysia()
  .model({
    GetExchangeRate: GetExchangeRateSchema,
    GetExchangeRateRequest: GetExchangeRateRequestSchema,
  })
  .post('/getExchangeRate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetexchangerateModel.getExchangeRateHeaders,
    body: 'GetExchangeRateRequest',
    response: { 200: 'GetExchangeRate' },
    detail: {
      tags: ['Info Requests'],
      summary: 'getExchangeRate',
      description: 'Returns the current Ethereum price in Euro or US Dollar.',
      operationId: 'getExchangeRate',
    },
  })
