import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CollectionAliasSchemaSchema,
  CollectionAliasSchema,
  CollectionAliasesResponseSchema,
  ApiResponseSchema,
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

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    describeRoute({
      tags: ['collections'],
      summary: 'List all aliases',
      description: 'List all aliases and the corresponding collections that they map to.',
      operationId: 'getAliases',
      responses: {
        '200': {
          description: 'List of all collection aliases',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollectionAliasesResponseSchema)),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/aliases/:aliasName',
    describeRoute({
      tags: ['collections'],
      summary: 'Retrieve an alias',
      description: 'Find out which collection an alias points to by fetching it',
      operationId: 'getAlias',
      responses: {
        '200': {
          description: 'Collection alias fetched',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionAliasSchema)) },
          },
        },
        '404': {
          description: 'The alias was not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ aliasName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/aliases/:aliasName',
    describeRoute({
      tags: ['collections'],
      summary: 'Create or update a collection alias',
      description:
        "Create or update a collection alias. An alias is a virtual collection name that points to a real collection. If you're familiar with symbolic links on Linux, it's very similar to that. Aliases are useful when you want to reindex your data in the background on a new collection and switch your application to it without any changes to your code.",
      operationId: 'upsertAlias',
      responses: {
        '200': {
          description: 'The collection alias was created/updated',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionAliasSchema)) },
          },
        },
        '400': {
          description: 'Bad request, see error message for details',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
        '404': {
          description: 'Alias not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ aliasName: Type.String() }))),
    validator('json', toStandardSchemaV1(CollectionAliasSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/aliases/:aliasName',
    describeRoute({
      tags: ['collections'],
      summary: 'Delete an alias',
      operationId: 'deleteAlias',
      responses: {
        '200': {
          description: 'Collection alias was deleted',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionAliasSchema)) },
          },
        },
        '404': {
          description: 'Alias not found',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ aliasName: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
