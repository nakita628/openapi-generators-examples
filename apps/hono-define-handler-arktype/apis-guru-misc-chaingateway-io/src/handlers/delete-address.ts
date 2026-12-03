import { Hono } from 'hono'
import { postDeleteAddressHandler } from '../routes'

export const deleteAddressHandler = new Hono().post(
  '/deleteAddress',
  postDeleteAddressHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
