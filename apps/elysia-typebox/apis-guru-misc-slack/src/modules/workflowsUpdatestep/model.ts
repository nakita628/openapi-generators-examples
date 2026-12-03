import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const WorkflowsUpdatestepModel = {
  workflows_updateStepQuery: t.Object({
    workflow_step_edit_id: t.String(),
    inputs: t.Optional(t.String()),
    outputs: t.Optional(t.String()),
    step_name: t.Optional(t.String()),
    step_image_url: t.Optional(t.String()),
  }),
  workflows_updateStepHeaders: t.Object({ token: t.String() }),
  workflows_updateStepResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  workflows_updateStepResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type WorkflowsUpdatestepModel = {
  [k in keyof typeof WorkflowsUpdatestepModel]: UnwrapSchema<(typeof WorkflowsUpdatestepModel)[k]>
}
