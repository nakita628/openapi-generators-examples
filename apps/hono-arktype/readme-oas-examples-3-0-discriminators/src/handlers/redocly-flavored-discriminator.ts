import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BaseVehicleSchema } from '../components'

export const redoclyFlavoredDiscriminatorHandler = new Hono().patch(
  '/redocly-flavored-discriminator',
  sValidator(
    'json',
    type({
      'vehicle?': BaseVehicleSchema,
      'some_other_property?': type('string').describe(
        'Some other property that should render alongside the discriminated property',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
