import { Elysia } from 'elysia'
import {
  CashInResponseSchema,
  ErrorSchema,
  ErrorsSchema,
  SolutionSchema,
} from '../../components/schemas'
import { CashinModel } from './model'

export const cashin = new Elysia()
  .model({
    CashInResponse: CashInResponseSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    Solution: SolutionSchema,
  })
  .put('/:betId/cashin', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: CashinModel.cashinParams,
    query: CashinModel.cashinQuery,
    headers: CashinModel.cashinHeaders,
    response: { 200: 'CashInResponse', 400: 'Errors', 409: 'Errors' },
    detail: {
      tags: ['Bets'],
      summary:
        'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer',
      description:
        'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer. If the customers monitor bets they can cash in a bet at any point before the event ends.',
      operationId: 'cashin',
    },
  })
