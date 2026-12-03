import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GlobalGetScriptContextContextSchema } from '../components'

const t = initTRPC.create()

export const scriptContextRouter = t.router({
  getScriptContext: t.procedure
    .output(type({ contexts: type(GlobalGetScriptContextContextSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
