import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RoleSchema,
  RoleCollectionSchema,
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

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      description: 'Get a list of roles.\n\n*New in version 2.1.0*\n',
      operationId: 'get_roles',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RoleCollectionSchema)) },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List roles',
      tags: ['Role'],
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
    '/roles',
    describeRoute({
      description: 'Create a new role.\n\n*New in version 2.1.0*\n',
      operationId: 'post_role',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSchema)) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'Create a role',
      tags: ['Role'],
    }),
    validator('json', toStandardSchemaV1(RoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:role_name',
    describeRoute({
      description: 'Get a role.\n\n*New in version 2.1.0*\n',
      operationId: 'get_role',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSchema)) } },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a role',
      tags: ['Role'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:role_name',
    describeRoute({
      description: 'Delete a role.\n\n*New in version 2.1.0*\n',
      operationId: 'delete_role',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a role',
      tags: ['Role'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_name: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:role_name',
    describeRoute({
      description: 'Update a role.\n\n*New in version 2.1.0*\n',
      operationId: 'patch_role',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(RoleSchema)) } },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a role',
      tags: ['Role'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ update_mask: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator('json', toStandardSchemaV1(RoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
