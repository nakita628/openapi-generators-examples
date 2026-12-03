import { t, type UnwrapSchema } from 'elysia'

export const ChannelPointsModel = {
  getCustomRewardQuery: t.Object({
    broadcaster_id: t.String(),
    id: t.Optional(t.Array(t.String())),
    only_manageable_rewards: t.Optional(t.Boolean()),
  }),
  createCustomRewardsQuery: t.Object({ broadcaster_id: t.String() }),
  deleteCustomRewardQuery: t.Object({ broadcaster_id: t.String(), id: t.String() }),
  updateCustomRewardQuery: t.Object({ broadcaster_id: t.String(), id: t.String() }),
  getCustomRewardRedemptionQuery: t.Object({
    broadcaster_id: t.String(),
    reward_id: t.String(),
    status: t.Optional(
      t.UnionEnum(['CANCELED', 'FULFILLED', 'UNFULFILLED'], { default: undefined }),
    ),
    id: t.Optional(t.Array(t.String())),
    sort: t.Optional(t.UnionEnum(['OLDEST', 'NEWEST'], { default: undefined })),
    after: t.Optional(t.String()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  updateRedemptionStatusQuery: t.Object({
    id: t.Array(t.String()),
    broadcaster_id: t.String(),
    reward_id: t.String(),
  }),
} as const

export type ChannelPointsModel = {
  [k in keyof typeof ChannelPointsModel]: UnwrapSchema<(typeof ChannelPointsModel)[k]>
}
