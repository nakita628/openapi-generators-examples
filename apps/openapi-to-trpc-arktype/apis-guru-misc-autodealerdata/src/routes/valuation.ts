import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SimilarSalePriceRespSchema } from '../components'

const t = initTRPC.create()

export const valuationRouter = t.router({
  getValuation: t.procedure
    .input(
      type({
        jwt: 'string',
        vin: 'string',
        'dealerID?': 'number.integer',
        'zipCode?': 'number.integer',
        'latitude?': 'number',
        'longitude?': 'number',
        'radius?': 'number',
        'regionName?': 'string',
        'mileageLow?': 'number.integer',
        'mileageHigh?': 'number.integer',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'daysBack?': 'number.integer',
        'newCars?': 'boolean',
        'extendedSearch?': 'boolean',
        'sameYear?': 'boolean',
      }),
    )
    .output(SimilarSalePriceRespSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
