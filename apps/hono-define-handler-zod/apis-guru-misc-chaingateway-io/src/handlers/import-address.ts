import { Hono } from 'hono'
import { postImportAddressHandler } from '../routes'

export const importAddressHandler = new Hono().post(
  '/importAddress',
  postImportAddressHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
