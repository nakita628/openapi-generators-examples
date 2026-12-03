import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CancelSimulationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelSimulationJobRouter = t.router({
  postCancelSimulationJob: t.procedure
    .input(
      type({
        job: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The simulation job ARN to cancel.'),
      }),
    )
    .output(CancelSimulationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
