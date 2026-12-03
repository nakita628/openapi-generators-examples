import { Hono } from 'hono'
import { postCheckPushHandler } from '../routes'

export const checkPushHandler = new Hono().post(
  '/check_push',
  postCheckPushHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
