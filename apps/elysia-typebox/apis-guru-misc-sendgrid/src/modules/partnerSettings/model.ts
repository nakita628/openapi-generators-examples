import { t, type UnwrapSchema } from 'elysia'

export const PartnerSettingsModel = {
  GET_partner_settingsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GET_partner_settingsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GET_partner_settingsResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Object({
          description: t.String({ description: 'A description of this partner setting.' }),
          enabled: t.Boolean({
            description: 'Indicates if this partner setting has been enabled.',
          }),
          name: t.String({ description: 'The name of the partner setting.' }),
          title: t.String({ description: 'The title of the partner.' }),
        }),
      ),
    ),
  }),
  GETPartnerSettingsNewRelicHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHPartnerSettingsNewRelicHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHPartnerSettingsNewRelicBody: t.Object(
    {
      enable_subuser_statistics: t.Optional(
        t.Boolean({
          description:
            'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
        }),
      ),
      enabled: t.Optional(
        t.Boolean({ description: 'Indicates if this partner setting is enabled.' }),
      ),
      license_key: t.Optional(
        t.String({ description: 'The license key for your New Relic account.' }),
      ),
    },
    { example: { enable_subuser_statistics: true, enabled: true, license_key: '' } },
  ),
} as const

export type PartnerSettingsModel = {
  [k in keyof typeof PartnerSettingsModel]: UnwrapSchema<(typeof PartnerSettingsModel)[k]>
}
