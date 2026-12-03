import { Hono } from 'hono'
import { postSendToPosFailedHandler } from '../routes'

export const sendToPosFailedHandler = new Hono().post(
  '/send-to-pos-failed',
  postSendToPosFailedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
