import { initTRPC, TRPCError } from '@trpc/server'
import { AttachModuleResponseSchema } from '../components'

const t = initTRPC.create()

export const moduleRouter = t.router({
  postModuleAuthV1Token: t.procedure.output(AttachModuleResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
