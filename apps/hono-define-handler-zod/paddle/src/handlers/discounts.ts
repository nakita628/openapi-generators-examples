import { Hono } from 'hono'
import {
  getDiscountsHandler,
  postDiscountsHandler,
  getDiscountsDiscountIdHandler,
  patchDiscountsDiscountIdHandler,
} from '../routes'

export const discountsHandler = new Hono()
  .get(
    '/discounts',
    getDiscountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/discounts',
    postDiscountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discounts/:discount_id',
    getDiscountsDiscountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/discounts/:discount_id',
    patchDiscountsDiscountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
