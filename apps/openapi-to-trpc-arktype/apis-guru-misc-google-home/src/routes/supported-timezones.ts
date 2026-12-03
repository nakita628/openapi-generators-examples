import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { Example14Schema } from '../components'

const t = initTRPC.create()

export const supportedTimezonesRouter = t.router({
  getSupportedTimezones: t.procedure.output(type(Example14Schema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
