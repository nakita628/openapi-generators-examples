import { Hono } from 'hono'
import { getAvailablePhoneNumbersHandler } from '../routes'

export const availablePhoneNumbersHandler = new Hono().get(
  '/available_phone_numbers',
  getAvailablePhoneNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
