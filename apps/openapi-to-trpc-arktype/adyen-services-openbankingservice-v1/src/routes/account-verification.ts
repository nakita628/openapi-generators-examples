import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountVerificationReportResponseSchema,
  AccountVerificationRoutesRequestSchema,
  AccountVerificationRoutesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const accountVerificationRouter = t.router({
  getAccountVerificationReportsCode: t.procedure
    .input(
      type({
        code: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(AccountVerificationReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountVerificationRoutes: t.procedure
    .input(AccountVerificationRoutesRequestSchema)
    .output(AccountVerificationRoutesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
