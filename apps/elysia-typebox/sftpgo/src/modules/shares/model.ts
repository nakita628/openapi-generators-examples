import { t, type UnwrapSchema } from 'elysia'
import { DirEntrySchema } from '../../components/schemas'

export const SharesModel = {
  get_shareParams: t.Object({ id: t.String() }),
  get_shareQuery: t.Object({ compress: t.Optional(t.Boolean({ default: true })) }),
  upload_to_shareParams: t.Object({ id: t.String() }),
  upload_to_shareBody: t.Form({ filenames: t.Optional(t.Files({ minItems: 1 })) }),
  download_share_fileParams: t.Object({ id: t.String() }),
  download_share_fileQuery: t.Object({ path: t.String() }),
  get_share_dir_contentsParams: t.Object({ id: t.String() }),
  get_share_dir_contentsQuery: t.Object({ path: t.Optional(t.String()) }),
  get_share_dir_contentsResponse200: t.Array(DirEntrySchema),
  upload_single_to_shareParams: t.Object({ id: t.String(), fileName: t.String() }),
  upload_single_to_shareHeaders: t.Object({
    'x-sftpgo-mtime': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type SharesModel = { [k in keyof typeof SharesModel]: UnwrapSchema<(typeof SharesModel)[k]> }
