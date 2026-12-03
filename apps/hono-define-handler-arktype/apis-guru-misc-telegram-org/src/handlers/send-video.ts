import { Hono } from 'hono'
import { postSendVideoHandler } from '../routes'

export const sendVideoHandler = new Hono().post(
  '/sendVideo',
  postSendVideoHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
