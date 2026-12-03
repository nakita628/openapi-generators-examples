import { t, type UnwrapSchema } from 'elysia'
import {
  AppSchema,
  FileListSchema,
  UsedBySchema,
  VersionHistorySchema,
} from '../../components/schemas'

export const AdminModel = {
  admin_apps_listResponse200: t.Array(AppSchema),
  admin_file_listQuery: t.Object({
    manageable_only: t.Optional(t.Boolean({ default: false })),
    search: t.Optional(t.String()),
    usage: t.Optional(t.Literal('media')),
  }),
  admin_file_listResponse200: t.Array(FileListSchema),
  admin_file_createBody: t.Form(
    {
      file: t.File(),
      name: t.Optional(t.String()),
      usage: t.Optional(t.String({ minLength: 1, default: 'media' })),
    },
    { description: "Base serializer class which doesn't implement create/update methods" },
  ),
  admin_file_destroyQuery: t.Object({
    name: t.Optional(t.String()),
    usage: t.Optional(t.Literal('media')),
  }),
  admin_file_used_by_listQuery: t.Object({ name: t.Optional(t.String()) }),
  admin_file_used_by_listResponse200: t.Array(UsedBySchema),
  admin_models_listQuery: t.Object({
    filter_has_attributes: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Boolean(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  admin_models_listResponse200: t.Array(AppSchema),
  admin_version_history_listQuery: t.Object({
    build: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    search: t.Optional(t.String()),
    version: t.Optional(t.String()),
  }),
  admin_version_history_listResponse200: t.Array(VersionHistorySchema),
  admin_version_history_retrieveParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
