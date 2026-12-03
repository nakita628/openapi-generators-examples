import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClickTrackingSchema,
  GoogleAnalyticsSettingsSchema,
  SubscriptionTrackingSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const trackingSettingsRouter = t.router({
  getTrackingSettings: t.procedure
    .output(
      type({
        'result?': type(
          type({
            'description?': type('string').describe(
              'A description about the event that is being tracked.',
            ),
            'enabled?': type('boolean').describe(
              'Indicates if this tracking setting is currently enabled.',
            ),
            'name?': type('string').describe('The name of the event being tracked.'),
            'title?': type('string').describe('The title of the tracking setting.'),
          }),
        )
          .array()
          .describe('The list of all tracking settings.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsClick: t.procedure.output(ClickTrackingSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTrackingSettingsClick: t.procedure
    .input(
      type({
        'enabled?': type('boolean').describe('The setting you want to use for click tracking.'),
      }),
    )
    .output(ClickTrackingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsGoogleAnalytics: t.procedure
    .output(GoogleAnalyticsSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingSettingsGoogleAnalytics: t.procedure
    .input(GoogleAnalyticsSettingsSchema)
    .output(GoogleAnalyticsSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsOpen: t.procedure
    .output(type({ enabled: type('boolean').describe('Indicates if open tracking is enabled.') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingSettingsOpen: t.procedure
    .input(
      type({
        'enabled?': type('boolean').describe(
          'The new status that you want to set for open tracking.',
        ),
      }),
    )
    .output(type({ enabled: type('boolean').describe('Indicates if open tracking is enabled.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsSubscription: t.procedure
    .output(SubscriptionTrackingSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingSettingsSubscription: t.procedure
    .input(SubscriptionTrackingSettingsSchema)
    .output(SubscriptionTrackingSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
