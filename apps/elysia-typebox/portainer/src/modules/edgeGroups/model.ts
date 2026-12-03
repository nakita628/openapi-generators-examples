import { t, type UnwrapSchema } from 'elysia'
import { EdgegroupsDecoratedEdgeGroupSchema } from '../../components/schemas'

export const EdgeGroupsModel = {
  EdgeGroupListResponse200: t.Array(EdgegroupsDecoratedEdgeGroupSchema),
  EdgeGroupInspectParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeGroupUpdateParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  EdgeGroupDeleteParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type EdgeGroupsModel = {
  [k in keyof typeof EdgeGroupsModel]: UnwrapSchema<(typeof EdgeGroupsModel)[k]>
}
