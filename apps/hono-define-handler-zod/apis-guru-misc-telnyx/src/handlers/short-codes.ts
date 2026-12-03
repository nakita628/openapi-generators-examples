import { Hono } from 'hono'
import { getShortCodesHandler, getShortCodesIdHandler, patchShortCodesIdHandler } from '../routes'

export const shortCodesHandler = new Hono()
  .get(
    '/short_codes',
    getShortCodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/short_codes/:id',
    getShortCodesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/short_codes/:id',
    patchShortCodesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
