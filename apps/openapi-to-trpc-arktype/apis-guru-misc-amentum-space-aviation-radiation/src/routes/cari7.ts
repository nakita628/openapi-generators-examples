import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cari7Router = t.router({
  getCari7AmbientDose: t.procedure
    .input(
      type({
        altitude: 'number',
        latitude: 'number',
        longitude: 'number',
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
        utc: 'number.integer',
        particle: type.enumerated(
          'total',
          'neutron',
          'photon',
          'e-',
          'e+',
          'mu-',
          'mu+',
          'proton',
          'pi-',
          'pi+',
          'deuteron',
          'triton',
          'helion',
          'alpha',
          'Li',
          'Be',
          'B',
          'C',
          'N',
          'O',
          'F',
          'Ne',
          'Na',
          'Mg',
          'Al',
          'Si',
          'P',
          'S',
          'Cl',
          'Ar',
          'K',
          'Ca',
          'Sc',
          'Ti',
          'V',
          'Cr',
          'Mn',
          'Fe',
        ),
      }),
    )
    .output(type({ 'dose rate?': type({ 'units?': 'string', 'value?': 'number' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCari7EffectiveDose: t.procedure
    .input(
      type({
        altitude: 'number',
        latitude: 'number',
        longitude: 'number',
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
        utc: 'number.integer',
        particle: type.enumerated(
          'total',
          'neutron',
          'photon',
          'e-',
          'e+',
          'mu-',
          'mu+',
          'proton',
          'pi-',
          'pi+',
          'deuteron',
          'triton',
          'helion',
          'alpha',
          'Li',
          'Be',
          'B',
          'C',
          'N',
          'O',
          'F',
          'Ne',
          'Na',
          'Mg',
          'Al',
          'Si',
          'P',
          'S',
          'Cl',
          'Ar',
          'K',
          'Ca',
          'Sc',
          'Ti',
          'V',
          'Cr',
          'Mn',
          'Fe',
        ),
      }),
    )
    .output(type({ 'dose rate?': type({ 'units?': 'string', 'value?': 'number' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
