import { Hono } from 'hono'
import {
  getCheckTransfersHandler,
  postCheckTransfersHandler,
  getCheckTransfersCheckTransferIdHandler,
  postCheckTransfersCheckTransferIdApproveHandler,
  postCheckTransfersCheckTransferIdCancelHandler,
  postCheckTransfersCheckTransferIdStopPaymentHandler,
} from '../routes'

export const checkTransfersHandler = new Hono()
  .get(
    '/check_transfers',
    getCheckTransfersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/check_transfers',
    postCheckTransfersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/check_transfers/:check_transfer_id',
    getCheckTransfersCheckTransferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/check_transfers/:check_transfer_id/approve',
    postCheckTransfersCheckTransferIdApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/check_transfers/:check_transfer_id/cancel',
    postCheckTransfersCheckTransferIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/check_transfers/:check_transfer_id/stop_payment',
    postCheckTransfersCheckTransferIdStopPaymentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
