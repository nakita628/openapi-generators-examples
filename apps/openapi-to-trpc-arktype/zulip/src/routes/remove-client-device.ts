import { initTRPC, TRPCError } from '@trpc/server'
import { JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const removeClientDeviceRouter = t.router({
  postRemoveClientDevice: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
