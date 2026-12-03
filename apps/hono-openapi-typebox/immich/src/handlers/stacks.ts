import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BulkIdsDtoSchema,
  StackCreateDtoSchema,
  StackResponseDtoSchema,
  StackUpdateDtoSchema,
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

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    describeRoute({
      description: 'Retrieve a list of stacks.',
      operationId: 'searchStacks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(StackResponseDtoSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve stacks',
      tags: ['Stacks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          primaryAssetId: Type.Optional(
            Type.String({
              format: 'uuid',
              pattern:
                '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks',
    describeRoute({
      description:
        'Create a new stack by providing a name and a list of asset IDs to include in the stack. If any of the provided asset IDs are primary assets of an existing stack, the existing stack will be merged into the newly created stack.',
      operationId: 'createStack',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StackResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Create a stack',
      tags: ['Stacks'],
    }),
    validator('json', toStandardSchemaV1(StackCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks',
    describeRoute({
      description: 'Delete multiple stacks by providing a list of stack IDs.',
      operationId: 'deleteStacks',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete stacks',
      tags: ['Stacks'],
    }),
    validator('json', toStandardSchemaV1(BulkIdsDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stacks/:id',
    describeRoute({
      description: 'Retrieve a specific stack by its ID.',
      operationId: 'getStack',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StackResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Retrieve a stack',
      tags: ['Stacks'],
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
    '/stacks/:id',
    describeRoute({
      description: 'Update an existing stack by its ID.',
      operationId: 'updateStack',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StackResponseDtoSchema)) },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update a stack',
      tags: ['Stacks'],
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
    validator('json', toStandardSchemaV1(StackUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stacks/:id',
    describeRoute({
      description: 'Delete a specific stack by its ID.',
      operationId: 'deleteStack',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Delete a stack',
      tags: ['Stacks'],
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
  .delete(
    '/stacks/:id/assets/:assetId',
    describeRoute({
      description: 'Remove a specific asset from a stack by providing the stack ID and asset ID.',
      operationId: 'removeAssetFromStack',
      responses: { '204': { description: '' } },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Remove an asset from a stack',
      tags: ['Stacks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          assetId: Type.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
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
