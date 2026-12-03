import { t, type UnwrapSchema } from 'elysia'
import { BlueprintFileSchema, UsedBySchema } from '../../components/schemas'

export const ManagedModel = {
  managed_blueprints_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  managed_blueprints_retrieveParams: t.Object({ instance_uuid: t.String({ format: 'uuid' }) }),
  managed_blueprints_updateParams: t.Object({ instance_uuid: t.String({ format: 'uuid' }) }),
  managed_blueprints_destroyParams: t.Object({ instance_uuid: t.String({ format: 'uuid' }) }),
  managed_blueprints_partial_updateParams: t.Object({
    instance_uuid: t.String({ format: 'uuid' }),
  }),
  managed_blueprints_apply_createParams: t.Object({ instance_uuid: t.String({ format: 'uuid' }) }),
  managed_blueprints_used_by_listParams: t.Object({ instance_uuid: t.String({ format: 'uuid' }) }),
  managed_blueprints_used_by_listResponse200: t.Array(UsedBySchema),
  managed_blueprints_available_listResponse200: t.Array(BlueprintFileSchema),
  managed_blueprints_import_createBody: t.Form(
    {
      file: t.Optional(t.File()),
      path: t.Optional(t.String({ minLength: 1 })),
      context: t.Optional(t.String()),
    },
    { description: 'Serializer to upload file' },
  ),
  managed_blueprints_validate_createBody: t.Form(
    {
      file: t.Optional(t.File()),
      path: t.Optional(t.String({ minLength: 1 })),
      context: t.Optional(t.String()),
    },
    { description: 'Serializer to upload file' },
  ),
} as const

export type ManagedModel = {
  [k in keyof typeof ManagedModel]: UnwrapSchema<(typeof ManagedModel)[k]>
}
