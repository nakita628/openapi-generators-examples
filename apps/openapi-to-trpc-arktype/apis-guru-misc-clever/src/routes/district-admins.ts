import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DistrictAdminResponseSchema, DistrictAdminsResponseSchema } from '../components'

const t = initTRPC.create()

export const districtAdminsRouter = t.router({
  getDistrictAdmins: t.procedure
    .input(
      type({ 'starting_after?': 'string', 'ending_before?': 'string', 'show_links?': 'string' }),
    )
    .output(DistrictAdminsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictAdminsId: t.procedure
    .input(type({ id: 'string' }))
    .output(DistrictAdminResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
