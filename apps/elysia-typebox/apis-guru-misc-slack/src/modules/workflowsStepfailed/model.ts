import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const WorkflowsStepfailedModel = {
  workflows_stepFailedQuery: t.Object({ workflow_step_execute_id: t.String(), error: t.String() }),
  workflows_stepFailedHeaders: t.Object({ token: t.String() }),
  workflows_stepFailedResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  workflows_stepFailedResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type WorkflowsStepfailedModel = {
  [k in keyof typeof WorkflowsStepfailedModel]: UnwrapSchema<(typeof WorkflowsStepfailedModel)[k]>
}
