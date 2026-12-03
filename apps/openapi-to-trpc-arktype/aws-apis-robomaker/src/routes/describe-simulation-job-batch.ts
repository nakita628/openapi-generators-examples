import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeSimulationJobBatchResponseSchema } from '../components'

const t = initTRPC.create()

export const describeSimulationJobBatchRouter = t.router({
  postDescribeSimulationJobBatch: t.procedure
    .input(
      type({
        batch: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The id of the batch to describe.'),
      }),
    )
    .output(DescribeSimulationJobBatchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
