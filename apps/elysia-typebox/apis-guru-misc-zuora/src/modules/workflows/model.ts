import { t, type UnwrapSchema } from 'elysia'

export const WorkflowsModel = {
  GET_WorkflowsQuery: t.Object({
    callout_trigger: t.Optional(t.Boolean()),
    interval: t.Optional(t.String()),
    name: t.Optional(t.String()),
    ondemand_trigger: t.Optional(t.Boolean()),
    scheduled_trigger: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    page_length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
  }),
  GET_WorkflowsHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_WorkflowImportHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_WorkflowsUsagesQuery: t.Object({
    startDate: t.Date(),
    endDate: t.Date(),
    metrics: t.String(),
  }),
  GET_WorkflowsUsagesHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_WorkflowsTasksQuery: t.Object({
    id: t.Optional(t.String()),
    name: t.Optional(t.String()),
    instance: t.Optional(t.Boolean()),
    action_type: t.Optional(t.String()),
    object: t.Optional(t.String()),
    object_id: t.Optional(t.String()),
    call_type: t.Optional(t.String()),
    workflow_id: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: 1 })),
    page_length: t.Optional(t.Integer({ maximum: 9007199254740991, default: 20 })),
  }),
  GET_WorkflowsTasksHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  PUT_WorkflowsTasksUpdateHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_WorkflowsTaskParams: t.Object({ task_id: t.String() }),
  GET_WorkflowsTaskHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_WorkflowsTaskRerunParams: t.Object({ task_id: t.String() }),
  POST_WorkflowsTaskRerunHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_WorkflowParams: t.Object({ workflow_id: t.String() }),
  GET_WorkflowHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  DELETE_WorkflowParams: t.Object({ workflow_id: t.String() }),
  DELETE_WorkflowHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  PATCH_UpdateWorkflowParams: t.Object({ workflow_id: t.String() }),
  PATCH_UpdateWorkflowHeaders: t.Object({
    'zuora-entity-ids': t.Optional(t.String()),
    authorization: t.String(),
  }),
  GET_WorkflowExportParams: t.Object({ workflow_id: t.Integer({ maximum: 9007199254740991 }) }),
  GET_WorkflowExportHeaders: t.Object({
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_Run_WorkflowParams: t.Object({ workflow_id: t.Integer({ maximum: 9007199254740991 }) }),
  POST_Run_WorkflowHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
} as const

export type WorkflowsModel = {
  [k in keyof typeof WorkflowsModel]: UnwrapSchema<(typeof WorkflowsModel)[k]>
}
