import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const parmaRouter = t.router({
  getParmaAmbientDose: t.procedure
    .input(
      type({
        'altitude?': 'number',
        'atmospheric_depth?': 'number',
        latitude: 'number',
        longitude: 'number',
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
        particle:
          "'total' | 'e-' | 'e+' | 'mu+' | 'mu-' | 'gamma' | 'neutron' | 'proton' | 'alpha'",
      }),
    )
    .output(type({ 'dose rate?': type({ 'units?': 'string', 'value?': 'number' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getParmaDifferentialIntensity: t.procedure
    .input(
      type({
        'altitude?': 'number',
        'atmospheric_depth?': 'number',
        latitude: 'number',
        longitude: 'number',
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
        particle:
          "'total' | 'e-' | 'e+' | 'mu+' | 'mu-' | 'gamma' | 'neutron' | 'proton' | 'alpha'",
        angle: 'number',
      }),
    )
    .output(
      type({
        'energies?': type({ 'data?': 'number[]', 'units?': 'string' }),
        'intensities?': type({ 'data?': 'number[]', 'units?': 'string' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getParmaEffectiveDose: t.procedure
    .input(
      type({
        'altitude?': 'number',
        'atmospheric_depth?': 'number',
        latitude: 'number',
        longitude: 'number',
        year: 'number.integer',
        month: 'number.integer',
        day: 'number.integer',
        particle:
          "'total' | 'e-' | 'e+' | 'mu+' | 'mu-' | 'gamma' | 'neutron' | 'proton' | 'alpha'",
      }),
    )
    .output(type({ 'dose rate?': type({ 'units?': 'string', 'value?': 'number' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
