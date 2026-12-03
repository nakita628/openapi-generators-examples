import { Hono } from 'hono'
import { getPhoneNumbersHandler } from '../routes'

export const phoneNumbersHandler = new Hono().get(
  '/phone_numbers',
  getPhoneNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
