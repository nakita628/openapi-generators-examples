import { Elysia, t } from 'elysia'
import { GcsImportSchema, S3ImportSchema } from '../../components/schemas'
import { ImproperDiscriminatorPlacementModel } from './model'

export const improperDiscriminatorPlacement = new Elysia()
  .model({ GcsImport: GcsImportSchema, S3Import: S3ImportSchema })
  .patch('/improper-discriminator-placement', ({ body }) => { throw new Error('Not implemented') }, {
    body: ImproperDiscriminatorPlacementModel.oneOfWithImproperlyPlacedDiscriminatorBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Quirks'],
      summary: 'oneOf with a discriminator that is referencing a property up a level',
      description:
        "This operation has a `discriminator` that's in reference to a property a level above it. **This is an improper use of discriminators.** Though this is improper, in this case we should ignore the discriminator instead of failing to render the operation.",
      operationId: 'oneOfWithImproperlyPlacedDiscriminator',
    },
  })
