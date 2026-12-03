import { t, type UnwrapSchema } from 'elysia'

export const TrackingSettingsModel = {
  GET_tracking_settingsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GET_tracking_settingsResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Object({
          description: t.Optional(
            t.String({ description: 'A description about the event that is being tracked.' }),
          ),
          enabled: t.Optional(
            t.Boolean({ description: 'Indicates if this tracking setting is currently enabled.' }),
          ),
          name: t.Optional(t.String({ description: 'The name of the event being tracked.' })),
          title: t.Optional(t.String({ description: 'The title of the tracking setting.' })),
        }),
        { description: 'The list of all tracking settings.' },
      ),
    ),
  }),
  GETTrackingSettingsClickHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHTrackingSettingsClickHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHTrackingSettingsClickBody: t.Object(
    {
      enabled: t.Optional(
        t.Boolean({ description: 'The setting you want to use for click tracking.' }),
      ),
    },
    { example: { enabled: true } },
  ),
  GETTrackingSettingsGoogleAnalyticsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHTrackingSettingsGoogleAnalyticsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETTrackingSettingsOpenHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETTrackingSettingsOpenResponse200: t.Object({
    enabled: t.Boolean({ description: 'Indicates if open tracking is enabled.' }),
  }),
  PATCHTrackingSettingsOpenHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHTrackingSettingsOpenBody: t.Object(
    {
      enabled: t.Optional(
        t.Boolean({ description: 'The new status that you want to set for open tracking.' }),
      ),
    },
    { example: { enabled: true } },
  ),
  PATCHTrackingSettingsOpenResponse200: t.Object({
    enabled: t.Boolean({ description: 'Indicates if open tracking is enabled.' }),
  }),
  GETTrackingSettingsSubscriptionHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHTrackingSettingsSubscriptionHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
} as const

export type TrackingSettingsModel = {
  [k in keyof typeof TrackingSettingsModel]: UnwrapSchema<(typeof TrackingSettingsModel)[k]>
}
