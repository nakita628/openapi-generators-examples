import { Hono } from 'hono'
import {
  getActionGetReservedNodeExchangeOfferingsHandler,
  postActionGetReservedNodeExchangeOfferingsHandler,
} from '../routes'

export const actionGetReservedNodeExchangeOfferingsHandler = new Hono()
  .get(
    '/#Action=GetReservedNodeExchangeOfferings',
    getActionGetReservedNodeExchangeOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetReservedNodeExchangeOfferings',
    postActionGetReservedNodeExchangeOfferingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
