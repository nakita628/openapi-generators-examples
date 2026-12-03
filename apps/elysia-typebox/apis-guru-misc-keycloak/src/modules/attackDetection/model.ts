import { t, type UnwrapSchema } from 'elysia'

export const AttackDetectionModel = {
  deleteByRealmAttackDetectionBruteForceUsersParams: t.Object({ realm: t.String() }),
  getByRealmAttackDetectionBruteForceUsersByUserIdParams: t.Object({
    realm: t.String(),
    userId: t.String(),
  }),
  getByRealmAttackDetectionBruteForceUsersByUserIdResponse2XX: t.Object({}),
  deleteByRealmAttackDetectionBruteForceUsersByUserIdParams: t.Object({
    realm: t.String(),
    userId: t.String(),
  }),
} as const

export type AttackDetectionModel = {
  [k in keyof typeof AttackDetectionModel]: UnwrapSchema<(typeof AttackDetectionModel)[k]>
}
