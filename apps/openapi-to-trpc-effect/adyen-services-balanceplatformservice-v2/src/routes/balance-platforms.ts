import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BalancePlatformSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdAccountHolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedAccountHoldersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransactionRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TransactionRulesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdPayoutSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatformId: Schema.String,
          countryCode: Schema.optionalKey(Schema.String),
          currency: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BalancePlatformConfigurationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdPayoutSchedulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ balancePlatformId: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BalancePlatformConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ balancePlatformId: Schema.String, webhookId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatformId: Schema.String,
          webhookId: Schema.String,
          conditions: Schema.optionalKey(
            Schema.Array(ConditionSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(20))
              .annotate({
                description:
                  'The array of conditions a balance change must meet for Adyen to send the webhook.',
              }),
          ),
          currency: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
          }),
          status: Schema.Literals(['active', 'inactive']).annotate({
            description:
              'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
          }),
          target: TargetSchema.annotate({
            description:
              'The type and ID of the resource about whose balance changes you want to be notified.',
          }),
          type: Schema.Literal('balance').annotate({
            description: 'The type of the webhook you are configuring. Set to **balance**.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSettingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatformId: Schema.String,
          webhookId: Schema.String,
          settingId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSettingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatformId: Schema.String,
          webhookId: Schema.String,
          settingId: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBalancePlatformsBalancePlatformIdWebhooksWebhookIdSettingsSettingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balancePlatformId: Schema.String,
          webhookId: Schema.String,
          settingId: Schema.String,
          conditions: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(ConditionSchema).check(Schema.isMinLength(0), Schema.isMaxLength(20)),
            ).annotate({
              description:
                'The array of conditions a balance change must meet for Adyen to send the webhook.',
            }),
          ),
          currency: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes) of the balance.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['active', 'inactive']).annotate({
              description:
                'The status of the webhook setting. Possible values:\n\n* **active**: You receive a balance webhook if any of the conditions in this setting are met.\n* **inactive**: You do not receive a balance webhook even if the conditions in this settings are met.',
            }),
          ),
          target: Schema.optionalKey(
            TargetUpdateSchema.annotate({
              description:
                'The type and ID of the resource about whose balance changes you want to be notified.',
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('balance').annotate({
              description: 'The type of the webhook you are configuring. Set to **balance**.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSettingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransferLimits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          scope: Schema.optionalKey(ScopeSchema),
          transferType: Schema.optionalKey(TransferTypeSchema),
          status: Schema.optionalKey(LimitStatusSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferLimitListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBalancePlatformsIdTransferLimits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          amount: AmountSchema.annotate({
            description:
              'The amount for the transfer limit. This is the maximum amount allowed per transfer or per day based on the `scope` of the limit.',
          }),
          endsAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time when the transfer limit becomes inactive. If you do not specify an end date, the limit stays active until you override it with a new limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.annotate({ description: 'Your reference for the transfer limit.' }),
          ),
          scaInformation: Schema.optionalKey(
            CreateScaInformationSchema.annotate({
              description: 'Information for the Strong Customer Authentication (SCA)',
            }),
          ),
          scope: ScopeSchema.annotate({
            description:
              'The scope to which the transfer limit applies. Possible values:\n* **perTransaction**: you set a maximum amount for each transfer made from the balance account or balance platform.\n* **perDay**: you set a maximum total amount for all transfers made from the balance account or balance platform in a day.',
          }),
          startsAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time when the transfer limit becomes active. If you specify a date in the future, we will schedule a transfer limit.\n\nFormat [ISO 8601](https://www.w3.org/TR/NOTE-datetime): **YYYY-MM-DDThh:mm:ss.sssTZD**',
            }),
          ),
          transferType: TransferTypeSchema.annotate({
            description:
              'The type of transfer to which the limit applies. Possible values:\n* **instant**: the limit applies to transfers with an **instant** priority.\n* **all**: the limit applies to all transfers, regardless of priority.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferLimitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBalancePlatformsIdTransferLimitsTransferLimitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransferLimitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBalancePlatformsIdTransferLimitsTransferLimitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, transferLimitId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
