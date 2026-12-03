import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeleteApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteApplicationRouter = t.router({
  postDeleteApplication: t.procedure
    .input(
      type({
        applicationID: type('string')
          .and(/^app-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Application ID.'),
      }),
    )
    .output(DeleteApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
