import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AmountSchema,
  BalancePlatformConfigurationSchema,
  BalancePlatformConfigurationsSchema,
  BalancePlatformSchema,
  ConditionSchema,
  CreateScaInformationSchema,
  LimitStatusSchema,
  PaginatedAccountHoldersResponseSchema,
  ScopeSchema,
  TargetSchema,
  TargetUpdateSchema,
  TransactionRulesResponseSchema,
  TransferLimitListResponseSchema,
  TransferLimitSchema,
  TransferTypeSchema,
  WebhookSettingSchema,
  WebhookSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const balancePlatformsRouter = t.router({
  getBalancePlatformsId: t.procedure
    .input(type({ id: 'string' }))
    .output(BalancePlatformSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdAccountHolders: t.procedure
    .input(
      type({
        id: 'string',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PaginatedAccountHoldersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransactionRules: t.procedure
    .input(type({ id: 'string' }))
    .output(TransactionRulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdPayoutSchedules: t.procedure
    .input(type({ balancePlatformId: 'string', 'countryCode?': 'string', 'currency?': 'string' }))
    .output(BalancePlatformConfigurationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdPayoutSchedulesId: t.procedure
    .input(type({ balancePlatformId: 'string', id: 'string' }))
    .output(BalancePlatformConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings: t.procedure
    .input(type({ balancePlatformId: 'string', webhookId: 'string' }))
    .output(WebhookSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings: t.procedure
    .input(
      type({
        balancePlatformId: 'string',
        webhookId: 'string',
        'conditions?': type(type(ConditionSchema).array())
          .and(type('0 <= unknown[] <= 20'))
          .describe(
            'The array of conditions a balance change must meet for Adyen to send the webhook.',
          ),
        currency: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
          ),
        status: type("'active' | 'inactive'").describe(
          'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
        ),
        target: TargetSchema.describe(
          'The type and ID of the resource about whose balance changes you want to be notified.',
        ),
        type: type("'balance'").describe(
          'The type of the webhook you are configuring. Set to **balance**.',
        ),
      }),
    )
    .output(WebhookSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
    .input(type({ balancePlatformId: 'string', webhookId: 'string', settingId: 'string' }))
    .output(WebhookSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
    .input(type({ balancePlatformId: 'string', webhookId: 'string', settingId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
    .input(
      type({
        balancePlatformId: 'string',
        webhookId: 'string',
        settingId: 'string',
        'conditions?': type(type(type(ConditionSchema).array()).and(type('0 <= unknown[] <= 20')))
          .or('null')
          .describe(
            'The array of conditions a balance change must meet for Adyen to send the webhook.',
          ),
        'currency?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
          ),
        'status?': type("'active' | 'inactive'").describe(
          'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
        ),
        'target?': TargetUpdateSchema.describe(
          'The type and ID of the resource about whose balance changes you want to be notified.',
        ),
        'type?': type("'balance'").describe(
          'The type of the webhook you are configuring. Set to **balance**.',
        ),
      }),
    )
    .output(WebhookSettingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransferLimits: t.procedure
    .input(
      type({
        id: 'string',
        'scope?': ScopeSchema,
        'transferType?': TransferTypeSchema,
        'status?': LimitStatusSchema,
      }),
    )
    .output(TransferLimitListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalancePlatformsIdTransferLimits: t.procedure
    .input(
      type({
        id: 'string',
        amount: AmountSchema.describe(
          'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
        ),
        'endsAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
        ),
        'reference?': type('string').describe('Your reference for the transfer limit.'),
        'scaInformation?': CreateScaInformationSchema.describe(
          'Information for the Strong Customer Authentication (SCA)',
        ),
        scope: ScopeSchema.describe(
          'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
        ),
        'startsAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
        ),
        transferType: TransferTypeSchema.describe(
          'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
        ),
      }),
    )
    .output(TransferLimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransferLimitsTransferLimitId: t.procedure
    .input(type({ id: 'string', transferLimitId: 'string' }))
    .output(TransferLimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalancePlatformsIdTransferLimitsTransferLimitId: t.procedure
    .input(type({ id: 'string', transferLimitId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
