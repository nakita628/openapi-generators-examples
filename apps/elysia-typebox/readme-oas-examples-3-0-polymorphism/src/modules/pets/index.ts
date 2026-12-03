import { Elysia, t } from 'elysia'
import { CatSchema, DogSchema, PetSchema } from '../../components/schemas'
import { PetsModel } from './model'

export const pets = new Elysia()
  .model({ Cat: CatSchema, Dog: DogSchema, Pet: PetSchema })
  .patch('/pets', ({ body }) => { throw new Error('Not implemented') }, {
    body: PetsModel.patchPetsBody,
    response: { 200: t.Void() },
    detail: { tags: [], summary: 'oneOf request with a nested allOf', operationId: 'patchPets' },
  })
