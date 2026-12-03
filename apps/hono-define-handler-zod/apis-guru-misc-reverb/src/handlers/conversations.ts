import { Hono } from 'hono'
import {
  postConversationsConversationIdOfferHandler,
  postConversationsIdOfferHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/:conversation_id/offer',
    postConversationsConversationIdOfferHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:id/offer',
    postConversationsIdOfferHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
