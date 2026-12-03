import { Hono } from 'hono'
import { getIpAddressHandler } from '../routes'

export const ipAddressHandler = new Hono().get(
  '/ip-address',
  getIpAddressHandler(async (c) => { throw new Error('Not implemented') }),
)
