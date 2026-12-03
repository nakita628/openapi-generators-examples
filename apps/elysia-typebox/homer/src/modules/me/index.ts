import { Elysia, t } from 'elysia'
import {
  DashboardElementSchema,
  DataHeaderSchema,
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  IdResponseSchema,
  MessageSchema,
  MessageResponseSchema,
  MetaSchema,
  PaginationSchema,
  ProtocolHeaderSchema,
  UserProfileSchema,
  UserProfileResponseSchema,
  UserSettingSchema,
  UserSettingListResponseSchema,
  UserSettingUpsertSchema,
} from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({
    DashboardElement: DashboardElementSchema,
    DataHeader: DataHeaderSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    IdResponse: IdResponseSchema,
    Message: MessageSchema,
    MessageResponse: MessageResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
    ProtocolHeader: ProtocolHeaderSchema,
    UserProfile: UserProfileSchema,
    UserProfileResponse: UserProfileResponseSchema,
    UserSetting: UserSettingSchema,
    UserSettingListResponse: UserSettingListResponseSchema,
    UserSettingUpsert: UserSettingUpsertSchema,
  })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserProfileResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: ['Users'], summary: 'Current user profile', operationId: 'usersMe' },
  })
  .get('/me/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserSettingListResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: ['Settings'], summary: 'All user settings', operationId: 'userSettingsList' },
  })
  .put('/me/settings/:category', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MeModel.userSettingsUpsertParams,
    body: 'UserSettingUpsert',
    response: {
      200: 'IdResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Settings'],
      summary: 'Create/update settings by category',
      operationId: 'userSettingsUpsert',
    },
  })
  .delete('/me/settings/:category', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.userSettingsDeleteParams,
    response: { 204: t.Void(), 401: 'ErrorResponse', 404: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Settings'],
      summary: 'Delete settings by category',
      operationId: 'userSettingsDelete',
    },
  })
  .post('/me/dashboards/reset', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MessageResponse', 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Dashboards'],
      summary: 'Reset user dashboards',
      operationId: 'dashboardsReset',
    },
  })
