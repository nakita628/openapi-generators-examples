import { t, type UnwrapSchema } from 'elysia'

export const ConversationsModel = {
  postConversationsConversations202609ActorsBatchReadConversationsConversations202609BetaActorsBatchReadQuery:
    t.Object({ property: t.Optional(t.String({ example: null })) }),
  getConversationsConversations202609ActorsActorIdConversationsConversations202609BetaActorsActorIdParams:
    t.Object({ actorId: t.String({ example: null }) }),
  getConversationsConversations202609ActorsActorIdConversationsConversations202609BetaActorsActorIdQuery:
    t.Object({ property: t.Optional(t.String({ example: null })) }),
  getConversationsConversations202609ChannelAccountsConversationsConversations202609BetaChannelAccountsQuery:
    t.Object({
      after: t.Optional(t.String({ example: null })),
      archived: t.Optional(t.Boolean({ example: null })),
      channelId: t.Optional(
        t.Array(
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
          { example: null },
        ),
      ),
      defaultPageLength: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
      inboxId: t.Optional(
        t.Array(
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
          { example: null },
        ),
      ),
      limit: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
      sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    }),
  getConversationsConversations202609ChannelAccountsChannelAccountIdConversationsConversations202609BetaChannelAccountsChannelAccountIdParams:
    t.Object({
      channelAccountId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getConversationsConversations202609ChannelAccountsChannelAccountIdConversationsConversations202609BetaChannelAccountsChannelAccountIdQuery:
    t.Object({ archived: t.Optional(t.Boolean({ example: null, default: false })) }),
  getConversationsConversations202609ChannelsConversationsConversations202609BetaChannelsQuery:
    t.Object({
      after: t.Optional(t.String({ example: null })),
      defaultPageLength: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
      limit: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
      sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    }),
  getConversationsConversations202609ChannelsChannelIdConversationsConversations202609BetaChannelsChannelIdParams:
    t.Object({
      channelId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
    }),
  getConversationsConversations202609InboxesConversationsConversations202609BetaInboxesQuery:
    t.Object({
      after: t.Optional(t.String({ example: null })),
      archived: t.Optional(t.Boolean({ example: null })),
      defaultPageLength: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
      limit: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
      sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    }),
  getConversationsConversations202609InboxesInboxIdConversationsConversations202609BetaInboxesInboxIdParams:
    t.Object({
      inboxId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
    }),
  getConversationsConversations202609InboxesInboxIdConversationsConversations202609BetaInboxesInboxIdQuery:
    t.Object({ archived: t.Optional(t.Boolean({ example: null, default: false })) }),
  getConversationsConversations202609ThreadsConversationsConversations202609BetaThreadsQuery:
    t.Object({
      after: t.Optional(t.String({ example: null })),
      archived: t.Optional(t.Boolean({ example: null })),
      associatedContactId: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
      ),
      associatedTicketId: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
      ),
      association: t.Optional(t.Array(t.Literal('TICKET', { example: null }), { example: null })),
      inboxId: t.Optional(
        t.Array(
          t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
          { example: null },
        ),
      ),
      latestMessageTimestampAfter: t.Optional(t.Date({ example: null })),
      limit: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
      property: t.Optional(t.String({ example: null })),
      sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
      threadStatus: t.Optional(
        t.UnionEnum(['CLOSED', 'OPEN'], { example: null, default: undefined }),
      ),
    }),
  getConversationsConversations202609ThreadsThreadIdConversationsConversations202609BetaThreadsThreadIdParams:
    t.Object({
      threadId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getConversationsConversations202609ThreadsThreadIdConversationsConversations202609BetaThreadsThreadIdQuery:
    t.Object({
      archived: t.Optional(t.Boolean({ example: null })),
      association: t.Optional(t.Array(t.Literal('TICKET', { example: null }), { example: null })),
      property: t.Optional(t.String({ example: null })),
    }),
  deleteConversationsConversations202609ThreadsThreadIdConversationsConversations202609BetaThreadsThreadIdParams:
    t.Object({
      threadId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  patchConversationsConversations202609ThreadsThreadIdConversationsConversations202609BetaThreadsThreadIdParams:
    t.Object({
      threadId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  patchConversationsConversations202609ThreadsThreadIdConversationsConversations202609BetaThreadsThreadIdQuery:
    t.Object({ archived: t.Optional(t.Boolean({ example: null })) }),
  putConversationsConversations202609ThreadsThreadIdAssigneeConversationsConversations202609BetaThreadsThreadIdAssigneeParams:
    t.Object({
      threadId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  deleteConversationsConversations202609ThreadsThreadIdAssigneeConversationsConversations202609BetaThreadsThreadIdAssigneeParams:
    t.Object({
      threadId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getConversationsConversations202609ThreadsThreadIdMessagesConversationsConversations202609BetaThreadsThreadIdMessagesParams:
    t.Object({
      threadId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getConversationsConversations202609ThreadsThreadIdMessagesConversationsConversations202609BetaThreadsThreadIdMessagesQuery:
    t.Object({
      after: t.Optional(t.String({ example: null })),
      archived: t.Optional(t.Boolean({ example: null })),
      limit: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      ),
      property: t.Optional(t.String({ example: null })),
      sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    }),
  postConversationsConversations202609ThreadsThreadIdMessagesConversationsConversations202609BetaThreadsThreadIdMessagesParams:
    t.Object({
      threadId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getConversationsConversations202609ThreadsThreadIdMessagesMessageIdConversationsConversations202609BetaThreadsThreadIdMessagesMessageIdParams:
    t.Object({
      messageId: t.String({ example: null }),
      threadId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getConversationsConversations202609ThreadsThreadIdMessagesMessageIdConversationsConversations202609BetaThreadsThreadIdMessagesMessageIdQuery:
    t.Object({ property: t.Optional(t.String({ example: null })) }),
  getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentConversationsConversations202609BetaThreadsThreadIdMessagesMessageIdOriginalContentParams:
    t.Object({
      messageId: t.String({ example: null }),
      threadId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    }),
  getConversationsConversations202609ThreadsThreadIdMessagesMessageIdOriginalContentConversationsConversations202609BetaThreadsThreadIdMessagesMessageIdOriginalContentQuery:
    t.Object({ property: t.Optional(t.String({ example: null })) }),
} as const

export type ConversationsModel = {
  [k in keyof typeof ConversationsModel]: UnwrapSchema<(typeof ConversationsModel)[k]>
}
