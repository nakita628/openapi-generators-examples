import { Hono } from 'hono'
import {
  getShopHandler,
  putShopHandler,
  getShopListingConditionsHandler,
  getShopPaymentMethodsHandler,
  getShopVacationHandler,
  postShopVacationHandler,
  deleteShopVacationHandler,
} from '../routes'

export const shopHandler = new Hono()
  .get(
    '/shop',
    getShopHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/shop',
    putShopHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shop/listing_conditions',
    getShopListingConditionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shop/payment_methods',
    getShopPaymentMethodsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/shop/vacation',
    getShopVacationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/shop/vacation',
    postShopVacationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/shop/vacation',
    deleteShopVacationHandler(async (c) => { throw new Error('Not implemented') }),
  )
