import { Hono } from 'hono'
import {
  getDiscountGroupsHandler,
  postDiscountGroupsHandler,
  getDiscountGroupsDiscountGroupIdHandler,
  patchDiscountGroupsDiscountGroupIdHandler,
} from '../routes'

export const discountGroupsHandler = new Hono()
  .get(
    '/discount-groups',
    getDiscountGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/discount-groups',
    postDiscountGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/discount-groups/:discount_group_id',
    getDiscountGroupsDiscountGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/discount-groups/:discount_group_id',
    patchDiscountGroupsDiscountGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
