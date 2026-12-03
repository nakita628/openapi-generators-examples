import { Elysia, t } from 'elysia'
import { CatSchema, DogSchema, PetSchema } from '../../components/schemas'
import { EmbeddedDiscriminatorModel } from './model'

export const embeddedDiscriminator = new Elysia()
  .model({ Cat: CatSchema, Dog: DogSchema, Pet: PetSchema })
  .patch('/embedded-discriminator', ({ body }) => { throw new Error('Not implemented') }, {
    body: EmbeddedDiscriminatorModel.patchEmbeddedDiscriminatorBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'oneOf request with a nested allOf and embedded discriminator',
      description:
        'This operation contains a request schema of a `oneOf` that itself contains an `allOf` with a discriminator for the afformentioned `allOf`. This is considered an embedded discriminator.',
      operationId: 'patchEmbeddedDiscriminator',
    },
  })
