import { t, type UnwrapSchema } from 'elysia'

export const MapsModel = {
  getChromosomeByAssemblyUsingGETParams: t.Object({
    chromosome: t.String(),
    mapKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getChromosomesByAssemblyUsingGETParams: t.Object({
    chromosome: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getMapsBySpeciesUsingGETParams: t.Object({
    speciesTypeKey: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type MapsModel = { [k in keyof typeof MapsModel]: UnwrapSchema<(typeof MapsModel)[k]> }
