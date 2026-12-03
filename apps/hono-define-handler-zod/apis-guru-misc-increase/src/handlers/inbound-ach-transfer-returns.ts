import { Hono } from 'hono'
import {
  getInboundAchTransferReturnsHandler,
  postInboundAchTransferReturnsHandler,
  getInboundAchTransferReturnsInboundAchTransferReturnIdHandler,
} from '../routes'

export const inboundAchTransferReturnsHandler = new Hono()
  .get(
    '/inbound_ach_transfer_returns',
    getInboundAchTransferReturnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/inbound_ach_transfer_returns',
    postInboundAchTransferReturnsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/inbound_ach_transfer_returns/:inbound_ach_transfer_return_id',
    getInboundAchTransferReturnsInboundAchTransferReturnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
