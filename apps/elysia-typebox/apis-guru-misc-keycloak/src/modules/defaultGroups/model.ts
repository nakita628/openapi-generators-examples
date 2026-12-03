import { t, type UnwrapSchema } from 'elysia'
import { GroupRepresentationSchema } from '../../components/schemas'

export const DefaultGroupsModel = {
  getByRealmDefaultGroupsParams: t.Object({ realm: t.String() }),
  getByRealmDefaultGroupsResponse2XX: t.Array(GroupRepresentationSchema),
  putByRealmDefaultGroupsByGroupIdParams: t.Object({ realm: t.String(), groupId: t.String() }),
  deleteByRealmDefaultGroupsByGroupIdParams: t.Object({ realm: t.String(), groupId: t.String() }),
} as const

export type DefaultGroupsModel = {
  [k in keyof typeof DefaultGroupsModel]: UnwrapSchema<(typeof DefaultGroupsModel)[k]>
}
