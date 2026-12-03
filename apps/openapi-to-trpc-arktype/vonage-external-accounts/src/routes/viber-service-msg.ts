import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VSMAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const viberServiceMsgRouter = t.router({
  getViberServiceMsgExternalId: t.procedure
    .input(type({ external_id: 'string' }))
    .output(VSMAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
