import { Hono } from 'hono'
import { postTxHandler } from '../routes'

export const txHandler = new Hono().post(
  '/tx',
  postTxHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
