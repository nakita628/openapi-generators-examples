import { Hono } from 'hono'
import {
  getPhoneNumberOrdersHandler,
  postPhoneNumberOrdersHandler,
  getPhoneNumberOrdersPhoneNumberOrderIdHandler,
} from '../routes'

export const phoneNumberOrdersHandler = new Hono()
  .get(
    '/phone-number-orders',
    getPhoneNumberOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone-number-orders',
    postPhoneNumberOrdersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone-number-orders/:phoneNumberOrderId',
    getPhoneNumberOrdersPhoneNumberOrderIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
