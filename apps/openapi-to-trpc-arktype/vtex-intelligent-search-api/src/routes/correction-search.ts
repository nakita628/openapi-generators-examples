import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CorrectionSchema } from '../components'

const t = initTRPC.create()

export const correctionSearchRouter = t.router({
  getCorrectionSearch: t.procedure
    .input(type({ 'query?': 'string', 'locale?': 'string | null' }))
    .output(CorrectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
