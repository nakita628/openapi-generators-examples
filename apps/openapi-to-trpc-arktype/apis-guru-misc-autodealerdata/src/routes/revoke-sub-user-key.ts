import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const revokeSubUserKeyRouter = t.router({
  putRevokeSubUserKey: t.procedure
    .input(type({ apiID: 'string', apiKey: 'string', subUserKeyUUID: 'string' }))
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
