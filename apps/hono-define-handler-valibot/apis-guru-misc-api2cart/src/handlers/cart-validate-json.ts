import { Hono } from 'hono'
import { getCartValidateJsonHandler } from '../routes'

export const cartValidateJsonHandler = new Hono().get(
  '/cart.validate.json',
  getCartValidateJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
