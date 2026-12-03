import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UserIdSchema,
  DashboardUserSettingSchema,
  PublishAlertFilterUserSettingSchema,
  DashboardAccessUserSettingSchema,
  HomepageUserSettingSchema,
  DefaultRestSearchParametersUserSettingSchema,
  TagNumericalValueOverrideUserSettingSchema,
  EventIndexHideColumnsUserSettingSchema,
  UserSettingIdSchema,
  UserSettingNameSchema,
  GetUserSettingsResponseResponse,
  UserSettingResponseResponse,
  DeleteUserSettingResponseResponse,
  ApiErrorResponseResponse,
  NotFoundApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const userSettingsHandler = new Hono()
  .get(
    '/user_settings',
    describeRoute({
      summary: 'Get user settings',
      operationId: 'getUserSettings',
      tags: ['UserSettings'],
      responses: {
        '200': GetUserSettingsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_settings',
    describeRoute({
      summary: 'Search user settings',
      operationId: 'searchUserSettings',
      tags: ['UserSettings'],
      responses: {
        '200': GetUserSettingsResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'json',
      z.object({
        id: UserSettingIdSchema.exactOptional(),
        setting: UserSettingNameSchema.exactOptional(),
        user_id: UserIdSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_settings/view/:userSettingId',
    describeRoute({
      summary: 'Get user setting by id',
      operationId: 'getUserSettingById',
      tags: ['UserSettings'],
      responses: {
        '200': UserSettingResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ userSettingId: UserSettingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_settings/setSetting/:userId/:userSettingName',
    describeRoute({
      summary: 'Set user setting',
      operationId: 'setUserSetting',
      tags: ['UserSettings'],
      responses: {
        '200': UserSettingResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema })),
    validator(
      'json',
      z.union([
        DashboardUserSettingSchema,
        PublishAlertFilterUserSettingSchema,
        DashboardAccessUserSettingSchema,
        HomepageUserSettingSchema,
        DefaultRestSearchParametersUserSettingSchema,
        TagNumericalValueOverrideUserSettingSchema,
        EventIndexHideColumnsUserSettingSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_settings/getSetting/:userId/:userSettingName',
    describeRoute({
      summary: 'Get user setting by id',
      operationId: 'getUserSettingByName',
      tags: ['UserSettings'],
      responses: {
        '200': UserSettingResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_settings/delete/:userSettingId',
    describeRoute({
      summary: 'Delete user setting by id',
      operationId: 'deleteUserSettingById',
      tags: ['UserSettings'],
      responses: {
        '200': DeleteUserSettingResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        '404': NotFoundApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('param', z.object({ userSettingId: UserSettingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
