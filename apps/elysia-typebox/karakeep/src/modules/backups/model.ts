import { t, type UnwrapSchema } from 'elysia'

export const BackupsModel = {
  listBackupsResponse200: t.Object({
    backups: t.Array(
      t.Object({
        id: t.String(),
        userId: t.String(),
        assetId: t.Union([t.String(), t.Null()]),
        createdAt: t.Date(),
        size: t.Number(),
        bookmarkCount: t.Number(),
        status: t.UnionEnum(['pending', 'success', 'failure'], { default: undefined }),
        errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
      }),
    ),
  }),
  createBackupResponse201: t.Object({
    id: t.String(),
    userId: t.String(),
    assetId: t.Union([t.String(), t.Null()]),
    createdAt: t.Date(),
    size: t.Number(),
    bookmarkCount: t.Number(),
    status: t.UnionEnum(['pending', 'success', 'failure'], { default: undefined }),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  getBackupParams: t.Object({
    backupId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the backup.',
    }),
  }),
  getBackupResponse200: t.Object({
    id: t.String(),
    userId: t.String(),
    assetId: t.Union([t.String(), t.Null()]),
    createdAt: t.Date(),
    size: t.Number(),
    bookmarkCount: t.Number(),
    status: t.UnionEnum(['pending', 'success', 'failure'], { default: undefined }),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  deleteBackupParams: t.Object({
    backupId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the backup.',
    }),
  }),
  downloadBackupParams: t.Object({
    backupId: t.String({
      example: 'ieidlxygmwj87oxz5hxttoc8',
      description: 'The unique identifier of the backup.',
    }),
  }),
} as const

export type BackupsModel = {
  [k in keyof typeof BackupsModel]: UnwrapSchema<(typeof BackupsModel)[k]>
}
