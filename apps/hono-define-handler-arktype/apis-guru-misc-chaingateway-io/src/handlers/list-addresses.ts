import { Hono } from 'hono'
import { postListAddressesHandler } from '../routes'

export const listAddressesHandler = new Hono().post(
  '/listAddresses',
  postListAddressesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
