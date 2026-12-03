import { t, type UnwrapSchema } from 'elysia'

export const TimeLocationFeaturesModel = {
  time_location_features_listQuery: t.Object({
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
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    state: t.Optional(t.UnionEnum(['unknown', 'stopped', 'moving'], { default: undefined })),
    time__date: t.Optional(t.Date()),
    time__date_or_isnull: t.Optional(t.Date()),
    time__gt: t.Optional(t.String()),
    time__gt_or_isnull: t.Optional(t.String()),
    time__gte: t.Optional(t.String()),
    time__gte_or_isnull: t.Optional(t.String()),
    time__lt: t.Optional(t.String()),
    time__lt_or_isnull: t.Optional(t.String()),
    time__lte: t.Optional(t.String()),
    time__lte_or_isnull: t.Optional(t.String()),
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
    user: t.Optional(t.String()),
  }),
  time_location_features_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  time_location_features_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  time_location_features_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  time_location_features_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  time_location_features_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  time_location_features_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  time_location_features_destroyQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  time_location_features_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  time_location_features_partial_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type TimeLocationFeaturesModel = {
  [k in keyof typeof TimeLocationFeaturesModel]: UnwrapSchema<(typeof TimeLocationFeaturesModel)[k]>
}
