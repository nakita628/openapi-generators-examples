import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllocationListStubSchema, EvaluationSchema } from '../components'

const t = initTRPC.create()

export const evaluationRouter = t.router({
  getEvaluationEvalID: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        evalID: 'string',
      }),
    )
    .output(EvaluationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvaluationEvalIDAllocations: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        evalID: 'string',
      }),
    )
    .output(type(AllocationListStubSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
