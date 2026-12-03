import { t, type UnwrapSchema } from 'elysia'

export const MetafieldsModel = {
  metafields_listQuery: t.Object({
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
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    is_editable: t.Optional(t.String()),
    is_editable_assignee: t.Optional(t.String()),
    is_persistent: t.Optional(t.String()),
    is_required: t.Optional(t.String()),
    is_searchable: t.Optional(t.String()),
    key: t.Optional(t.String()),
    label: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    show_in_detail_view: t.Optional(t.String()),
    show_in_list_view: t.Optional(t.String()),
    show_in_mobile_app: t.Optional(t.String()),
    show_in_pod: t.Optional(t.String()),
    show_when_task_type_assignment: t.Optional(t.String()),
    show_when_task_type_drop_off: t.Optional(t.String()),
    show_when_task_type_pick_up: t.Optional(t.String()),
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
    value_type: t.Optional(
      t.UnionEnum(['string', 'integer', 'decimal', 'choice'], { default: undefined }),
    ),
  }),
  metafields_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  metafields_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  metafields_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  metafields_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  metafields_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  metafields_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  metafields_destroyQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  metafields_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  metafields_partial_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type MetafieldsModel = {
  [k in keyof typeof MetafieldsModel]: UnwrapSchema<(typeof MetafieldsModel)[k]>
}
