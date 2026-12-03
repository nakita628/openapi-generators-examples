import { t, type UnwrapSchema } from 'elysia'
import { GroupSchema } from '../../components/schemas'

export const GroupsRemoveUserModel = {
  groupsRemoveUserBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Identifier for the group' }),
    userId: t.String({
      format: 'uuid',
      description: 'Identifier for the user to remove from the group',
    }),
  }),
  groupsRemoveUserResponse200: t.Object({
    data: t.Optional(t.Object({ groups: t.Optional(t.Array(GroupSchema)) })),
  }),
  groupsRemoveUserResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type GroupsRemoveUserModel = {
  [k in keyof typeof GroupsRemoveUserModel]: UnwrapSchema<(typeof GroupsRemoveUserModel)[k]>
}
