import { Hono } from 'hono'
import {
  getAchTransfersHandler,
  postAchTransfersHandler,
  getAchTransfersAchTransferIdHandler,
  postAchTransfersAchTransferIdApproveHandler,
  postAchTransfersAchTransferIdCancelHandler,
} from '../routes'

export const achTransfersHandler = new Hono()
  .get(
    '/ach_transfers',
    getAchTransfersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ach_transfers',
    postAchTransfersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ach_transfers/:ach_transfer_id',
    getAchTransfersAchTransferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ach_transfers/:ach_transfer_id/approve',
    postAchTransfersAchTransferIdApproveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ach_transfers/:ach_transfer_id/cancel',
    postAchTransfersAchTransferIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
