import { Hono } from 'hono'
import { getAddressesHandler, postAddressesHandler } from '../routes'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    getAddressesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/addresses',
    postAddressesHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
