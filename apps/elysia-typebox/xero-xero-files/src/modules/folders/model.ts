import { t, type UnwrapSchema } from 'elysia'
import { FolderSchema } from '../../components/schemas'

export const FoldersModel = {
  getFoldersQuery: t.Object({
    sort: t.Optional(
      t.UnionEnum(['Name', 'Size', 'CreatedDateUTC'], {
        example: 'CreatedDateUTC DESC',
        default: undefined,
      }),
    ),
  }),
  getFoldersHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  getFoldersResponse200: t.Array(FolderSchema),
  createFolderHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  getFolderParams: t.Object({
    FolderId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  getFolderHeaders: t.Object({ 'xero-tenant-id': t.String() }),
  updateFolderParams: t.Object({
    FolderId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  updateFolderHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
  deleteFolderParams: t.Object({
    FolderId: t.String({ format: 'uuid', example: '4ff1e5cc-9835-40d5-bb18-09fdb118db9c' }),
  }),
  deleteFolderHeaders: t.Object({ 'xero-tenant-id': t.String() }),
} as const

export type FoldersModel = {
  [k in keyof typeof FoldersModel]: UnwrapSchema<(typeof FoldersModel)[k]>
}
