import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _422Schema,
  BalanceResponseSchema,
} from '../../components/schemas'
import { BalanceModel } from './model'

export const balance = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _422: _422Schema,
    BalanceResponse: BalanceResponseSchema,
  })
  .get('/balance', () => { throw new Error('Not implemented') }, {
    response: { 200: 'BalanceResponse', 400: '_400', 401: '_401', 403: '_403', 422: '_422' },
    detail: {
      tags: ['IBANAPI'],
      summary: 'Get Account Balance',
      description: 'Returns the account balance and expiry',
      operationId: 'getBalance',
      security: [{ api_key_security: [] }],
    },
  })
