import { Hono } from 'hono'
import { postActionReceiveMessageHandler } from '../routes'

export const actionReceiveMessageHandler = new Hono().post(
  '/#Action=ReceiveMessage',
  postActionReceiveMessageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
