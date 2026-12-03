import { Hono } from 'hono'
import { postSmsmultiHandler } from '../routes'

export const smsmultiHandler = new Hono().post(
  '/smsmulti',
  postSmsmultiHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
