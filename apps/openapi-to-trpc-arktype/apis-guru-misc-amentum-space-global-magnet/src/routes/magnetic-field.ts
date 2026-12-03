import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const magneticFieldRouter = t.router({
  getMagneticField: t.procedure
    .input(type({ altitude: 'number', latitude: 'number', longitude: 'number', year: 'number' }))
    .output(
      type({
        'declination?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'The angle in the horizontal plane between magnetic north and true north. Declination is positive when magnetic north is east of true north.\n',
        ),
        'grid_variation?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Referenced to grid north, referenced to 0 deg meridian of a polar stereographic projection.  Only defined for latitudes greater than 55 degrees and less than -55 degrees (arctic and antarctic).\n',
        ),
        'inclination?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          "Also known as 'dip', is the angle made between the horizontal plane and the magnetic field vector at some position. Positive inclination corresponds to a downward pointing. \n",
        ),
        'total_intensity?': type({ 'units?': 'string', 'value?': 'number' }).describe(
          'Total magnetic field intensity in nano Teslas.\n',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
