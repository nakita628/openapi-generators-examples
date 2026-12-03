import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PACERImportCaseSchema } from '../components'

const t = initTRPC.create()

export const pacerRouter = t.router({
  getPacerImportCaseByCourtUsingCaseNumber: t.procedure
    .input(
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        caseNumber: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        courtId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(PACERImportCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
