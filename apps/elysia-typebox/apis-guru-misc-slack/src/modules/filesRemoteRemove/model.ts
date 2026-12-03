import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const FilesRemoteRemoveModel = {
  files_remote_removeBody: t.Object({
    external_id: t.Optional(t.String({ description: 'Creator defined GUID for the file.' })),
    file: t.Optional(t.String({ description: 'Specify a file by providing its ID.' })),
    token: t.Optional(
      t.String({ description: 'Authentication token. Requires scope: `remote_files:write`' }),
    ),
  }),
  files_remote_removeResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  files_remote_removeResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type FilesRemoteRemoveModel = {
  [k in keyof typeof FilesRemoteRemoveModel]: UnwrapSchema<(typeof FilesRemoteRemoveModel)[k]>
}
