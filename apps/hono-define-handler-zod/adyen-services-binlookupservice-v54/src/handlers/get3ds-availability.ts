import { Hono } from 'hono'
import { postGet3dsAvailabilityHandler } from '../routes'

export const get3dsAvailabilityHandler = new Hono().post(
  '/get3dsAvailability',
  postGet3dsAvailabilityHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
