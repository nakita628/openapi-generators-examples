import { Hono } from 'hono'
import {
  getAdvanceReceiptsHandler,
  postAdvanceReceiptsHandler,
  getAdvanceReceiptsIdHandler,
  patchAdvanceReceiptsIdHandler,
  postAdvanceReceiptsIdCancellationHandler,
  postAdvanceReceiptsIdReductionHandler,
  postAdvanceReceiptsIdPeriodicReductionHandler,
  putAdvanceReceiptsIdCollectionStatusHandler,
} from '../routes'

export const advanceReceiptsHandler = new Hono()
  .get(
    '/advance_receipts',
    getAdvanceReceiptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/advance_receipts',
    postAdvanceReceiptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/advance_receipts/:id',
    getAdvanceReceiptsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/advance_receipts/:id',
    patchAdvanceReceiptsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/advance_receipts/:id/cancellation',
    postAdvanceReceiptsIdCancellationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/advance_receipts/:id/reduction',
    postAdvanceReceiptsIdReductionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/advance_receipts/:id/periodic_reduction',
    postAdvanceReceiptsIdPeriodicReductionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/advance_receipts/:id/collection_status',
    putAdvanceReceiptsIdCollectionStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
