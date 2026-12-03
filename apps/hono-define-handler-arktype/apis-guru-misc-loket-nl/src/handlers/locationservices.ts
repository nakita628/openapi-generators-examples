import { Hono } from 'hono'
import { getLocationservicesAddressHandler } from '../routes'

export const locationservicesHandler = new Hono().get(
  '/locationservices/address',
  getLocationservicesAddressHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
