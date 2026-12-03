import { initTRPC, TRPCError } from '@trpc/server'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  options: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
