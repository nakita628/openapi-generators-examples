import { Hono } from 'hono'
import {
  getPublicApiV1InboxesInboxIdentifierHandler,
  postPublicApiV1InboxesInboxIdentifierContactsHandler,
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierHandler,
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierHandler,
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsHandler,
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsHandler,
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdHandler,
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatusHandler,
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTypingHandler,
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeenHandler,
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesHandler,
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesHandler,
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageIdHandler,
} from '../routes'

export const publicHandler = new Hono()
  .get(
    '/public/api/v1/inboxes/:inbox_identifier',
    getPublicApiV1InboxesInboxIdentifierHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts',
    postPublicApiV1InboxesInboxIdentifierContactsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id',
    getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_status',
    postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_typing',
    postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTypingHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/update_last_seen',
    postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeenHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages/:message_id',
    patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
