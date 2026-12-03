import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SourceServerSchema } from '../components'

const t = initTRPC.create()

export const FinalizeCutoverRouter = t.router({
  postFinalizeCutover: t.procedure
    .input(
      type({
        sourceServerID: type('string')
          .and(/^s-[0-9a-zA-Z]{17}$/)
          .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
          .describe('Request to finalize Cutover by Source Server ID.'),
      }),
    )
    .output(SourceServerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
