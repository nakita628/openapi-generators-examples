import { Hono } from 'hono'
import {
  getActionGetReservedInstancesExchangeQuoteHandler,
  postActionGetReservedInstancesExchangeQuoteHandler,
} from '../routes'

export const actionGetReservedInstancesExchangeQuoteHandler = new Hono()
  .get(
    '/#Action=GetReservedInstancesExchangeQuote',
    getActionGetReservedInstancesExchangeQuoteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetReservedInstancesExchangeQuote',
    postActionGetReservedInstancesExchangeQuoteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
