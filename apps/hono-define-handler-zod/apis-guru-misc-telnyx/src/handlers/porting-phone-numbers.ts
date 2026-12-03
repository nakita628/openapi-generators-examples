import { Hono } from 'hono'
import { getPortingPhoneNumbersHandler } from '../routes'

export const portingPhoneNumbersHandler = new Hono().get(
  '/porting_phone_numbers',
  getPortingPhoneNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
