import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MetaSchema, RootContextSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(type({ data: RootContextSchema, meta: MetaSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
