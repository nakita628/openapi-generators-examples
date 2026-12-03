import { Hono } from 'hono'
import {
  getActionAcceptReservedNodeExchangeHandler,
  postActionAcceptReservedNodeExchangeHandler,
} from '../routes'

export const actionAcceptReservedNodeExchangeHandler = new Hono()
  .get(
    '/#Action=AcceptReservedNodeExchange',
    getActionAcceptReservedNodeExchangeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AcceptReservedNodeExchange',
    postActionAcceptReservedNodeExchangeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
