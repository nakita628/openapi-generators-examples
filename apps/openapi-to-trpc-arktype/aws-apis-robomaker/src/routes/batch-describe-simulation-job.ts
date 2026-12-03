import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArnSchema, BatchDescribeSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const batchDescribeSimulationJobRouter = t.router({
  postBatchDescribeSimulationJob: t.procedure
    .input(
      type({
        jobs: type(type(ArnSchema).array())
          .and(type('1 <= unknown[] <= 100'))
          .describe('A list of Amazon Resource Names (ARNs) of simulation jobs to describe.'),
      }),
    )
    .output(BatchDescribeSimulationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
