import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ErrorCodesSchema } from '../components'

const t = initTRPC.create()

export const errorCodesRouter = t.router({
  getErrorCodes: t.procedure
    .input(type({ 'lang?': "'es' | 'en'" }))
    .output(type(ErrorCodesSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
