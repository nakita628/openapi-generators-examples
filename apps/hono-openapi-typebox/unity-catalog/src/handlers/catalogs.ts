import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CatalogInfoSchema,
  CreateCatalogSchema,
  UpdateCatalogSchema,
  ListCatalogsResponseSchema,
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

export const catalogsHandler = new Hono()
  .get(
    '/catalogs',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'listCatalogs',
      summary: 'List catalogs',
      description:
        'Lists the available catalogs. There is no guarantee of a specific ordering of the elements in the list.\n',
      responses: {
        '200': {
          description: 'The catalog list was successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListCatalogsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page_token: Type.Optional(Type.String()),
          max_results: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_browse: Type.Optional(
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
    '/catalogs',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'createCatalog',
      summary: 'Create a catalog',
      description: 'Creates a new catalog instance.\n',
      responses: {
        '200': {
          description: 'The new catalog was successfully created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CatalogInfoSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateCatalogSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/catalogs/:name',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'getCatalog',
      summary: 'Get a catalog',
      description: 'Gets the specified catalog.\n',
      responses: {
        '200': {
          description: 'The catalog was successfully retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CatalogInfoSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_browse: Type.Optional(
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
  .delete(
    '/catalogs/:name',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'deleteCatalog',
      summary: 'Delete a catalog',
      description: 'Deletes the catalog that matches the supplied name.\n',
      responses: {
        '200': {
          description: 'The catalog was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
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
  .patch(
    '/catalogs/:name',
    describeRoute({
      tags: ['Catalogs'],
      operationId: 'updateCatalog',
      summary: 'Update a catalog',
      description: 'Updates the catalog that matches the supplied name.\n',
      responses: {
        '200': {
          description: 'The catalog was successfully updated.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CatalogInfoSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateCatalogSchema)),
    (c) => { throw new Error('Not implemented') },
  )
