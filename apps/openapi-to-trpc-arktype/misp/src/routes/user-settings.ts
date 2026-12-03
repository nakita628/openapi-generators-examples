import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DashboardAccessUserSettingSchema,
  DashboardUserSettingSchema,
  DefaultRestSearchParametersUserSettingSchema,
  EventIndexHideColumnsUserSettingSchema,
  HomepageUserSettingSchema,
  PublishAlertFilterUserSettingSchema,
  TagNumericalValueOverrideUserSettingSchema,
  UserIdSchema,
  UserSettingIdSchema,
  UserSettingNameSchema,
  UserSettingSchema,
} from '../components'

const t = initTRPC.create()

export const userSettingsRouter = t.router({
  getUserSettings: t.procedure
    .output(type(type({ 'UserSetting?': UserSettingSchema })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSettings: t.procedure
    .input(
      type({
        'id?': UserSettingIdSchema,
        'setting?': UserSettingNameSchema,
        'user_id?': UserIdSchema,
      }),
    )
    .output(type(type({ 'UserSetting?': UserSettingSchema })).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettingsViewUserSettingId: t.procedure
    .input(type({ userSettingId: UserSettingIdSchema }))
    .output(type({ 'UserSetting?': UserSettingSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserSettingsSetSettingUserIdUserSettingName: t.procedure
    .input(
      type({
        userId: UserIdSchema,
        userSettingName: UserSettingNameSchema,
        body: type(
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
      }),
    )
    .output(type({ 'UserSetting?': UserSettingSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSettingsGetSettingUserIdUserSettingName: t.procedure
    .input(type({ userId: UserIdSchema, userSettingName: UserSettingNameSchema }))
    .output(type({ 'UserSetting?': UserSettingSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserSettingsDeleteUserSettingId: t.procedure
    .input(type({ userSettingId: UserSettingIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
