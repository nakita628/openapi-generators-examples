import { t, type UnwrapSchema } from 'elysia'
import { ScoreDetailsSchema } from '../../components/schemas'

export const UsersModel = {
  getUserParams: t.Object({ user: t.String() }),
  gerUserLikesParams: t.Object({ user: t.String() }),
  gerUserLikesQuery: t.Object({ ids: t.Optional(t.Boolean()) }),
  gerUserLikesResponse200: t.Array(ScoreDetailsSchema),
  getUserScoresParams: t.Object({ user: t.String() }),
  getUserScoresQuery: t.Object({ parent: t.Optional(t.String()) }),
  getUserScoresResponse200: t.Array(ScoreDetailsSchema),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
