import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateLibraryDtoSchema,
  LibraryResponseDtoSchema,
  LibraryStatsResponseDtoSchema,
  UpdateLibraryDtoSchema,
  ValidateLibraryDtoSchema,
  ValidateLibraryResponseDtoSchema,
} from '../components'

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

export const librariesHandler = new Hono()
  .get(
    '/libraries',
    describeRoute({
      description: 'Retrieve a list of external libraries.',
      operationId: 'getAllLibraries',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(LibraryResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve libraries',
      tags: ['Libraries'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libraries',
    describeRoute({
      description: 'Create a new external library.',
      operationId: 'createLibrary',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LibraryResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a library',
      tags: ['Libraries'],
    }),
    validator('json', toStandardSchemaV1(CreateLibraryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/libraries/:id',
    describeRoute({
      description: 'Retrieve an external library by its ID.',
      operationId: 'getLibrary',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LibraryResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a library',
      tags: ['Libraries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/libraries/:id',
    describeRoute({
      description: 'Update an existing external library.',
      operationId: 'updateLibrary',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LibraryResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a library',
      tags: ['Libraries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateLibraryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/libraries/:id',
    describeRoute({
      description: 'Delete an external library by its ID.',
      operationId: 'deleteLibrary',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a library',
      tags: ['Libraries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libraries/:id/scan',
    describeRoute({
      description: 'Queue a scan for the external library to find and import new assets.',
      operationId: 'scanLibrary',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Scan a library',
      tags: ['Libraries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/libraries/:id/statistics',
    describeRoute({
      description:
        'Retrieve statistics for a specific external library, including number of videos, images, and storage usage.',
      operationId: 'getLibraryStatistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LibraryStatsResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve library statistics',
      tags: ['Libraries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libraries/:id/validate',
    describeRoute({
      description: 'Validate the settings of an external library.',
      operationId: 'validate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ValidateLibraryResponseDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Validate library settings',
      tags: ['Libraries'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ValidateLibraryDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
