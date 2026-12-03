import { t, type UnwrapSchema } from 'elysia'
import { GroupSchema } from '../../components/schemas'

export const GroupsModel = {
  getGroupsQuery: t.Object({
    all: t.Optional(t.Boolean()),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getGroupsResponse200: t.Array(GroupSchema),
  putGroupsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteGroupsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
