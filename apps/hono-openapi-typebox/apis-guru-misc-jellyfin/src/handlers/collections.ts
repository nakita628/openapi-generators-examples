import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CollectionCreationResultSchema } from '../components'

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

export const collectionsHandler = new Hono()
  .post(
    '/Collections',
    describeRoute({
      operationId: 'CreateCollection',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollectionCreationResultSchema)),
            },
            'application/json; profile="CamelCase"': {
              schema: resolver(toStandardSchemaV1(CollectionCreationResultSchema)),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(toStandardSchemaV1(CollectionCreationResultSchema)),
            },
          },
          description: 'Collection created.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Creates a new collection.',
      tags: ['Collection'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.Union([Type.String({ description: 'The name of the collection.' }), Type.Null()]),
          ),
          ids: Type.Optional(
            Type.Union([
              Type.Array(Type.String(), { description: 'Item Ids to add to the collection.' }),
              Type.Null(),
            ]),
          ),
          parentId: Type.Optional(
            Type.Union([
              Type.String({
                format: 'uuid',
                description: 'Optional. Create the collection within a specific folder.',
              }),
              Type.Null(),
            ]),
          ),
          isLocked: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Collections/:collectionId/Items',
    describeRoute({
      operationId: 'AddToCollection',
      responses: {
        '204': { description: 'Items added to collection.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Adds items to a collection.',
      tags: ['Collection'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collectionId: Type.String({ format: 'uuid', description: 'The collection id.' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(Type.String({ format: 'uuid' }), {
            description: 'Item ids, comma delimited.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Collections/:collectionId/Items',
    describeRoute({
      operationId: 'RemoveFromCollection',
      responses: {
        '204': { description: 'Items removed from collection.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Removes items from a collection.',
      tags: ['Collection'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collectionId: Type.String({ format: 'uuid', description: 'The collection id.' }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(Type.String({ format: 'uuid' }), {
            description: 'Item ids, comma delimited.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
