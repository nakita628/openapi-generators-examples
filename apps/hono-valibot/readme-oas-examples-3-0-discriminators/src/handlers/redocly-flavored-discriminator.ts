import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BaseVehicleSchema } from '../components'

export const redoclyFlavoredDiscriminatorHandler = new Hono().patch(
  '/redocly-flavored-discriminator',
  sValidator(
    'json',
    v.object({
      vehicle: v.optional(BaseVehicleSchema),
      some_other_property: v.pipe(
        v.optional(v.string(), 'default-value'),
        v.description(
          'Some other property that should render alongside the discriminated property',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
