import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CaseTrackRequestSchema, CaseTrackSchema, SuccessSchema } from '../components'

const t = initTRPC.create()

export const caseTrackRouter = t.router({
  putCaseTrack: t.procedure
    .input(CaseTrackRequestSchema)
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseTrackCaseId: t.procedure
    .input(
      type({
        caseId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(CaseTrackSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCaseTrackCaseId: t.procedure
    .input(
      type({
        caseId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(SuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
