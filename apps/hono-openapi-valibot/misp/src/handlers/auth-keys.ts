import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: PageSearchFilterSchema,
          limit: LimitSearchFilterSchema,
          id: AuthKeyIdSchema,
          uuid: UUIDSchema,
          authkey_start: v.pipe(
            v.string(),
            v.description('Search term matching the first 4 characters of the authkey'),
          ),
          authkey_end: v.pipe(
            v.string(),
            v.description('Search term matching the last 4 characters of the authkey'),
          ),
          created: DateRestSearchFilterSchema,
          expiration: DateRestSearchFilterSchema,
          read_only: IsReadOnlySchema,
          user_id: UserIdSchema,
          comment: v.string(),
          allowed_ips: v.pipe(
            v.string(),
            v.description('Stringified JSON array of the IP addresses.'),
            v.metadata({ examples: ['["127.0.0.1","127.0.0.2"]'] }),
          ),
          last_used: DateRestSearchFilterSchema,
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
    validator('param', v.object({ userId: UserIdSchema })),
    validator(
      'json',
      v.partial(
        v.object({
          uuid: UUIDSchema,
          read_only: IsReadOnlySchema,
          user_id: UserIdSchema,
          comment: v.string(),
          allowed_ips: v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.description('IP address'),
                v.metadata({ examples: ['127.0.0.1'] }),
              ),
            ),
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
    validator('param', v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) })),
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
    validator('param', v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) })),
    validator(
      'json',
      v.partial(
        v.object({
          read_only: IsReadOnlySchema,
          comment: v.string(),
          allowed_ips: v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.description('IP address'),
                v.metadata({ examples: ['127.0.0.1'] }),
              ),
            ),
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
    validator('param', v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
