import { Hono } from 'hono'
import {
  getTransfersHandler,
  postTransfersHandler,
  postTransfersApproveHandler,
  postTransfersCancelHandler,
  getTransfersIdHandler,
  postTransfersTransferIdReturnsHandler,
} from '../routes'

export const transfersHandler = new Hono()
  .get(
    '/transfers',
    getTransfersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfers',
    postTransfersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfers/approve',
    postTransfersApproveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfers/cancel',
    postTransfersCancelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/transfers/:id',
    getTransfersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/transfers/:transferId/returns',
    postTransfersTransferIdReturnsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
