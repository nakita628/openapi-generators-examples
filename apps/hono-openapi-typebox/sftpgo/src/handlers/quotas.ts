import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(Type.Array(QuotaScanSchema))),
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
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          mode: Type.Optional(
            Type.Union([Type.Literal('add'), Type.Literal('reset')], {
              description:
                'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
              examples: ['reset'],
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(QuotaUsageSchema)),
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
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          mode: Type.Optional(
            Type.Union([Type.Literal('add'), Type.Literal('reset')], {
              description:
                'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
              examples: ['reset'],
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TransferQuotaUsageSchema)),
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
              schema: resolver(toStandardSchemaV1(Type.Array(FolderQuotaScanSchema))),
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
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(ApiResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          mode: Type.Optional(
            Type.Union([Type.Literal('add'), Type.Literal('reset')], {
              description:
                'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
              examples: ['reset'],
            }),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(QuotaUsageSchema)),
    (c) => { throw new Error('Not implemented') },
  )
