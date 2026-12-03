import { Hono } from 'hono'
import { getAddressesHandler } from '../routes'

export const addressesHandler = new Hono().get(
  '/addresses',
  getAddressesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
