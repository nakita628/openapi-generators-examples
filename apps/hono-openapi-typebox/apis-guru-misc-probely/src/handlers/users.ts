import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserTitleSchema,
  BadRequestErrorResponse,
  ForbiddenErrorResponse,
  NoContentResponse,
  NotFoundErrorResponse,
  UnauthorizedErrorResponse,
  UserResponse,
  UserListResponse,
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

export const usersHandler = new Hono()
  .get(
    '/users/',
    describeRoute({
      responses: { '200': UserListResponse, '401': UnauthorizedErrorResponse },
      summary: 'List users',
      tags: ['Users'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/',
    describeRoute({
      responses: { '201': UserResponse },
      summary: 'Create/Reactivate a user.',
      tags: ['Users'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: UserEmailSchema,
          is_admin: Type.Optional(UserIsAdminSchema),
          name: UserNameSchema,
          title: Type.Optional(UserTitleSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/',
    describeRoute({
      responses: {
        '200': UserResponse,
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Retrieve user',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/',
    describeRoute({
      responses: {
        '200': UserResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Update user',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: UserEmailSchema,
          is_admin: Type.Optional(UserIsAdminSchema),
          name: UserNameSchema,
          title: Type.Optional(UserTitleSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/',
    describeRoute({
      responses: {
        '204': NoContentResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Deactivate a user',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id/',
    describeRoute({
      responses: {
        '200': UserResponse,
        '400': BadRequestErrorResponse,
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': NotFoundErrorResponse,
      },
      summary: 'Partial update user',
      tags: ['Users'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: IdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: UserEmailSchema,
          is_admin: Type.Optional(UserIsAdminSchema),
          name: UserNameSchema,
          title: Type.Optional(UserTitleSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
