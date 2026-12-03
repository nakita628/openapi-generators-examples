import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CaseSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const caseSearchRouter = t.router({
  getCaseSearch: t.procedure
    .input(
      type({
        q: type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'sort?': "'filedDate' | 'relevancy'",
        'order?': "'asc' | 'desc'",
        'pageNumber?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(CaseSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseSearchCaseSearchId: t.procedure
    .input(
      type({
        caseSearchId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(CaseSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
