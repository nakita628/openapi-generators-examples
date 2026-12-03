import { Hono } from 'hono'
import { postInsertHandler } from '../routes'

export const insertHandler = new Hono().post(
  '/insert',
  postInsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
