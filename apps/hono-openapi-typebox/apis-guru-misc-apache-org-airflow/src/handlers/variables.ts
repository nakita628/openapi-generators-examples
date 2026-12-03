import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  VariableSchema,
  VariableCollectionSchema,
  BadRequestResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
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

export const variablesHandler = new Hono()
  .get(
    '/variables',
    describeRoute({
      description:
        'The collection does not contain data. To get data, you must get a single entity.',
      operationId: 'get_variables',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(VariableCollectionSchema)) },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List variables',
      tags: ['Variable'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_by: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/variables',
    describeRoute({
      operationId: 'post_variables',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'Create a variable',
      tags: ['Variable'],
    }),
    validator('json', toStandardSchemaV1(VariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/variables/:variable_key',
    describeRoute({
      description: 'Get a variable by key.',
      operationId: 'get_variable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a variable',
      tags: ['Variable'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variable_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/variables/:variable_key',
    describeRoute({
      operationId: 'delete_variable',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a variable',
      tags: ['Variable'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variable_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/variables/:variable_key',
    describeRoute({
      description: 'Update a variable by key.',
      operationId: 'patch_variable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a variable',
      tags: ['Variable'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ variable_key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ update_mask: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator('json', toStandardSchemaV1(VariableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
