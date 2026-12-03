import { Hono } from 'hono'
import { putPutHandler } from '../routes'

export const putHandler = new Hono().put(
  '/put',
  putPutHandler(async (c) => { throw new Error('Not implemented') }),
)
