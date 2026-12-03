import { Hono } from 'hono'
import {
  getQuoteVersionsLagoIdHandler,
  postQuoteVersionsLagoIdApproveHandler,
  postQuoteVersionsLagoIdVoidHandler,
  postQuoteVersionsLagoIdCloneHandler,
} from '../routes'

export const quoteVersionsHandler = new Hono()
  .get(
    '/quote_versions/:lago_id',
    getQuoteVersionsLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote_versions/:lago_id/approve',
    postQuoteVersionsLagoIdApproveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote_versions/:lago_id/void',
    postQuoteVersionsLagoIdVoidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/quote_versions/:lago_id/clone',
    postQuoteVersionsLagoIdCloneHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
