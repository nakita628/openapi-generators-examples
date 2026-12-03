import { Hono } from 'hono'
import { postURLDecodeHandler } from '../routes'

export const urlDecodeHandler = new Hono().post(
  '/URLDecode',
  postURLDecodeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
