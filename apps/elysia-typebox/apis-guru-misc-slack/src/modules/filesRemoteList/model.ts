import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const FilesRemoteListModel = {
  files_remote_listQuery: t.Object({
    token: t.Optional(t.String()),
    channel: t.Optional(t.String()),
    ts_from: t.Optional(t.Number()),
    ts_to: t.Optional(t.Number()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  files_remote_listResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  files_remote_listResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type FilesRemoteListModel = {
  [k in keyof typeof FilesRemoteListModel]: UnwrapSchema<(typeof FilesRemoteListModel)[k]>
}
