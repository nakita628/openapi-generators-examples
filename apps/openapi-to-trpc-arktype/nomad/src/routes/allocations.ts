import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllocationListStubSchema } from '../components'

const t = initTRPC.create()

export const allocationsRouter = t.router({
  getAllocations: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        'resources?': 'boolean',
        'task_states?': 'boolean',
      }),
    )
    .output(type(AllocationListStubSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
