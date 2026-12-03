import { t, type UnwrapSchema } from 'elysia'

export const WorkflowsModel = {
  updateWorkflowParams: t.Object({ workflow: t.String() }),
  deleteWorkflowParams: t.Object({ workflow: t.String() }),
} as const

export type WorkflowsModel = {
  [k in keyof typeof WorkflowsModel]: UnwrapSchema<(typeof WorkflowsModel)[k]>
}
