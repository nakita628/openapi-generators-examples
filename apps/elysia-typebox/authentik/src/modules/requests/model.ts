import { t, type UnwrapSchema } from 'elysia'
import { UsedBySchema } from '../../components/schemas'

export const RequestsModel = {
  requests_grant_requests_listQuery: t.Object({
    agent_owner: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_by: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['created', 'approved', 'denied', 'revoked'], { default: undefined }),
    ),
  }),
  requests_grant_requests_retrieveParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_grant_requests_destroyParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_grant_requests_fulfill_partial_updateParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  requests_grant_requests_revoke_destroyParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_grant_requests_pending_review_listQuery: t.Object({
    agent_owner: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_by: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['created', 'approved', 'denied', 'revoked'], { default: undefined }),
    ),
  }),
  requests_rule_bindings_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    rule: t.Optional(t.String({ format: 'uuid' })),
    search: t.Optional(t.String()),
    target: t.Optional(t.String({ format: 'uuid' })),
  }),
  requests_rule_bindings_retrieveParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rule_bindings_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rule_bindings_destroyParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rule_bindings_partial_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rule_bindings_used_by_listParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rule_bindings_used_by_listResponse200: t.Array(UsedBySchema),
  requests_rule_child_bindings_listQuery: t.Object({
    binding: t.Optional(t.String({ format: 'uuid' })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    target: t.Optional(t.String({ format: 'uuid' })),
  }),
  requests_rule_child_bindings_retrieveParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rule_child_bindings_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rule_child_bindings_destroyParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rule_child_bindings_partial_updateParams: t.Object({
    uuid: t.String({ format: 'uuid' }),
  }),
  requests_rule_child_bindings_used_by_listParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rule_child_bindings_used_by_listResponse200: t.Array(UsedBySchema),
  requests_rules_listQuery: t.Object({
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    request_flow__slug: t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  requests_rules_retrieveParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rules_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rules_destroyParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rules_partial_updateParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rules_used_by_listParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  requests_rules_used_by_listResponse200: t.Array(UsedBySchema),
} as const

export type RequestsModel = {
  [k in keyof typeof RequestsModel]: UnwrapSchema<(typeof RequestsModel)[k]>
}
