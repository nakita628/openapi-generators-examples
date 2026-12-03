import { Hono } from 'hono'
import {
  putChannelsTargetAckMessageHandler,
  getChannelsTargetHandler,
  deleteChannelsTargetHandler,
  patchChannelsTargetHandler,
  getChannelsTargetMembersHandler,
  postChannelsTargetInvitesHandler,
  getChannelsTargetMessagesHandler,
  postChannelsTargetMessagesHandler,
  postChannelsTargetSearchHandler,
  postChannelsTargetMessagesMsgPinHandler,
  deleteChannelsTargetMessagesMsgPinHandler,
  getChannelsTargetMessagesMsgHandler,
  deleteChannelsTargetMessagesMsgHandler,
  patchChannelsTargetMessagesMsgHandler,
  deleteChannelsTargetMessagesBulkHandler,
  postChannelsCreateHandler,
  putChannelsGroupIdRecipientsMemberIdHandler,
  deleteChannelsGroupIdRecipientsMemberIdHandler,
  postChannelsTargetJoinCallHandler,
  putChannelsTargetEndRingTargetUserHandler,
  putChannelsTargetPermissionsRoleIdHandler,
  putChannelsTargetPermissionsDefaultHandler,
  putChannelsTargetMessagesMsgReactionsEmojiHandler,
  deleteChannelsTargetMessagesMsgReactionsEmojiHandler,
  deleteChannelsTargetMessagesMsgReactionsHandler,
  getChannelsChannelIdWebhooksHandler,
  postChannelsChannelIdWebhooksHandler,
} from '../routes'

export const channelsHandler = new Hono()
  .put(
    '/channels/:target/ack/:message',
    putChannelsTargetAckMessageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:target',
    getChannelsTargetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:target',
    deleteChannelsTargetHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/channels/:target',
    patchChannelsTargetHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:target/members',
    getChannelsTargetMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:target/invites',
    postChannelsTargetInvitesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:target/messages',
    getChannelsTargetMessagesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:target/messages',
    postChannelsTargetMessagesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:target/search',
    postChannelsTargetSearchHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:target/messages/:msg/pin',
    postChannelsTargetMessagesMsgPinHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:target/messages/:msg/pin',
    deleteChannelsTargetMessagesMsgPinHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:target/messages/:msg',
    getChannelsTargetMessagesMsgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:target/messages/:msg',
    deleteChannelsTargetMessagesMsgHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/channels/:target/messages/:msg',
    patchChannelsTargetMessagesMsgHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:target/messages/bulk',
    deleteChannelsTargetMessagesBulkHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/create',
    postChannelsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:group_id/recipients/:member_id',
    putChannelsGroupIdRecipientsMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:group_id/recipients/:member_id',
    deleteChannelsGroupIdRecipientsMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:target/join_call',
    postChannelsTargetJoinCallHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:target/end_ring/:target_user',
    putChannelsTargetEndRingTargetUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:target/permissions/:role_id',
    putChannelsTargetPermissionsRoleIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:target/permissions/default',
    putChannelsTargetPermissionsDefaultHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:target/messages/:msg/reactions/:emoji',
    putChannelsTargetMessagesMsgReactionsEmojiHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:target/messages/:msg/reactions/:emoji',
    deleteChannelsTargetMessagesMsgReactionsEmojiHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:target/messages/:msg/reactions',
    deleteChannelsTargetMessagesMsgReactionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channel_id/webhooks',
    getChannelsChannelIdWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:channel_id/webhooks',
    postChannelsChannelIdWebhooksHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
