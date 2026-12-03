import { Hono } from 'hono'
import { getAddressHandler } from '../routes'

export const addressHandler = new Hono().get(
  '/:address',
  getAddressHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
