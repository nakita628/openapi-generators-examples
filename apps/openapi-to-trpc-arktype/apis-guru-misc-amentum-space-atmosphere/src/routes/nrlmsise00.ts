import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const nrlmsise00Router = t.router({
  getNrlmsise00: t.procedure
    .input(
      type({
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
        altitude: 'number',
        geodetic_latitude: 'number',
        geodetic_longitude: 'number',
        utc: 'number',
        'f107a?': 'number',
        'f107?': 'number',
        'ap?': 'number',
      }),
    )
    .output(
      type({
        'Ar_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'H_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'He_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'N2_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'N_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'O2_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'O_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'anomalous_O_density?': type({ 'units?': 'string', 'value?': 'number' }),
        'ap?': type({ 'value?': 'number' }),
        'at_alt_temp?': type({ 'units?': 'string', 'value?': 'number' }),
        'exospheric_temp?': type({ 'units?': 'string', 'value?': 'number' }),
        'f107?': type({ 'units?': 'string', 'value?': 'number' }),
        'f107a?': type({ 'units?': 'string', 'value?': 'number' }),
        'total_mass_density?': type({ 'units?': 'string', 'value?': 'number' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
