import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          id: UserSettingIdSchema,
          setting: UserSettingNameSchema,
          user_id: UserIdSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_settings/view/:userSettingId',
    sValidator('param', v.object({ userSettingId: UserSettingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_settings/setSetting/:userId/:userSettingName',
    sValidator('param', v.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema })),
    sValidator(
      'json',
      v.union([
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
    sValidator('param', v.object({ userId: UserIdSchema, userSettingName: UserSettingNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_settings/delete/:userSettingId',
    sValidator('param', v.object({ userSettingId: UserSettingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
