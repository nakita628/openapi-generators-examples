import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FindSellerStandardsProfilesResponseSchema, StandardsProfileSchema } from '../components'

const t = initTRPC.create()

export const sellerStandardsProfileRouter = t.router({
  getSellerStandardsProfile: t.procedure
    .output(FindSellerStandardsProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerStandardsProfileProgramCycle: t.procedure
    .input(type({ cycle: 'string', program: 'string' }))
    .output(StandardsProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
