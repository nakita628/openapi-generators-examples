import { t, type UnwrapSchema } from 'elysia'

export const TaskImportMappingModel = {
  task_import_mapping_listQuery: t.Object({
    account: t.Optional(t.String()),
    created_at__date: t.Optional(t.Date()),
    created_at__date_or_isnull: t.Optional(t.Date()),
    created_at__gt: t.Optional(t.String()),
    created_at__gt_or_isnull: t.Optional(t.String()),
    created_at__gte: t.Optional(t.String()),
    created_at__gte_or_isnull: t.Optional(t.String()),
    created_at__lt: t.Optional(t.String()),
    created_at__lt_or_isnull: t.Optional(t.String()),
    created_at__lte: t.Optional(t.String()),
    created_at__lte_or_isnull: t.Optional(t.String()),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    field_names__contained_by: t.Optional(t.String()),
    field_names__contains: t.Optional(t.String()),
    field_names__isnull: t.Optional(t.Boolean()),
    field_names__overlap: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    ordering: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    updated_at__date: t.Optional(t.Date()),
    updated_at__date_or_isnull: t.Optional(t.Date()),
    updated_at__gt: t.Optional(t.String()),
    updated_at__gt_or_isnull: t.Optional(t.String()),
    updated_at__gte: t.Optional(t.String()),
    updated_at__gte_or_isnull: t.Optional(t.String()),
    updated_at__lt: t.Optional(t.String()),
    updated_at__lt_or_isnull: t.Optional(t.String()),
    updated_at__lte: t.Optional(t.String()),
    updated_at__lte_or_isnull: t.Optional(t.String()),
  }),
  task_import_mapping_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  task_import_mapping_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  task_import_mapping_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type TaskImportMappingModel = {
  [k in keyof typeof TaskImportMappingModel]: UnwrapSchema<(typeof TaskImportMappingModel)[k]>
}
