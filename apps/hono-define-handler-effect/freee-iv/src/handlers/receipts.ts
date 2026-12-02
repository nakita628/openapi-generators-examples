import { Hono } from 'hono'
import {
  getReceiptsHandler,
  postReceiptsHandler,
  getReceiptsTemplatesHandler,
  getReceiptsIdHandler,
  putReceiptsIdHandler,
  putReceiptsIdCancelHandler,
  putReceiptsIdUncancelHandler,
} from '../routes'

export const receiptsHandler = new Hono()
  .get(
    '/receipts',
    getReceiptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/receipts',
    postReceiptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/receipts/templates',
    getReceiptsTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/receipts/:id',
    getReceiptsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/receipts/:id',
    putReceiptsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/receipts/:id/cancel',
    putReceiptsIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/receipts/:id/uncancel',
    putReceiptsIdUncancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
