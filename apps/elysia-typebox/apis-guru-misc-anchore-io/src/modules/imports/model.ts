import { t, type UnwrapSchema } from 'elysia'

export const ImportsModel = {
  get_operationParams: t.Object({ operation_id: t.String() }),
  invalidate_operationParams: t.Object({ operation_id: t.String() }),
  list_import_dockerfilesParams: t.Object({ operation_id: t.String() }),
  import_image_dockerfileParams: t.Object({ operation_id: t.String() }),
  list_import_image_configsParams: t.Object({ operation_id: t.String() }),
  import_image_configParams: t.Object({ operation_id: t.String() }),
  import_image_configBody: t.Object({}),
  list_import_image_manifestsParams: t.Object({ operation_id: t.String() }),
  import_image_manifestParams: t.Object({ operation_id: t.String() }),
  list_import_packagesParams: t.Object({ operation_id: t.String() }),
  import_image_packagesParams: t.Object({ operation_id: t.String() }),
  list_import_parent_manifestsParams: t.Object({ operation_id: t.String() }),
  import_image_parent_manifestParams: t.Object({ operation_id: t.String() }),
} as const

export type ImportsModel = {
  [k in keyof typeof ImportsModel]: UnwrapSchema<(typeof ImportsModel)[k]>
}
