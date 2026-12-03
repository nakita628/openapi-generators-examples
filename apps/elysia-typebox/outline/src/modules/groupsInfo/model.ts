import { t, type UnwrapSchema } from 'elysia'
import { GroupSchema, PolicySchema } from '../../components/schemas'

export const GroupsInfoModel = {
  groupsInfoBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the group.' }),
  }),
  groupsInfoResponse200: t.Object({
    data: t.Optional(GroupSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  groupsInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type GroupsInfoModel = {
  [k in keyof typeof GroupsInfoModel]: UnwrapSchema<(typeof GroupsInfoModel)[k]>
}
