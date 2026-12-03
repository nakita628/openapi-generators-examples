import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'vehicle?': BaseVehicleSchema,
      'some_other_property?': type('string').describe(
        'Some other property that should render alongside the discriminated property',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
