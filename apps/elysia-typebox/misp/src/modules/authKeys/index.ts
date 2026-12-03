import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  AuthKeySchema,
  AuthKeyIdSchema,
  DateRestSearchFilterSchema,
  IsReadOnlySchema,
  LimitSearchFilterSchema,
  NotFoundApiErrorSchema,
  NullableTimestampSchema,
  OrganisationIdSchema,
  PageSearchFilterSchema,
  TimestampSchema,
  UUIDSchema,
  UnauthorizedApiErrorSchema,
  UserIdSchema,
} from '../../components/schemas'
import { AuthKeysModel } from './model'

export const authKeys = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    AuthKey: AuthKeySchema,
    AuthKeyId: AuthKeyIdSchema,
    DateRestSearchFilter: DateRestSearchFilterSchema,
    IsReadOnly: IsReadOnlySchema,
    LimitSearchFilter: LimitSearchFilterSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    NullableTimestamp: NullableTimestampSchema,
    OrganisationId: OrganisationIdSchema,
    PageSearchFilter: PageSearchFilterSchema,
    Timestamp: TimestampSchema,
    UUID: UUIDSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
    UserId: UserIdSchema,
  })
  .get('/auth_keys', () => { throw new Error('Not implemented') }, {
    response: {
      200: AuthKeysModel.getAuthKeysResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['AuthKeys'], summary: 'Get auth keys', operationId: 'getAuthKeys' },
  })
  .post('/auth_keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: AuthKeysModel.searchAuthKeysBody,
    response: {
      200: AuthKeysModel.searchAuthKeysResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['AuthKeys'], summary: 'Search auth keys', operationId: 'searchAuthKeys' },
  })
  .post('/auth_keys/add/:userId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthKeysModel.addAuthKeyParams,
    body: AuthKeysModel.addAuthKeyBody,
    response: {
      200: AuthKeysModel.addAuthKeyResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['AuthKeys'], summary: 'Add auth keys', operationId: 'addAuthKey' },
  })
  .get('/auth_keys/view/:authKeyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthKeysModel.getAuthKeyByIdParams,
    response: {
      200: AuthKeysModel.getAuthKeyByIdResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['AuthKeys'], summary: 'View auth key', operationId: 'getAuthKeyById' },
  })
  .post('/auth_keys/edit/:authKeyId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AuthKeysModel.editAuthKeyParams,
    body: AuthKeysModel.editAuthKeyBody,
    response: {
      200: AuthKeysModel.editAuthKeyResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['AuthKeys'], summary: 'Edit auth key', operationId: 'editAuthKey' },
  })
  .delete('/auth_keys/delete/:authKeyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AuthKeysModel.deleteAuthKeyParams,
    response: {
      200: AuthKeysModel.deleteAuthKeyResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['AuthKeys'], summary: 'Delete auth key', operationId: 'deleteAuthKey' },
  })
