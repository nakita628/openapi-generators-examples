import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NormJudgeSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const normJudgeSearchRouter = t.router({
  getNormJudgeSearch: t.procedure
    .input(
      type({
        'q?': type('string')
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters')),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(NormJudgeSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeSearchNormJudgeSearchId: t.procedure
    .input(
      type({
        normJudgeSearchId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
        'pageNumber?': 'number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(NormJudgeSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
