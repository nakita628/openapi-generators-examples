import { Hono } from 'hono'
import {
  getConversationsCustomChannels202609Handler,
  postConversationsCustomChannels202609Handler,
  getConversationsCustomChannels202609ChannelIdHandler,
  deleteConversationsCustomChannels202609ChannelIdHandler,
  patchConversationsCustomChannels202609ChannelIdHandler,
  patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenHandler,
  getConversationsCustomChannels202609ChannelIdChannelAccountsHandler,
  postConversationsCustomChannels202609ChannelIdChannelAccountsHandler,
  getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler,
  patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler,
  postConversationsCustomChannels202609ChannelIdMessagesHandler,
  getConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler,
  patchConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler,
} from '../routes'

export const conversationsHandler = new Hono()
  .get(
    '/conversations/custom-channels/2026-09',
    getConversationsCustomChannels202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/conversations/custom-channels/2026-09',
    postConversationsCustomChannels202609Handler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/custom-channels/2026-09/:channelId',
    getConversationsCustomChannels202609ChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/conversations/custom-channels/2026-09/:channelId',
    deleteConversationsCustomChannels202609ChannelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/conversations/custom-channels/2026-09/:channelId',
    patchConversationsCustomChannels202609ChannelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/conversations/custom-channels/2026-09/:channelId/channel-account-staging-tokens/:accountToken',
    patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts',
    getConversationsCustomChannels202609ChannelIdChannelAccountsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts',
    postConversationsCustomChannels202609ChannelIdChannelAccountsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts/:channelAccountId',
    getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/conversations/custom-channels/2026-09/:channelId/channel-accounts/:channelAccountId',
    patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/conversations/custom-channels/2026-09/:channelId/messages',
    postConversationsCustomChannels202609ChannelIdMessagesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/conversations/custom-channels/2026-09/:channelId/messages/:messageId',
    getConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/conversations/custom-channels/2026-09/:channelId/messages/:messageId',
    patchConversationsCustomChannels202609ChannelIdMessagesMessageIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
