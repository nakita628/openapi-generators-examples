import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const jb2008Router = t.router({
  getJb2008: t.procedure
    .input(
      type({
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
        altitude: 'number',
        geodetic_latitude: 'number',
        geodetic_longitude: 'number',
        utc: 'number',
      }),
    )
    .output(
      type({
        'at_alt_temp?': type({ 'units?': 'string', 'value?': 'number' }),
        'exospheric_temp?': type({ 'units?': 'string', 'value?': 'number' }),
        'total_mass_density?': type({ 'units?': 'string', 'value?': 'number' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
