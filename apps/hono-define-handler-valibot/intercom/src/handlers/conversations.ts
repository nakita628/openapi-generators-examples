import { Hono } from 'hono'
import {
  postConversationsConversationIdTagsHandler,
  deleteConversationsConversationIdTagsTagIdHandler,
  getConversationsHandler,
  postConversationsHandler,
  getConversationsConversationIdHandler,
  putConversationsConversationIdHandler,
  deleteConversationsConversationIdHandler,
  postConversationsSearchHandler,
  postConversationsConversationIdReplyHandler,
  postConversationsConversationIdPartsHandler,
  postConversationsConversationIdCustomersHandler,
  deleteConversationsConversationIdCustomersContactIdHandler,
  getConversationsIdHandlingEventsHandler,
  getConversationsIdHitlEventsHandler,
  getConversationsIdSideConversationsHandler,
  postConversationsConversationIdRatingHandler,
  postConversationsRedactHandler,
  postConversationsIdMergeHandler,
  postConversationsConversationIdConvertHandler,
  getConversationsDeletedHandler,
  postConversationsStreamTokenHandler,
  deleteConversationsStreamTokenHandler,
  getConversationsAttributesHandler,
  postConversationsAttributesHandler,
  getConversationsAttributesIdHandler,
  putConversationsAttributesIdHandler,
  deleteConversationsAttributesIdHandler,
  postConversationsAttributesIdOptionsHandler,
  putConversationsAttributesIdOptionsOptionIdHandler,
  deleteConversationsAttributesIdOptionsOptionIdHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/:conversation_id/tags',
    postConversationsConversationIdTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:conversation_id/tags/:tag_id',
    deleteConversationsConversationIdTagsTagIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations',
    getConversationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations',
    postConversationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:conversation_id',
    getConversationsConversationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/:conversation_id',
    putConversationsConversationIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:conversation_id',
    deleteConversationsConversationIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/search',
    postConversationsSearchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:conversation_id/reply',
    postConversationsConversationIdReplyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:conversation_id/parts',
    postConversationsConversationIdPartsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:conversation_id/customers',
    postConversationsConversationIdCustomersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/:conversation_id/customers/:contact_id',
    deleteConversationsConversationIdCustomersContactIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/conversations/:id/handling_events',
    getConversationsIdHandlingEventsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:id/hitl_events',
    getConversationsIdHitlEventsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/:id/side_conversations',
    getConversationsIdSideConversationsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:conversation_id/rating',
    postConversationsConversationIdRatingHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/redact',
    postConversationsRedactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:id/merge',
    postConversationsIdMergeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/:conversation_id/convert',
    postConversationsConversationIdConvertHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/deleted',
    getConversationsDeletedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/stream/token',
    postConversationsStreamTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/stream/token',
    deleteConversationsStreamTokenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/attributes',
    getConversationsAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/attributes',
    postConversationsAttributesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/attributes/:id',
    getConversationsAttributesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/attributes/:id',
    putConversationsAttributesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/attributes/:id',
    deleteConversationsAttributesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/attributes/:id/options',
    postConversationsAttributesIdOptionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/conversations/attributes/:id/options/:option_id',
    putConversationsAttributesIdOptionsOptionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/attributes/:id/options/:option_id',
    deleteConversationsAttributesIdOptionsOptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
