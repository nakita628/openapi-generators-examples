import { Elysia, t } from 'elysia'
import { BaseVehicleSchema } from '../../components/schemas'
import { RedoclyFlavoredDiscriminatorModel } from './model'

export const redoclyFlavoredDiscriminator = new Elysia()
  .model({ BaseVehicle: BaseVehicleSchema })
  .patch('/redocly-flavored-discriminator', ({ body }) => { throw new Error('Not implemented') }, {
    body: RedoclyFlavoredDiscriminatorModel.redoclyQuirkBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Quirks'],
      summary: 'Discriminator without `anyOf` or `oneOf` that Redocly supports',
      description:
        'Redocly allows users to define [a discriminator mapping without an `anyOf` or `oneOf` that contains the discriminated objects](https://redocly.com/docs/resources/discriminator#allof-for-inheritance). This endpoint demonstrates that.',
      operationId: 'redoclyQuirk',
    },
  })
