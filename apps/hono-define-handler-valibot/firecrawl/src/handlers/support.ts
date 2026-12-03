import { Hono } from 'hono'
import { postSupportAskHandler } from '../routes'

export const supportHandler = new Hono().post(
  '/support/ask',
  postSupportAskHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
