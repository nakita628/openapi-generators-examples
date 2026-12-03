import { t, type UnwrapSchema } from 'elysia'

export const GroupsBatchdeleteModel = {
  batchDelete_groupsBody: t.Array(t.Object({ item: t.String({ description: 'group name' }) }), {
    example: [{ item: 'test1' }, { item: 'test2' }],
  }),
  batchDelete_groupsResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  batchDelete_groupsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  batchDelete_groupsResponse404: t.Unknown(),
} as const

export type GroupsBatchdeleteModel = {
  [k in keyof typeof GroupsBatchdeleteModel]: UnwrapSchema<(typeof GroupsBatchdeleteModel)[k]>
}
