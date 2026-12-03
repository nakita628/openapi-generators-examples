import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const getSubUserKeysRouter = t.router({
  getGetSubUserKeys: t.procedure
    .input(type({ apiID: 'string', apiKey: 'string' }))
    .output(GenericResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
