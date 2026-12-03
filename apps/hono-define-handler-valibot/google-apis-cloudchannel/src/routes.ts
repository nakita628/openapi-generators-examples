import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GoogleCloudChannelV1ActivateEntitlementRequestSchema = v.pipe(
  v.partial(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.description(
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.ActivateEntitlement.'),
)

export type GoogleCloudChannelV1ActivateEntitlementRequest = v.InferOutput<
  typeof GoogleCloudChannelV1ActivateEntitlementRequestSchema
>

export const GoogleCloudChannelV1AdminUserSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('Primary email of the admin user.')),
      familyName: v.pipe(v.string(), v.description('Family name of the admin user.')),
      givenName: v.pipe(v.string(), v.description('Given name of the admin user.')),
    }),
  ),
  v.description('Information needed to create an Admin User for Google Workspace.'),
)

export type GoogleCloudChannelV1AdminUser = v.InferOutput<
  typeof GoogleCloudChannelV1AdminUserSchema
>

export const GoogleCloudChannelV1AssociationInfoSchema = v.pipe(
  v.partial(
    v.object({
      baseEntitlement: v.pipe(
        v.string(),
        v.description('The name of the base entitlement, for which this entitlement is an add-on.'),
      ),
    }),
  ),
  v.description('Association links that an entitlement has to other entitlements.'),
)

export type GoogleCloudChannelV1AssociationInfo = v.InferOutput<
  typeof GoogleCloudChannelV1AssociationInfoSchema
>

export const GoogleCloudChannelV1CancelEntitlementRequestSchema = v.pipe(
  v.partial(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.description(
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.CancelEntitlement.'),
)

export type GoogleCloudChannelV1CancelEntitlementRequest = v.InferOutput<
  typeof GoogleCloudChannelV1CancelEntitlementRequestSchema
>

export const GoogleCloudChannelV1ValueSchema = v.pipe(
  v.partial(
    v.object({
      boolValue: v.pipe(v.boolean(), v.description('Represents a boolean value.')),
      doubleValue: v.pipe(v.number(), v.description('Represents a double value.')),
      int64Value: v.pipe(v.string(), v.description('Represents an int64 value.')),
      protoValue: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description("Represents an 'Any' proto value."),
      ),
      stringValue: v.pipe(v.string(), v.description('Represents a string value.')),
    }),
  ),
  v.description('Data type and value of a parameter.'),
)

export type GoogleCloudChannelV1Value = v.InferOutput<typeof GoogleCloudChannelV1ValueSchema>

export const GoogleCloudChannelV1ParameterSchema = v.pipe(
  v.partial(
    v.object({
      editable: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('Name of the parameter.')),
      value: v.pipe(GoogleCloudChannelV1ValueSchema, v.description('Value of the parameter.')),
    }),
  ),
  v.description('Definition for extended entitlement parameters.'),
)

export type GoogleCloudChannelV1Parameter = v.InferOutput<
  typeof GoogleCloudChannelV1ParameterSchema
>

export const GoogleCloudChannelV1ChangeOfferRequestSchema = v.pipe(
  v.partial(
    v.object({
      offer: v.pipe(
        v.string(),
        v.description('Required. New Offer. Format: accounts/{account_id}/offers/{offer_id}.'),
      ),
      parameters: v.pipe(
        v.array(GoogleCloudChannelV1ParameterSchema),
        v.description(
          'Optional. Parameters needed to purchase the Offer. To view the available Parameters refer to the Offer.parameter_definitions from the desired offer.',
        ),
      ),
      purchaseOrderId: v.pipe(
        v.string(),
        v.description('Optional. Purchase order id provided by the reseller.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.ChangeOffer.'),
)

export type GoogleCloudChannelV1ChangeOfferRequest = v.InferOutput<
  typeof GoogleCloudChannelV1ChangeOfferRequestSchema
>

export const GoogleCloudChannelV1ChangeParametersRequestSchema = v.pipe(
  v.partial(
    v.object({
      parameters: v.pipe(
        v.array(GoogleCloudChannelV1ParameterSchema),
        v.description(
          'Required. Entitlement parameters to update. You can only change editable parameters. To view the available Parameters for a request, refer to the Offer.parameter_definitions from the desired offer.',
        ),
      ),
      purchaseOrderId: v.pipe(
        v.string(),
        v.description('Optional. Purchase order ID provided by the reseller.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.ChangeParametersRequest.'),
)

export type GoogleCloudChannelV1ChangeParametersRequest = v.InferOutput<
  typeof GoogleCloudChannelV1ChangeParametersRequestSchema
>

export const GoogleCloudChannelV1PeriodSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total duration of Period Type defined.'),
      ),
      periodType: v.pipe(
        v.picklist(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR']),
        v.description('Period Type.'),
      ),
    }),
  ),
  v.description('Represents period in days/months/years.'),
)

export type GoogleCloudChannelV1Period = v.InferOutput<typeof GoogleCloudChannelV1PeriodSchema>

export const GoogleCloudChannelV1RenewalSettingsSchema = v.pipe(
  v.partial(
    v.object({
      enableRenewal: v.pipe(
        v.boolean(),
        v.description('If false, the plan will be completed at the end date.'),
      ),
      paymentCycle: v.pipe(
        GoogleCloudChannelV1PeriodSchema,
        v.description(
          'Describes how frequently the reseller will be billed, such as once per month.',
        ),
      ),
      paymentPlan: v.pipe(
        v.picklist([
          'PAYMENT_PLAN_UNSPECIFIED',
          'COMMITMENT',
          'FLEXIBLE',
          'FREE',
          'TRIAL',
          'OFFLINE',
        ]),
        v.description('Describes how a reseller will be billed.'),
      ),
      resizeUnitCount: v.pipe(
        v.boolean(),
        v.description(
          'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
        ),
      ),
    }),
  ),
  v.description('Renewal settings for renewable Offers.'),
)

export type GoogleCloudChannelV1RenewalSettings = v.InferOutput<
  typeof GoogleCloudChannelV1RenewalSettingsSchema
>

export const GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      renewalSettings: v.pipe(
        GoogleCloudChannelV1RenewalSettingsSchema,
        v.description('Required. New renewal settings.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.ChangeRenewalSettings.'),
)

export type GoogleCloudChannelV1ChangeRenewalSettingsRequest = v.InferOutput<
  typeof GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema
>

export const GoogleCloudChannelV1EduDataSchema = v.pipe(
  v.partial(
    v.object({
      instituteSize: v.pipe(
        v.picklist([
          'INSTITUTE_SIZE_UNSPECIFIED',
          'SIZE_1_100',
          'SIZE_101_500',
          'SIZE_501_1000',
          'SIZE_1001_2000',
          'SIZE_2001_5000',
          'SIZE_5001_10000',
          'SIZE_10001_OR_MORE',
        ]),
        v.description('Size of the institute.'),
      ),
      instituteType: v.pipe(
        v.picklist(['INSTITUTE_TYPE_UNSPECIFIED', 'K12', 'UNIVERSITY']),
        v.description('Designated institute type of customer.'),
      ),
      website: v.pipe(v.string(), v.description("Web address for the edu customer's institution.")),
    }),
  ),
  v.description('Required Edu Attributes'),
)

export type GoogleCloudChannelV1EduData = v.InferOutput<typeof GoogleCloudChannelV1EduDataSchema>

export const GoogleCloudChannelV1CloudIdentityInfoSchema = v.pipe(
  v.partial(
    v.object({
      adminConsoleUri: v.pipe(
        v.string(),
        v.description("Output only. URI of Customer's Admin console dashboard."),
        v.metadata({ readOnly: true }),
      ),
      alternateEmail: v.pipe(v.string(), v.description('The alternate email.')),
      customerType: v.pipe(
        v.picklist(['CUSTOMER_TYPE_UNSPECIFIED', 'DOMAIN', 'TEAM']),
        v.description('CustomerType indicates verification type needed for using services.'),
      ),
      eduData: v.pipe(
        GoogleCloudChannelV1EduDataSchema,
        v.description('Edu information about the customer.'),
      ),
      isDomainVerified: v.pipe(
        v.boolean(),
        v.description(
          "Output only. Whether the domain is verified. This field is not returned for a Customer's cloud_identity_info resource. Partners can use the domains.get() method of the Workspace SDK's Directory API, or listen to the PRIMARY_DOMAIN_VERIFIED Pub/Sub event in to track domain verification of their resolve Workspace customers.",
        ),
        v.metadata({ readOnly: true }),
      ),
      languageCode: v.pipe(v.string(), v.description('Language code.')),
      phoneNumber: v.pipe(
        v.string(),
        v.description('Phone number associated with the Cloud Identity.'),
      ),
      primaryDomain: v.pipe(
        v.string(),
        v.description('Output only. The primary domain name.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Cloud Identity information for the Cloud Channel Customer.'),
)

export type GoogleCloudChannelV1CloudIdentityInfo = v.InferOutput<
  typeof GoogleCloudChannelV1CloudIdentityInfoSchema
>

export const GoogleCloudChannelV1ChannelPartnerLinkSchema = v.pipe(
  v.partial(
    v.object({
      channelPartnerCloudIdentityInfo: v.pipe(
        GoogleCloudChannelV1CloudIdentityInfoSchema,
        v.description('Output only. Cloud Identity info of the channel partner (IR).'),
        v.metadata({ readOnly: true }),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of when the channel partner link is created.'),
        v.metadata({ readOnly: true }),
      ),
      inviteLinkUri: v.pipe(
        v.string(),
        v.description(
          'Output only. URI of the web page where partner accepts the link invitation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      linkState: v.pipe(
        v.picklist([
          'CHANNEL_PARTNER_LINK_STATE_UNSPECIFIED',
          'INVITED',
          'ACTIVE',
          'REVOKED',
          'SUSPENDED',
        ]),
        v.description('Required. State of the channel partner link.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name for the channel partner link, in the format accounts/{account_id}/channelPartnerLinks/{id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      publicId: v.pipe(
        v.string(),
        v.description(
          'Output only. Public identifier that a customer must use to generate a transfer token to move to this distributor-reseller combination.',
        ),
        v.metadata({ readOnly: true }),
      ),
      resellerCloudIdentityId: v.pipe(
        v.string(),
        v.description('Required. Cloud Identity ID of the linked reseller.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Timestamp of when the channel partner link is updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Entity representing a link between distributors and their indirect resellers in an n-tier resale channel.',
  ),
)

export type GoogleCloudChannelV1ChannelPartnerLink = v.InferOutput<
  typeof GoogleCloudChannelV1ChannelPartnerLinkSchema
>

export const GoogleTypeDecimalSchema = v.pipe(
  v.partial(
    v.object({
      value: v.pipe(
        v.string(),
        v.description(
          "The decimal value, as a string. The string representation consists of an optional sign, `+` (`U+002B`) or `-` (`U+002D`), followed by a sequence of zero or more decimal digits (\"the integer\"), optionally followed by a fraction, optionally followed by an exponent. An empty string **should** be interpreted as `0`. The fraction consists of a decimal point followed by zero or more decimal digits. The string must contain at least one digit in either the integer or the fraction. The number formed by the sign, the integer and the fraction is referred to as the significand. The exponent consists of the character `e` (`U+0065`) or `E` (`U+0045`) followed by one or more decimal digits. Services **should** normalize decimal values before storing them by: - Removing an explicitly-provided `+` sign (`+2.5` -> `2.5`). - Replacing a zero-length integer value with `0` (`.5` -> `0.5`). - Coercing the exponent character to upper-case, with explicit sign (`2.5e8` -> `2.5E+8`). - Removing an explicitly-provided zero exponent (`2.5E0` -> `2.5`). Services **may** perform additional normalization based on its own needs and the internal decimal implementation selected, such as shifting the decimal point and exponent value together (example: `2.5E-1` <-> `0.25`). Additionally, services **may** preserve trailing zeroes in the fraction to indicate increased precision, but are not required to do so. Note that only the `.` character is supported to divide the integer and the fraction; `,` **should not** be supported regardless of locale. Additionally, thousand separators **should not** be supported. If a service does support them, values **must** be normalized. The ENBF grammar is: DecimalString = '' | [Sign] Significand [Exponent]; Sign = '+' | '-'; Significand = Digits '.' | [Digits] '.' Digits; Exponent = ('e' | 'E') [Sign] Digits; Digits = { '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' }; Services **should** clearly document the range of supported values, the maximum supported precision (total number of digits), and, if applicable, the scale (number of digits after the decimal point), as well as how it behaves when receiving out-of-bounds values. Services **may** choose to accept values passed as input even when the value has a higher precision or scale than the service supports, and **should** round the value to fit the supported scale. Alternatively, the service **may** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if precision would be lost. Services **should** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if the service receives a value outside of the supported range.",
        ),
      ),
    }),
  ),
  v.description(
    "A representation of a decimal value, such as 2.5. Clients may convert values into language-native decimal formats, such as Java's BigDecimal or Python's decimal.Decimal. [BigDecimal]: https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/math/BigDecimal.html [decimal.Decimal]: https://docs.python.org/3/library/decimal.html",
  ),
)

export type GoogleTypeDecimal = v.InferOutput<typeof GoogleTypeDecimalSchema>

export const GoogleCloudChannelV1PercentageAdjustmentSchema = v.pipe(
  v.partial(
    v.object({
      percentage: v.pipe(
        GoogleTypeDecimalSchema,
        v.description(
          'The percentage of the bill to adjust. For example: Mark down by 1% => "-1.00" Mark up by 1% => "1.00" Pass-Through => "0.00"',
        ),
      ),
    }),
  ),
  v.description('An adjustment that applies a flat markup or markdown to an entire bill.'),
)

export type GoogleCloudChannelV1PercentageAdjustment = v.InferOutput<
  typeof GoogleCloudChannelV1PercentageAdjustmentSchema
>

export const GoogleCloudChannelV1RepricingAdjustmentSchema = v.pipe(
  v.partial(
    v.object({
      percentageAdjustment: v.pipe(
        GoogleCloudChannelV1PercentageAdjustmentSchema,
        v.description('Flat markup or markdown on an entire bill.'),
      ),
    }),
  ),
  v.description('A type that represents the various adjustments you can apply to a bill.'),
)

export type GoogleCloudChannelV1RepricingAdjustment = v.InferOutput<
  typeof GoogleCloudChannelV1RepricingAdjustmentSchema
>

export const GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Applies the repricing configuration at the channel partner level. The channel partner value is derived from the resource name. Takes an empty json object.',
  ),
)

export type GoogleCloudChannelV1RepricingConfigChannelPartnerGranularity = v.InferOutput<
  typeof GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema
>

export const GoogleCloudChannelV1SkuGroupConditionSchema = v.pipe(
  v.partial(
    v.object({
      skuGroup: v.pipe(
        v.string(),
        v.description(
          'Specifies a SKU group (https://cloud.google.com/skus/sku-groups). Resource name of SKU group. Format: accounts/{account}/skuGroups/{sku_group}. Example: "accounts/C01234/skuGroups/3d50fd57-3157-4577-a5a9-a219b8490041".',
        ),
      ),
    }),
  ),
  v.description(
    'A condition that applies the override if a line item SKU is found in the SKU group.',
  ),
)

export type GoogleCloudChannelV1SkuGroupCondition = v.InferOutput<
  typeof GoogleCloudChannelV1SkuGroupConditionSchema
>

export const GoogleCloudChannelV1RepricingConditionSchema = v.pipe(
  v.partial(
    v.object({
      skuGroupCondition: v.pipe(
        GoogleCloudChannelV1SkuGroupConditionSchema,
        v.description('SKU Group condition for override.'),
      ),
    }),
  ),
  v.description(
    'Represents the various repricing conditions you can use for a conditional override.',
  ),
)

export type GoogleCloudChannelV1RepricingCondition = v.InferOutput<
  typeof GoogleCloudChannelV1RepricingConditionSchema
>

export const GoogleCloudChannelV1ConditionalOverrideSchema = v.pipe(
  v.partial(
    v.object({
      adjustment: v.pipe(
        GoogleCloudChannelV1RepricingAdjustmentSchema,
        v.description("Required. Information about the applied override's adjustment."),
      ),
      rebillingBasis: v.pipe(
        v.picklist(['REBILLING_BASIS_UNSPECIFIED', 'COST_AT_LIST', 'DIRECT_CUSTOMER_COST']),
        v.description(
          'Required. The RebillingBasis to use for the applied override. Shows the relative cost based on your repricing costs.',
        ),
      ),
      repricingCondition: v.pipe(
        GoogleCloudChannelV1RepricingConditionSchema,
        v.description('Required. Specifies the condition which, if met, will apply the override.'),
      ),
    }),
  ),
  v.description('Specifies the override to conditionally apply.'),
)

export type GoogleCloudChannelV1ConditionalOverride = v.InferOutput<
  typeof GoogleCloudChannelV1ConditionalOverrideSchema
>

export const GoogleTypeDateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type GoogleTypeDate = v.InferOutput<typeof GoogleTypeDateSchema>

export const GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema = v.pipe(
  v.partial(
    v.object({
      entitlement: v.pipe(
        v.string(),
        v.description(
          'Resource name of the entitlement. Format: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
        ),
      ),
    }),
  ),
  v.description('Applies the repricing configuration at the entitlement level.'),
)

export type GoogleCloudChannelV1RepricingConfigEntitlementGranularity = v.InferOutput<
  typeof GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema
>

export const GoogleCloudChannelV1RepricingConfigSchema = v.pipe(
  v.partial(
    v.object({
      adjustment: v.pipe(
        GoogleCloudChannelV1RepricingAdjustmentSchema,
        v.description('Required. Information about the adjustment.'),
      ),
      channelPartnerGranularity: v.pipe(
        GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema,
        v.description(
          'Applies the repricing configuration at the channel partner level. This is the only supported value for ChannelPartnerRepricingConfig.',
        ),
      ),
      conditionalOverrides: v.pipe(
        v.array(GoogleCloudChannelV1ConditionalOverrideSchema),
        v.description(
          "The conditional overrides to apply for this configuration. If you list multiple overrides, only the first valid override is used. If you don't list any overrides, the API uses the normal adjustment and rebilling basis.",
        ),
      ),
      effectiveInvoiceMonth: v.pipe(
        GoogleTypeDateSchema,
        v.description(
          'Required. The YearMonth when these adjustments activate. The Day field needs to be "0" since we only accept YearMonth repricing boundaries.',
        ),
      ),
      entitlementGranularity: v.pipe(
        GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema,
        v.description(
          'Applies the repricing configuration at the entitlement level. This is the only supported value for CustomerRepricingConfig.',
        ),
      ),
      rebillingBasis: v.pipe(
        v.picklist(['REBILLING_BASIS_UNSPECIFIED', 'COST_AT_LIST', 'DIRECT_CUSTOMER_COST']),
        v.description(
          'Required. The RebillingBasis to use for this bill. Specifies the relative cost based on repricing costs you will apply.',
        ),
      ),
    }),
  ),
  v.description('Configuration for repricing a Google bill over a period of time.'),
)

export type GoogleCloudChannelV1RepricingConfig = v.InferOutput<
  typeof GoogleCloudChannelV1RepricingConfigSchema
>

export const GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the ChannelPartnerRepricingConfig. Format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}/channelPartnerRepricingConfigs/{id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      repricingConfig: v.pipe(
        GoogleCloudChannelV1RepricingConfigSchema,
        v.description(
          'Required. The configuration for bill modifications made by a reseller before sending it to ChannelPartner.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Configuration for how a distributor will rebill a channel partner (also known as a distributor-authorized reseller).',
  ),
)

export type GoogleCloudChannelV1ChannelPartnerRepricingConfig = v.InferOutput<
  typeof GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema
>

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema = v.pipe(
  v.partial(
    v.object({
      domain: v.pipe(
        v.string(),
        v.description('Required. Domain to fetch for Cloud Identity account customer.'),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.CheckCloudIdentityAccountsExist.'),
)

export type GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequest = v.InferOutput<
  typeof GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema
>

export const GoogleCloudChannelV1CloudIdentityCustomerAccountSchema = v.pipe(
  v.partial(
    v.object({
      customerCloudIdentityId: v.pipe(
        v.string(),
        v.description('If existing = true, the Cloud Identity ID of the customer.'),
      ),
      customerName: v.pipe(
        v.string(),
        v.description(
          'If owned = true, the name of the customer that owns the Cloud Identity account. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
        ),
      ),
      existing: v.pipe(
        v.boolean(),
        v.description('Returns true if a Cloud Identity account exists for a specific domain.'),
      ),
      owned: v.pipe(
        v.boolean(),
        v.description(
          'Returns true if the Cloud Identity account is associated with a customer of the Channel Services partner.',
        ),
      ),
    }),
  ),
  v.description(
    'Entity representing a Cloud Identity account that may be associated with a Channel Services API partner.',
  ),
)

export type GoogleCloudChannelV1CloudIdentityCustomerAccount = v.InferOutput<
  typeof GoogleCloudChannelV1CloudIdentityCustomerAccountSchema
>

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema = v.pipe(
  v.partial(
    v.object({
      cloudIdentityAccounts: v.pipe(
        v.array(GoogleCloudChannelV1CloudIdentityCustomerAccountSchema),
        v.description('The Cloud Identity accounts associated with the domain.'),
      ),
    }),
  ),
  v.description('Response message for CloudChannelService.CheckCloudIdentityAccountsExist.'),
)

export type GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponse = v.InferOutput<
  typeof GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema
>

export const GoogleCloudChannelV1ColumnSchema = v.pipe(
  v.partial(
    v.object({
      columnId: v.pipe(
        v.string(),
        v.description(
          'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
        ),
      ),
      dataType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'STRING',
          'INT',
          'DECIMAL',
          'MONEY',
          'DATE',
          'DATE_TIME',
        ]),
        v.description('The type of the values for this column.'),
      ),
      displayName: v.pipe(v.string(), v.description("The column's display name.")),
    }),
  ),
  v.description(
    'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
  ),
)

export type GoogleCloudChannelV1Column = v.InferOutput<typeof GoogleCloudChannelV1ColumnSchema>

export const GoogleCloudChannelV1CommitmentSettingsSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('Output only. Commitment end timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      renewalSettings: v.pipe(
        GoogleCloudChannelV1RenewalSettingsSchema,
        v.description('Optional. Renewal settings applicable for a commitment-based Offer.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. Commitment start timestamp.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Commitment settings for commitment-based offers.'),
)

export type GoogleCloudChannelV1CommitmentSettings = v.InferOutput<
  typeof GoogleCloudChannelV1CommitmentSettingsSchema
>

export const GoogleCloudChannelV1CustomerConstraintsSchema = v.pipe(
  v.partial(
    v.object({
      allowedCustomerTypes: v.pipe(
        v.array(v.picklist(['CUSTOMER_TYPE_UNSPECIFIED', 'DOMAIN', 'TEAM'])),
        v.description('Allowed Customer Type.'),
      ),
      allowedRegions: v.pipe(
        v.array(v.string()),
        v.description('Allowed geographical regions of the customer.'),
      ),
      promotionalOrderTypes: v.pipe(
        v.array(
          v.picklist([
            'PROMOTIONAL_TYPE_UNSPECIFIED',
            'NEW_UPGRADE',
            'TRANSFER',
            'PROMOTION_SWITCH',
          ]),
        ),
        v.description('Allowed Promotional Order Type. Present for Promotional offers.'),
      ),
    }),
  ),
  v.description('Represents constraints required to purchase the Offer for a customer.'),
)

export type GoogleCloudChannelV1CustomerConstraints = v.InferOutput<
  typeof GoogleCloudChannelV1CustomerConstraintsSchema
>

export const GoogleCloudChannelV1ConstraintsSchema = v.pipe(
  v.partial(
    v.object({
      customerConstraints: v.pipe(
        GoogleCloudChannelV1CustomerConstraintsSchema,
        v.description('Represents constraints required to purchase the Offer for a customer.'),
      ),
    }),
  ),
  v.description('Represents the constraints for buying the Offer.'),
)

export type GoogleCloudChannelV1Constraints = v.InferOutput<
  typeof GoogleCloudChannelV1ConstraintsSchema
>

export const GoogleCloudChannelV1ContactInfoSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          "Output only. The customer account contact's display name, formatted as a combination of the customer's first and last name.",
        ),
        v.metadata({ readOnly: true }),
      ),
      email: v.pipe(
        v.string(),
        v.description(
          "The customer account's contact email. Required for entitlements that create admin.google.com accounts, and serves as the customer's username for those accounts. Use this email to invite Team customers.",
        ),
      ),
      firstName: v.pipe(
        v.string(),
        v.description("The customer account contact's first name. Optional for Team customers."),
      ),
      lastName: v.pipe(
        v.string(),
        v.description("The customer account contact's last name. Optional for Team customers."),
      ),
      phone: v.pipe(v.string(), v.description("The customer account's contact phone number.")),
      title: v.pipe(
        v.string(),
        v.description("Optional. The customer account contact's job title."),
      ),
    }),
  ),
  v.description('Contact information for a customer account.'),
)

export type GoogleCloudChannelV1ContactInfo = v.InferOutput<
  typeof GoogleCloudChannelV1ContactInfoSchema
>

export const GoogleCloudChannelV1ProvisionedServiceSchema = v.pipe(
  v.partial(
    v.object({
      productId: v.pipe(
        v.string(),
        v.description(
          'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
        ),
        v.metadata({ readOnly: true }),
      ),
      provisioningId: v.pipe(
        v.string(),
        v.description(
          'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
        ),
        v.metadata({ readOnly: true }),
      ),
      skuId: v.pipe(
        v.string(),
        v.description(
          'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Service provisioned for an entitlement.'),
)

export type GoogleCloudChannelV1ProvisionedService = v.InferOutput<
  typeof GoogleCloudChannelV1ProvisionedServiceSchema
>

export const GoogleCloudChannelV1TrialSettingsSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
        ),
      ),
      trial: v.pipe(
        v.boolean(),
        v.description(
          'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
        ),
      ),
    }),
  ),
  v.description('Settings for trial offers.'),
)

export type GoogleCloudChannelV1TrialSettings = v.InferOutput<
  typeof GoogleCloudChannelV1TrialSettingsSchema
>

export const GoogleCloudChannelV1EntitlementSchema = v.pipe(
  v.partial(
    v.object({
      associationInfo: v.pipe(
        GoogleCloudChannelV1AssociationInfoSchema,
        v.description('Association information to other entitlements.'),
      ),
      commitmentSettings: v.pipe(
        GoogleCloudChannelV1CommitmentSettingsSchema,
        v.description(
          'Commitment settings for a commitment-based Offer. Required for commitment based offers.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the entitlement is created.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      offer: v.pipe(
        v.string(),
        v.description(
          'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
        ),
      ),
      parameters: v.pipe(
        v.array(GoogleCloudChannelV1ParameterSchema),
        v.description(
          'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
        ),
      ),
      provisionedService: v.pipe(
        GoogleCloudChannelV1ProvisionedServiceSchema,
        v.description('Output only. Service provisioning details for the entitlement.'),
        v.metadata({ readOnly: true }),
      ),
      provisioningState: v.pipe(
        v.picklist(['PROVISIONING_STATE_UNSPECIFIED', 'ACTIVE', 'SUSPENDED']),
        v.description('Output only. Current provisioning state of the entitlement.'),
        v.metadata({ readOnly: true }),
      ),
      purchaseOrderId: v.pipe(
        v.string(),
        v.description(
          'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
        ),
      ),
      suspensionReasons: v.pipe(
        v.array(
          v.picklist([
            'SUSPENSION_REASON_UNSPECIFIED',
            'RESELLER_INITIATED',
            'TRIAL_ENDED',
            'RENEWAL_WITH_TYPE_CANCEL',
            'PENDING_TOS_ACCEPTANCE',
            'OTHER',
          ]),
        ),
        v.description(
          'Output only. Enumerable of all current suspension reasons for an entitlement.',
        ),
        v.metadata({ readOnly: true }),
      ),
      trialSettings: v.pipe(
        GoogleCloudChannelV1TrialSettingsSchema,
        v.description('Output only. Settings for trial offers.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the entitlement is updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("An entitlement is a representation of a customer's ability to use a service."),
)

export type GoogleCloudChannelV1Entitlement = v.InferOutput<
  typeof GoogleCloudChannelV1EntitlementSchema
>

export const GoogleCloudChannelV1CreateEntitlementRequestSchema = v.pipe(
  v.partial(
    v.object({
      entitlement: v.pipe(
        GoogleCloudChannelV1EntitlementSchema,
        v.description('Required. The entitlement to create.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.CreateEntitlement'),
)

export type GoogleCloudChannelV1CreateEntitlementRequest = v.InferOutput<
  typeof GoogleCloudChannelV1CreateEntitlementRequestSchema
>

export const GoogleTypePostalAddressSchema = v.pipe(
  v.partial(
    v.object({
      addressLines: v.pipe(
        v.array(v.string()),
        v.description(
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
        ),
      ),
      administrativeArea: v.pipe(
        v.string(),
        v.description(
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
        ),
      ),
      locality: v.pipe(
        v.string(),
        v.description(
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
        ),
      ),
      organization: v.pipe(
        v.string(),
        v.description('Optional. The name of the organization at the address.'),
      ),
      postalCode: v.pipe(
        v.string(),
        v.description(
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
        ),
      ),
      recipients: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
        ),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description(
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
        ),
      ),
      revision: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
        ),
      ),
      sortingCode: v.pipe(
        v.string(),
        v.description(
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
        ),
      ),
      sublocality: v.pipe(
        v.string(),
        v.description(
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  ),
)

export type GoogleTypePostalAddress = v.InferOutput<typeof GoogleTypePostalAddressSchema>

export const GoogleCloudChannelV1CustomerSchema = v.pipe(
  v.partial(
    v.object({
      alternateEmail: v.pipe(
        v.string(),
        v.description(
          'Secondary contact email. You need to provide an alternate email to create different domains if a primary contact email already exists. Users will receive a notification with credentials when you create an admin.google.com account. Secondary emails are also recovery email addresses. Alternate emails are optional when you create Team customers.',
        ),
      ),
      channelPartnerId: v.pipe(
        v.string(),
        v.description(
          "Cloud Identity ID of the customer's channel partner. Populated only if a channel partner exists for this customer.",
        ),
      ),
      cloudIdentityId: v.pipe(
        v.string(),
        v.description(
          "Output only. The customer's Cloud Identity ID if the customer has a Cloud Identity resource.",
        ),
        v.metadata({ readOnly: true }),
      ),
      cloudIdentityInfo: v.pipe(
        GoogleCloudChannelV1CloudIdentityInfoSchema,
        v.description(
          'Output only. Cloud Identity information for the customer. Populated only if a Cloud Identity account exists for this customer.',
        ),
        v.metadata({ readOnly: true }),
      ),
      correlationId: v.pipe(
        v.string(),
        v.description(
          'Optional. External CRM ID for the customer. Populated only if a CRM ID exists for this customer.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the customer was created.'),
        v.metadata({ readOnly: true }),
      ),
      domain: v.pipe(
        v.string(),
        v.description(
          "Required. The customer's primary domain. Must match the primary contact email's domain.",
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
        ),
        v.metadata({ readOnly: true }),
      ),
      orgDisplayName: v.pipe(
        v.string(),
        v.description('Required. Name of the organization that the customer entity represents.'),
      ),
      orgPostalAddress: v.pipe(
        GoogleTypePostalAddressSchema,
        v.description(
          "Required. The organization address for the customer. To enforce US laws and embargoes, we require a region and zip code. You must provide valid addresses for every customer. To set the customer's language, use the Customer-level language code.",
        ),
      ),
      primaryContactInfo: v.pipe(
        GoogleCloudChannelV1ContactInfoSchema,
        v.description('Primary contact info.'),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. Time when the customer was updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Entity representing a customer of a reseller or distributor.'),
)

export type GoogleCloudChannelV1Customer = v.InferOutput<typeof GoogleCloudChannelV1CustomerSchema>

export const GoogleCloudChannelV1CustomerEventSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description(
          'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
        ),
      ),
      eventType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'PRIMARY_DOMAIN_CHANGED', 'PRIMARY_DOMAIN_VERIFIED']),
        v.description('Type of event which happened on the customer.'),
      ),
    }),
  ),
  v.description('Represents Pub/Sub message content describing customer update.'),
)

export type GoogleCloudChannelV1CustomerEvent = v.InferOutput<
  typeof GoogleCloudChannelV1CustomerEventSchema
>

export const GoogleCloudChannelV1CustomerRepricingConfigSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of the CustomerRepricingConfig. Format: accounts/{account_id}/customers/{customer_id}/customerRepricingConfigs/{id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      repricingConfig: v.pipe(
        GoogleCloudChannelV1RepricingConfigSchema,
        v.description(
          'Required. The configuration for bill modifications made by a reseller before sending it to customers.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description(
          'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Configuration for how a reseller will reprice a Customer.'),
)

export type GoogleCloudChannelV1CustomerRepricingConfig = v.InferOutput<
  typeof GoogleCloudChannelV1CustomerRepricingConfigSchema
>

export const GoogleTypeTimeZoneSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('IANA Time Zone Database time zone, e.g. "America/New_York".'),
      ),
      version: v.pipe(
        v.string(),
        v.description('Optional. IANA Time Zone Database version number, e.g. "2019a".'),
      ),
    }),
  ),
  v.description(
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  ),
)

export type GoogleTypeTimeZone = v.InferOutput<typeof GoogleTypeTimeZoneSchema>

export const GoogleTypeDateTimeSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
        ),
      ),
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
        ),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.'),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
        ),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
        ),
      ),
      seconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
        ),
      ),
      timeZone: v.pipe(GoogleTypeTimeZoneSchema, v.description('Time zone.')),
      utcOffset: v.pipe(
        v.string(),
        v.description(
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
        ),
      ),
    }),
  ),
  v.description(
    "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  ),
)

export type GoogleTypeDateTime = v.InferOutput<typeof GoogleTypeDateTimeSchema>

export const GoogleCloudChannelV1DateRangeSchema = v.pipe(
  v.partial(
    v.object({
      invoiceEndDate: v.pipe(
        GoogleTypeDateSchema,
        v.description(
          'The latest invoice date (exclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the following month.',
        ),
      ),
      invoiceStartDate: v.pipe(
        GoogleTypeDateSchema,
        v.description(
          'The earliest invoice date (inclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the given month.',
        ),
      ),
      usageEndDateTime: v.pipe(
        GoogleTypeDateTimeSchema,
        v.description(
          'The latest usage date time (exclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage end date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
        ),
      ),
      usageStartDateTime: v.pipe(
        GoogleTypeDateTimeSchema,
        v.description(
          'The earliest usage date time (inclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage start date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
        ),
      ),
    }),
  ),
  v.description('A representation of usage or invoice date ranges.'),
)

export type GoogleCloudChannelV1DateRange = v.InferOutput<
  typeof GoogleCloudChannelV1DateRangeSchema
>

export const GoogleCloudChannelV1EntitlementChangeSchema = v.pipe(
  v.partial(
    v.object({
      activationReason: v.pipe(
        v.picklist([
          'ACTIVATION_REASON_UNSPECIFIED',
          'RESELLER_REVOKED_SUSPENSION',
          'CUSTOMER_ACCEPTED_PENDING_TOS',
          'RENEWAL_SETTINGS_CHANGED',
          'OTHER_ACTIVATION_REASON',
        ]),
        v.description("The Entitlement's activation reason"),
      ),
      cancellationReason: v.pipe(
        v.picklist([
          'CANCELLATION_REASON_UNSPECIFIED',
          'SERVICE_TERMINATED',
          'RELATIONSHIP_ENDED',
          'PARTIAL_TRANSFER',
        ]),
        v.description('Cancellation reason for the Entitlement.'),
      ),
      changeType: v.pipe(
        v.picklist([
          'CHANGE_TYPE_UNSPECIFIED',
          'CREATED',
          'PRICE_PLAN_SWITCHED',
          'COMMITMENT_CHANGED',
          'RENEWED',
          'SUSPENDED',
          'ACTIVATED',
          'CANCELLED',
          'SKU_CHANGED',
          'RENEWAL_SETTING_CHANGED',
          'PAID_SUBSCRIPTION_STARTED',
          'LICENSE_CAP_CHANGED',
          'SUSPENSION_DETAILS_CHANGED',
          'TRIAL_END_DATE_EXTENDED',
          'TRIAL_STARTED',
        ]),
        v.description('The change action type.'),
      ),
      createTime: v.pipe(v.string(), v.description('The submitted time of the change.')),
      entitlement: v.pipe(
        v.string(),
        v.description(
          'Required. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
        ),
      ),
      offer: v.pipe(
        v.string(),
        v.description(
          'Required. Resource name of the Offer at the time of change. Takes the form: accounts/{account_id}/offers/{offer_id}.',
        ),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          "Human-readable identifier that shows what operator made a change. When the operator_type is RESELLER, this is the user's email address. For all other operator types, this is empty.",
        ),
      ),
      operatorType: v.pipe(
        v.picklist([
          'OPERATOR_TYPE_UNSPECIFIED',
          'CUSTOMER_SERVICE_REPRESENTATIVE',
          'SYSTEM',
          'CUSTOMER',
          'RESELLER',
        ]),
        v.description('Operator type responsible for the change.'),
      ),
      otherChangeReason: v.pipe(
        v.string(),
        v.description('e.g. purchase_number change reason, entered by CRS.'),
      ),
      parameters: v.pipe(
        v.array(GoogleCloudChannelV1ParameterSchema),
        v.description(
          'Extended parameters, such as: purchase_order_number, gcp_details; internal_correlation_id, long_running_operation_id, order_id; etc.',
        ),
      ),
      provisionedService: v.pipe(
        GoogleCloudChannelV1ProvisionedServiceSchema,
        v.description('Service provisioned for an Entitlement.'),
      ),
      suspensionReason: v.pipe(
        v.picklist([
          'SUSPENSION_REASON_UNSPECIFIED',
          'RESELLER_INITIATED',
          'TRIAL_ENDED',
          'RENEWAL_WITH_TYPE_CANCEL',
          'PENDING_TOS_ACCEPTANCE',
          'OTHER',
        ]),
        v.description('Suspension reason for the Entitlement.'),
      ),
    }),
  ),
  v.description('Change event entry for Entitlement order history'),
)

export type GoogleCloudChannelV1EntitlementChange = v.InferOutput<
  typeof GoogleCloudChannelV1EntitlementChangeSchema
>

export const GoogleCloudChannelV1EntitlementEventSchema = v.pipe(
  v.partial(
    v.object({
      entitlement: v.pipe(
        v.string(),
        v.description(
          'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
        ),
      ),
      eventType: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'CREATED',
          'PRICE_PLAN_SWITCHED',
          'COMMITMENT_CHANGED',
          'RENEWED',
          'SUSPENDED',
          'ACTIVATED',
          'CANCELLED',
          'SKU_CHANGED',
          'RENEWAL_SETTING_CHANGED',
          'PAID_SERVICE_STARTED',
          'LICENSE_ASSIGNMENT_CHANGED',
          'LICENSE_CAP_CHANGED',
        ]),
        v.description('Type of event which happened on the entitlement.'),
      ),
    }),
  ),
  v.description('Represents Pub/Sub message content describing entitlement update.'),
)

export type GoogleCloudChannelV1EntitlementEvent = v.InferOutput<
  typeof GoogleCloudChannelV1EntitlementEventSchema
>

export const GoogleCloudChannelV1FetchReportResultsRequestSchema = v.pipe(
  v.partial(
    v.object({
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Optional. Requested page size of the report. The server may return fewer results than requested. If you don't specify a page size, the server uses a sensible default (may change over time). The maximum value is 30,000; the server will change larger values to 30,000.",
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'Optional. A token that specifies a page of results beyond the first page. Obtained through FetchReportResultsResponse.next_page_token of the previous CloudChannelReportsService.FetchReportResults call.',
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelReportsService.FetchReportResults.'),
)

export type GoogleCloudChannelV1FetchReportResultsRequest = v.InferOutput<
  typeof GoogleCloudChannelV1FetchReportResultsRequestSchema
>

export const GoogleCloudChannelV1ReportSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(GoogleCloudChannelV1ColumnSchema),
        v.description(
          'The list of columns included in the report. This defines the schema of the report results.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'A description of other aspects of the report, such as the products it supports.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('A human-readable name for this report.')),
      name: v.pipe(
        v.string(),
        v.description(
          "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
        ),
      ),
    }),
  ),
  v.description(
    'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
  ),
)

export type GoogleCloudChannelV1Report = v.InferOutput<typeof GoogleCloudChannelV1ReportSchema>

export const GoogleCloudChannelV1ReportResultsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      dateRange: v.pipe(
        GoogleCloudChannelV1DateRangeSchema,
        v.description('The date range of reported usage.'),
      ),
      precedingDateRange: v.pipe(
        GoogleCloudChannelV1DateRangeSchema,
        v.description(
          'The usage dates immediately preceding `date_range` with the same duration. Use this to calculate trending usage and costs. This is only populated if you request trending data. For example, if `date_range` is July 1-15, `preceding_date_range` will be June 16-30.',
        ),
      ),
      report: v.pipe(
        GoogleCloudChannelV1ReportSchema,
        v.description('Details of the completed report.'),
      ),
      rowCount: v.pipe(
        v.string(),
        v.description('The total number of rows of data in the final report.'),
      ),
    }),
  ),
  v.description(
    'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
  ),
)

export type GoogleCloudChannelV1ReportResultsMetadata = v.InferOutput<
  typeof GoogleCloudChannelV1ReportResultsMetadataSchema
>

export const GoogleTypeMoneySchema = v.pipe(
  v.partial(
    v.object({
      currencyCode: v.pipe(
        v.string(),
        v.description('The three-letter currency code defined in ISO 4217.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
        ),
      ),
      units: v.pipe(
        v.string(),
        v.description(
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
        ),
      ),
    }),
  ),
  v.description('Represents an amount of money with its currency type.'),
)

export type GoogleTypeMoney = v.InferOutput<typeof GoogleTypeMoneySchema>

export const GoogleCloudChannelV1ReportValueSchema = v.pipe(
  v.partial(
    v.object({
      dateTimeValue: v.pipe(
        GoogleTypeDateTimeSchema,
        v.description(
          'A value of type `google.type.DateTime` (year, month, day, hour, minute, second, and UTC offset or timezone.)',
        ),
      ),
      dateValue: v.pipe(
        GoogleTypeDateSchema,
        v.description('A value of type `google.type.Date` (year, month, day).'),
      ),
      decimalValue: v.pipe(
        GoogleTypeDecimalSchema,
        v.description(
          'A value of type `google.type.Decimal`, representing non-integer numeric values.',
        ),
      ),
      intValue: v.pipe(v.string(), v.description('A value of type `int`.')),
      moneyValue: v.pipe(
        GoogleTypeMoneySchema,
        v.description(
          'A value of type `google.type.Money` (currency code, whole units, decimal units).',
        ),
      ),
      stringValue: v.pipe(v.string(), v.description('A value of type `string`.')),
    }),
  ),
  v.description('A single report value.'),
)

export type GoogleCloudChannelV1ReportValue = v.InferOutput<
  typeof GoogleCloudChannelV1ReportValueSchema
>

export const GoogleCloudChannelV1RowSchema = v.pipe(
  v.partial(
    v.object({
      values: v.pipe(
        v.array(GoogleCloudChannelV1ReportValueSchema),
        v.description('The list of values in the row.'),
      ),
    }),
  ),
  v.description('A row of report values.'),
)

export type GoogleCloudChannelV1Row = v.InferOutput<typeof GoogleCloudChannelV1RowSchema>

export const GoogleCloudChannelV1FetchReportResultsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
        ),
      ),
      reportMetadata: v.pipe(
        GoogleCloudChannelV1ReportResultsMetadataSchema,
        v.description(
          'The metadata for the report results (display name, columns, row count, and date ranges).',
        ),
      ),
      rows: v.pipe(
        v.array(GoogleCloudChannelV1RowSchema),
        v.description(
          "The report's lists of values. Each row follows the settings and ordering of the columns from `report_metadata`.",
        ),
      ),
    }),
  ),
  v.description(
    'Response message for CloudChannelReportsService.FetchReportResults. Contains a tabular representation of the report results.',
  ),
)

export type GoogleCloudChannelV1FetchReportResultsResponse = v.InferOutput<
  typeof GoogleCloudChannelV1FetchReportResultsResponseSchema
>

export const GoogleCloudChannelV1ImportCustomerRequestSchema = v.pipe(
  v.partial(
    v.object({
      authToken: v.pipe(
        v.string(),
        v.description(
          'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
        ),
      ),
      channelPartnerId: v.pipe(
        v.string(),
        v.description(
          "Optional. Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is required for 2-tier transfer scenarios and can be provided via the request Parent binding as well.",
        ),
      ),
      cloudIdentityId: v.pipe(v.string(), v.description("Required. Customer's Cloud Identity ID")),
      customer: v.pipe(
        v.string(),
        v.description(
          'Optional. Specifies the customer that will receive imported Cloud Identity information. Format: accounts/{account_id}/customers/{customer_id}',
        ),
      ),
      domain: v.pipe(v.string(), v.description('Required. Customer domain.')),
      overwriteIfExists: v.pipe(
        v.boolean(),
        v.description(
          'Required. Choose to overwrite an existing customer if found. This must be set to true if there is an existing customer with a conflicting region code or domain.',
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.ImportCustomer'),
)

export type GoogleCloudChannelV1ImportCustomerRequest = v.InferOutput<
  typeof GoogleCloudChannelV1ImportCustomerRequestSchema
>

export const GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      channelPartnerLinks: v.pipe(
        v.array(GoogleCloudChannelV1ChannelPartnerLinkSchema),
        v.description('The Channel partner links for a reseller.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass to ListChannelPartnerLinksRequest.page_token to obtain that page.',
        ),
      ),
    }),
  ),
  v.description('Response message for CloudChannelService.ListChannelPartnerLinks.'),
)

export type GoogleCloudChannelV1ListChannelPartnerLinksResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema
>

export const GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      channelPartnerRepricingConfigs: v.pipe(
        v.array(GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema),
        v.description('The repricing configs for this channel partner.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass to ListChannelPartnerRepricingConfigsRequest.page_token to obtain that page.',
        ),
      ),
    }),
  ),
  v.description('Response message for CloudChannelService.ListChannelPartnerRepricingConfigs.'),
)

export type GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema
>

export const GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema = v.pipe(
  v.partial(
    v.object({
      customerRepricingConfigs: v.pipe(
        v.array(GoogleCloudChannelV1CustomerRepricingConfigSchema),
        v.description('The repricing configs for this channel partner.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass to ListCustomerRepricingConfigsRequest.page_token to obtain that page.',
        ),
      ),
    }),
  ),
  v.description('Response message for CloudChannelService.ListCustomerRepricingConfigs.'),
)

export type GoogleCloudChannelV1ListCustomerRepricingConfigsResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema
>

export const GoogleCloudChannelV1ListCustomersResponseSchema = v.pipe(
  v.partial(
    v.object({
      customers: v.pipe(
        v.array(GoogleCloudChannelV1CustomerSchema),
        v.description('The customers belonging to a reseller or distributor.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass to ListCustomersRequest.page_token to obtain that page.',
        ),
      ),
    }),
  ),
  v.description('Response message for CloudChannelService.ListCustomers.'),
)

export type GoogleCloudChannelV1ListCustomersResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListCustomersResponseSchema
>

export const GoogleCloudChannelV1ListEntitlementChangesResponseSchema = v.pipe(
  v.partial(
    v.object({
      entitlementChanges: v.pipe(
        v.array(GoogleCloudChannelV1EntitlementChangeSchema),
        v.description('The list of entitlement changes.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('A token to list the next page of results.')),
    }),
  ),
  v.description('Response message for CloudChannelService.ListEntitlementChanges'),
)

export type GoogleCloudChannelV1ListEntitlementChangesResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListEntitlementChangesResponseSchema
>

export const GoogleCloudChannelV1ListEntitlementsResponseSchema = v.pipe(
  v.partial(
    v.object({
      entitlements: v.pipe(
        v.array(GoogleCloudChannelV1EntitlementSchema),
        v.description("The reseller customer's entitlements."),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to list the next page of results. Pass to ListEntitlementsRequest.page_token to obtain that page.',
        ),
      ),
    }),
  ),
  v.description('Response message for CloudChannelService.ListEntitlements.'),
)

export type GoogleCloudChannelV1ListEntitlementsResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListEntitlementsResponseSchema
>

export const GoogleCloudChannelV1MediaSchema = v.pipe(
  v.partial(
    v.object({
      content: v.pipe(v.string(), v.description('URL of the media.')),
      title: v.pipe(v.string(), v.description('Title of the media.')),
      type: v.pipe(
        v.picklist(['MEDIA_TYPE_UNSPECIFIED', 'MEDIA_TYPE_IMAGE']),
        v.description('Type of the media.'),
      ),
    }),
  ),
  v.description('Represents media information.'),
)

export type GoogleCloudChannelV1Media = v.InferOutput<typeof GoogleCloudChannelV1MediaSchema>

export const GoogleCloudChannelV1MarketingInfoSchema = v.pipe(
  v.partial(
    v.object({
      defaultLogo: v.pipe(GoogleCloudChannelV1MediaSchema, v.description('Default logo.')),
      description: v.pipe(
        v.string(),
        v.description('Human readable description. Description can contain HTML.'),
      ),
      displayName: v.pipe(v.string(), v.description('Human readable name.')),
    }),
  ),
  v.description('Represents the marketing information for a Product, SKU or Offer.'),
)

export type GoogleCloudChannelV1MarketingInfo = v.InferOutput<
  typeof GoogleCloudChannelV1MarketingInfoSchema
>

export const GoogleCloudChannelV1ParameterDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      allowedValues: v.pipe(
        v.array(GoogleCloudChannelV1ValueSchema),
        v.description(
          'If not empty, parameter values must be drawn from this list. For example, [us-west1, us-west2, ...] Applicable to STRING parameter type.',
        ),
      ),
      maxValue: v.pipe(
        GoogleCloudChannelV1ValueSchema,
        v.description(
          'Maximum value of the parameter, if applicable. Inclusive. For example, maximum seats when purchasing Google Workspace Business Standard. Applicable to INT64 and DOUBLE parameter types.',
        ),
      ),
      minValue: v.pipe(
        GoogleCloudChannelV1ValueSchema,
        v.description(
          'Minimal value of the parameter, if applicable. Inclusive. For example, minimal commitment when purchasing Anthos is 0.01. Applicable to INT64 and DOUBLE parameter types.',
        ),
      ),
      name: v.pipe(v.string(), v.description('Name of the parameter.')),
      optional: v.pipe(
        v.boolean(),
        v.description('If set to true, parameter is optional to purchase this Offer.'),
      ),
      parameterType: v.pipe(
        v.picklist(['PARAMETER_TYPE_UNSPECIFIED', 'INT64', 'STRING', 'DOUBLE']),
        v.description(
          'Data type of the parameter. Minimal value, Maximum value and allowed values will use specified data type here.',
        ),
      ),
    }),
  ),
  v.description(
    "Parameter's definition. Specifies what parameter is required to use the current Offer to purchase.",
  ),
)

export type GoogleCloudChannelV1ParameterDefinition = v.InferOutput<
  typeof GoogleCloudChannelV1ParameterDefinitionSchema
>

export const GoogleCloudChannelV1PlanSchema = v.pipe(
  v.partial(
    v.object({
      billingAccount: v.pipe(
        v.string(),
        v.description(
          'Reseller Billing account to charge after an offer transaction. Only present for Google Cloud Platform offers.',
        ),
      ),
      paymentCycle: v.pipe(
        GoogleCloudChannelV1PeriodSchema,
        v.description(
          'Describes how frequently the reseller will be billed, such as once per month.',
        ),
      ),
      paymentPlan: v.pipe(
        v.picklist([
          'PAYMENT_PLAN_UNSPECIFIED',
          'COMMITMENT',
          'FLEXIBLE',
          'FREE',
          'TRIAL',
          'OFFLINE',
        ]),
        v.description('Describes how a reseller will be billed.'),
      ),
      paymentType: v.pipe(
        v.picklist(['PAYMENT_TYPE_UNSPECIFIED', 'PREPAY', 'POSTPAY']),
        v.description('Specifies when the payment needs to happen.'),
      ),
      trialPeriod: v.pipe(
        GoogleCloudChannelV1PeriodSchema,
        v.description(
          'Present for Offers with a trial period. For trial-only Offers, a paid service needs to start before the trial period ends for continued service. For Regular Offers with a trial period, the regular pricing goes into effect when trial period ends, or if paid service is started before the end of the trial period.',
        ),
      ),
    }),
  ),
  v.description('The payment plan for the Offer. Describes how to make a payment.'),
)

export type GoogleCloudChannelV1Plan = v.InferOutput<typeof GoogleCloudChannelV1PlanSchema>

export const GoogleCloudChannelV1PriceSchema = v.pipe(
  v.partial(
    v.object({
      basePrice: v.pipe(GoogleTypeMoneySchema, v.description('Base price.')),
      discount: v.pipe(
        v.number(),
        v.description(
          'Discount percentage, represented as decimal. For example, a 20% discount will be represent as 0.2.',
        ),
      ),
      effectivePrice: v.pipe(
        GoogleTypeMoneySchema,
        v.description('Effective Price after applying the discounts.'),
      ),
      externalPriceUri: v.pipe(
        v.string(),
        v.description('Link to external price list, such as link to Google Voice rate card.'),
      ),
    }),
  ),
  v.description('Represents the price of the Offer.'),
)

export type GoogleCloudChannelV1Price = v.InferOutput<typeof GoogleCloudChannelV1PriceSchema>

export const GoogleCloudChannelV1PriceTierSchema = v.pipe(
  v.partial(
    v.object({
      firstResource: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('First resource for which the tier price applies.'),
      ),
      lastResource: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Last resource for which the tier price applies.'),
      ),
      price: v.pipe(GoogleCloudChannelV1PriceSchema, v.description('Price of the tier.')),
    }),
  ),
  v.description(
    'Defines price at resource tier level. For example, an offer with following definition : * Tier 1: Provide 25% discount for all seats between 1 and 25. * Tier 2: Provide 10% discount for all seats between 26 and 100. * Tier 3: Provide flat 15% discount for all seats above 100. Each of these tiers is represented as a PriceTier.',
  ),
)

export type GoogleCloudChannelV1PriceTier = v.InferOutput<
  typeof GoogleCloudChannelV1PriceTierSchema
>

export const GoogleCloudChannelV1PricePhaseSchema = v.pipe(
  v.partial(
    v.object({
      firstPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Defines first period for the phase.'),
      ),
      lastPeriod: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Defines first period for the phase.'),
      ),
      periodType: v.pipe(
        v.picklist(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR']),
        v.description('Defines the phase period type.'),
      ),
      price: v.pipe(
        GoogleCloudChannelV1PriceSchema,
        v.description('Price of the phase. Present if there are no price tiers.'),
      ),
      priceTiers: v.pipe(
        v.array(GoogleCloudChannelV1PriceTierSchema),
        v.description('Price by the resource tiers.'),
      ),
    }),
  ),
  v.description(
    'Specifies the price by the duration of months. For example, a 20% discount for the first six months, then a 10% discount starting on the seventh month.',
  ),
)

export type GoogleCloudChannelV1PricePhase = v.InferOutput<
  typeof GoogleCloudChannelV1PricePhaseSchema
>

export const GoogleCloudChannelV1PriceByResourceSchema = v.pipe(
  v.partial(
    v.object({
      price: v.pipe(
        GoogleCloudChannelV1PriceSchema,
        v.description('Price of the Offer. Present if there are no price phases.'),
      ),
      pricePhases: v.pipe(
        v.array(GoogleCloudChannelV1PricePhaseSchema),
        v.description('Specifies the price by time range.'),
      ),
      resourceType: v.pipe(
        v.picklist([
          'RESOURCE_TYPE_UNSPECIFIED',
          'SEAT',
          'MAU',
          'GB',
          'LICENSED_USER',
          'MINUTES',
          'IAAS_USAGE',
          'SUBSCRIPTION',
        ]),
        v.description('Resource Type. Example: SEAT'),
      ),
    }),
  ),
  v.description('Represents price by resource type.'),
)

export type GoogleCloudChannelV1PriceByResource = v.InferOutput<
  typeof GoogleCloudChannelV1PriceByResourceSchema
>

export const GoogleCloudChannelV1ProductSchema = v.pipe(
  v.partial(
    v.object({
      marketingInfo: v.pipe(
        GoogleCloudChannelV1MarketingInfoSchema,
        v.description('Marketing information for the product.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Resource Name of the Product. Format: products/{product_id}'),
      ),
    }),
  ),
  v.description(
    'A Product is the entity a customer uses when placing an order. For example, Google Workspace, Google Voice, etc.',
  ),
)

export type GoogleCloudChannelV1Product = v.InferOutput<typeof GoogleCloudChannelV1ProductSchema>

export const GoogleCloudChannelV1SkuSchema = v.pipe(
  v.partial(
    v.object({
      marketingInfo: v.pipe(
        GoogleCloudChannelV1MarketingInfoSchema,
        v.description('Marketing information for the SKU.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Resource Name of the SKU. Format: products/{product_id}/skus/{sku_id}'),
      ),
      product: v.pipe(
        GoogleCloudChannelV1ProductSchema,
        v.description('Product the SKU is associated with.'),
      ),
    }),
  ),
  v.description(
    "Represents a product's purchasable Stock Keeping Unit (SKU). SKUs represent the different variations of the product. For example, Google Workspace Business Standard and Google Workspace Business Plus are Google Workspace product SKUs.",
  ),
)

export type GoogleCloudChannelV1Sku = v.InferOutput<typeof GoogleCloudChannelV1SkuSchema>

export const GoogleCloudChannelV1OfferSchema = v.pipe(
  v.partial(
    v.object({
      constraints: v.pipe(
        GoogleCloudChannelV1ConstraintsSchema,
        v.description('Constraints on transacting the Offer.'),
      ),
      dealCode: v.pipe(
        v.string(),
        v.description('The deal code of the offer to get a special promotion or discount.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description('Output only. End of the Offer validity time.'),
        v.metadata({ readOnly: true }),
      ),
      marketingInfo: v.pipe(
        GoogleCloudChannelV1MarketingInfoSchema,
        v.description('Marketing information for the Offer.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource Name of the Offer. Format: accounts/{account_id}/offers/{offer_id}',
        ),
      ),
      parameterDefinitions: v.pipe(
        v.array(GoogleCloudChannelV1ParameterDefinitionSchema),
        v.description('Parameters required to use current Offer to purchase.'),
      ),
      plan: v.pipe(
        GoogleCloudChannelV1PlanSchema,
        v.description('Describes the payment plan for the Offer.'),
      ),
      priceByResources: v.pipe(
        v.array(GoogleCloudChannelV1PriceByResourceSchema),
        v.description('Price for each monetizable resource type.'),
      ),
      sku: v.pipe(
        GoogleCloudChannelV1SkuSchema,
        v.description('SKU the offer is associated with.'),
      ),
      startTime: v.pipe(v.string(), v.description('Start of the Offer validity time.')),
    }),
  ),
  v.description(
    'Represents an offer made to resellers for purchase. An offer is associated with a Sku, has a plan for payment, a price, and defines the constraints for buying.',
  ),
)

export type GoogleCloudChannelV1Offer = v.InferOutput<typeof GoogleCloudChannelV1OfferSchema>

export const GoogleCloudChannelV1ListOffersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page of results.'),
      ),
      offers: v.pipe(
        v.array(GoogleCloudChannelV1OfferSchema),
        v.description('The list of Offers requested.'),
      ),
    }),
  ),
  v.description('Response message for ListOffers.'),
)

export type GoogleCloudChannelV1ListOffersResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListOffersResponseSchema
>

export const GoogleCloudChannelV1ListProductsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page of results.'),
      ),
      products: v.pipe(
        v.array(GoogleCloudChannelV1ProductSchema),
        v.description('List of Products requested.'),
      ),
    }),
  ),
  v.description('Response message for ListProducts.'),
)

export type GoogleCloudChannelV1ListProductsResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListProductsResponseSchema
>

export const GoogleCloudChannelV1PurchasableOfferSchema = v.pipe(
  v.partial(v.object({ offer: v.pipe(GoogleCloudChannelV1OfferSchema, v.description('Offer.')) })),
  v.description(
    'Offer that you can purchase for a customer. This is used in the ListPurchasableOffer API response.',
  ),
)

export type GoogleCloudChannelV1PurchasableOffer = v.InferOutput<
  typeof GoogleCloudChannelV1PurchasableOfferSchema
>

export const GoogleCloudChannelV1ListPurchasableOffersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page of results.'),
      ),
      purchasableOffers: v.pipe(
        v.array(GoogleCloudChannelV1PurchasableOfferSchema),
        v.description('The list of Offers requested.'),
      ),
    }),
  ),
  v.description('Response message for ListPurchasableOffers.'),
)

export type GoogleCloudChannelV1ListPurchasableOffersResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListPurchasableOffersResponseSchema
>

export const GoogleCloudChannelV1PurchasableSkuSchema = v.pipe(
  v.partial(v.object({ sku: v.pipe(GoogleCloudChannelV1SkuSchema, v.description('SKU')) })),
  v.description('SKU that you can purchase. This is used in ListPurchasableSku API response.'),
)

export type GoogleCloudChannelV1PurchasableSku = v.InferOutput<
  typeof GoogleCloudChannelV1PurchasableSkuSchema
>

export const GoogleCloudChannelV1ListPurchasableSkusResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page of results.'),
      ),
      purchasableSkus: v.pipe(
        v.array(GoogleCloudChannelV1PurchasableSkuSchema),
        v.description('The list of SKUs requested.'),
      ),
    }),
  ),
  v.description('Response message for ListPurchasableSkus.'),
)

export type GoogleCloudChannelV1ListPurchasableSkusResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListPurchasableSkusResponseSchema
>

export const GoogleCloudChannelV1ListReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
        ),
      ),
      reports: v.pipe(
        v.array(GoogleCloudChannelV1ReportSchema),
        v.description('The reports available to the partner.'),
      ),
    }),
  ),
  v.description('Response message for CloudChannelReportsService.ListReports.'),
)

export type GoogleCloudChannelV1ListReportsResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListReportsResponseSchema
>

export const GoogleCloudChannelV1ListSkusResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('A token to retrieve the next page of results.'),
      ),
      skus: v.pipe(
        v.array(GoogleCloudChannelV1SkuSchema),
        v.description('The list of SKUs requested.'),
      ),
    }),
  ),
  v.description('Response message for ListSkus.'),
)

export type GoogleCloudChannelV1ListSkusResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListSkusResponseSchema
>

export const GoogleCloudChannelV1ListSubscribersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      serviceAccounts: v.pipe(
        v.array(v.string()),
        v.description('List of service accounts which have subscriber access to the topic.'),
      ),
      topic: v.pipe(v.string(), v.description('Name of the topic registered with the reseller.')),
    }),
  ),
  v.description('Response Message for ListSubscribers.'),
)

export type GoogleCloudChannelV1ListSubscribersResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListSubscribersResponseSchema
>

export const GoogleCloudChannelV1ListTransferableOffersRequestSchema = v.pipe(
  v.partial(
    v.object({
      cloudIdentityId: v.pipe(v.string(), v.description("Customer's Cloud Identity ID")),
      customerName: v.pipe(
        v.string(),
        v.description(
          'A reseller should create a customer and use the resource name of that customer here.',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US".',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 offers. The maximum value is 1000; the server will coerce values above 1000.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'A token for a page of results other than the first page. Obtained using ListTransferableOffersResponse.next_page_token of the previous CloudChannelService.ListTransferableOffers call.',
        ),
      ),
      sku: v.pipe(v.string(), v.description('Required. The SKU to look up Offers for.')),
    }),
  ),
  v.description('Request message for CloudChannelService.ListTransferableOffers'),
)

export type GoogleCloudChannelV1ListTransferableOffersRequest = v.InferOutput<
  typeof GoogleCloudChannelV1ListTransferableOffersRequestSchema
>

export const GoogleCloudChannelV1TransferableOfferSchema = v.pipe(
  v.partial(
    v.object({
      offer: v.pipe(
        GoogleCloudChannelV1OfferSchema,
        v.description('Offer with parameter constraints updated to allow the Transfer.'),
      ),
    }),
  ),
  v.description('TransferableOffer represents an Offer that can be used in Transfer. Read-only.'),
)

export type GoogleCloudChannelV1TransferableOffer = v.InferOutput<
  typeof GoogleCloudChannelV1TransferableOfferSchema
>

export const GoogleCloudChannelV1ListTransferableOffersResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass to ListTransferableOffersRequest.page_token to obtain that page.',
        ),
      ),
      transferableOffers: v.pipe(
        v.array(GoogleCloudChannelV1TransferableOfferSchema),
        v.description('Information about Offers for a customer that can be used for transfer.'),
      ),
    }),
  ),
  v.description('Response message for CloudChannelService.ListTransferableOffers.'),
)

export type GoogleCloudChannelV1ListTransferableOffersResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListTransferableOffersResponseSchema
>

export const GoogleCloudChannelV1ListTransferableSkusRequestSchema = v.pipe(
  v.partial(
    v.object({
      authToken: v.pipe(
        v.string(),
        v.description(
          'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
        ),
      ),
      cloudIdentityId: v.pipe(v.string(), v.description("Customer's Cloud Identity ID")),
      customerName: v.pipe(
        v.string(),
        v.description(
          'A reseller is required to create a customer and use the resource name of the created customer here. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US". Optional.',
        ),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 SKUs. The maximum value is 1000; the server will coerce values above 1000. Optional.',
        ),
      ),
      pageToken: v.pipe(
        v.string(),
        v.description(
          'A token for a page of results other than the first page. Obtained using ListTransferableSkusResponse.next_page_token of the previous CloudChannelService.ListTransferableSkus call. Optional.',
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.ListTransferableSkus'),
)

export type GoogleCloudChannelV1ListTransferableSkusRequest = v.InferOutput<
  typeof GoogleCloudChannelV1ListTransferableSkusRequestSchema
>

export const GoogleCloudChannelV1TransferEligibilitySchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('Localized description if reseller is not eligible to transfer the SKU.'),
      ),
      ineligibilityReason: v.pipe(
        v.picklist([
          'REASON_UNSPECIFIED',
          'PENDING_TOS_ACCEPTANCE',
          'SKU_NOT_ELIGIBLE',
          'SKU_SUSPENDED',
        ]),
        v.description('Specified the reason for ineligibility.'),
      ),
      isEligible: v.pipe(
        v.boolean(),
        v.description('Whether reseller is eligible to transfer the SKU.'),
      ),
    }),
  ),
  v.description('Specifies transfer eligibility of a SKU.'),
)

export type GoogleCloudChannelV1TransferEligibility = v.InferOutput<
  typeof GoogleCloudChannelV1TransferEligibilitySchema
>

export const GoogleCloudChannelV1TransferableSkuSchema = v.pipe(
  v.partial(
    v.object({
      legacySku: v.pipe(
        GoogleCloudChannelV1SkuSchema,
        v.description(
          'Optional. The customer to transfer has an entitlement with the populated legacy SKU.',
        ),
      ),
      sku: v.pipe(
        GoogleCloudChannelV1SkuSchema,
        v.description('The SKU pertaining to the provisioning resource as specified in the Offer.'),
      ),
      transferEligibility: v.pipe(
        GoogleCloudChannelV1TransferEligibilitySchema,
        v.description('Describes the transfer eligibility of a SKU.'),
      ),
    }),
  ),
  v.description(
    'TransferableSku represents information a reseller needs to view existing provisioned services for a customer that they do not own. Read-only.',
  ),
)

export type GoogleCloudChannelV1TransferableSku = v.InferOutput<
  typeof GoogleCloudChannelV1TransferableSkuSchema
>

export const GoogleCloudChannelV1ListTransferableSkusResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'A token to retrieve the next page of results. Pass to ListTransferableSkusRequest.page_token to obtain that page.',
        ),
      ),
      transferableSkus: v.pipe(
        v.array(GoogleCloudChannelV1TransferableSkuSchema),
        v.description('Information about existing SKUs for a customer that needs a transfer.'),
      ),
    }),
  ),
  v.description('Response message for CloudChannelService.ListTransferableSkus.'),
)

export type GoogleCloudChannelV1ListTransferableSkusResponse = v.InferOutput<
  typeof GoogleCloudChannelV1ListTransferableSkusResponseSchema
>

export const GoogleCloudChannelV1OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      operationType: v.pipe(
        v.picklist([
          'OPERATION_TYPE_UNSPECIFIED',
          'CREATE_ENTITLEMENT',
          'CHANGE_RENEWAL_SETTINGS',
          'START_PAID_SERVICE',
          'ACTIVATE_ENTITLEMENT',
          'SUSPEND_ENTITLEMENT',
          'CANCEL_ENTITLEMENT',
          'TRANSFER_ENTITLEMENTS',
          'TRANSFER_ENTITLEMENTS_TO_GOOGLE',
          'CHANGE_OFFER',
          'CHANGE_PARAMETERS',
          'PROVISION_CLOUD_IDENTITY',
        ]),
        v.description('The RPC that initiated this Long Running Operation.'),
      ),
    }),
  ),
  v.description('Provides contextual information about a google.longrunning.Operation.'),
)

export type GoogleCloudChannelV1OperationMetadata = v.InferOutput<
  typeof GoogleCloudChannelV1OperationMetadataSchema
>

export const GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema = v.pipe(
  v.partial(
    v.object({
      cloudIdentityInfo: v.pipe(
        GoogleCloudChannelV1CloudIdentityInfoSchema,
        v.description('CloudIdentity-specific customer information.'),
      ),
      user: v.pipe(GoogleCloudChannelV1AdminUserSchema, v.description('Admin user information.')),
      validateOnly: v.pipe(
        v.boolean(),
        v.description('Validate the request and preview the review, but do not post it.'),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.ProvisionCloudIdentity'),
)

export type GoogleCloudChannelV1ProvisionCloudIdentityRequest = v.InferOutput<
  typeof GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema
>

export const GoogleCloudChannelV1RegisterSubscriberRequestSchema = v.pipe(
  v.partial(
    v.object({
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'Required. Service account that provides subscriber access to the registered topic.',
        ),
      ),
    }),
  ),
  v.description('Request Message for RegisterSubscriber.'),
)

export type GoogleCloudChannelV1RegisterSubscriberRequest = v.InferOutput<
  typeof GoogleCloudChannelV1RegisterSubscriberRequestSchema
>

export const GoogleCloudChannelV1RegisterSubscriberResponseSchema = v.pipe(
  v.partial(
    v.object({
      topic: v.pipe(v.string(), v.description('Name of the topic the subscriber will listen to.')),
    }),
  ),
  v.description('Response Message for RegisterSubscriber.'),
)

export type GoogleCloudChannelV1RegisterSubscriberResponse = v.InferOutput<
  typeof GoogleCloudChannelV1RegisterSubscriberResponseSchema
>

export const GoogleCloudChannelV1ReportStatusSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(v.string(), v.description("The report generation's completion time.")),
      startTime: v.pipe(v.string(), v.description("The report generation's start time.")),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'STARTED', 'WRITING', 'AVAILABLE', 'FAILED']),
        v.description('The current state of the report generation process.'),
      ),
    }),
  ),
  v.description('Status of a report generation process.'),
)

export type GoogleCloudChannelV1ReportStatus = v.InferOutput<
  typeof GoogleCloudChannelV1ReportStatusSchema
>

export const GoogleCloudChannelV1ReportJobSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
        ),
      ),
      reportStatus: v.pipe(
        GoogleCloudChannelV1ReportStatusSchema,
        v.description('The current status of report generation.'),
      ),
    }),
  ),
  v.description(
    'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
  ),
)

export type GoogleCloudChannelV1ReportJob = v.InferOutput<
  typeof GoogleCloudChannelV1ReportJobSchema
>

export const GoogleCloudChannelV1RunReportJobRequestSchema = v.pipe(
  v.partial(
    v.object({
      dateRange: v.pipe(
        GoogleCloudChannelV1DateRangeSchema,
        v.description('Optional. The range of usage or invoice dates to include in the result.'),
      ),
      filter: v.pipe(
        v.string(),
        v.description(
          'Optional. A structured string that defines conditions on dimension columns to restrict the report output. Filters support logical operators (AND, OR, NOT) and conditional operators (=, !=, <, >, <=, and >=) using `column_id` as keys. For example: `(customer:"accounts/C123abc/customers/S456def" OR customer:"accounts/C123abc/customers/S789ghi") AND invoice_start_date.year >= 2022`',
        ),
      ),
      languageCode: v.pipe(
        v.string(),
        v.description(
          'Optional. The BCP-47 language code, such as "en-US". If specified, the response is localized to the corresponding language code if the original data sources support it. Default is "en-US".',
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelReportsService.RunReportJob.'),
)

export type GoogleCloudChannelV1RunReportJobRequest = v.InferOutput<
  typeof GoogleCloudChannelV1RunReportJobRequestSchema
>

export const GoogleCloudChannelV1RunReportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      reportJob: v.pipe(
        GoogleCloudChannelV1ReportJobSchema,
        v.description(
          "Pass `report_job.name` to FetchReportResultsRequest.report_job to retrieve the report's results.",
        ),
      ),
      reportMetadata: v.pipe(
        GoogleCloudChannelV1ReportResultsMetadataSchema,
        v.description(
          "The metadata for the report's results (display name, columns, row count, and date range). If you view this before the operation finishes, you may see incomplete data.",
        ),
      ),
    }),
  ),
  v.description('Response message for CloudChannelReportsService.RunReportJob.'),
)

export type GoogleCloudChannelV1RunReportJobResponse = v.InferOutput<
  typeof GoogleCloudChannelV1RunReportJobResponseSchema
>

export const GoogleCloudChannelV1StartPaidServiceRequestSchema = v.pipe(
  v.partial(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.description(
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.StartPaidService.'),
)

export type GoogleCloudChannelV1StartPaidServiceRequest = v.InferOutput<
  typeof GoogleCloudChannelV1StartPaidServiceRequestSchema
>

export const GoogleCloudChannelV1SubscriberEventSchema = v.pipe(
  v.partial(
    v.object({
      customerEvent: v.pipe(
        GoogleCloudChannelV1CustomerEventSchema,
        v.description('Customer event sent as part of Pub/Sub event to partners.'),
      ),
      entitlementEvent: v.pipe(
        GoogleCloudChannelV1EntitlementEventSchema,
        v.description('Entitlement event sent as part of Pub/Sub event to partners.'),
      ),
    }),
  ),
  v.description(
    'Represents information which resellers will get as part of notification from Pub/Sub.',
  ),
)

export type GoogleCloudChannelV1SubscriberEvent = v.InferOutput<
  typeof GoogleCloudChannelV1SubscriberEventSchema
>

export const GoogleCloudChannelV1SuspendEntitlementRequestSchema = v.pipe(
  v.partial(
    v.object({
      requestId: v.pipe(
        v.string(),
        v.description(
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.SuspendEntitlement.'),
)

export type GoogleCloudChannelV1SuspendEntitlementRequest = v.InferOutput<
  typeof GoogleCloudChannelV1SuspendEntitlementRequestSchema
>

export const GoogleCloudChannelV1TransferEntitlementsRequestSchema = v.pipe(
  v.partial(
    v.object({
      authToken: v.pipe(
        v.string(),
        v.description(
          'The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
        ),
      ),
      entitlements: v.pipe(
        v.array(GoogleCloudChannelV1EntitlementSchema),
        v.description('Required. The new entitlements to create or transfer.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.TransferEntitlements.'),
)

export type GoogleCloudChannelV1TransferEntitlementsRequest = v.InferOutput<
  typeof GoogleCloudChannelV1TransferEntitlementsRequestSchema
>

export const GoogleCloudChannelV1TransferEntitlementsResponseSchema = v.pipe(
  v.partial(
    v.object({
      entitlements: v.pipe(
        v.array(GoogleCloudChannelV1EntitlementSchema),
        v.description('The transferred entitlements.'),
      ),
    }),
  ),
  v.description(
    'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
  ),
)

export type GoogleCloudChannelV1TransferEntitlementsResponse = v.InferOutput<
  typeof GoogleCloudChannelV1TransferEntitlementsResponseSchema
>

export const GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema = v.pipe(
  v.partial(
    v.object({
      entitlements: v.pipe(
        v.array(GoogleCloudChannelV1EntitlementSchema),
        v.description('Required. The entitlements to transfer to Google.'),
      ),
      requestId: v.pipe(
        v.string(),
        v.description(
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.TransferEntitlementsToGoogle.'),
)

export type GoogleCloudChannelV1TransferEntitlementsToGoogleRequest = v.InferOutput<
  typeof GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema
>

export const GoogleCloudChannelV1UnregisterSubscriberRequestSchema = v.pipe(
  v.partial(
    v.object({
      serviceAccount: v.pipe(
        v.string(),
        v.description(
          'Required. Service account to unregister from subscriber access to the topic.',
        ),
      ),
    }),
  ),
  v.description('Request Message for UnregisterSubscriber.'),
)

export type GoogleCloudChannelV1UnregisterSubscriberRequest = v.InferOutput<
  typeof GoogleCloudChannelV1UnregisterSubscriberRequestSchema
>

export const GoogleCloudChannelV1UnregisterSubscriberResponseSchema = v.pipe(
  v.partial(
    v.object({
      topic: v.pipe(
        v.string(),
        v.description('Name of the topic the service account subscriber access was removed from.'),
      ),
    }),
  ),
  v.description('Response Message for UnregisterSubscriber.'),
)

export type GoogleCloudChannelV1UnregisterSubscriberResponse = v.InferOutput<
  typeof GoogleCloudChannelV1UnregisterSubscriberResponseSchema
>

export const GoogleCloudChannelV1UpdateChannelPartnerLinkRequestSchema = v.pipe(
  v.partial(
    v.object({
      channelPartnerLink: v.pipe(
        GoogleCloudChannelV1ChannelPartnerLinkSchema,
        v.description(
          'Required. The channel partner link to update. Only channel_partner_link.link_state is allowed for updates.',
        ),
      ),
      updateMask: v.pipe(
        v.string(),
        v.description(
          'Required. The update mask that applies to the resource. The only allowable value for an update mask is channel_partner_link.link_state.',
        ),
      ),
    }),
  ),
  v.description('Request message for CloudChannelService.UpdateChannelPartnerLink'),
)

export type GoogleCloudChannelV1UpdateChannelPartnerLinkRequest = v.InferOutput<
  typeof GoogleCloudChannelV1UpdateChannelPartnerLinkRequestSchema
>

export const GoogleCloudChannelV1alpha1AssociationInfoSchema = v.pipe(
  v.partial(
    v.object({
      baseEntitlement: v.pipe(
        v.string(),
        v.description('The name of the base entitlement, for which this entitlement is an add-on.'),
      ),
    }),
  ),
  v.description('Association links that an entitlement has to other entitlements.'),
)

export type GoogleCloudChannelV1alpha1AssociationInfo = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1AssociationInfoSchema
>

export const GoogleCloudChannelV1alpha1ChannelPartnerEventSchema = v.pipe(
  v.partial(
    v.object({
      channelPartner: v.pipe(
        v.string(),
        v.description(
          'Resource name for the Channel Partner Link. Channel_partner uses the format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}',
        ),
      ),
      eventType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'LINK_STATE_CHANGED', 'PARTNER_ADVANTAGE_INFO_CHANGED']),
        v.description('Type of event performed on the Channel Partner.'),
      ),
    }),
  ),
  v.description(
    'Represents Pub/Sub messages about updates to a Channel Partner. You can retrieve updated values through the ChannelPartnerLinks API.',
  ),
)

export type GoogleCloudChannelV1alpha1ChannelPartnerEvent = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1ChannelPartnerEventSchema
>

export const GoogleCloudChannelV1alpha1ColumnSchema = v.pipe(
  v.partial(
    v.object({
      columnId: v.pipe(
        v.string(),
        v.description(
          'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
        ),
      ),
      dataType: v.pipe(
        v.picklist([
          'DATA_TYPE_UNSPECIFIED',
          'STRING',
          'INT',
          'DECIMAL',
          'MONEY',
          'DATE',
          'DATE_TIME',
        ]),
        v.description('The type of the values for this column.'),
      ),
      displayName: v.pipe(v.string(), v.description("The column's display name.")),
    }),
  ),
  v.description(
    'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
  ),
)

export type GoogleCloudChannelV1alpha1Column = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1ColumnSchema
>

export const GoogleCloudChannelV1alpha1PeriodSchema = v.pipe(
  v.partial(
    v.object({
      duration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total duration of Period Type defined.'),
      ),
      periodType: v.pipe(
        v.picklist(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR']),
        v.description('Period Type.'),
      ),
    }),
  ),
  v.description('Represents period in days/months/years.'),
)

export type GoogleCloudChannelV1alpha1Period = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1PeriodSchema
>

export const GoogleCloudChannelV1alpha1RenewalSettingsSchema = v.pipe(
  v.partial(
    v.object({
      disableCommitment: v.pipe(
        v.boolean(),
        v.description(
          'If true, disables commitment-based offer on renewal and switches to flexible or pay as you go. Deprecated: Use `payment_plan` instead.',
        ),
      ),
      enableRenewal: v.pipe(
        v.boolean(),
        v.description('If false, the plan will be completed at the end date.'),
      ),
      paymentCycle: v.pipe(
        GoogleCloudChannelV1alpha1PeriodSchema,
        v.description(
          'Describes how frequently the reseller will be billed, such as once per month.',
        ),
      ),
      paymentOption: v.pipe(
        v.picklist(['PAYMENT_OPTION_UNSPECIFIED', 'ANNUAL', 'MONTHLY']),
        v.description('Set if enable_renewal=true. Deprecated: Use `payment_cycle` instead.'),
      ),
      paymentPlan: v.pipe(
        v.picklist([
          'PAYMENT_PLAN_UNSPECIFIED',
          'COMMITMENT',
          'FLEXIBLE',
          'FREE',
          'TRIAL',
          'OFFLINE',
        ]),
        v.description('Describes how a reseller will be billed.'),
      ),
      resizeUnitCount: v.pipe(
        v.boolean(),
        v.description(
          'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
        ),
      ),
      scheduledRenewalOffer: v.pipe(
        v.string(),
        v.description(
          'Output only. The offer resource name that the entitlement will renew on at the end date. Takes the form: accounts/{account_id}/offers/{offer_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Renewal settings for renewable Offers.'),
)

export type GoogleCloudChannelV1alpha1RenewalSettings = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1RenewalSettingsSchema
>

export const GoogleCloudChannelV1alpha1CommitmentSettingsSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description('Output only. Commitment end timestamp.'),
        v.metadata({ readOnly: true }),
      ),
      renewalSettings: v.pipe(
        GoogleCloudChannelV1alpha1RenewalSettingsSchema,
        v.description('Optional. Renewal settings applicable for a commitment-based Offer.'),
      ),
      startTime: v.pipe(
        v.string(),
        v.description('Output only. Commitment start timestamp.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Commitment settings for commitment-based offers.'),
)

export type GoogleCloudChannelV1alpha1CommitmentSettings = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1CommitmentSettingsSchema
>

export const GoogleCloudChannelV1alpha1CustomerEventSchema = v.pipe(
  v.partial(
    v.object({
      customer: v.pipe(
        v.string(),
        v.description(
          'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
        ),
      ),
      eventType: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'PRIMARY_DOMAIN_CHANGED', 'PRIMARY_DOMAIN_VERIFIED']),
        v.description('Type of event which happened on the customer.'),
      ),
    }),
  ),
  v.description('Represents Pub/Sub message content describing customer update.'),
)

export type GoogleCloudChannelV1alpha1CustomerEvent = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1CustomerEventSchema
>

export const GoogleCloudChannelV1alpha1DateRangeSchema = v.pipe(
  v.partial(
    v.object({
      invoiceEndDate: v.pipe(
        GoogleTypeDateSchema,
        v.description(
          'The latest invoice date (exclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the following month.',
        ),
      ),
      invoiceStartDate: v.pipe(
        GoogleTypeDateSchema,
        v.description(
          'The earliest invoice date (inclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the given month.',
        ),
      ),
      usageEndDateTime: v.pipe(
        GoogleTypeDateTimeSchema,
        v.description(
          'The latest usage date time (exclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage end date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
        ),
      ),
      usageStartDateTime: v.pipe(
        GoogleTypeDateTimeSchema,
        v.description(
          'The earliest usage date time (inclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage start date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
        ),
      ),
    }),
  ),
  v.description('A representation of usage or invoice date ranges.'),
)

export type GoogleCloudChannelV1alpha1DateRange = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1DateRangeSchema
>

export const GoogleCloudChannelV1alpha1ValueSchema = v.pipe(
  v.partial(
    v.object({
      boolValue: v.pipe(v.boolean(), v.description('Represents a boolean value.')),
      doubleValue: v.pipe(v.number(), v.description('Represents a double value.')),
      int64Value: v.pipe(v.string(), v.description('Represents an int64 value.')),
      protoValue: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description("Represents an 'Any' proto value."),
      ),
      stringValue: v.pipe(v.string(), v.description('Represents a string value.')),
    }),
  ),
  v.description('Data type and value of a parameter.'),
)

export type GoogleCloudChannelV1alpha1Value = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1ValueSchema
>

export const GoogleCloudChannelV1alpha1ParameterSchema = v.pipe(
  v.partial(
    v.object({
      editable: v.pipe(
        v.boolean(),
        v.description(
          'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(v.string(), v.description('Name of the parameter.')),
      value: v.pipe(
        GoogleCloudChannelV1alpha1ValueSchema,
        v.description('Value of the parameter.'),
      ),
    }),
  ),
  v.description('Definition for extended entitlement parameters.'),
)

export type GoogleCloudChannelV1alpha1Parameter = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1ParameterSchema
>

export const GoogleCloudChannelV1alpha1ProvisionedServiceSchema = v.pipe(
  v.partial(
    v.object({
      productId: v.pipe(
        v.string(),
        v.description(
          'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
        ),
        v.metadata({ readOnly: true }),
      ),
      provisioningId: v.pipe(
        v.string(),
        v.description(
          'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
        ),
        v.metadata({ readOnly: true }),
      ),
      skuId: v.pipe(
        v.string(),
        v.description(
          'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Service provisioned for an entitlement.'),
)

export type GoogleCloudChannelV1alpha1ProvisionedService = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1ProvisionedServiceSchema
>

export const GoogleCloudChannelV1alpha1TrialSettingsSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(
        v.string(),
        v.description(
          'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
        ),
      ),
      trial: v.pipe(
        v.boolean(),
        v.description(
          'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
        ),
      ),
    }),
  ),
  v.description('Settings for trial offers.'),
)

export type GoogleCloudChannelV1alpha1TrialSettings = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1TrialSettingsSchema
>

export const GoogleCloudChannelV1alpha1EntitlementSchema = v.pipe(
  v.partial(
    v.object({
      assignedUnits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The current number of users that are assigned a license for the product defined in provisioned_service.skuId. Read-only. Deprecated: Use `parameters` instead.',
        ),
      ),
      associationInfo: v.pipe(
        GoogleCloudChannelV1alpha1AssociationInfoSchema,
        v.description('Association information to other entitlements.'),
      ),
      channelPartnerId: v.pipe(
        v.string(),
        v.description(
          "Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is generally used in 2-tier ordering, where the order is placed by a top-level distributor on behalf of their channel partner or reseller. Required for distributors. Deprecated: `channel_partner_id` has been moved to the Customer.",
        ),
      ),
      commitmentSettings: v.pipe(
        GoogleCloudChannelV1alpha1CommitmentSettingsSchema,
        v.description(
          'Commitment settings for a commitment-based Offer. Required for commitment based offers.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the entitlement is created.'),
        v.metadata({ readOnly: true }),
      ),
      maxUnits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Maximum number of units for a non commitment-based Offer, such as Flexible, Trial or Free entitlements. For commitment-based entitlements, this is a read-only field, which only the internal support team can update. Deprecated: Use `parameters` instead.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
        ),
        v.metadata({ readOnly: true }),
      ),
      numUnits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Number of units for a commitment-based Offer. For example, for seat-based Offers, this would be the number of seats; for license-based Offers, this would be the number of licenses. Required for creating commitment-based Offers. Deprecated: Use `parameters` instead.',
        ),
      ),
      offer: v.pipe(
        v.string(),
        v.description(
          'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
        ),
      ),
      parameters: v.pipe(
        v.array(GoogleCloudChannelV1alpha1ParameterSchema),
        v.description(
          'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
        ),
      ),
      provisionedService: v.pipe(
        GoogleCloudChannelV1alpha1ProvisionedServiceSchema,
        v.description('Output only. Service provisioning details for the entitlement.'),
        v.metadata({ readOnly: true }),
      ),
      provisioningState: v.pipe(
        v.picklist([
          'PROVISIONING_STATE_UNSPECIFIED',
          'ACTIVE',
          'CANCELED',
          'COMPLETE',
          'PENDING',
          'SUSPENDED',
        ]),
        v.description('Output only. Current provisioning state of the entitlement.'),
        v.metadata({ readOnly: true }),
      ),
      purchaseOrderId: v.pipe(
        v.string(),
        v.description(
          'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
        ),
      ),
      suspensionReasons: v.pipe(
        v.array(
          v.picklist([
            'SUSPENSION_REASON_UNSPECIFIED',
            'RESELLER_INITIATED',
            'TRIAL_ENDED',
            'RENEWAL_WITH_TYPE_CANCEL',
            'PENDING_TOS_ACCEPTANCE',
            'OTHER',
          ]),
        ),
        v.description(
          'Output only. Enumerable of all current suspension reasons for an entitlement.',
        ),
        v.metadata({ readOnly: true }),
      ),
      trialSettings: v.pipe(
        GoogleCloudChannelV1alpha1TrialSettingsSchema,
        v.description('Output only. Settings for trial offers.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time at which the entitlement is updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("An entitlement is a representation of a customer's ability to use a service."),
)

export type GoogleCloudChannelV1alpha1Entitlement = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1EntitlementSchema
>

export const GoogleCloudChannelV1alpha1EntitlementEventSchema = v.pipe(
  v.partial(
    v.object({
      entitlement: v.pipe(
        v.string(),
        v.description(
          'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
        ),
      ),
      eventType: v.pipe(
        v.picklist([
          'TYPE_UNSPECIFIED',
          'CREATED',
          'PRICE_PLAN_SWITCHED',
          'COMMITMENT_CHANGED',
          'RENEWED',
          'SUSPENDED',
          'ACTIVATED',
          'CANCELLED',
          'SKU_CHANGED',
          'RENEWAL_SETTING_CHANGED',
          'PAID_SERVICE_STARTED',
          'LICENSE_ASSIGNMENT_CHANGED',
          'LICENSE_CAP_CHANGED',
        ]),
        v.description('Type of event which happened on the entitlement.'),
      ),
    }),
  ),
  v.description('Represents Pub/Sub message content describing entitlement update.'),
)

export type GoogleCloudChannelV1alpha1EntitlementEvent = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1EntitlementEventSchema
>

export const GoogleCloudChannelV1alpha1OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      operationType: v.pipe(
        v.picklist([
          'OPERATION_TYPE_UNSPECIFIED',
          'CREATE_ENTITLEMENT',
          'CHANGE_QUANTITY',
          'CHANGE_RENEWAL_SETTINGS',
          'CHANGE_PLAN',
          'START_PAID_SERVICE',
          'CHANGE_SKU',
          'ACTIVATE_ENTITLEMENT',
          'SUSPEND_ENTITLEMENT',
          'CANCEL_ENTITLEMENT',
          'TRANSFER_ENTITLEMENTS',
          'TRANSFER_ENTITLEMENTS_TO_GOOGLE',
          'CHANGE_OFFER',
          'CHANGE_PARAMETERS',
          'PROVISION_CLOUD_IDENTITY',
        ]),
        v.description('The RPC that initiated this Long Running Operation.'),
      ),
    }),
  ),
  v.description('Provides contextual information about a google.longrunning.Operation.'),
)

export type GoogleCloudChannelV1alpha1OperationMetadata = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1OperationMetadataSchema
>

export const GoogleCloudChannelV1alpha1ReportSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.pipe(
        v.array(GoogleCloudChannelV1alpha1ColumnSchema),
        v.description(
          'The list of columns included in the report. This defines the schema of the report results.',
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'A description of other aspects of the report, such as the products it supports.',
        ),
      ),
      displayName: v.pipe(v.string(), v.description('A human-readable name for this report.')),
      name: v.pipe(
        v.string(),
        v.description(
          "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
        ),
      ),
    }),
  ),
  v.description(
    'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
  ),
)

export type GoogleCloudChannelV1alpha1Report = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1ReportSchema
>

export const GoogleCloudChannelV1alpha1ReportStatusSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(v.string(), v.description("The report generation's completion time.")),
      startTime: v.pipe(v.string(), v.description("The report generation's start time.")),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'STARTED', 'WRITING', 'AVAILABLE', 'FAILED']),
        v.description('The current state of the report generation process.'),
      ),
    }),
  ),
  v.description('Status of a report generation process.'),
)

export type GoogleCloudChannelV1alpha1ReportStatus = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1ReportStatusSchema
>

export const GoogleCloudChannelV1alpha1ReportJobSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
        ),
      ),
      reportStatus: v.pipe(
        GoogleCloudChannelV1alpha1ReportStatusSchema,
        v.description('The current status of report generation.'),
      ),
    }),
  ),
  v.description(
    'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
  ),
)

export type GoogleCloudChannelV1alpha1ReportJob = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1ReportJobSchema
>

export const GoogleCloudChannelV1alpha1ReportResultsMetadataSchema = v.pipe(
  v.partial(
    v.object({
      dateRange: v.pipe(
        GoogleCloudChannelV1alpha1DateRangeSchema,
        v.description('The date range of reported usage.'),
      ),
      precedingDateRange: v.pipe(
        GoogleCloudChannelV1alpha1DateRangeSchema,
        v.description(
          'The usage dates immediately preceding `date_range` with the same duration. Use this to calculate trending usage and costs. This is only populated if you request trending data. For example, if `date_range` is July 1-15, `preceding_date_range` will be June 16-30.',
        ),
      ),
      report: v.pipe(
        GoogleCloudChannelV1alpha1ReportSchema,
        v.description('Details of the completed report.'),
      ),
      rowCount: v.pipe(
        v.string(),
        v.description('The total number of rows of data in the final report.'),
      ),
    }),
  ),
  v.description(
    'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
  ),
)

export type GoogleCloudChannelV1alpha1ReportResultsMetadata = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1ReportResultsMetadataSchema
>

export const GoogleCloudChannelV1alpha1RunReportJobResponseSchema = v.pipe(
  v.partial(
    v.object({
      reportJob: v.pipe(
        GoogleCloudChannelV1alpha1ReportJobSchema,
        v.description(
          "Pass `report_job.name` to FetchReportResultsRequest.report_job to retrieve the report's results.",
        ),
      ),
      reportMetadata: v.pipe(
        GoogleCloudChannelV1alpha1ReportResultsMetadataSchema,
        v.description(
          "The metadata for the report's results (display name, columns, row count, and date range). If you view this before the operation finishes, you may see incomplete data.",
        ),
      ),
    }),
  ),
  v.description('Response message for CloudChannelReportsService.RunReportJob.'),
)

export type GoogleCloudChannelV1alpha1RunReportJobResponse = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1RunReportJobResponseSchema
>

export const GoogleCloudChannelV1alpha1SubscriberEventSchema = v.pipe(
  v.partial(
    v.object({
      channelPartnerEvent: v.pipe(
        GoogleCloudChannelV1alpha1ChannelPartnerEventSchema,
        v.description('Channel Partner event sent as part of Pub/Sub event to partners.'),
      ),
      customerEvent: v.pipe(
        GoogleCloudChannelV1alpha1CustomerEventSchema,
        v.description('Customer event sent as part of Pub/Sub event to partners.'),
      ),
      entitlementEvent: v.pipe(
        GoogleCloudChannelV1alpha1EntitlementEventSchema,
        v.description('Entitlement event sent as part of Pub/Sub event to partners.'),
      ),
    }),
  ),
  v.description(
    'Represents information which resellers will get as part of notification from Pub/Sub.',
  ),
)

export type GoogleCloudChannelV1alpha1SubscriberEvent = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1SubscriberEventSchema
>

export const GoogleCloudChannelV1alpha1TransferEntitlementsResponseSchema = v.pipe(
  v.partial(
    v.object({
      entitlements: v.pipe(
        v.array(GoogleCloudChannelV1alpha1EntitlementSchema),
        v.description('The transferred entitlements.'),
      ),
    }),
  ),
  v.description(
    'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
  ),
)

export type GoogleCloudChannelV1alpha1TransferEntitlementsResponse = v.InferOutput<
  typeof GoogleCloudChannelV1alpha1TransferEntitlementsResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type GoogleLongrunningCancelOperationRequest = v.InferOutput<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        GoogleRpcStatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(GoogleLongrunningOperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/apps.order': 'Manage users on your domain',
        'https://www.googleapis.com/auth/apps.reports.usage.readonly':
          'View usage reports for your G Suite domain',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/apps.order': 'Manage users on your domain',
        'https://www.googleapis.com/auth/apps.reports.usage.readonly':
          'View usage reports for your G Suite domain',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1ProductsHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      account: v.string(),
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1ListProductsResponseSchema,
})

export const getV1AccountListSubscribersHandler = defineHandler({
  param: v.object({ account: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1ListSubscribersResponseSchema,
})

export const postV1AccountRegisterHandler = defineHandler({
  param: v.object({ account: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1RegisterSubscriberRequestSchema,
  response: GoogleCloudChannelV1RegisterSubscriberResponseSchema,
})

export const postV1AccountUnregisterHandler = defineHandler({
  param: v.object({ account: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1UnregisterSubscriberRequestSchema,
  response: GoogleCloudChannelV1UnregisterSubscriberResponseSchema,
})

export const getV1CustomerListPurchasableOffersHandler = defineHandler({
  param: v.object({ customer: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'changeOfferPurchase.entitlement': v.string(),
      'changeOfferPurchase.newSku': v.string(),
      'createEntitlementPurchase.sku': v.string(),
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1ListPurchasableOffersResponseSchema,
})

export const getV1CustomerListPurchasableSkusHandler = defineHandler({
  param: v.object({ customer: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      'changeOfferPurchase.changeType': v.picklist([
        'CHANGE_TYPE_UNSPECIFIED',
        'UPGRADE',
        'DOWNGRADE',
      ]),
      'changeOfferPurchase.entitlement': v.string(),
      'createEntitlementPurchase.product': v.string(),
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1ListPurchasableSkusResponseSchema,
})

export const postV1CustomerProvisionCloudIdentityHandler = defineHandler({
  param: v.object({ customer: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1EntitlementLookupOfferHandler = defineHandler({
  param: v.object({ entitlement: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1OfferSchema,
})

export const getV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.picklist(['UNSPECIFIED', 'BASIC', 'FULL']),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1CustomerRepricingConfigSchema,
  response: GoogleCloudChannelV1CustomerRepricingConfigSchema,
})

export const postV1NameActivateHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1ActivateEntitlementRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleLongrunningCancelOperationRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1NameChangeOfferHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1ChangeOfferRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameChangeParametersHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1ChangeParametersRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameChangeRenewalSettingsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameRunHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1RunReportJobRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameStartPaidServiceHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1StartPaidServiceRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameSuspendHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1SuspendEntitlementRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentChannelPartnerLinksHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      view: v.picklist(['UNSPECIFIED', 'BASIC', 'FULL']),
    }),
  ),
  response: GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema,
})

export const postV1ParentChannelPartnerLinksHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1ChannelPartnerLinkSchema,
  response: GoogleCloudChannelV1ChannelPartnerLinkSchema,
})

export const getV1ParentChannelPartnerRepricingConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema,
})

export const postV1ParentChannelPartnerRepricingConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema,
  response: GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema,
})

export const getV1ParentCustomerRepricingConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema,
})

export const postV1ParentCustomerRepricingConfigsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1CustomerRepricingConfigSchema,
  response: GoogleCloudChannelV1CustomerRepricingConfigSchema,
})

export const getV1ParentCustomersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1ListCustomersResponseSchema,
})

export const postV1ParentCustomersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1CustomerSchema,
  response: GoogleCloudChannelV1CustomerSchema,
})

export const postV1ParentCustomersImportHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1ImportCustomerRequestSchema,
  response: GoogleCloudChannelV1CustomerSchema,
})

export const getV1ParentEntitlementsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1ListEntitlementsResponseSchema,
})

export const postV1ParentEntitlementsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1CreateEntitlementRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentOffersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      showFutureOffers: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: GoogleCloudChannelV1ListOffersResponseSchema,
})

export const getV1ParentReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1ListReportsResponseSchema,
})

export const getV1ParentSkusHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      account: v.string(),
      languageCode: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1ListSkusResponseSchema,
})

export const postV1ParentCheckCloudIdentityAccountsExistHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema,
  response: GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema,
})

export const getV1ParentListEntitlementChangesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: GoogleCloudChannelV1ListEntitlementChangesResponseSchema,
})

export const postV1ParentListTransferableOffersHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1ListTransferableOffersRequestSchema,
  response: GoogleCloudChannelV1ListTransferableOffersResponseSchema,
})

export const postV1ParentListTransferableSkusHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1ListTransferableSkusRequestSchema,
  response: GoogleCloudChannelV1ListTransferableSkusResponseSchema,
})

export const postV1ParentTransferEntitlementsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1TransferEntitlementsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ParentTransferEntitlementsToGoogleHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ReportJobFetchReportResultsHandler = defineHandler({
  param: v.object({ reportJob: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GoogleCloudChannelV1FetchReportResultsRequestSchema,
  response: GoogleCloudChannelV1FetchReportResultsResponseSchema,
})
