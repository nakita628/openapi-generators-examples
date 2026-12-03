import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const FilesRemoteInfoModel = {
  files_remote_infoQuery: t.Object({
    token: t.Optional(t.String()),
    file: t.Optional(t.String()),
    external_id: t.Optional(t.String()),
  }),
  files_remote_infoResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  files_remote_infoResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type FilesRemoteInfoModel = {
  [k in keyof typeof FilesRemoteInfoModel]: UnwrapSchema<(typeof FilesRemoteInfoModel)[k]>
}
