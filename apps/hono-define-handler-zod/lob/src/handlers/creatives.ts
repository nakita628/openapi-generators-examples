import { Hono } from 'hono'
import {
  postCreativesHandler,
  getCreativesCrvIdHandler,
  patchCreativesCrvIdHandler,
} from '../routes'

export const creativesHandler = new Hono()
  .post(
    '/creatives',
    postCreativesHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/creatives/:crv_id',
    getCreativesCrvIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/creatives/:crv_id',
    patchCreativesCrvIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
