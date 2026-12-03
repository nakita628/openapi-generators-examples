import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PetSchema, ApiResponseSchema } from '../components'

export const petHandler = new Hono()
  .put(
    '/pet',
    describeRoute({
      tags: ['pet'],
      summary: 'Update an existing pet',
      description: '',
      operationId: 'updatePet',
      responses: {
        '400': { description: 'Invalid ID supplied' },
        '404': { description: 'Pet not found' },
        '405': { description: 'Validation exception' },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator('json', PetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pet',
    describeRoute({
      tags: ['pet'],
      summary: 'Add a new pet to the store',
      description: '',
      operationId: 'addPet',
      responses: { '405': { description: 'Invalid input' } },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator('json', PetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pet/findByStatus',
    describeRoute({
      tags: ['pet'],
      summary: 'Finds Pets by status',
      description: 'Multiple status values can be provided with comma separated strings',
      operationId: 'findPetsByStatus',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/xml': { schema: resolver(z.array(PetSchema)) },
            'application/json': { schema: resolver(z.array(PetSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator(
      'query',
      z.object({
        status: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['available', 'pending', 'sold']).default('available')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pet/findByTags',
    describeRoute({
      tags: ['pet'],
      summary: 'Finds Pets by tags',
      description:
        'Muliple tags can be provided with comma separated strings. Use tag1, tag2, tag3 for testing.',
      operationId: 'findPetsByTags',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/xml': { schema: resolver(z.array(PetSchema)) },
            'application/json': { schema: resolver(z.array(PetSchema)) },
          },
        },
        '400': { description: 'Invalid tag value' },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
      deprecated: true,
    }),
    validator(
      'query',
      z.object({
        tags: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pet/:petId',
    describeRoute({
      tags: ['pet'],
      summary: 'Find pet by ID',
      description: 'Returns a single pet',
      operationId: 'getPetById',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/xml': { schema: resolver(PetSchema) },
            'application/json': { schema: resolver(PetSchema) },
          },
        },
        '400': { description: 'Invalid ID supplied' },
        '404': { description: 'Pet not found' },
        default: { description: 'successful response' },
      },
      security: [{ api_key: [] }],
    }),
    validator('param', z.object({ petId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pet/:petId',
    describeRoute({
      tags: ['pet'],
      summary: 'Updates a pet in the store with form data',
      description: '',
      operationId: 'updatePetWithForm',
      responses: { '405': { description: 'Invalid input' } },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator('param', z.object({ petId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'form',
      z.object({
        name: z.string().meta({ description: 'Updated name of the pet' }).exactOptional(),
        status: z.string().meta({ description: 'Updated status of the pet' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/pet/:petId',
    describeRoute({
      tags: ['pet'],
      summary: 'Deletes a pet',
      description: '',
      operationId: 'deletePet',
      responses: {
        '400': { description: 'Invalid ID supplied' },
        '404': { description: 'Pet not found' },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator('param', z.object({ petId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ api_key: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pet/:petId/uploadImage',
    describeRoute({
      tags: ['pet'],
      summary: 'Uploads an image',
      description: '',
      operationId: 'uploadFile',
      responses: {
        '200': {
          description: 'successful operation',
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
        },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator('param', z.object({ petId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'form',
      z.object({
        additionalMetadata: z
          .string()
          .meta({ description: 'Additional data to pass to server' })
          .exactOptional(),
        file: z.file().meta({ description: 'file to upload' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
