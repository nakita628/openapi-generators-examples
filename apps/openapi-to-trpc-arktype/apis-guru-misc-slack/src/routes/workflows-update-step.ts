import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const workflowsUpdateStepRouter = t.router({
  getWorkflowsUpdateStep: t.procedure
    .input(
      type({
        workflow_step_edit_id: 'string',
        'inputs?': 'string',
        'outputs?': 'string',
        'step_name?': 'string',
        'step_image_url?': 'string',
      }),
    )
    .output(
      type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
