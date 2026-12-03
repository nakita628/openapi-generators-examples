import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AllBatchesSchema, BatchViewSchema, StatusSchema } from '../components'

const t = initTRPC.create()

export const batchesRouter = t.router({
  getBatches: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0',
        'from?': 'number.integer >= 0',
        'reverse?': 'boolean',
        'batchUids?': 'number.integer >= 0',
        'uids?': 'number.integer >= 0[]',
        'canceledBy?': 'number.integer >= 0[]',
        'types?': 'string[]',
        'statuses?': type(StatusSchema).array(),
        'indexUids?': 'string[]',
        'afterEnqueuedAt?': 'string',
        'beforeEnqueuedAt?': 'string',
        'afterStartedAt?': 'string',
        'beforeStartedAt?': 'string',
        'afterFinishedAt?': 'string',
        'beforeFinishedAt?': 'string',
      }),
    )
    .output(AllBatchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchesBatchUid: t.procedure
    .input(type({ batchUid: 'string' }))
    .output(BatchViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
