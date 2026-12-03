import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const WorkflowsStepcompletedModel = {
  workflows_stepCompletedQuery: t.Object({
    workflow_step_execute_id: t.String(),
    outputs: t.Optional(t.String()),
  }),
  workflows_stepCompletedHeaders: t.Object({ token: t.String() }),
  workflows_stepCompletedResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  workflows_stepCompletedResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type WorkflowsStepcompletedModel = {
  [k in keyof typeof WorkflowsStepcompletedModel]: UnwrapSchema<
    (typeof WorkflowsStepcompletedModel)[k]
  >
}
