import { type } from 'arktype'

export const FluxSchema = type({
  'energies?': type({ 'data?': 'number[]', 'units?': 'string' }).describe(
    'Particle energies at which omnidirectional flux values are calculated, and their units.\n',
  ),
  'flux?': type({ 'data?': 'number[]', 'units?': 'string' }).describe(
    'Corresponding omnidirectional flux values, and their units.\n',
  ),
})

export type FluxSchema = typeof FluxSchema.infer

export const FluxAtEnergySchema = type({
  'flux?': type({ 'units?': 'string', 'value?': 'number' }).describe(
    'Particle flux value and units.\n',
  ),
})

export type FluxAtEnergySchema = typeof FluxAtEnergySchema.infer
