import { Hono } from 'hono'
import { postListSubscribedAddressesHandler } from '../routes'

export const listSubscribedAddressesHandler = new Hono().post(
  '/listSubscribedAddresses',
  postListSubscribedAddressesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
