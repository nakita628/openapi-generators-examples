import { t, type UnwrapSchema } from 'elysia'

export const SocialModel = {
  SocialIssueFriendRequestParams: t.Object({ membershipId: t.String() }),
  SocialRemoveFriendParams: t.Object({ membershipId: t.String() }),
  SocialAcceptFriendRequestParams: t.Object({ membershipId: t.String() }),
  SocialDeclineFriendRequestParams: t.Object({ membershipId: t.String() }),
  SocialRemoveFriendRequestParams: t.Object({ membershipId: t.String() }),
  SocialGetPlatformFriendListParams: t.Object({
    friendPlatform: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    page: t.String(),
  }),
} as const

export type SocialModel = { [k in keyof typeof SocialModel]: UnwrapSchema<(typeof SocialModel)[k]> }
