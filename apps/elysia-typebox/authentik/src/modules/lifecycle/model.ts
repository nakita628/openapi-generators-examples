import { t, type UnwrapSchema } from 'elysia'
import { LifecycleIterationSchema, UsedBySchema } from '../../components/schemas'

export const LifecycleModel = {
  lifecycle_iterations_list_latestParams: t.Object({
    content_type: t.String({ pattern: '^[^/]+$' }),
    object_id: t.String({ pattern: '^[^/]+$' }),
  }),
  lifecycle_iterations_list_latestQuery: t.Object({
    ordering: t.Optional(t.String()),
    search: t.Optional(t.String()),
    user_is_reviewer: t.Optional(t.Boolean()),
  }),
  lifecycle_iterations_list_latestResponse200: t.Array(LifecycleIterationSchema),
  lifecycle_iterations_list_openQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    user_is_reviewer: t.Optional(t.Boolean()),
  }),
  lifecycle_rules_listQuery: t.Object({
    content_type__model: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  lifecycle_rules_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  lifecycle_rules_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  lifecycle_rules_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  lifecycle_rules_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  lifecycle_user_expiration_rules_listQuery: t.Object({
    action: t.Optional(t.UnionEnum(['deactivate', 'delete'], { default: undefined })),
    enabled: t.Optional(t.Boolean()),
    group: t.Optional(t.String({ format: 'uuid' })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    search: t.Optional(t.String()),
  }),
  lifecycle_user_expiration_rules_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  lifecycle_user_expiration_rules_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  lifecycle_user_expiration_rules_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  lifecycle_user_expiration_rules_partial_updateParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  lifecycle_user_expiration_rules_preview_retrieveParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  lifecycle_user_expiration_rules_preview_createParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  lifecycle_user_expiration_rules_used_by_listParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  lifecycle_user_expiration_rules_used_by_listResponse200: t.Array(UsedBySchema),
  lifecycle_user_offboarding_listQuery: t.Object({
    action: t.Optional(t.UnionEnum(['deactivate', 'delete'], { default: undefined })),
    generated: t.Optional(t.Boolean()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rule: t.Optional(t.String({ format: 'uuid' })),
    rule__isnull: t.Optional(t.Boolean()),
    search: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['pending', 'completed', 'failed', 'canceled'], { default: undefined }),
    ),
    user__uuid: t.Optional(t.String({ format: 'uuid' })),
  }),
  lifecycle_user_offboarding_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  lifecycle_user_offboarding_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type LifecycleModel = {
  [k in keyof typeof LifecycleModel]: UnwrapSchema<(typeof LifecycleModel)[k]>
}
