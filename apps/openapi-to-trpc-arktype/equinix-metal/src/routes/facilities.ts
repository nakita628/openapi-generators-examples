import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FacilityListSchema, FindFacilitiesIncludeParameterInnerSchema } from '../components'

const t = initTRPC.create()

export const facilitiesRouter = t.router({
  getFacilities: t.procedure
    .input(
      type({
        'include?': type(FindFacilitiesIncludeParameterInnerSchema).array(),
        'exclude?': type(FindFacilitiesIncludeParameterInnerSchema).array(),
      }),
    )
    .output(FacilityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
