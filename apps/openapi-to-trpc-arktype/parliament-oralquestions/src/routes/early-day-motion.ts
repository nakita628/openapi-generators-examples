import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiResponseListPublishedWrittenQuestionSchema } from '../components'

const t = initTRPC.create()

export const EarlyDayMotionRouter = t.router({
  getEarlyDayMotionId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ApiResponseListPublishedWrittenQuestionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
