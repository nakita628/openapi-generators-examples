import { t, type UnwrapSchema } from 'elysia'

export const IndexesModel = {
  describe_indexParams: t.Object({ index_name: t.String() }),
  delete_indexParams: t.Object({ index_name: t.String() }),
  configure_indexParams: t.Object({ index_name: t.String() }),
  list_index_backupsParams: t.Object({ index_name: t.String() }),
  list_index_backupsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    paginationToken: t.Optional(t.String()),
  }),
  create_backupParams: t.Object({ index_name: t.String() }),
} as const

export type IndexesModel = {
  [k in keyof typeof IndexesModel]: UnwrapSchema<(typeof IndexesModel)[k]>
}
