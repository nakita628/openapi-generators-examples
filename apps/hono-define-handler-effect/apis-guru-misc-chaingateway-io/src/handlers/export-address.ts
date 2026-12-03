import { Hono } from 'hono'
import { postExportAddressHandler } from '../routes'

export const exportAddressHandler = new Hono().post(
  '/exportAddress',
  postExportAddressHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
