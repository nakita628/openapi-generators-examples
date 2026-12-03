import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(UserSettingIdSchema),
          setting: Schema.optionalKey(UserSettingNameSchema),
          user_id: Schema.optionalKey(UserIdSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_settings/view/:userSettingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userSettingId: UserSettingIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_settings/setSetting/:userId/:userSettingName',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_settings/delete/:userSettingId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userSettingId: UserSettingIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
