import { Elysia, t } from 'elysia'
import { ApiResponseSchema, CategorySchema, PetSchema, TagSchema } from '../../components/schemas'
import { PetModel } from './model'

export const pet = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    Category: CategorySchema,
    Pet: PetSchema,
    Tag: TagSchema,
  })
  .put('/pet', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pet',
    response: { 400: t.Void(), 404: t.Void(), 405: t.Void() },
    detail: {
      tags: ['pet'],
      summary: 'Update an existing pet',
      operationId: 'updatePet',
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    },
  })
  .post('/pet', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Pet',
    response: { 405: t.Void() },
    detail: {
      tags: ['pet'],
      summary: 'Add a new pet to the store',
      operationId: 'addPet',
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    },
  })
  .get('/pet/findByStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: PetModel.findPetsByStatusQuery,
    response: { 200: PetModel.findPetsByStatusResponse200, 400: t.Void() },
    detail: {
      tags: ['pet'],
      summary: 'Finds Pets by status',
      description: 'Multiple status values can be provided with comma separated strings',
      operationId: 'findPetsByStatus',
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    },
  })
  .get('/pet/findByTags', ({ query }) => { throw new Error('Not implemented') }, {
    query: PetModel.findPetsByTagsQuery,
    response: { 200: PetModel.findPetsByTagsResponse200, 400: t.Void() },
    detail: {
      tags: ['pet'],
      summary: 'Finds Pets by tags',
      description:
        'Muliple tags can be provided with comma separated strings. Use tag1, tag2, tag3 for testing.',
      operationId: 'findPetsByTags',
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    },
  })
  .get('/pet/:petId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PetModel.getPetByIdParams,
    response: { 200: 'Pet', 400: t.Void(), 404: t.Void(), default: t.Void() },
    detail: {
      tags: ['pet'],
      summary: 'Find pet by ID',
      description: 'Returns a single pet',
      operationId: 'getPetById',
      security: [{ api_key: [] }],
    },
  })
  .post('/pet/:petId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PetModel.updatePetWithFormParams,
    body: PetModel.updatePetWithFormBody,
    response: { 405: t.Void() },
    detail: {
      tags: ['pet'],
      summary: 'Updates a pet in the store with form data',
      operationId: 'updatePetWithForm',
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    },
  })
  .delete('/pet/:petId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PetModel.deletePetParams,
    headers: PetModel.deletePetHeaders,
    response: { 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['pet'],
      summary: 'Deletes a pet',
      operationId: 'deletePet',
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    },
  })
  .post('/pet/:petId/uploadImage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PetModel.uploadFileParams,
    body: PetModel.uploadFileBody,
    response: { 200: 'ApiResponse' },
    detail: {
      tags: ['pet'],
      summary: 'Uploads an image',
      operationId: 'uploadFile',
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    },
  })
