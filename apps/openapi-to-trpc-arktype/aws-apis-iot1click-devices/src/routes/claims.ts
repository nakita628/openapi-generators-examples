import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ClaimDevicesByClaimCodeResponseSchema } from '../components'

const t = initTRPC.create()

export const claimsRouter = t.router({
  putClaimsClaimCode: t.procedure
    .input(type({ claimCode: 'string' }))
    .output(ClaimDevicesByClaimCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
