import { t, type UnwrapSchema } from 'elysia'

export const ZipDownloadsModel = {
  get_zip_downloads_id_contentParams: t.Object({ zip_download_id: t.String() }),
  get_zip_downloads_id_statusParams: t.Object({ zip_download_id: t.String() }),
} as const

export type ZipDownloadsModel = {
  [k in keyof typeof ZipDownloadsModel]: UnwrapSchema<(typeof ZipDownloadsModel)[k]>
}
