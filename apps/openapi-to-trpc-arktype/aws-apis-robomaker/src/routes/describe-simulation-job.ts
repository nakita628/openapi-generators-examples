import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const describeSimulationJobRouter = t.router({
  postDescribeSimulationJob: t.procedure
    .input(
      type({
        job: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The Amazon Resource Name (ARN) of the simulation job to be described.'),
      }),
    )
    .output(DescribeSimulationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
