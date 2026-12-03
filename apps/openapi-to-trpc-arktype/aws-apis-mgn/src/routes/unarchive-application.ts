import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApplicationSchema } from '../components'

const t = initTRPC.create()

export const UnarchiveApplicationRouter = t.router({
  postUnarchiveApplication: t.procedure
    .input(
      type({
        applicationID: type('string')
          .and(/^app-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
          .describe('Application ID.'),
      }),
    )
    .output(ApplicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
