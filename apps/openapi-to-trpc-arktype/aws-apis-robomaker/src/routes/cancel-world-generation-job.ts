import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CancelWorldGenerationJobResponseSchema } from '../components'

const t = initTRPC.create()

export const cancelWorldGenerationJobRouter = t.router({
  postCancelWorldGenerationJob: t.procedure
    .input(
      type({
        job: type('string')
          .and(/arn:.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))
          .describe('The Amazon Resource Name (arn) of the world generator job to cancel.'),
      }),
    )
    .output(CancelWorldGenerationJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
