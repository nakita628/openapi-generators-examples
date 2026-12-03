import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'id?': UserSettingIdSchema,
        'setting?': UserSettingNameSchema,
        'user_id?': UserIdSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_settings/view/:userSettingId',
    sValidator('param', type({ userSettingId: UserSettingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user_settings/setSetting/:userId/:userSettingName',
    sValidator('param', type({ userId: UserIdSchema, userSettingName: UserSettingNameSchema })),
    sValidator(
      'json',
      type(
        type(
          type(
            type(
              type(type(DashboardUserSettingSchema).or(PublishAlertFilterUserSettingSchema)).or(
                DashboardAccessUserSettingSchema,
              ),
            ).or(HomepageUserSettingSchema),
          ).or(DefaultRestSearchParametersUserSettingSchema),
        ).or(TagNumericalValueOverrideUserSettingSchema),
      ).or(EventIndexHideColumnsUserSettingSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user_settings/getSetting/:userId/:userSettingName',
    sValidator('param', type({ userId: UserIdSchema, userSettingName: UserSettingNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user_settings/delete/:userSettingId',
    sValidator('param', type({ userSettingId: UserSettingIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
