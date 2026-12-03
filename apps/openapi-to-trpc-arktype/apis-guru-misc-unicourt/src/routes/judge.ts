import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JudgeSchema } from '../components'

const t = initTRPC.create()

export const judgeRouter = t.router({
  getJudgeJudgeId: t.procedure
    .input(
      type({
        judgeId: type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      }),
    )
    .output(JudgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
