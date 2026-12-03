import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const rootRouter = t.router({
  getCountry: t.procedure.input(type({ country: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCountryRegion: t.procedure.input(type({ country: 'string', region: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCountryRegionDistrict: t.procedure
    .input(type({ country: 'string', region: 'string', district: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegionDistrictWard: t.procedure
    .input(type({ country: 'string', region: 'string', district: 'string', ward: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCountryRegionDistrictWardStreet: t.procedure
    .input(
      type({
        country: 'string',
        region: 'string',
        district: 'string',
        ward: 'string',
        street: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
