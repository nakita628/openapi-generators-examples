import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PetSchema, ApiResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
    validator('json', toStandardSchemaV1(PetSchema)),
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
    validator('json', toStandardSchemaV1(PetSchema)),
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
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(PetSchema))) },
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PetSchema))) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Array(
            Type.Optional(
              Type.Union(
                [Type.Literal('available'), Type.Literal('pending'), Type.Literal('sold')],
                { default: 'available' },
              ),
            ),
          ),
        }),
      ),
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
            'application/xml': { schema: resolver(toStandardSchemaV1(Type.Array(PetSchema))) },
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(PetSchema))) },
          },
        },
        '400': { description: 'Invalid tag value' },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
      deprecated: true,
    }),
    validator('query', toStandardSchemaV1(Type.Object({ tags: Type.Array(Type.String()) }))),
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
            'application/xml': { schema: resolver(toStandardSchemaV1(PetSchema)) },
            'application/json': { schema: resolver(toStandardSchemaV1(PetSchema)) },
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
      toStandardSchemaV1(
        Type.Object({
          petId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          petId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ description: 'Updated name of the pet' })),
          status: Type.Optional(Type.String({ description: 'Updated status of the pet' })),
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
      toStandardSchemaV1(
        Type.Object({
          petId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ api_key: Type.Optional(Type.String()) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
      security: [{ petstore_auth: ['write:pets', 'read:pets'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          petId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          additionalMetadata: Type.Optional(
            Type.String({ description: 'Additional data to pass to server' }),
          ),
          file: Type.Optional(Type.String({ description: 'file to upload' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
