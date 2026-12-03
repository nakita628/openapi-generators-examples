import { t, type UnwrapSchema } from 'elysia'

export const ChatModel = {
  getChattersQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  getChannelEmotesQuery: t.Object({ broadcaster_id: t.String() }),
  getEmoteSetsQuery: t.Object({ emote_set_id: t.Array(t.String()) }),
  getChannelChatBadgesQuery: t.Object({ broadcaster_id: t.String() }),
  getChatSettingsQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.Optional(t.String()),
  }),
  updateChatSettingsQuery: t.Object({ broadcaster_id: t.String(), moderator_id: t.String() }),
  getUserEmotesQuery: t.Object({
    user_id: t.String(),
    after: t.Optional(t.String()),
    broadcaster_id: t.Optional(t.String()),
  }),
  sendChatAnnouncementQuery: t.Object({ broadcaster_id: t.String(), moderator_id: t.String() }),
  sendAShoutoutQuery: t.Object({
    from_broadcaster_id: t.String(),
    to_broadcaster_id: t.String(),
    moderator_id: t.String(),
  }),
  getPinnedChatMessageQuery: t.Object({ broadcaster_id: t.String(), moderator_id: t.String() }),
  pinChatMessageQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    message_id: t.String(),
    duration_seconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  unpinChatMessageQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    message_id: t.String(),
  }),
  updatePinnedChatMessageQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    message_id: t.String(),
    duration_seconds: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getUserChatColorQuery: t.Object({ user_id: t.Array(t.String()) }),
  updateUserChatColorQuery: t.Object({
    user_id: t.String(),
    color: t.UnionEnum(
      [
        'blue',
        'blue_violet',
        'cadet_blue',
        'chocolate',
        'coral',
        'dodger_blue',
        'firebrick',
        'golden_rod',
        'green',
        'hot_pink',
        'orange_red',
        'red',
        'sea_green',
        'spring_green',
        'yellow_green',
      ],
      { default: undefined },
    ),
  }),
} as const

export type ChatModel = { [k in keyof typeof ChatModel]: UnwrapSchema<(typeof ChatModel)[k]> }
