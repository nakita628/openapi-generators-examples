import { t, type UnwrapSchema } from 'elysia'

export const BalanceplatformsModel = {
  getBalancePlatformsIdParams: t.Object({ balancePlatformId: t.String() }),
  getBalancePlatformsIdAccountHoldersParams: t.Object({ balancePlatformId: t.String() }),
  getBalancePlatformsIdAccountHoldersQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  getBalancePlatformsIdTransactionRulesParams: t.Object({ balancePlatformId: t.String() }),
  getBalancePlatformsBalancePlatformIdPayoutSchedulesParams: t.Object({
    balancePlatformId: t.String(),
  }),
  getBalancePlatformsBalancePlatformIdPayoutSchedulesQuery: t.Object({
    countryCode: t.Optional(t.String()),
    currency: t.Optional(t.String()),
  }),
  getBalancePlatformsBalancePlatformIdPayoutSchedulesIdParams: t.Object({
    balancePlatformId: t.String(),
    id: t.String(),
  }),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsParams: t.Object({
    balancePlatformId: t.String(),
    webhookId: t.String(),
  }),
  postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsParams: t.Object({
    balancePlatformId: t.String(),
    webhookId: t.String(),
  }),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdParams: t.Object({
    balancePlatformId: t.String(),
    webhookId: t.String(),
    settingId: t.String(),
  }),
  deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdParams: t.Object({
    balancePlatformId: t.String(),
    webhookId: t.String(),
    settingId: t.String(),
  }),
  patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingIdParams: t.Object({
    balancePlatformId: t.String(),
    webhookId: t.String(),
    settingId: t.String(),
  }),
  getBalancePlatformsIdTransferLimitsParams: t.Object({ balancePlatformId: t.String() }),
  getBalancePlatformsIdTransferLimitsQuery: t.Object({
    scope: t.Optional(
      t.UnionEnum(['perDay', 'perTransaction'], {
        description:
          'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
        default: undefined,
      }),
    ),
    transferType: t.Optional(
      t.UnionEnum(['instant', 'all'], {
        description:
          'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
        default: undefined,
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'pendingSCA', 'scheduled'], {
        description:
          'The status of the transfer limit. Possible values:   \n* **active**: the limit is currently active.\n* **inactive**: the limit is currently inactive.\n* **pendingSCA**: the limit is pending until your user performs SCA.\n* **scheduled**: the limit is scheduled to become active at a future date.',
        default: undefined,
      }),
    ),
  }),
  postBalancePlatformsIdTransferLimitsParams: t.Object({ balancePlatformId: t.String() }),
  getBalancePlatformsIdTransferLimitsTransferLimitIdParams: t.Object({
    balancePlatformId: t.String(),
    transferLimitId: t.String(),
  }),
  deleteBalancePlatformsIdTransferLimitsTransferLimitIdParams: t.Object({
    balancePlatformId: t.String(),
    transferLimitId: t.String(),
  }),
} as const

export type BalanceplatformsModel = {
  [k in keyof typeof BalanceplatformsModel]: UnwrapSchema<(typeof BalanceplatformsModel)[k]>
}
