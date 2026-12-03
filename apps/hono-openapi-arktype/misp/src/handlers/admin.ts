import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ userId: UserIdSchema })),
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
    validator('param', type({ userId: UserIdSchema })),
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
    validator('param', type({ userId: UserIdSchema })),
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
    validator('param', type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) })),
    validator(
      'json',
      type({
        'name?': OrganisationNameSchema,
        'type?': OrganisationTypeSchema,
        'nationality?': 'string | null',
        'sector?': 'string | null',
        'contacts?': 'string | null',
        'description?': 'string | null',
        'local?': 'boolean | null',
        'uuid?': 'string.uuid | null',
        'restricted_to_domain?': type(
          type(
            type(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ).array(),
        ).or('null'),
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
    validator('param', type({ organisationId: type(OrganisationIdSchema).or(UUIDSchema) })),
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
      type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'id?': LogIdSchema,
        'title?': LogTitleSchema,
        'created?': type(DateRestSearchFilterSchema).or(DateIntervalRestSearchFilterSchema),
        'model?': ModelNameSchema,
        'model_id?': ModelIdSchema,
        'action?': LogActionTypeSchema,
        'user_id?': UserIdSchema,
        'change?': type('string').describe('Text search for log change property'),
        'email?': 'string.email',
        'org?': type('string').describe('Text search for log organisation name property'),
        'description?': type('string').describe('Text search for log change property'),
        'ip?': type('string').describe('Text search for log ip property'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
