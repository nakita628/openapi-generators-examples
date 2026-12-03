import { t, type UnwrapSchema } from 'elysia'
import { FlowWithCursorSchema } from '../../components/schemas'

export const FlowsModel = {
  listFlowsQuery: t.Object({
    ownerId: t.Optional(t.Array(t.String())),
    flowSlug: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listFlowsResponse200: t.Array(FlowWithCursorSchema),
  getFlowParams: t.Object({ flowId: t.String() }),
  getFlowResponse200: t.Object({
    id: t.String({ example: 'flw-d0hp8fs9c44c73a6f1qg' }),
    name: t.String(),
    createdAt: t.Date(),
    workflowId: t.Optional(t.String()),
    workflowVersionId: t.Optional(t.String()),
  }),
} as const

export type FlowsModel = { [k in keyof typeof FlowsModel]: UnwrapSchema<(typeof FlowsModel)[k]> }
