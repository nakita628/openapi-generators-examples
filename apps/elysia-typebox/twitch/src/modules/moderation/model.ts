import { t, type UnwrapSchema } from 'elysia'

export const ModerationModel = {
  checkAutomodStatusQuery: t.Object({ broadcaster_id: t.String() }),
  getAutomodSettingsQuery: t.Object({ broadcaster_id: t.String(), moderator_id: t.String() }),
  updateAutomodSettingsQuery: t.Object({ broadcaster_id: t.String(), moderator_id: t.String() }),
  getBannedUsersQuery: t.Object({
    broadcaster_id: t.String(),
    user_id: t.Optional(t.Array(t.String())),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  banUserQuery: t.Object({ broadcaster_id: t.String(), moderator_id: t.String() }),
  unbanUserQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    user_id: t.String(),
  }),
  getUnbanRequestsQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    status: t.String(),
    user_id: t.Optional(t.String()),
    after: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  resolveUnbanRequestsQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    unban_request_id: t.String(),
    status: t.String(),
    resolution_text: t.Optional(t.String()),
  }),
  getBlockedTermsQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  addBlockedTermQuery: t.Object({ broadcaster_id: t.String(), moderator_id: t.String() }),
  removeBlockedTermQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    id: t.String(),
  }),
  deleteChatMessagesQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    message_id: t.Optional(t.String()),
  }),
  getModeratedChannelsQuery: t.Object({
    user_id: t.String(),
    after: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getModeratorsQuery: t.Object({
    broadcaster_id: t.String(),
    user_id: t.Optional(t.Array(t.String())),
    first: t.Optional(t.String()),
    after: t.Optional(t.String()),
  }),
  addChannelModeratorQuery: t.Object({ broadcaster_id: t.String(), user_id: t.String() }),
  removeChannelModeratorQuery: t.Object({ broadcaster_id: t.String(), user_id: t.String() }),
  getShieldModeStatusQuery: t.Object({ broadcaster_id: t.String(), moderator_id: t.String() }),
  updateShieldModeStatusQuery: t.Object({ broadcaster_id: t.String(), moderator_id: t.String() }),
  warnChatUserQuery: t.Object({ broadcaster_id: t.String(), moderator_id: t.String() }),
  addSuspiciousStatusToChatUserQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
  }),
  removeSuspiciousStatusFromChatUserQuery: t.Object({
    broadcaster_id: t.String(),
    moderator_id: t.String(),
    user_id: t.String(),
  }),
} as const

export type ModerationModel = {
  [k in keyof typeof ModerationModel]: UnwrapSchema<(typeof ModerationModel)[k]>
}
