import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BaseVehicleSchema } from '../components'

export const redoclyFlavoredDiscriminatorHandler = new Hono().patch(
  '/redocly-flavored-discriminator',
  describeRoute({
    operationId: 'redoclyQuirk',
    summary: 'Discriminator without `anyOf` or `oneOf` that Redocly supports',
    description:
      'Redocly allows users to define [a discriminator mapping without an `anyOf` or `oneOf` that contains the discriminated objects](https://redocly.com/docs/resources/discriminator#allof-for-inheritance). This endpoint demonstrates that.',
    tags: ['Quirks'],
    responses: { '200': { description: 'OK' } },
  }),
  validator(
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
