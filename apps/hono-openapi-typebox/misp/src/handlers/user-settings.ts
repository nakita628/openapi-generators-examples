import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(UserSettingIdSchema),
          setting: Type.Optional(UserSettingNameSchema),
          user_id: Type.Optional(UserIdSchema),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ userSettingId: UserSettingIdSchema }))),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          DashboardUserSettingSchema,
          PublishAlertFilterUserSettingSchema,
          DashboardAccessUserSettingSchema,
          HomepageUserSettingSchema,
          DefaultRestSearchParametersUserSettingSchema,
          TagNumericalValueOverrideUserSettingSchema,
          EventIndexHideColumnsUserSettingSchema,
        ]),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
      ),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ userSettingId: UserSettingIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
