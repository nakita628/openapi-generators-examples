import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConvertResponseSchema } from '../components'

const t = initTRPC.create()

export const convertRouter = t.router({
  getConvert: t.procedure
    .input(type({ 'from-value': 'string', 'from-type': 'string', 'to-type': 'string' }))
    .output(ConvertResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
