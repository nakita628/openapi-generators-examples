import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProtectionResultSchema } from '../components'

const t = initTRPC.create()

export const protectionRouter = t.router({
  getProtection: t.procedure
    .input(
      type({
        lat: type('number').describe('latitude, from -90.00 to 90.00'),
        lng: type('number').describe('longitude, from -180.00 to 180.00'),
        from: type('number').describe(
          'UV Index from value for protection datetime lookup. From 0 to 40.',
        ),
        to: type('number').describe(
          'UV Index to value for protection datetime lookup. From 0 to 40.',
        ),
        'alt?': type('number').describe(
          'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
        ),
        'ozone?': type('number').describe(
          'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
        ),
      }),
    )
    .output(ProtectionResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
