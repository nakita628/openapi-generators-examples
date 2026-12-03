import { Hono } from 'hono'
import { getAs2IncomingMessagesHandler } from '../routes'

export const as2IncomingMessagesHandler = new Hono().get(
  '/as2_incoming_messages',
  getAs2IncomingMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
