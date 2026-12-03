import { Hono } from 'hono'
import { postForwardMessageHandler } from '../routes'

export const forwardMessageHandler = new Hono().post(
  '/forwardMessage',
  postForwardMessageHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
