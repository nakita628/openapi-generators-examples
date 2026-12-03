import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteJobResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteJobRouter = t.router({
  postDeleteJob: t.procedure
    .input(
      type({
        jobID: type('string')
          .and(/^mgnjob-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
          .describe('Request to delete Job from service by Job ID.'),
      }),
    )
    .output(DeleteJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
