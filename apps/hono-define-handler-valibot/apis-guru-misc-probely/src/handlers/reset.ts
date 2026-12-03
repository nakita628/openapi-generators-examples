import { Hono } from 'hono'
import { postResetIndexHandler } from '../routes'

export const resetHandler = new Hono().post(
  '/reset/',
  postResetIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
