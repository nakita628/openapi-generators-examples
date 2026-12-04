import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  QuotaUsageSchema,
  TransferQuotaUsageSchema,
  QuotaScanSchema,
  FolderQuotaScanSchema,
  ApiResponseSchema,
  BadRequestResponse,
  UnauthorizedResponse,
  ForbiddenResponse,
  NotFoundResponse,
  ConflictResponse,
  InternalServerErrorResponse,
  DefaultResponseResponse,
} from '../components'

export const quotasHandler = new Hono()
  .get(
    '/quotas/users/scans',
    describeRoute({
      tags: ['quota'],
      summary: 'Get active user quota scans',
      description: 'Returns the active user quota scans',
      operationId: 'get_users_quota_scans',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(QuotaScanSchema))),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotas/users/:username/scan',
    describeRoute({
      tags: ['quota'],
      summary: 'Start a user quota scan',
      description:
        'Starts a new quota scan for the given user. A quota scan updates the number of files and their total size for the specified user and the virtual folders, if any, included in his quota',
      operationId: 'start_user_quota_scan',
      responses: {
        '202': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'Scan started' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/usage',
    describeRoute({
      tags: ['quota'],
      summary: 'Update disk quota usage limits',
      description: 'Sets the current used quota limits for the given user',
      operationId: 'user_quota_update_usage',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'Quota updated' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['add', 'reset']).annotate({
              description:
                'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
              jsonSchemaExamples: ['reset'],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(QuotaUsageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/users/:username/transfer-usage',
    describeRoute({
      tags: ['quota'],
      summary: 'Update transfer quota usage limits',
      description: 'Sets the current used transfer quota limits for the given user',
      operationId: 'user_transfer_quota_update_usage',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'Quota updated' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['add', 'reset']).annotate({
              description:
                'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
              jsonSchemaExamples: ['reset'],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TransferQuotaUsageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotas/folders/scans',
    describeRoute({
      tags: ['quota'],
      summary: 'Get active folder quota scans',
      description: 'Returns the active folder quota scans',
      operationId: 'get_folders_quota_scans',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FolderQuotaScanSchema))),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotas/folders/:name/scan',
    describeRoute({
      tags: ['quota'],
      summary: 'Start a folder quota scan',
      description:
        'Starts a new quota scan for the given folder. A quota scan update the number of files and their total size for the specified folder',
      operationId: 'start_folder_quota_scan',
      responses: {
        '202': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'Scan started' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotas/folders/:name/usage',
    describeRoute({
      tags: ['quota'],
      summary: 'Update folder quota usage limits',
      description: 'Sets the current used quota limits for the given folder',
      operationId: 'folder_quota_update_usage',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)),
              example: { message: 'Quota updated' },
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '409': ConflictResponse,
        '500': InternalServerErrorResponse,
        default: DefaultResponseResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['add', 'reset']).annotate({
              description:
                'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
              jsonSchemaExamples: ['reset'],
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(QuotaUsageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
