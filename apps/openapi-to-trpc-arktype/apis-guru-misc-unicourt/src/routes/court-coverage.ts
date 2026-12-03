import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CourtCoverageSchema } from '../components'

const t = initTRPC.create()

export const courtCoverageRouter = t.router({
  getCourtCoverageCourtId: t.procedure
    .input(
      type({
        courtId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CourtCoverageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
