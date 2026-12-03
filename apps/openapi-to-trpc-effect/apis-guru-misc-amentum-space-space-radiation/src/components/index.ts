import { Schema } from 'effect'

export const FluxSchema = Schema.Struct({
  energies: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(Schema.Number)),
      units: Schema.optionalKey(Schema.String),
    }).annotate({
      description:
        'Particle energies at which omnidirectional flux values are calculated, and their units.\n',
    }),
  ),
  flux: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Array(Schema.Number)),
      units: Schema.optionalKey(Schema.String),
    }).annotate({ description: 'Corresponding omnidirectional flux values, and their units.\n' }),
  ),
})

export type FluxSchema = Schema.Schema.Type<typeof FluxSchema>

export const FluxAtEnergySchema = Schema.Struct({
  flux: Schema.optionalKey(
    Schema.Struct({
      units: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'Particle flux value and units.\n' }),
  ),
})

export type FluxAtEnergySchema = Schema.Schema.Type<typeof FluxAtEnergySchema>
