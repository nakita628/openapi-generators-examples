import { Hono } from 'hono'
import {
  getActionAcceptReservedInstancesExchangeQuoteHandler,
  postActionAcceptReservedInstancesExchangeQuoteHandler,
} from '../routes'

export const actionAcceptReservedInstancesExchangeQuoteHandler = new Hono()
  .get(
    '/#Action=AcceptReservedInstancesExchangeQuote',
    getActionAcceptReservedInstancesExchangeQuoteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AcceptReservedInstancesExchangeQuote',
    postActionAcceptReservedInstancesExchangeQuoteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
