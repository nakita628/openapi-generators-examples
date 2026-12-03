import { t, type UnwrapSchema } from 'elysia'

export const ChannelsModel = {
  getAdScheduleQuery: t.Object({ broadcaster_id: t.String() }),
  snoozeNextAdQuery: t.Object({ broadcaster_id: t.String() }),
  getChannelInformationQuery: t.Object({ broadcaster_id: t.Array(t.String()) }),
  modifyChannelInformationQuery: t.Object({ broadcaster_id: t.String() }),
  getChannelEditorsQuery: t.Object({ broadcaster_id: t.String() }),
  getFollowedChannelsQuery: t.Object({
    user_id: t.String(),
    broadcaster_id: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  getChannelFollowersQuery: t.Object({
    user_id: t.Optional(t.String()),
    broadcaster_id: t.String(),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  getVipsQuery: t.Object({
    user_id: t.Optional(t.Array(t.String())),
    broadcaster_id: t.String(),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  addChannelVipQuery: t.Object({ user_id: t.String(), broadcaster_id: t.String() }),
  removeChannelVipQuery: t.Object({ user_id: t.String(), broadcaster_id: t.String() }),
} as const

export type ChannelsModel = {
  [k in keyof typeof ChannelsModel]: UnwrapSchema<(typeof ChannelsModel)[k]>
}
