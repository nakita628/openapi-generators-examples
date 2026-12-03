import { Hono } from 'hono'
import { postSubscribeAddressHandler } from '../routes'

export const subscribeAddressHandler = new Hono().post(
  '/subscribeAddress',
  postSubscribeAddressHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
