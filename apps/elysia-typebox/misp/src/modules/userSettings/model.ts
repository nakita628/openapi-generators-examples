import { t, type UnwrapSchema } from 'elysia'
import {
  DashboardAccessUserSettingSchema,
  DashboardUserSettingSchema,
  DefaultRestSearchParametersUserSettingSchema,
  EventIndexHideColumnsUserSettingSchema,
  HomepageUserSettingSchema,
  PublishAlertFilterUserSettingSchema,
  TagNumericalValueOverrideUserSettingSchema,
  UserIdSchema,
  UserSettingSchema,
  UserSettingIdSchema,
  UserSettingNameSchema,
} from '../../components/schemas'

export const UserSettingsModel = {
  getUserSettingsResponse200: t.Array(t.Object({ UserSetting: t.Optional(UserSettingSchema) })),
  searchUserSettingsBody: t.Object({
    id: t.Optional(UserSettingIdSchema),
    setting: t.Optional(UserSettingNameSchema),
    user_id: t.Optional(UserIdSchema),
  }),
  searchUserSettingsResponse200: t.Array(t.Object({ UserSetting: t.Optional(UserSettingSchema) })),
  getUserSettingByIdParams: t.Object({
    userSettingId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  getUserSettingByIdResponse200: t.Object({ UserSetting: t.Optional(UserSettingSchema) }),
  setUserSettingParams: t.Object({
    userId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
    userSettingName: t.UnionEnum(
      [
        'publish_alert_filter',
        'dashboard_access',
        'dashboard',
        'homepage',
        'default_restsearch_parameters',
        'tag_numerical_value_override',
        'event_index_hide_columns',
      ],
      { default: undefined },
    ),
  }),
  setUserSettingBody: t.Union([
    DashboardUserSettingSchema,
    PublishAlertFilterUserSettingSchema,
    DashboardAccessUserSettingSchema,
    HomepageUserSettingSchema,
    DefaultRestSearchParametersUserSettingSchema,
    TagNumericalValueOverrideUserSettingSchema,
    EventIndexHideColumnsUserSettingSchema,
  ]),
  setUserSettingResponse200: t.Object({ UserSetting: t.Optional(UserSettingSchema) }),
  getUserSettingByNameParams: t.Object({
    userId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
    userSettingName: t.UnionEnum(
      [
        'publish_alert_filter',
        'dashboard_access',
        'dashboard',
        'homepage',
        'default_restsearch_parameters',
        'tag_numerical_value_override',
        'event_index_hide_columns',
      ],
      { default: undefined },
    ),
  }),
  getUserSettingByNameResponse200: t.Object({ UserSetting: t.Optional(UserSettingSchema) }),
  deleteUserSettingByIdParams: t.Object({
    userSettingId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  deleteUserSettingByIdResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Setting deleted.' })),
    message: t.Optional(t.String({ example: 'Setting deleted.' })),
    url: t.Optional(t.String({ example: '/user_settings/delete/1234' })),
  }),
} as const

export type UserSettingsModel = {
  [k in keyof typeof UserSettingsModel]: UnwrapSchema<(typeof UserSettingsModel)[k]>
}
