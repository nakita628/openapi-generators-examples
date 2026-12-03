import { Hono } from 'hono'
import { postTxSubmitHandler } from '../routes'

export const txHandler = new Hono().post(
  '/tx/submit',
  postTxSubmitHandler(async (c) => { throw new Error('Not implemented') }),
)
