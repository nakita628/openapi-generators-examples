import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const wamIpeRouter = t.router({
  getWamIpe: t.procedure
    .input(
      type({
        latitude: 'number',
        longitude: 'number',
        altitude: 'number',
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
        hour: 'number.integer',
        minute: 'number.integer',
      }),
    )
    .output(
      type({
        'N2_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Molecular nitrogen density in (/m3).\n',
        ),
        'O2_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Moleculary oxygen density in (/m3).\n',
        ),
        'O_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Oxygen atomic density in (/m3).\n',
        ),
        'eastward_wind_neutral?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Easterly component of neutral wind velocity in (m/s).\n',
        ),
        'northward_wind_neutral?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Northerly component of neutral wind velocity in (m/s).\n',
        ),
        'point?': type({
          'altitude?': 'number',
          'latitude?': 'number',
          'longitude?': 'number',
        }).describe('The given point in the request.'),
        'temp_neutral?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Temperature of the atmosphere in (K).\n',
        ),
        'total_mass_density?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Total mass density (kg/m3).\n',
        ),
        'upward_wind_neutral?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Upward component of neutral wind velocity in (m/s).\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
