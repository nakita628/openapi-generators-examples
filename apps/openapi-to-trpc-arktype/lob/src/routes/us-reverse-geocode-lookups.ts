import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReverseGeocodeSchema } from '../components'

const t = initTRPC.create()

export const usReverseGeocodeLookupsRouter = t.router({
  postUsReverseGeocodeLookups: t.procedure
    .input(
      type({
        'size?': 'number.integer >= 1 & number.integer <= 50',
        latitude: type(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-90)
            .atMost(90),
        )
          .or('null')
          .describe(
            'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
          ),
        longitude: type(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-180)
            .atMost(180),
        )
          .or('null')
          .describe(
            'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
          ),
      }),
    )
    .output(ReverseGeocodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
