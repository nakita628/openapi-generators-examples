import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
} from '../components'

export const userSettingsHandler = new Hono()
  .get('/user_settings', (c) => { throw new Error('Not implemented') })
  .post(
    '/user_settings',
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(UserSettingIdSchema),
        setting: Type.Optional(UserSettingNameSchema),
        user_id: Type.Optional(UserIdSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_settings/view/:userSettingId',
    tbValidator('param', Type.Object({ userSettingId: UserSettingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_settings/setSetting/:userId/:userSettingName',
    tbValidator(
      'param',
      Type.Object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
    ),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_settings/getSetting/:userId/:userSettingName',
    tbValidator(
      'param',
      Type.Object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_settings/delete/:userSettingId',
    tbValidator('param', Type.Object({ userSettingId: UserSettingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
