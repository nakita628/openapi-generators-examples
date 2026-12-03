import { Hono } from 'hono'
import { getAs2OutgoingMessagesHandler } from '../routes'

export const as2OutgoingMessagesHandler = new Hono().get(
  '/as2_outgoing_messages',
  getAs2OutgoingMessagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
