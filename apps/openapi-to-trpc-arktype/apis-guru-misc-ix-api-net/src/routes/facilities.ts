import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FacilitySchema } from '../components'

const t = initTRPC.create()

export const facilitiesRouter = t.router({
  getFacilities: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'capability_media_type?': 'string',
        'capability_speed?': 'number.integer',
        'capability_speed__lt?': 'number.integer',
        'capability_speed__lte?': 'number.integer',
        'capability_speed__gt?': 'number.integer',
        'capability_speed__gte?': 'number.integer',
        'organisation_name?': 'string',
        'metro_area?': 'string',
        'metro_area_network?': 'string',
        'address_country?': 'string',
        'address_locality?': 'string',
        'postal_code?': 'string',
      }),
    )
    .output(type(FacilitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFacilitiesId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(type(FacilitySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
