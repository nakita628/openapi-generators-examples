import { Hono } from 'hono'
import { postSupportEchoHandler } from '../routes'

export const supportHandler = new Hono().post(
  '/support/echo',
  postSupportEchoHandler(async (c) => { throw new Error('Not implemented') }),
)
