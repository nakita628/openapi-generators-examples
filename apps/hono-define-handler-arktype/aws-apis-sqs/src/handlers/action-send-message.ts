import { Hono } from 'hono'
import { postActionSendMessageHandler } from '../routes'

export const actionSendMessageHandler = new Hono().post(
  '/#Action=SendMessage',
  postActionSendMessageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
