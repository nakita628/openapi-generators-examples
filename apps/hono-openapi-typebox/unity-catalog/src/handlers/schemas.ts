import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SchemaInfoSchema,
  CreateSchemaSchema,
  UpdateSchemaSchema,
  ListSchemasResponseSchema,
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

export const schemasHandler = new Hono()
  .get(
    '/schemas',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'listSchemas',
      summary: 'List schemas',
      description:
        'Gets an array of schemas for a catalog.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The schemas list was successfully retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListSchemasResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          catalog_name: Type.String(),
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
          page_token: Type.Optional(Type.String()),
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
    '/schemas',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'createSchema',
      summary: 'Create a schema',
      description: 'Creates a new schema in the specified catalog.\n',
      responses: {
        '200': {
          description: 'The new schema was successfully created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SchemaInfoSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/schemas/:full_name',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'getSchema',
      summary: 'Get a schema',
      description: 'Gets the specified schema for a catalog.\n',
      responses: {
        '200': {
          description: 'The schema was successfully retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SchemaInfoSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ full_name: Type.String() }))),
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
    '/schemas/:full_name',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'deleteSchema',
      summary: 'Delete a schema',
      description: 'Deletes the specified schema from the parent catalog.\n',
      responses: {
        '200': {
          description: 'The schema was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ full_name: Type.String() }))),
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
    '/schemas/:full_name',
    describeRoute({
      tags: ['Schemas'],
      operationId: 'updateSchema',
      summary: 'Update a schema',
      description: 'Updates the specified schema.\n',
      responses: {
        '200': {
          description: 'The schema was successfully updated.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SchemaInfoSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ full_name: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateSchemaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
