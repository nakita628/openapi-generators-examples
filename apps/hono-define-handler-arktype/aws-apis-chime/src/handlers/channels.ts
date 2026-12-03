import { Hono } from 'hono'
import {
  postChannelsChannelArnMembershipsOperationBatchCreateHandler,
  postChannelsHandler,
  getChannelsChannelArnBansHandler,
  postChannelsChannelArnBansHandler,
  getChannelsChannelArnMembershipsHandler,
  postChannelsChannelArnMembershipsHandler,
  getChannelsChannelArnModeratorsHandler,
  postChannelsChannelArnModeratorsHandler,
  getChannelsChannelArnHandler,
  putChannelsChannelArnHandler,
  deleteChannelsChannelArnHandler,
  getChannelsChannelArnBansMemberArnHandler,
  deleteChannelsChannelArnBansMemberArnHandler,
  getChannelsChannelArnMembershipsMemberArnHandler,
  deleteChannelsChannelArnMembershipsMemberArnHandler,
  getChannelsChannelArnMessagesMessageIdHandler,
  putChannelsChannelArnMessagesMessageIdHandler,
  deleteChannelsChannelArnMessagesMessageIdHandler,
  getChannelsChannelArnModeratorsChannelModeratorArnHandler,
  deleteChannelsChannelArnModeratorsChannelModeratorArnHandler,
  getChannelsChannelArnScopeAppInstanceUserMembershipAppInstanceUserArnHandler,
  getChannelsChannelArnScopeAppInstanceUserModeratedChannelAppInstanceUserArnHandler,
  getChannelsChannelArnMessagesHandler,
  postChannelsChannelArnMessagesHandler,
  postChannelsChannelArnMessagesMessageIdOperationRedactHandler,
  putChannelsChannelArnReadMarkerHandler,
} from '../routes'

export const channelsHandler = new Hono()
  .post(
    '/channels/:channelArn/memberships#operation=batch-create',
    postChannelsChannelArnMembershipsOperationBatchCreateHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/channels',
    postChannelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channelArn/bans',
    getChannelsChannelArnBansHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:channelArn/bans',
    postChannelsChannelArnBansHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channelArn/memberships',
    getChannelsChannelArnMembershipsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:channelArn/memberships',
    postChannelsChannelArnMembershipsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channelArn/moderators',
    getChannelsChannelArnModeratorsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:channelArn/moderators',
    postChannelsChannelArnModeratorsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channelArn',
    getChannelsChannelArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channelArn',
    putChannelsChannelArnHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channelArn',
    deleteChannelsChannelArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channelArn/bans/:memberArn',
    getChannelsChannelArnBansMemberArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channelArn/bans/:memberArn',
    deleteChannelsChannelArnBansMemberArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channelArn/memberships/:memberArn',
    getChannelsChannelArnMembershipsMemberArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channelArn/memberships/:memberArn',
    deleteChannelsChannelArnMembershipsMemberArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channelArn/messages/:messageId',
    getChannelsChannelArnMessagesMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/channels/:channelArn/messages/:messageId',
    putChannelsChannelArnMessagesMessageIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channelArn/messages/:messageId',
    deleteChannelsChannelArnMessagesMessageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/channels/:channelArn/moderators/:channelModeratorArn',
    getChannelsChannelArnModeratorsChannelModeratorArnHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:channelArn/moderators/:channelModeratorArn',
    deleteChannelsChannelArnModeratorsChannelModeratorArnHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/channels/:channelArn#scope=app-instance-user-membership&app-instance-user-arn',
    getChannelsChannelArnScopeAppInstanceUserMembershipAppInstanceUserArnHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/channels/:channelArn#scope=app-instance-user-moderated-channel&app-instance-user-arn',
    getChannelsChannelArnScopeAppInstanceUserModeratedChannelAppInstanceUserArnHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/channels/:channelArn/messages',
    getChannelsChannelArnMessagesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:channelArn/messages',
    postChannelsChannelArnMessagesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels/:channelArn/messages/:messageId#operation=redact',
    postChannelsChannelArnMessagesMessageIdOperationRedactHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/channels/:channelArn/readMarker',
    putChannelsChannelArnReadMarkerHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
