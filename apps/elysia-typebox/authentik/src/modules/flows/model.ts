import { t, type UnwrapSchema } from 'elysia'
import { UsedBySchema } from '../../components/schemas'

export const FlowsModel = {
  flows_bindings_listQuery: t.Object({
    evaluate_on_plan: t.Optional(t.Boolean()),
    fsb_uuid: t.Optional(t.String({ format: 'uuid' })),
    invalid_response_action: t.Optional(
      t.UnionEnum(['retry', 'restart', 'restart_with_context'], { default: undefined }),
    ),
    order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pbm_uuid: t.Optional(t.String({ format: 'uuid' })),
    policies: t.Optional(t.Array(t.String({ format: 'uuid' }))),
    policy_engine_mode: t.Optional(t.UnionEnum(['all', 'any'], { default: undefined })),
    re_evaluate_policies: t.Optional(t.Boolean()),
    search: t.Optional(t.String()),
    stage: t.Optional(t.String({ format: 'uuid' })),
    target: t.Optional(t.String({ format: 'uuid' })),
  }),
  flows_bindings_retrieveParams: t.Object({ fsb_uuid: t.String({ format: 'uuid' }) }),
  flows_bindings_updateParams: t.Object({ fsb_uuid: t.String({ format: 'uuid' }) }),
  flows_bindings_destroyParams: t.Object({ fsb_uuid: t.String({ format: 'uuid' }) }),
  flows_bindings_partial_updateParams: t.Object({ fsb_uuid: t.String({ format: 'uuid' }) }),
  flows_bindings_used_by_listParams: t.Object({ fsb_uuid: t.String({ format: 'uuid' }) }),
  flows_bindings_used_by_listResponse200: t.Array(UsedBySchema),
  flows_executor_getParams: t.Object({ flow_slug: t.String() }),
  flows_executor_getQuery: t.Object({ query: t.String() }),
  flows_executor_solveParams: t.Object({ flow_slug: t.String() }),
  flows_executor_solveQuery: t.Object({ query: t.String() }),
  flows_inspector_getParams: t.Object({ flow_slug: t.String() }),
  flows_instances_listQuery: t.Object({
    denied_action: t.Optional(
      t.UnionEnum(['message_continue', 'message', 'continue'], { default: undefined }),
    ),
    designation: t.Optional(
      t.UnionEnum(
        [
          'authentication',
          'authorization',
          'invalidation',
          'enrollment',
          'unenrollment',
          'recovery',
          'stage_configuration',
        ],
        { default: undefined },
      ),
    ),
    flow_uuid: t.Optional(t.String({ format: 'uuid' })),
    name: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    slug: t.Optional(t.String()),
  }),
  flows_instances_retrieveParams: t.Object({
    slug: t.String({ description: 'Visible in the URL.' }),
  }),
  flows_instances_updateParams: t.Object({
    slug: t.String({ description: 'Visible in the URL.' }),
  }),
  flows_instances_destroyParams: t.Object({
    slug: t.String({ description: 'Visible in the URL.' }),
  }),
  flows_instances_partial_updateParams: t.Object({
    slug: t.String({ description: 'Visible in the URL.' }),
  }),
  flows_instances_diagram_retrieveParams: t.Object({
    slug: t.String({ description: 'Visible in the URL.' }),
  }),
  flows_instances_execute_retrieveParams: t.Object({
    slug: t.String({ description: 'Visible in the URL.' }),
  }),
  flows_instances_export_retrieveParams: t.Object({
    slug: t.String({ description: 'Visible in the URL.' }),
  }),
  flows_instances_export_retrieveResponse200: t.File(),
  flows_instances_used_by_listParams: t.Object({
    slug: t.String({ description: 'Visible in the URL.' }),
  }),
  flows_instances_used_by_listResponse200: t.Array(UsedBySchema),
} as const

export type FlowsModel = { [k in keyof typeof FlowsModel]: UnwrapSchema<(typeof FlowsModel)[k]> }
