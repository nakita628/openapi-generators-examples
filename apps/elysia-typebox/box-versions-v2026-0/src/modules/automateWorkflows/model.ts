import { t, type UnwrapSchema } from 'elysia'

export const AutomateWorkflowsModel = {
  getAutomateWorkflowsV20260Query: t.Object({
    folder_id: t.String(),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    marker: t.Optional(t.String()),
  }),
  getAutomateWorkflowsV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
  postAutomateWorkflowsIdStartV20260Params: t.Object({ workflow_id: t.String() }),
  postAutomateWorkflowsIdStartV20260Headers: t.Object({ 'box-version': t.Literal('2026.0') }),
} as const

export type AutomateWorkflowsModel = {
  [k in keyof typeof AutomateWorkflowsModel]: UnwrapSchema<(typeof AutomateWorkflowsModel)[k]>
}
