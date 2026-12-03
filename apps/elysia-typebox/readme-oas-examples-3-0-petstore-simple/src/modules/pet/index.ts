import { Elysia, t } from 'elysia'
import { PetModel } from './model'

export const pet = new Elysia()
  .get('/pet/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PetModel.getPetByIdParams,
    response: { 400: t.Void() },
    detail: {
      tags: ['pet'],
      summary: 'Find a pet',
      description: 'This operation will find a pet in the database.',
      operationId: 'getPetById',
    },
  })
  .put('/pet/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PetModel.putPetByIdParams,
    response: { 400: t.Void() },
    detail: {
      tags: ['pet'],
      summary: 'Update a pet',
      description: 'This operation will update a pet in the database.',
      operationId: 'putPetById',
      security: [{ apiKey: [] }],
    },
  })
