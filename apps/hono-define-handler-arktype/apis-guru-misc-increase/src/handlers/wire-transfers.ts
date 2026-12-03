import { Hono } from 'hono'
import {
  getWireTransfersHandler,
  postWireTransfersHandler,
  getWireTransfersWireTransferIdHandler,
  postWireTransfersWireTransferIdApproveHandler,
  postWireTransfersWireTransferIdCancelHandler,
} from '../routes'

export const wireTransfersHandler = new Hono()
  .get(
    '/wire_transfers',
    getWireTransfersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wire_transfers',
    postWireTransfersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/wire_transfers/:wire_transfer_id',
    getWireTransfersWireTransferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wire_transfers/:wire_transfer_id/approve',
    postWireTransfersWireTransferIdApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wire_transfers/:wire_transfer_id/cancel',
    postWireTransfersWireTransferIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
