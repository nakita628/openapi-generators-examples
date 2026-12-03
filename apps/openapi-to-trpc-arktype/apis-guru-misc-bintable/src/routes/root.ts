import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResponseItemSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getBin: t.procedure
    .input(type({ bin: 'string', api_key: 'string' }))
    .output(type(ResponseItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
