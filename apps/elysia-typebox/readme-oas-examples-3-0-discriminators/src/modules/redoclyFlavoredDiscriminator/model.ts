import { t, type UnwrapSchema } from 'elysia'
import { BaseVehicleSchema } from '../../components/schemas'

export const RedoclyFlavoredDiscriminatorModel = {
  redoclyQuirkBody: t.Object({
    vehicle: t.Optional(BaseVehicleSchema),
    some_other_property: t.Optional(
      t.String({
        description: 'Some other property that should render alongside the discriminated property',
        default: 'default-value',
      }),
    ),
  }),
} as const

export type RedoclyFlavoredDiscriminatorModel = {
  [k in keyof typeof RedoclyFlavoredDiscriminatorModel]: UnwrapSchema<
    (typeof RedoclyFlavoredDiscriminatorModel)[k]
  >
}
