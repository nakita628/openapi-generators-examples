import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserIdSchema,
  UUIDSchema,
  IsReadOnlySchema,
  PageSearchFilterSchema,
  LimitSearchFilterSchema,
  DateRestSearchFilterSchema,
  AuthKeyIdSchema,
  GetAuthKeysResponseResponse,
  AddAuthKeyResponseResponse,
  AuthKeyResponseResponse,
  DeleteAuthKeyResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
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

export const authKeysHandler = new Hono()
  .get(
    '/auth_keys',
    describeRoute({
      summary: 'Get auth keys',
      operationId: 'getAuthKeys',
      tags: ['AuthKeys'],
      responses: {
        '200': GetAuthKeysResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys',
    describeRoute({
      summary: 'Search auth keys',
      operationId: 'searchAuthKeys',
      tags: ['AuthKeys'],
      responses: {
        '200': GetAuthKeysResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(PageSearchFilterSchema),
          limit: Type.Optional(LimitSearchFilterSchema),
          id: Type.Optional(AuthKeyIdSchema),
          uuid: Type.Optional(UUIDSchema),
          authkey_start: Type.Optional(
            Type.String({
              description: 'Search term matching the first 4 characters of the authkey',
            }),
          ),
          authkey_end: Type.Optional(
            Type.String({
              description: 'Search term matching the last 4 characters of the authkey',
            }),
          ),
          created: Type.Optional(DateRestSearchFilterSchema),
          expiration: Type.Optional(DateRestSearchFilterSchema),
          read_only: Type.Optional(IsReadOnlySchema),
          user_id: Type.Optional(UserIdSchema),
          comment: Type.Optional(Type.String()),
          allowed_ips: Type.Optional(
            Type.String({
              description: 'Stringified JSON array of the IP addresses.',
              examples: ['["127.0.0.1","127.0.0.2"]'],
            }),
          ),
          last_used: Type.Optional(DateRestSearchFilterSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/add/:userId',
    describeRoute({
      summary: 'Add auth keys',
      operationId: 'addAuthKey',
      tags: ['AuthKeys'],
      responses: {
        '200': AddAuthKeyResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: UserIdSchema }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          uuid: Type.Optional(UUIDSchema),
          read_only: Type.Optional(IsReadOnlySchema),
          user_id: Type.Optional(UserIdSchema),
          comment: Type.Optional(Type.String()),
          allowed_ips: Type.Optional(
            Type.Union([
              Type.Array(Type.String({ description: 'IP address', examples: ['127.0.0.1'] })),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth_keys/view/:authKeyId',
    describeRoute({
      summary: 'View auth key',
      operationId: 'getAuthKeyById',
      tags: ['AuthKeys'],
      responses: {
        '200': AuthKeyResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ authKeyId: Type.Union([AuthKeyIdSchema, UUIDSchema]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/edit/:authKeyId',
    describeRoute({
      summary: 'Edit auth key',
      operationId: 'editAuthKey',
      tags: ['AuthKeys'],
      responses: {
        '200': AuthKeyResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ authKeyId: Type.Union([AuthKeyIdSchema, UUIDSchema]) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          read_only: Type.Optional(IsReadOnlySchema),
          comment: Type.Optional(Type.String()),
          allowed_ips: Type.Optional(
            Type.Union([
              Type.Array(Type.String({ description: 'IP address', examples: ['127.0.0.1'] })),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth_keys/delete/:authKeyId',
    describeRoute({
      summary: 'Delete auth key',
      operationId: 'deleteAuthKey',
      tags: ['AuthKeys'],
      responses: {
        '200': DeleteAuthKeyResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ authKeyId: Type.Union([AuthKeyIdSchema, UUIDSchema]) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
