import { initTRPC, TRPCError } from '@trpc/server'
import { EmptySchema } from '../components'

const t = initTRPC.create()

export const echoRouter = t.router({
  optionsEcho: t.procedure.output(EmptySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
