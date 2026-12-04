import { t, type UnwrapSchema } from 'elysia'
import { FolderQuotaScanSchema, QuotaScanSchema } from '../../components/schemas'

export const QuotasModel = {
  get_users_quota_scansResponse200: t.Array(QuotaScanSchema),
  start_user_quota_scanParams: t.Object({ username: t.String() }),
  user_quota_update_usageParams: t.Object({ username: t.String() }),
  user_quota_update_usageQuery: t.Object({
    mode: t.Optional(
      t.UnionEnum(['add', 'reset'], {
        example: 'reset',
        description:
          'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
        default: undefined,
      }),
    ),
  }),
  user_transfer_quota_update_usageParams: t.Object({ username: t.String() }),
  user_transfer_quota_update_usageQuery: t.Object({
    mode: t.Optional(
      t.UnionEnum(['add', 'reset'], {
        example: 'reset',
        description:
          'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
        default: undefined,
      }),
    ),
  }),
  get_folders_quota_scansResponse200: t.Array(FolderQuotaScanSchema),
  start_folder_quota_scanParams: t.Object({ name: t.String() }),
  folder_quota_update_usageParams: t.Object({ name: t.String() }),
  folder_quota_update_usageQuery: t.Object({
    mode: t.Optional(
      t.UnionEnum(['add', 'reset'], {
        example: 'reset',
        description:
          'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
        default: undefined,
      }),
    ),
  }),
} as const

export type QuotasModel = { [k in keyof typeof QuotasModel]: UnwrapSchema<(typeof QuotasModel)[k]> }
