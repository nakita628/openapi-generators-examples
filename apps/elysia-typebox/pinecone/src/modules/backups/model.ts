import { t, type UnwrapSchema } from 'elysia'

export const BackupsModel = {
  list_project_backupsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 10 })),
    paginationToken: t.Optional(t.String()),
  }),
  describe_backupParams: t.Object({ backup_id: t.String() }),
  delete_backupParams: t.Object({ backup_id: t.String() }),
  create_index_from_backup_operationParams: t.Object({ backup_id: t.String() }),
} as const

export type BackupsModel = {
  [k in keyof typeof BackupsModel]: UnwrapSchema<(typeof BackupsModel)[k]>
}
