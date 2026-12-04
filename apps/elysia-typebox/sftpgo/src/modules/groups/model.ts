import { t, type UnwrapSchema } from 'elysia'
import { GroupSchema } from '../../components/schemas'

export const GroupsModel = {
  get_groupsQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'ASC', default: undefined })),
  }),
  get_groupsResponse200: t.Array(GroupSchema),
  add_groupQuery: t.Object({
    confidential_data: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_group_by_nameParams: t.Object({ name: t.String() }),
  get_group_by_nameQuery: t.Object({
    confidential_data: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  update_groupParams: t.Object({ name: t.String() }),
  delete_groupParams: t.Object({ name: t.String() }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
