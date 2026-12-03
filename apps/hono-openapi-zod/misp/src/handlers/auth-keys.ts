import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        id: AuthKeyIdSchema.exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        authkey_start: z
          .string()
          .meta({ description: 'Search term matching the first 4 characters of the authkey' })
          .exactOptional(),
        authkey_end: z
          .string()
          .meta({ description: 'Search term matching the last 4 characters of the authkey' })
          .exactOptional(),
        created: DateRestSearchFilterSchema.exactOptional(),
        expiration: DateRestSearchFilterSchema.exactOptional(),
        read_only: IsReadOnlySchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .string()
          .meta({
            description: 'Stringified JSON array of the IP addresses.',
            examples: ['["127.0.0.1","127.0.0.2"]'],
          })
          .exactOptional(),
        last_used: DateRestSearchFilterSchema.exactOptional(),
      }),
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
    validator('param', z.object({ userId: UserIdSchema })),
    validator(
      'json',
      z.object({
        uuid: UUIDSchema.exactOptional(),
        read_only: IsReadOnlySchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
          .nullable()
          .exactOptional(),
      }),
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
    validator('param', z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) })),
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
    validator('param', z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) })),
    validator(
      'json',
      z.object({
        read_only: IsReadOnlySchema.exactOptional(),
        comment: z.string().exactOptional(),
        allowed_ips: z
          .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
          .nullable()
          .exactOptional(),
      }),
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
    validator('param', z.object({ authKeyId: z.union([AuthKeyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
