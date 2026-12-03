import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ApiResponseSchema,
  CurationItemCreateSchemaSchema,
  CurationItemSchemaSchema,
  CurationSetCreateSchemaSchema,
  CurationSetSchemaSchema,
  CurationSetDeleteSchemaSchema,
  CurationItemDeleteSchemaSchema,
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

export const curationSetsHandler = new Hono()
  .get(
    '/curation_sets',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'List all curation sets',
      description: 'Retrieve all curation sets',
      operationId: 'retrieveCurationSets',
      responses: {
        '200': {
          description: 'List of all curation sets',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CurationSetSchemaSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Retrieve a curation set',
      description: 'Retrieve a specific curation set by its name',
      operationId: 'retrieveCurationSet',
      responses: {
        '200': {
          description: 'Curation set fetched',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CurationSetSchemaSchema)) },
          },
        },
        '404': {
          description: 'Curation set not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ curationSetName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Create or update a curation set',
      description: 'Create or update a curation set with the given name',
      operationId: 'upsertCurationSet',
      responses: {
        '200': {
          description: 'Curation set successfully created/updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CurationSetSchemaSchema)) },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ curationSetName: Type.String() }))),
    validator('json', toStandardSchemaV1(CurationSetCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Delete a curation set',
      description: 'Delete a specific curation set by its name',
      operationId: 'deleteCurationSet',
      responses: {
        '200': {
          description: 'Curation set successfully deleted',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CurationSetDeleteSchemaSchema)),
            },
          },
        },
        '404': {
          description: 'Curation set not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ curationSetName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'List items in a curation set',
      description: 'Retrieve all curation items in a set',
      operationId: 'retrieveCurationSetItems',
      responses: {
        '200': {
          description: 'List of curation items',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CurationItemSchemaSchema))),
            },
          },
        },
        '404': {
          description: 'Curation set not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ curationSetName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/curation_sets/:curationSetName/items/:itemId',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Retrieve a curation set item',
      description: 'Retrieve a specific curation item by its id',
      operationId: 'retrieveCurationSetItem',
      responses: {
        '200': {
          description: 'Curation item fetched',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CurationItemSchemaSchema)) },
          },
        },
        '404': {
          description: 'Curation item not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ curationSetName: Type.String(), itemId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/curation_sets/:curationSetName/items/:itemId',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Create or update a curation set item',
      description: 'Create or update a curation set item with the given id',
      operationId: 'upsertCurationSetItem',
      responses: {
        '200': {
          description: 'Curation item successfully created/updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CurationItemSchemaSchema)) },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ curationSetName: Type.String(), itemId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(CurationItemCreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/curation_sets/:curationSetName/items/:itemId',
    describeRoute({
      tags: ['curation_sets'],
      summary: 'Delete a curation set item',
      description: 'Delete a specific curation item by its id',
      operationId: 'deleteCurationSetItem',
      responses: {
        '200': {
          description: 'Curation item successfully deleted',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CurationItemDeleteSchemaSchema)),
            },
          },
        },
        '404': {
          description: 'Curation item not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ curationSetName: Type.String(), itemId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
