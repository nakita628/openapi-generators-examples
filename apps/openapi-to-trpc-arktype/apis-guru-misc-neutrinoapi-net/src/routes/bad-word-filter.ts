import { initTRPC, TRPCError } from '@trpc/server'
import { BadWordFilterResponseSchema } from '../components'

const t = initTRPC.create()

export const badWordFilterRouter = t.router({
  postBadWordFilter: t.procedure.output(BadWordFilterResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
