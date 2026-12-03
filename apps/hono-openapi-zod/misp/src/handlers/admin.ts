import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('json', UserNoIdSchema),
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
    validator('param', z.object({ userId: UserIdSchema })),
    validator('json', UserSchema),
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
    validator('param', z.object({ userId: UserIdSchema })),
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
    validator('param', z.object({ userId: UserIdSchema })),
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
    validator('json', OrganisationNoIdSchema),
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
    validator('param', z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) })),
    validator(
      'json',
      z.object({
        name: OrganisationNameSchema.exactOptional(),
        type: OrganisationTypeSchema.exactOptional(),
        nationality: z.string().nullable().exactOptional(),
        sector: z.string().nullable().exactOptional(),
        contacts: z.string().nullable().exactOptional(),
        description: z.string().nullable().exactOptional(),
        local: z.boolean().nullable().exactOptional(),
        uuid: z.uuid().nullable().exactOptional(),
        restricted_to_domain: z.array(z.hostname()).nullable().exactOptional(),
      }),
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
    validator('param', z.object({ organisationId: z.union([OrganisationIdSchema, UUIDSchema]) })),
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
      z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        id: LogIdSchema.exactOptional(),
        title: LogTitleSchema.exactOptional(),
        created: z
          .xor([DateRestSearchFilterSchema, DateIntervalRestSearchFilterSchema])
          .exactOptional(),
        model: ModelNameSchema.exactOptional(),
        model_id: ModelIdSchema.exactOptional(),
        action: LogActionTypeSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
        change: z
          .string()
          .meta({
            description: 'Text search for log change property',
            examples: ['%name () => (ORGNAME)%'],
          })
          .exactOptional(),
        email: z.email().exactOptional(),
        org: z
          .string()
          .meta({
            description: 'Text search for log organisation name property',
            examples: ['ORG_%'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Text search for log change property',
            examples: ['%updated by User%'],
          })
          .exactOptional(),
        ip: z.string().meta({ description: 'Text search for log ip property' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
