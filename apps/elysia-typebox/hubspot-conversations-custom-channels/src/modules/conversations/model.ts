import { t, type UnwrapSchema } from 'elysia'

export const ConversationsModel = {
  getConversationsCustomChannels202609ConversationsCustomChannelsV3Query: t.Object({
    after: t.Optional(t.String({ example: null })),
    defaultPageLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  getConversationsCustomChannels202609ChannelIdParams: t.Object({
    channelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  deleteConversationsCustomChannels202609ChannelIdParams: t.Object({
    channelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  patchConversationsCustomChannels202609ChannelIdParams: t.Object({
    channelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  patchConversationsCustomChannels202609ChannelIdChannelAccountStagingTokensAccountTokenParams:
    t.Object({
      accountToken: t.String({ example: null }),
      channelId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
      }),
    }),
  getConversationsCustomChannels202609ChannelIdChannelAccountsParams: t.Object({
    channelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  getConversationsCustomChannels202609ChannelIdChannelAccountsQuery: t.Object({
    after: t.Optional(t.String({ example: null })),
    archived: t.Optional(t.Boolean({ example: null })),
    defaultPageLength: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    deliveryIdentifierType: t.Optional(
      t.Array(
        t.UnionEnum(
          ['HS_EMAIL_ADDRESS', 'HS_PHONE_NUMBER', 'HS_SHORT_CODE', 'CHANNEL_SPECIFIC_OPAQUE_ID'],
          { example: null, default: undefined },
        ),
        { example: null },
      ),
    ),
    deliveryIdentifierValue: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
    ),
    sort: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
  postConversationsCustomChannels202609ChannelIdChannelAccountsParams: t.Object({
    channelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdParams: t.Object({
    channelAccountId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    channelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  getConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  patchConversationsCustomChannels202609ChannelIdChannelAccountsChannelAccountIdParams: t.Object({
    channelAccountId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    channelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  postConversationsCustomChannels202609ChannelIdMessagesParams: t.Object({
    channelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
  }),
  getConversationsCustomChannels202609ChannelIdMessagesMessageIdParams: t.Object({
    channelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
    messageId: t.String({ example: null }),
  }),
  patchConversationsCustomChannels202609ChannelIdMessagesMessageIdParams: t.Object({
    channelId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
    }),
    messageId: t.String({ example: null }),
  }),
} as const

export type ConversationsModel = {
  [k in keyof typeof ConversationsModel]: UnwrapSchema<(typeof ConversationsModel)[k]>
}
