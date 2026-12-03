import { t, type UnwrapSchema } from 'elysia'

export const FileUploadsModel = {
  file_uploads_listQuery: t.Object({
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
    created_by: t.Optional(t.String({ format: 'uuid' })),
    created_by__in: t.Optional(t.String()),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filename: t.Optional(t.String()),
    filename__icontains: t.Optional(t.String()),
    filename__iexact: t.Optional(t.String()),
    filename__iregex: t.Optional(t.String()),
    filename__istartswith: t.Optional(t.String()),
    filename__search: t.Optional(t.String()),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    ordering: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    source: t.Optional(t.UnionEnum(['web', 'mobile', 'integration'], { default: undefined })),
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
  file_uploads_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  file_uploads_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  file_uploads_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type FileUploadsModel = {
  [k in keyof typeof FileUploadsModel]: UnwrapSchema<(typeof FileUploadsModel)[k]>
}
