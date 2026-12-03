import { initTRPC, TRPCError } from '@trpc/server'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const imageRouter = t.router({
  postImageAvatar: t.procedure.output(SystemObjectSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
