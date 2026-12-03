import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  DashboardAccessUserSettingSchema,
  DashboardUserSettingSchema,
  DefaultRestSearchParametersUserSettingSchema,
  EventIndexHideColumnsUserSettingSchema,
  HomepageUserSettingSchema,
  NotFoundApiErrorSchema,
  PublishAlertFilterUserSettingSchema,
  TagNumericalValueOverrideUserSettingSchema,
  TimestampSchema,
  UnauthorizedApiErrorSchema,
  UserIdSchema,
  UserSettingSchema,
  UserSettingIdSchema,
  UserSettingNameSchema,
} from '../../components/schemas'
import { UserSettingsModel } from './model'

export const userSettings = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    DashboardAccessUserSetting: DashboardAccessUserSettingSchema,
    DashboardUserSetting: DashboardUserSettingSchema,
    DefaultRestSearchParametersUserSetting: DefaultRestSearchParametersUserSettingSchema,
    EventIndexHideColumnsUserSetting: EventIndexHideColumnsUserSettingSchema,
    HomepageUserSetting: HomepageUserSettingSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    PublishAlertFilterUserSetting: PublishAlertFilterUserSettingSchema,
    TagNumericalValueOverrideUserSetting: TagNumericalValueOverrideUserSettingSchema,
    Timestamp: TimestampSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
    UserId: UserIdSchema,
    UserSetting: UserSettingSchema,
    UserSettingId: UserSettingIdSchema,
    UserSettingName: UserSettingNameSchema,
  })
  .get('/user_settings', () => { throw new Error('Not implemented') }, {
    response: {
      200: UserSettingsModel.getUserSettingsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['UserSettings'],
      summary: 'Get user settings',
      operationId: 'getUserSettings',
    },
  })
  .post('/user_settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: UserSettingsModel.searchUserSettingsBody,
    response: {
      200: UserSettingsModel.searchUserSettingsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['UserSettings'],
      summary: 'Search user settings',
      operationId: 'searchUserSettings',
    },
  })
  .get('/user_settings/view/:userSettingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserSettingsModel.getUserSettingByIdParams,
    response: {
      200: UserSettingsModel.getUserSettingByIdResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['UserSettings'],
      summary: 'Get user setting by id',
      operationId: 'getUserSettingById',
    },
  })
  .post('/user_settings/setSetting/:userId/:userSettingName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: UserSettingsModel.setUserSettingParams,
    body: UserSettingsModel.setUserSettingBody,
    response: {
      200: UserSettingsModel.setUserSettingResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: { tags: ['UserSettings'], summary: 'Set user setting', operationId: 'setUserSetting' },
  })
  .get('/user_settings/getSetting/:userId/:userSettingName', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserSettingsModel.getUserSettingByNameParams,
    response: {
      200: UserSettingsModel.getUserSettingByNameResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['UserSettings'],
      summary: 'Get user setting by id',
      operationId: 'getUserSettingByName',
    },
  })
  .delete('/user_settings/delete/:userSettingId', ({ params }) => { throw new Error('Not implemented') }, {
    params: UserSettingsModel.deleteUserSettingByIdParams,
    response: {
      200: UserSettingsModel.deleteUserSettingByIdResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['UserSettings'],
      summary: 'Delete user setting by id',
      operationId: 'deleteUserSettingById',
    },
  })
