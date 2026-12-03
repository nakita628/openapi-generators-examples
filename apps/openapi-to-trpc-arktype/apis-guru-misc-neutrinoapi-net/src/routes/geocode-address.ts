import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GeocodeAddressResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeAddressRouter = t.router({
  getGeocodeAddress: t.procedure
    .input(
      type({
        'address?': 'string',
        'house-number?': 'string',
        'street?': 'string',
        'city?': 'string',
        'county?': 'string',
        'state?': 'string',
        'postal-code?': 'string',
        'country-code?': 'string',
        'language-code?': 'string',
        'fuzzy-search?': 'boolean',
      }),
    )
    .output(GeocodeAddressResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
