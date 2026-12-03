import { Hono } from 'hono'
import {
  getQuotationsHandler,
  postQuotationsHandler,
  getQuotationsIdHandler,
  patchQuotationsIdHandler,
  putQuotationsIdQuotationStatusHandler,
  postQuotationsIdCancellationHandler,
} from '../routes'

export const quotationsHandler = new Hono()
  .get(
    '/quotations',
    getQuotationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotations',
    postQuotationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotations/:id',
    getQuotationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/quotations/:id',
    patchQuotationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotations/:id/quotation_status',
    putQuotationsIdQuotationStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quotations/:id/cancellation',
    postQuotationsIdCancellationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
