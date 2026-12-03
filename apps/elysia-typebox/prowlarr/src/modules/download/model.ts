import { t, type UnwrapSchema } from 'elysia'

export const DownloadModel = {
  getByPathDownloadParams: t.Object({
    path: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getByPathDownloadQuery: t.Object({ link: t.Optional(t.String()), file: t.Optional(t.String()) }),
} as const

export type DownloadModel = {
  [k in keyof typeof DownloadModel]: UnwrapSchema<(typeof DownloadModel)[k]>
}
