import { Hono } from 'hono'
import { getPromotionalCodesHandler, postPromotionalCodesHandler } from '../routes'

export const promotionalCodesHandler = new Hono()
  .get(
    '/promotional_codes',
    getPromotionalCodesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/promotional_codes',
    postPromotionalCodesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
