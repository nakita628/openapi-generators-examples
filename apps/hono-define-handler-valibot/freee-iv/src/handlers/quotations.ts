import { Hono } from 'hono'
import {
  getQuotationsHandler,
  postQuotationsHandler,
  getQuotationsTemplatesHandler,
  getQuotationsIdHandler,
  putQuotationsIdHandler,
  putQuotationsIdCancelHandler,
  putQuotationsIdUncancelHandler,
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
    '/quotations/templates',
    getQuotationsTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/quotations/:id',
    getQuotationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotations/:id',
    putQuotationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotations/:id/cancel',
    putQuotationsIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/quotations/:id/uncancel',
    putQuotationsIdUncancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
