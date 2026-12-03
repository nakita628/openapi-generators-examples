import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { KeywordSchema } from '../components'

const t = initTRPC.create()

export const keywordRouter = t.router({
  getKeywordKeywordId: t.procedure
    .input(type({ keywordId: 'number' }))
    .output(KeywordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
