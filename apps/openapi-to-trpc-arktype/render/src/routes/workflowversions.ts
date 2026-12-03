import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WorkflowVersionWithCursorSchema } from '../components'

const t = initTRPC.create()

export const workflowversionsRouter = t.router({
  getWorkflowversions: t.procedure
    .input(
      type({
        'ownerId?': 'string[]',
        'workflowID?': 'string[]',
        'workflowVersionId?': 'string[]',
        'cursor?': 'string',
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe('Defaults to 20'),
      }),
    )
    .output(type(WorkflowVersionWithCursorSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowversions: t.procedure
    .input(type({ workflowId: 'string', 'commit?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowversionsWorkflowVersionId: t.procedure
    .input(type({ workflowVersionId: 'string' }))
    .output(
      type({
        id: 'string',
        workflowId: 'string',
        name: 'string',
        createdAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        status:
          "'created' | 'building' | 'registering' | 'build_failed' | 'registration_failed' | 'ready'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
