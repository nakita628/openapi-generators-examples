import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { GenericErrorResponseResponse, UserBalanceResponseResponse } from '../components'

export const balanceHandler = new Hono().get(
  '/balance',
  describeRoute({
    operationId: 'getUserBalance',
    responses: { '200': UserBalanceResponseResponse, default: GenericErrorResponseResponse },
    summary: 'Retrieve user balance details',
    tags: ['Billing'],
  }),
  (c) => { throw new Error('Not implemented') },
)
