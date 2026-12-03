import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/xml': { schema: resolver(type(PetSchema).array()) },
            'application/json': { schema: resolver(type(PetSchema).array()) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator(
      'query',
      type({
        status: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'available' | 'pending' | 'sold'").array(),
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
            'application/xml': { schema: resolver(type(PetSchema).array()) },
            'application/json': { schema: resolver(type(PetSchema).array()) },
          },
        },
        '400': { description: 'Invalid tag value' },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
      deprecated: true,
    }),
    validator(
      'query',
      type({
        tags: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
      type({
        petId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        petId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'form',
      type({
        'name?': type('string').describe('Updated name of the pet'),
        'status?': type('string').describe('Updated status of the pet'),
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
    validator(
      'param',
      type({
        petId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('header', type({ 'api_key?': 'string' })),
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
      type({
        petId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'form',
      type({
        'additionalMetadata?': type('string').describe('Additional data to pass to server'),
        'file?': type('File').describe('file to upload'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
