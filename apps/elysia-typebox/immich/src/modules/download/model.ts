import { t, type UnwrapSchema } from 'elysia'

export const DownloadModel = {
  downloadArchiveQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  getDownloadInfoQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
} as const

export type DownloadModel = {
  [k in keyof typeof DownloadModel]: UnwrapSchema<(typeof DownloadModel)[k]>
}
