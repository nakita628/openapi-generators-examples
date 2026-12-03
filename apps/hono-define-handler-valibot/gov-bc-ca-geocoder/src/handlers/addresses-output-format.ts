import { Hono } from 'hono'
import { getAddressesOutputFormatHandler } from '../routes'

export const addressesOutputFormatHandler = new Hono().get(
  '/addresses.:outputFormat',
  getAddressesOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
