import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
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
} from '../components'

export const userSettingsHandler = new Hono()
  .get('/user_settings', (c) => { throw new Error('Not implemented') })
  .post(
    '/user_settings',
    sValidator(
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
    sValidator('param', z.object({ userSettingId: UserSettingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_settings/setSetting/:userId/:userSettingName',
    sValidator('param', z.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema })),
    sValidator(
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
    sValidator('param', z.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_settings/delete/:userSettingId',
    sValidator('param', z.object({ userSettingId: UserSettingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
