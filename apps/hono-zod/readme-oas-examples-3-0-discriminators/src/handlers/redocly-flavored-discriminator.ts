import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BaseVehicleSchema } from '../components'

export const redoclyFlavoredDiscriminatorHandler = new Hono().patch(
  '/redocly-flavored-discriminator',
  sValidator(
    'json',
    z.object({
      vehicle: BaseVehicleSchema.exactOptional(),
      some_other_property: z
        .string()
        .default('default-value')
        .meta({
          description:
            'Some other property that should render alongside the discriminated property',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
