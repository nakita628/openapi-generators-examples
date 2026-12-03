import { Hono } from 'hono'
import { postMessagesBatchHandler } from '../routes'

export const messagesHandler = new Hono().post(
  '/messages/batch',
  postMessagesBatchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
