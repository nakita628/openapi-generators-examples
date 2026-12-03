import { t, type UnwrapSchema } from 'elysia'

export const FilesModel = {
  files_detailParams: t.Object({ file_id: t.String() }),
  files_patchParams: t.Object({ file_id: t.String() }),
  files_patchBody: t.Object(
    {},
    {
      example: {
        data: { attributes: { name: 'new file name.jpg' }, id: '{file_id}', type: 'files' },
      },
    },
  ),
  files_versionsParams: t.Object({ file_id: t.String() }),
  files_version_detailParams: t.Object({ file_id: t.String(), version_id: t.String() }),
} as const

export type FilesModel = { [k in keyof typeof FilesModel]: UnwrapSchema<(typeof FilesModel)[k]> }
