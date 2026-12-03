import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserIdSchema,
  UserNoIdSchema,
  UserSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  OrganisationTypeSchema,
  OrganisationNoIdSchema,
  LogActionTypeSchema,
  LogIdSchema,
  LogTitleSchema,
  UUIDSchema,
  PageSearchFilterSchema,
  LimitSearchFilterSchema,
  DateRestSearchFilterSchema,
  DateIntervalRestSearchFilterSchema,
  ModelIdSchema,
  ModelNameSchema,
  UserResponseResponse,
  UserListResponseResponse,
  ExtendedUserResponseResponse,
  DeleteUserResponseResponse,
  OrganisationResponseResponse,
  DeleteOrganisationResponseResponse,
  GetLogsResponseResponse,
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

export const adminHandler = new Hono()
  .post(
    '/admin/users/add',
    describeRoute({
      summary: 'Add user',
      operationId: 'addUser',
      tags: ['Users'],
      responses: {
        '200': UserResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(UserNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/users/edit/:userId',
    describeRoute({
      summary: 'Edit user',
      operationId: 'editUser',
      tags: ['Users'],
      responses: {
        '200': UserResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: UserIdSchema }))),
    validator('json', toStandardSchemaV1(UserSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/users/delete/:userId',
    describeRoute({
      summary: 'Delete user',
      operationId: 'deleteUser',
      tags: ['Users'],
      responses: {
        '200': DeleteUserResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users',
    describeRoute({
      summary: 'Get users',
      operationId: 'getUsers',
      tags: ['Users'],
      responses: {
        '200': UserListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/users/view/:userId',
    describeRoute({
      summary: 'Get user by ID',
      operationId: 'getUserById',
      tags: ['Users'],
      responses: {
        '200': ExtendedUserResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: UserIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/organisations/add',
    describeRoute({
      summary: 'Add organisation',
      operationId: 'addOrganisation',
      tags: ['Organisations'],
      responses: {
        '200': OrganisationResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(OrganisationNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/admin/organisations/edit/:organisationId',
    describeRoute({
      summary: 'Edit organisation',
      operationId: 'editOrganisation',
      tags: ['Organisations'],
      responses: {
        '200': OrganisationResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organisationId: Type.Union([OrganisationIdSchema, UUIDSchema]) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(OrganisationNameSchema),
          type: Type.Optional(OrganisationTypeSchema),
          nationality: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          sector: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          contacts: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          local: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
          uuid: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
          restricted_to_domain: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/admin/organisations/delete/:organisationId',
    describeRoute({
      summary: 'Delete organisation',
      operationId: 'deleteOrganisation',
      tags: ['Organisations'],
      responses: {
        '200': DeleteOrganisationResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ organisationId: Type.Union([OrganisationIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/admin/logs',
    describeRoute({
      summary: 'Get instance logs',
      operationId: 'getLogs',
      tags: ['Logs'],
      responses: {
        '200': GetLogsResponseResponse,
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
          id: Type.Optional(LogIdSchema),
          title: Type.Optional(LogTitleSchema),
          created: Type.Optional(
            Type.Union([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema]),
          ),
          model: Type.Optional(ModelNameSchema),
          model_id: Type.Optional(ModelIdSchema),
          action: Type.Optional(LogActionTypeSchema),
          user_id: Type.Optional(UserIdSchema),
          change: Type.Optional(
            Type.String({
              description: 'Text search for log change property',
              examples: ['%name () => (ORGNAME)%'],
            }),
          ),
          email: Type.Optional(Type.String({ format: 'email' })),
          org: Type.Optional(
            Type.String({
              description: 'Text search for log organisation name property',
              examples: ['ORG_%'],
            }),
          ),
          description: Type.Optional(
            Type.String({
              description: 'Text search for log change property',
              examples: ['%updated by User%'],
            }),
          ),
          ip: Type.Optional(Type.String({ description: 'Text search for log ip property' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
