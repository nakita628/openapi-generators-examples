import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/xml': { schema: resolver(v.array(PetSchema)) },
            'application/json': { schema: resolver(v.array(PetSchema)) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator(
      'query',
      v.object({
        status: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.optional(v.picklist(['available', 'pending', 'sold']), 'available')),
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
            'application/xml': { schema: resolver(v.array(PetSchema)) },
            'application/json': { schema: resolver(v.array(PetSchema)) },
          },
        },
        '400': { description: 'Invalid tag value' },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
      deprecated: true,
    }),
    validator(
      'query',
      v.object({
        tags: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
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
    validator(
      'param',
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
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
    validator(
      'param',
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Updated name of the pet')),
          status: v.pipe(v.string(), v.description('Updated status of the pet')),
        }),
      ),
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
    validator(
      'param',
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ api_key: v.string() }))),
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
    validator(
      'param',
      v.object({
        petId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'form',
      v.partial(
        v.object({
          additionalMetadata: v.pipe(
            v.string(),
            v.description('Additional data to pass to server'),
          ),
          file: v.pipe(v.file(), v.description('file to upload')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
