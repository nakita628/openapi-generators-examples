import { t, type UnwrapSchema } from 'elysia'

export const FileVersionRetentionsModel = {
  get_file_version_retentionsQuery: t.Object({
    file_id: t.Optional(t.String()),
    file_version_id: t.Optional(t.String()),
    policy_id: t.Optional(t.String()),
    disposition_action: t.Optional(
      t.UnionEnum(['permanently_delete', 'remove_retention'], { default: undefined }),
    ),
    disposition_before: t.Optional(t.String()),
    disposition_after: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    marker: t.Optional(t.String()),
  }),
  get_file_version_retentions_idParams: t.Object({ file_version_retention_id: t.String() }),
} as const

export type FileVersionRetentionsModel = {
  [k in keyof typeof FileVersionRetentionsModel]: UnwrapSchema<
    (typeof FileVersionRetentionsModel)[k]
  >
}
