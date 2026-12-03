import { Elysia, t } from 'elysia'
import { CatNoDiscSchema, DogNoDiscSchema, PetNoDiscSchema } from '../../components/schemas'
import { OneofAllofTopLevelDiscModel } from './model'

export const oneofAllofTopLevelDisc = new Elysia()
  .model({ CatNoDisc: CatNoDiscSchema, DogNoDisc: DogNoDiscSchema, PetNoDisc: PetNoDiscSchema })
  .patch('/oneof-allof-top-level-disc', ({ body }) => { throw new Error('Not implemented') }, {
    body: OneofAllofTopLevelDiscModel.patchOneofAllofTopLevelDiscBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'oneOf request with a nested allOf and top level discriminator',
      description:
        'This operation has a `oneOf`, with a discriminator, but its `oneOf` contents contain an `allOf` where that discriminator `propertyName` is in reference to.',
      operationId: 'patchOneofAllofTopLevelDisc',
    },
  })
