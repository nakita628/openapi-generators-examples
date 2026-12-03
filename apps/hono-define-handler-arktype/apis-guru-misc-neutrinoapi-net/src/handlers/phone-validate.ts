import { Hono } from 'hono'
import { getPhoneValidateHandler } from '../routes'

export const phoneValidateHandler = new Hono().get(
  '/phone-validate',
  getPhoneValidateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
