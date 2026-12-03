import { t, type UnwrapSchema } from 'elysia'
import { WorkflowVersionWithCursorSchema } from '../../components/schemas'

export const WorkflowversionsModel = {
  listWorkflowVersionsQuery: t.Object({
    ownerId: t.Optional(t.Array(t.String())),
    workflowID: t.Optional(t.Array(t.String())),
    workflowVersionId: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listWorkflowVersionsResponse200: t.Array(WorkflowVersionWithCursorSchema),
  createWorkflowVersionBody: t.Object({ workflowId: t.String(), commit: t.Optional(t.String()) }),
  getWorkflowVersionParams: t.Object({ workflowVersionId: t.String() }),
  getWorkflowVersionResponse200: t.Object({
    id: t.String(),
    workflowId: t.String(),
    name: t.String(),
    createdAt: t.Date(),
    status: t.UnionEnum(
      ['created', 'building', 'registering', 'build_failed', 'registration_failed', 'ready'],
      { default: undefined },
    ),
  }),
} as const

export type WorkflowversionsModel = {
  [k in keyof typeof WorkflowversionsModel]: UnwrapSchema<(typeof WorkflowversionsModel)[k]>
}
