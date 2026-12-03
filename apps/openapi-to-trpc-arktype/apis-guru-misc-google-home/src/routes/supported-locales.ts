import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Example15Schema } from '../components'

const t = initTRPC.create()

export const supportedLocalesRouter = t.router({
  getSupportedLocales: t.procedure.output(type(Example15Schema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
