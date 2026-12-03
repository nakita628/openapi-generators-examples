import { Hono } from 'hono'
import { postWriteHandler } from '../routes'

export const writeHandler = new Hono().post(
  '/write',
  postWriteHandler(async (c) => { throw new Error('Not implemented') }),
)
