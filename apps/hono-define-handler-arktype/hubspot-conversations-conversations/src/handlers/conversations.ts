import { Hono } from 'hono'
import {
  postConversationsConversations202609ActorsBatchReadHandler,
  getConversationsConversations202609ActorsActorIdHandler,
  getConversationsConversations202609ChannelAccountsHandler,
  getConversationsConversations202609ChannelAccountsChannelAccountIdHandler,
  getConversationsConversations202609ChannelsHandler,
  getConversationsConversations202609ChannelsChannelIdHandler,
  getConversationsConversations202609InboxesHandler,
  getConversationsConversations202609InboxesInboxIdHandler,
  getConversationsConversations202609ThreadsHandler,
  getConversationsConversations202609ThreadsThreadIdHandler,
  deleteConversationsConversations202609ThreadsThreadIdHandler,
  patchConversationsConversations202609ThreadsThreadIdHandler,
  putConversationsConversations202609ThreadsThreadIdAssigneeHandler,
  deleteConversationsConversations202609ThreadsThreadIdAssigneeHandler,
  getConversationsConversations202609ThreadsThreadIdMessagesHandler,
  postConversationsConversations202609ThreadsThreadIdMessagesHandler,
  getConversationsConversations202609ThreadsThreadIdMessagesMessageIdHandler,
  getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .post(
    '/conversations/conversations/2026-09/actors/batch/read',
    postConversationsConversations202609ActorsBatchReadHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/conversations/2026-09/actors/:actorId',
    getConversationsConversations202609ActorsActorIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/conversations/2026-09/channel-accounts',
    getConversationsConversations202609ChannelAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/conversations/2026-09/channel-accounts/:channelAccountId',
    getConversationsConversations202609ChannelAccountsChannelAccountIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/conversations/conversations/2026-09/channels',
    getConversationsConversations202609ChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/conversations/2026-09/channels/:channelId',
    getConversationsConversations202609ChannelsChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/conversations/2026-09/inboxes',
    getConversationsConversations202609InboxesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/conversations/2026-09/inboxes/:inboxId',
    getConversationsConversations202609InboxesInboxIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/conversations/2026-09/threads',
    getConversationsConversations202609ThreadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/conversations/2026-09/threads/:threadId',
    getConversationsConversations202609ThreadsThreadIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/conversations/2026-09/threads/:threadId',
    deleteConversationsConversations202609ThreadsThreadIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/conversations/conversations/2026-09/threads/:threadId',
    patchConversationsConversations202609ThreadsThreadIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/conversations/conversations/2026-09/threads/:threadId/assignee',
    putConversationsConversations202609ThreadsThreadIdAssigneeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/conversations/conversations/2026-09/threads/:threadId/assignee',
    deleteConversationsConversations202609ThreadsThreadIdAssigneeHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/conversations/conversations/2026-09/threads/:threadId/messages',
    getConversationsConversations202609ThreadsThreadIdMessagesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/conversations/conversations/2026-09/threads/:threadId/messages',
    postConversationsConversations202609ThreadsThreadIdMessagesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/conversations/conversations/2026-09/threads/:threadId/messages/:messageId',
    getConversationsConversations202609ThreadsThreadIdMessagesMessageIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/conversations/conversations/2026-09/threads/:threadId/messages/:messageId/original-content',
    getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
