import { Hono } from 'hono'
import {
  getNumberOrderPhoneNumbersHandler,
  getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdHandler,
  patchNumberOrderPhoneNumbersNumberOrderPhoneNumberIdHandler,
} from '../routes'

export const numberOrderPhoneNumbersHandler = new Hono()
  .get(
    '/number_order_phone_numbers',
    getNumberOrderPhoneNumbersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/number_order_phone_numbers/:number_order_phone_number_id',
    getNumberOrderPhoneNumbersNumberOrderPhoneNumberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/number_order_phone_numbers/:number_order_phone_number_id',
    patchNumberOrderPhoneNumbersNumberOrderPhoneNumberIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
