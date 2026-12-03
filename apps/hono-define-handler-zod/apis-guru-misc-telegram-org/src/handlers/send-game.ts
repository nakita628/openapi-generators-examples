import { Hono } from 'hono'
import { postSendGameHandler } from '../routes'

export const sendGameHandler = new Hono().post(
  '/sendGame',
  postSendGameHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
