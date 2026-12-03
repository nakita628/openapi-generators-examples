import { Hono } from 'hono'
import {
  getAccountTransfersHandler,
  postAccountTransfersHandler,
  getAccountTransfersAccountTransferIdHandler,
  postAccountTransfersAccountTransferIdApproveHandler,
  postAccountTransfersAccountTransferIdCancelHandler,
} from '../routes'

export const accountTransfersHandler = new Hono()
  .get(
    '/account_transfers',
    getAccountTransfersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account_transfers',
    postAccountTransfersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account_transfers/:account_transfer_id',
    getAccountTransfersAccountTransferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account_transfers/:account_transfer_id/approve',
    postAccountTransfersAccountTransferIdApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account_transfers/:account_transfer_id/cancel',
    postAccountTransfersAccountTransferIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
