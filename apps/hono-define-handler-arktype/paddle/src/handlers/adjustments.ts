import { Hono } from 'hono'
import {
  getAdjustmentsHandler,
  postAdjustmentsHandler,
  getAdjustmentsAdjustmentIdCreditNoteHandler,
} from '../routes'

export const adjustmentsHandler = new Hono()
  .get(
    '/adjustments',
    getAdjustmentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/adjustments',
    postAdjustmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adjustments/:adjustment_id/credit-note',
    getAdjustmentsAdjustmentIdCreditNoteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
