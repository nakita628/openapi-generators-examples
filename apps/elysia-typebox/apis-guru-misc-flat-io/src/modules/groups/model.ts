import { t, type UnwrapSchema } from 'elysia'
import { ScoreDetailsSchema, UserPublicSchema } from '../../components/schemas'

export const GroupsModel = {
  getGroupDetailsParams: t.Object({ group: t.String() }),
  getGroupScoresParams: t.Object({ group: t.String() }),
  getGroupScoresQuery: t.Object({ parent: t.Optional(t.String()) }),
  getGroupScoresResponse200: t.Array(ScoreDetailsSchema),
  listGroupUsersParams: t.Object({ group: t.String() }),
  listGroupUsersQuery: t.Object({
    source: t.Optional(
      t.UnionEnum(['googleClassroom', 'microsoftGraph', 'clever'], { default: undefined }),
    ),
  }),
  listGroupUsersResponse200: t.Array(UserPublicSchema),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
