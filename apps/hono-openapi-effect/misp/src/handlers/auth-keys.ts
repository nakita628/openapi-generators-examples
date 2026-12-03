import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(PageSearchFilterSchema),
          limit: Schema.optionalKey(LimitSearchFilterSchema),
          id: Schema.optionalKey(AuthKeyIdSchema),
          uuid: Schema.optionalKey(UUIDSchema),
          authkey_start: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search term matching the first 4 characters of the authkey',
            }),
          ),
          authkey_end: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search term matching the last 4 characters of the authkey',
            }),
          ),
          created: Schema.optionalKey(DateRestSearchFilterSchema),
          expiration: Schema.optionalKey(DateRestSearchFilterSchema),
          read_only: Schema.optionalKey(IsReadOnlySchema),
          user_id: Schema.optionalKey(UserIdSchema),
          comment: Schema.optionalKey(Schema.String),
          allowed_ips: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Stringified JSON array of the IP addresses.',
              jsonSchemaExamples: ['["127.0.0.1","127.0.0.2"]'],
            }),
          ),
          last_used: Schema.optionalKey(DateRestSearchFilterSchema),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uuid: Schema.optionalKey(UUIDSchema),
          read_only: Schema.optionalKey(IsReadOnlySchema),
          user_id: Schema.optionalKey(UserIdSchema),
          comment: Schema.optionalKey(Schema.String),
          allowed_ips: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.annotate({
                  description: 'IP address',
                  jsonSchemaExamples: ['127.0.0.1'],
                }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          read_only: Schema.optionalKey(IsReadOnlySchema),
          comment: Schema.optionalKey(Schema.String),
          allowed_ips: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.annotate({
                  description: 'IP address',
                  jsonSchemaExamples: ['127.0.0.1'],
                }),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authKeyId: Schema.Union([AuthKeyIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
