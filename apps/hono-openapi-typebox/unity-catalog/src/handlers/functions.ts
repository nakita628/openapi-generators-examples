import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateFunctionRequestSchema,
  UpdateFunctionSchema,
  FunctionInfoSchema,
  ListFunctionsResponseSchema,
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

export const functionsHandler = new Hono()
  .get(
    '/functions',
    describeRoute({
      tags: ['Functions'],
      operationId: 'listFunctions',
      summary: 'List functions',
      description:
        'List functions within the specified parent catalog and schema.\nThere is no guarantee of a specific ordering of the elements in the array.\n',
      responses: {
        '200': {
          description: 'The function list was successfully retrieved.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListFunctionsResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          catalog_name: Type.String(),
          schema_name: Type.String(),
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
    '/functions',
    describeRoute({
      tags: ['Functions'],
      operationId: 'createFunction',
      summary:
        'Create a function.\nWARNING: This API is experimental and will change in future versions.\n',
      description:
        'Creates a new function instance.\nWARNING: This API is experimental and will change in future versions.\n',
      responses: {
        '200': {
          description: 'The new function was successfully created.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FunctionInfoSchema)) },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(CreateFunctionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/:name',
    describeRoute({
      tags: ['Functions'],
      operationId: 'getFunction',
      summary: 'Get a function',
      description: 'Gets a function from within a parent catalog and schema.',
      responses: {
        '200': {
          description: 'The function was successfully retrieved.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FunctionInfoSchema)) },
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
    '/functions/:name',
    describeRoute({
      tags: ['Functions'],
      operationId: 'deleteFunction',
      summary: 'Delete a function',
      description: 'Deletes the function that matches the supplied name.',
      responses: {
        '200': {
          description: 'The function was successfully deleted.',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/functions/:name',
    describeRoute({
      tags: ['Functions'],
      operationId: 'updateFunction',
      summary: 'Update a function owner',
      description: 'Transfers ownership of a function to an existing user.',
      responses: {
        '200': {
          description: 'The function owner was successfully updated.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FunctionInfoSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateFunctionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
