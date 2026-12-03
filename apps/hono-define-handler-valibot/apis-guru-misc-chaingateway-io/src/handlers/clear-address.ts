import { Hono } from 'hono'
import { postClearAddressHandler } from '../routes'

export const clearAddressHandler = new Hono().post(
  '/clearAddress',
  postClearAddressHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
