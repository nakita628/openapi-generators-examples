import { Hono } from 'hono'
import { postNewAddressHandler } from '../routes'

export const newAddressHandler = new Hono().post(
  '/newAddress',
  postNewAddressHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
