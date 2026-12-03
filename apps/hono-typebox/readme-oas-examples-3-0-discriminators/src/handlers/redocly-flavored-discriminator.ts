import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BaseVehicleSchema } from '../components'

export const redoclyFlavoredDiscriminatorHandler = new Hono().patch(
  '/redocly-flavored-discriminator',
  tbValidator(
    'json',
    Type.Object({
      vehicle: Type.Optional(BaseVehicleSchema),
      some_other_property: Type.Optional(
        Type.String({
          description:
            'Some other property that should render alongside the discriminated property',
          default: 'default-value',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
