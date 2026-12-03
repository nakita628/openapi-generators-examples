import { Hono } from 'hono'
import { postCloseHandler } from '../routes'

export const closeHandler = new Hono().post(
  '/close',
  postCloseHandler(async (c) => { throw new Error('Not implemented') }),
)
