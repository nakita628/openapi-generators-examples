import { t, type UnwrapSchema } from 'elysia'

export const UserModel = {
  GetUserStorePurchasesQuery: t.Object({ identity_cookie: t.Number({ format: 'double' }) }),
  GetUserStoreRecommendationsQuery: t.Object({ identity_cookie: t.Number({ format: 'double' }) }),
  GetUserWatchingQuery: t.Object({ identity_cookie: t.Number({ format: 'double' }) }),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
