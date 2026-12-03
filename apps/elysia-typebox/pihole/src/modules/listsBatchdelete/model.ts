import { t, type UnwrapSchema } from 'elysia'

export const ListsBatchdeleteModel = {
  batchDelete_listsBody: t.Array(
    t.Object({
      item: t.Optional(t.String({ description: 'group name' })),
      type: t.Optional(
        t.UnionEnum(['allow', 'block'], { description: 'Type of list', default: undefined }),
      ),
    }),
    {
      example: [
        { item: 'https://hosts-file.net/ad_servers.txt', type: 'block' },
        { item: 'https://hosts-file.net/ad_servers2.txt', type: 'block' },
      ],
    },
  ),
  batchDelete_listsResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  batchDelete_listsResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  batchDelete_listsResponse404: t.Unknown(),
} as const

export type ListsBatchdeleteModel = {
  [k in keyof typeof ListsBatchdeleteModel]: UnwrapSchema<(typeof ListsBatchdeleteModel)[k]>
}
