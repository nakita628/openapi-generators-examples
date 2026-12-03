import { t } from 'elysia'

export const FluxSchema = t.Object({
  energies: t.Optional(
    t.Object(
      { data: t.Optional(t.Array(t.Number())), units: t.Optional(t.String()) },
      {
        description:
          'Particle energies at which omnidirectional flux values are calculated, and their units.\n',
      },
    ),
  ),
  flux: t.Optional(
    t.Object(
      { data: t.Optional(t.Array(t.Number())), units: t.Optional(t.String()) },
      { description: 'Corresponding omnidirectional flux values, and their units.\n' },
    ),
  ),
})

export const FluxAtEnergySchema = t.Object({
  flux: t.Optional(
    t.Object(
      { units: t.Optional(t.String()), value: t.Optional(t.Number()) },
      { description: 'Particle flux value and units.\n' },
    ),
  ),
})
