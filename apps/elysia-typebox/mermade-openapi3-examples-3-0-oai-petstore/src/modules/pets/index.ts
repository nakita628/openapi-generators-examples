import { Elysia, t } from 'elysia'
import { ErrorSchema, PetSchema, PetsSchema } from '../../components/schemas'
import { PetsModel } from './model'

export const pets = new Elysia()
  .model({ Error: ErrorSchema, Pet: PetSchema, Pets: PetsSchema })
  .get('/pets', ({ query }) => { throw new Error('Not implemented') }, {
    query: PetsModel.listPetsQuery,
    response: { 200: 'Pets', default: 'Error' },
    detail: { tags: ['pets'], summary: 'List all pets', operationId: 'listPets' },
  })
  .post('/pets', () => { throw new Error('Not implemented') }, {
    response: { 201: t.Void(), default: 'Error' },
    detail: { tags: ['pets'], summary: 'Create a pet', operationId: 'createPets' },
  })
  .get('/pets/:petId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PetsModel.showPetByIdParams,
    response: { 200: 'Pets', default: 'Error' },
    detail: { tags: ['pets'], summary: 'Info for a specific pet', operationId: 'showPetById' },
  })
