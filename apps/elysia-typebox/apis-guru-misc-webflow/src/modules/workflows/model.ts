import { t, type UnwrapSchema } from 'elysia'

export const WorkflowsModel = {
  getWorkflowsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postWorkflowsHeaders: t.Object({ 'content-type': t.String() }),
  getWorkflowsByWorkflowIdParams: t.Object({ workflowId: t.String() }),
  deleteWorkflowsByWorkflowIdParams: t.Object({ workflowId: t.String() }),
  optionsWorkflowsByWorkflowIdParams: t.Object({ workflowId: t.String() }),
  patchWorkflowsByWorkflowIdParams: t.Object({ workflowId: t.String() }),
  patchWorkflowsByWorkflowIdHeaders: t.Object({ 'content-type': t.String() }),
  getWorkflowsByWorkflowIdExecutionsParams: t.Object({ workflowId: t.String() }),
  getWorkflowsByWorkflowIdExecutionsQuery: t.Object({
    fromStartTime: t.Optional(t.String()),
    toStartTime: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
    order: t.Optional(t.String()),
    status: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
    sortBy: t.Optional(t.String()),
  }),
  postWorkflowsByWorkflowIdExecutionsParams: t.Object({ workflowId: t.String() }),
  postWorkflowsByWorkflowIdExecutionsHeaders: t.Object({ 'content-type': t.String() }),
  optionsWorkflowsByWorkflowIdExecutionsParams: t.Object({ workflowId: t.String() }),
  getWorkflowsByWorkflowIdExecutionsByExecutionIdParams: t.Object({
    executionId: t.String(),
    workflowId: t.String(),
  }),
  deleteWorkflowsByWorkflowIdExecutionsByExecutionIdParams: t.Object({
    executionId: t.String(),
    workflowId: t.String(),
  }),
  optionsWorkflowsByWorkflowIdExecutionsByExecutionIdParams: t.Object({
    executionId: t.String(),
    workflowId: t.String(),
  }),
  patchWorkflowsByWorkflowIdExecutionsByExecutionIdParams: t.Object({
    executionId: t.String(),
    workflowId: t.String(),
  }),
  patchWorkflowsByWorkflowIdExecutionsByExecutionIdHeaders: t.Object({
    'content-type': t.String(),
  }),
} as const

export type WorkflowsModel = {
  [k in keyof typeof WorkflowsModel]: UnwrapSchema<(typeof WorkflowsModel)[k]>
}
