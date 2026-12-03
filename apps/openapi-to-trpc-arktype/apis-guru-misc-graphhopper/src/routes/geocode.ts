import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GeocodingResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeRouter = t.router({
  getGeocode: t.procedure
    .input(
      type({
        'q?': 'string',
        'locale?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reverse?': 'boolean',
        'debug?': 'boolean',
        'point?': 'string',
        'provider?': 'string',
      }),
    )
    .output(GeocodingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
