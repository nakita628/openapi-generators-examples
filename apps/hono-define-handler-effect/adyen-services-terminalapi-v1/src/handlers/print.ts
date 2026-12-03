import { Hono } from 'hono'
import { postPrintHandler } from '../routes'

export const printHandler = new Hono().post(
  '/print',
  postPrintHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
