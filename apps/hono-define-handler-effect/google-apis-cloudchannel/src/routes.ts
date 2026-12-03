import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudChannelV1ActivateEntitlementRequestSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.ActivateEntitlement.' })

export type GoogleCloudChannelV1ActivateEntitlementRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ActivateEntitlementRequestSchema
>

export const GoogleCloudChannelV1AdminUserSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Primary email of the admin user.' }),
  ),
  familyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Family name of the admin user.' }),
  ),
  givenName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Given name of the admin user.' }),
  ),
}).annotate({ description: 'Information needed to create an Admin User for Google Workspace.' })

export type GoogleCloudChannelV1AdminUser = Schema.Schema.Type<
  typeof GoogleCloudChannelV1AdminUserSchema
>

export const GoogleCloudChannelV1AssociationInfoSchema = Schema.Struct({
  baseEntitlement: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the base entitlement, for which this entitlement is an add-on.',
    }),
  ),
}).annotate({ description: 'Association links that an entitlement has to other entitlements.' })

export type GoogleCloudChannelV1AssociationInfo = Schema.Schema.Type<
  typeof GoogleCloudChannelV1AssociationInfoSchema
>

export const GoogleCloudChannelV1CancelEntitlementRequestSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.CancelEntitlement.' })

export type GoogleCloudChannelV1CancelEntitlementRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1CancelEntitlementRequestSchema
>

export const GoogleCloudChannelV1ValueSchema = Schema.Struct({
  boolValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Represents a boolean value.' }),
  ),
  doubleValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Represents a double value.' }),
  ),
  int64Value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents an int64 value.' }),
  ),
  protoValue: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: "Represents an 'Any' proto value." }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents a string value.' }),
  ),
}).annotate({ description: 'Data type and value of a parameter.' })

export type GoogleCloudChannelV1Value = Schema.Schema.Type<typeof GoogleCloudChannelV1ValueSchema>

export const GoogleCloudChannelV1ParameterSchema = Schema.Struct({
  editable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the parameter.' })),
  value: Schema.optionalKey(
    GoogleCloudChannelV1ValueSchema.annotate({ description: 'Value of the parameter.' }),
  ),
}).annotate({ description: 'Definition for extended entitlement parameters.' })

export type GoogleCloudChannelV1Parameter = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ParameterSchema
>

export const GoogleCloudChannelV1ChangeOfferRequestSchema = Schema.Struct({
  offer: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. New Offer. Format: accounts/{account_id}/offers/{offer_id}.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ParameterSchema).annotate({
      description:
        'Optional. Parameters needed to purchase the Offer. To view the available Parameters refer to the Offer.parameter_definitions from the desired offer.',
    }),
  ),
  purchaseOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Purchase order id provided by the reseller.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.ChangeOffer.' })

export type GoogleCloudChannelV1ChangeOfferRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ChangeOfferRequestSchema
>

export const GoogleCloudChannelV1ChangeParametersRequestSchema = Schema.Struct({
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ParameterSchema).annotate({
      description:
        'Required. Entitlement parameters to update. You can only change editable parameters. To view the available Parameters for a request, refer to the Offer.parameter_definitions from the desired offer.',
    }),
  ),
  purchaseOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. Purchase order ID provided by the reseller.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.ChangeParametersRequest.' })

export type GoogleCloudChannelV1ChangeParametersRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ChangeParametersRequestSchema
>

export const GoogleCloudChannelV1PeriodSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total duration of Period Type defined.',
    }),
  ),
  periodType: Schema.optionalKey(
    Schema.Literals(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR']).annotate({
      description: 'Period Type.',
    }),
  ),
}).annotate({ description: 'Represents period in days/months/years.' })

export type GoogleCloudChannelV1Period = Schema.Schema.Type<typeof GoogleCloudChannelV1PeriodSchema>

export const GoogleCloudChannelV1RenewalSettingsSchema = Schema.Struct({
  enableRenewal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If false, the plan will be completed at the end date.',
    }),
  ),
  paymentCycle: Schema.optionalKey(
    GoogleCloudChannelV1PeriodSchema.annotate({
      description: 'Describes how frequently the reseller will be billed, such as once per month.',
    }),
  ),
  paymentPlan: Schema.optionalKey(
    Schema.Literals([
      'PAYMENT_PLAN_UNSPECIFIED',
      'COMMITMENT',
      'FLEXIBLE',
      'FREE',
      'TRIAL',
      'OFFLINE',
    ]).annotate({ description: 'Describes how a reseller will be billed.' }),
  ),
  resizeUnitCount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
    }),
  ),
}).annotate({ description: 'Renewal settings for renewable Offers.' })

export type GoogleCloudChannelV1RenewalSettings = Schema.Schema.Type<
  typeof GoogleCloudChannelV1RenewalSettingsSchema
>

export const GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema = Schema.Struct({
  renewalSettings: Schema.optionalKey(
    GoogleCloudChannelV1RenewalSettingsSchema.annotate({
      description: 'Required. New renewal settings.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.ChangeRenewalSettings.' })

export type GoogleCloudChannelV1ChangeRenewalSettingsRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema
>

export const GoogleCloudChannelV1EduDataSchema = Schema.Struct({
  instituteSize: Schema.optionalKey(
    Schema.Literals([
      'INSTITUTE_SIZE_UNSPECIFIED',
      'SIZE_1_100',
      'SIZE_101_500',
      'SIZE_501_1000',
      'SIZE_1001_2000',
      'SIZE_2001_5000',
      'SIZE_5001_10000',
      'SIZE_10001_OR_MORE',
    ]).annotate({ description: 'Size of the institute.' }),
  ),
  instituteType: Schema.optionalKey(
    Schema.Literals(['INSTITUTE_TYPE_UNSPECIFIED', 'K12', 'UNIVERSITY']).annotate({
      description: 'Designated institute type of customer.',
    }),
  ),
  website: Schema.optionalKey(
    Schema.String.annotate({ description: "Web address for the edu customer's institution." }),
  ),
}).annotate({ description: 'Required Edu Attributes' })

export type GoogleCloudChannelV1EduData = Schema.Schema.Type<
  typeof GoogleCloudChannelV1EduDataSchema
>

export const GoogleCloudChannelV1CloudIdentityInfoSchema = Schema.Struct({
  adminConsoleUri: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. URI of Customer's Admin console dashboard.",
      readOnly: true,
    }),
  ),
  alternateEmail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The alternate email.' }),
  ),
  customerType: Schema.optionalKey(
    Schema.Literals(['CUSTOMER_TYPE_UNSPECIFIED', 'DOMAIN', 'TEAM']).annotate({
      description: 'CustomerType indicates verification type needed for using services.',
    }),
  ),
  eduData: Schema.optionalKey(
    GoogleCloudChannelV1EduDataSchema.annotate({
      description: 'Edu information about the customer.',
    }),
  ),
  isDomainVerified: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Output only. Whether the domain is verified. This field is not returned for a Customer's cloud_identity_info resource. Partners can use the domains.get() method of the Workspace SDK's Directory API, or listen to the PRIMARY_DOMAIN_VERIFIED Pub/Sub event in to track domain verification of their resolve Workspace customers.",
      readOnly: true,
    }),
  ),
  languageCode: Schema.optionalKey(Schema.String.annotate({ description: 'Language code.' })),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Phone number associated with the Cloud Identity.' }),
  ),
  primaryDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The primary domain name.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Cloud Identity information for the Cloud Channel Customer.' })

export type GoogleCloudChannelV1CloudIdentityInfo = Schema.Schema.Type<
  typeof GoogleCloudChannelV1CloudIdentityInfoSchema
>

export const GoogleCloudChannelV1ChannelPartnerLinkSchema = Schema.Struct({
  channelPartnerCloudIdentityInfo: Schema.optionalKey(
    GoogleCloudChannelV1CloudIdentityInfoSchema.annotate({
      description: 'Output only. Cloud Identity info of the channel partner (IR).',
      readOnly: true,
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of when the channel partner link is created.',
      readOnly: true,
    }),
  ),
  inviteLinkUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. URI of the web page where partner accepts the link invitation.',
      readOnly: true,
    }),
  ),
  linkState: Schema.optionalKey(
    Schema.Literals([
      'CHANNEL_PARTNER_LINK_STATE_UNSPECIFIED',
      'INVITED',
      'ACTIVE',
      'REVOKED',
      'SUSPENDED',
    ]).annotate({ description: 'Required. State of the channel partner link.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name for the channel partner link, in the format accounts/{account_id}/channelPartnerLinks/{id}.',
      readOnly: true,
    }),
  ),
  publicId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Public identifier that a customer must use to generate a transfer token to move to this distributor-reseller combination.',
      readOnly: true,
    }),
  ),
  resellerCloudIdentityId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Cloud Identity ID of the linked reseller.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Timestamp of when the channel partner link is updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Entity representing a link between distributors and their indirect resellers in an n-tier resale channel.',
})

export type GoogleCloudChannelV1ChannelPartnerLink = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ChannelPartnerLinkSchema
>

export const GoogleTypeDecimalSchema = Schema.Struct({
  value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The decimal value, as a string. The string representation consists of an optional sign, `+` (`U+002B`) or `-` (`U+002D`), followed by a sequence of zero or more decimal digits (\"the integer\"), optionally followed by a fraction, optionally followed by an exponent. An empty string **should** be interpreted as `0`. The fraction consists of a decimal point followed by zero or more decimal digits. The string must contain at least one digit in either the integer or the fraction. The number formed by the sign, the integer and the fraction is referred to as the significand. The exponent consists of the character `e` (`U+0065`) or `E` (`U+0045`) followed by one or more decimal digits. Services **should** normalize decimal values before storing them by: - Removing an explicitly-provided `+` sign (`+2.5` -> `2.5`). - Replacing a zero-length integer value with `0` (`.5` -> `0.5`). - Coercing the exponent character to upper-case, with explicit sign (`2.5e8` -> `2.5E+8`). - Removing an explicitly-provided zero exponent (`2.5E0` -> `2.5`). Services **may** perform additional normalization based on its own needs and the internal decimal implementation selected, such as shifting the decimal point and exponent value together (example: `2.5E-1` <-> `0.25`). Additionally, services **may** preserve trailing zeroes in the fraction to indicate increased precision, but are not required to do so. Note that only the `.` character is supported to divide the integer and the fraction; `,` **should not** be supported regardless of locale. Additionally, thousand separators **should not** be supported. If a service does support them, values **must** be normalized. The ENBF grammar is: DecimalString = '' | [Sign] Significand [Exponent]; Sign = '+' | '-'; Significand = Digits '.' | [Digits] '.' Digits; Exponent = ('e' | 'E') [Sign] Digits; Digits = { '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' }; Services **should** clearly document the range of supported values, the maximum supported precision (total number of digits), and, if applicable, the scale (number of digits after the decimal point), as well as how it behaves when receiving out-of-bounds values. Services **may** choose to accept values passed as input even when the value has a higher precision or scale than the service supports, and **should** round the value to fit the supported scale. Alternatively, the service **may** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if precision would be lost. Services **should** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if the service receives a value outside of the supported range.",
    }),
  ),
}).annotate({
  description:
    "A representation of a decimal value, such as 2.5. Clients may convert values into language-native decimal formats, such as Java's BigDecimal or Python's decimal.Decimal. [BigDecimal]: https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/math/BigDecimal.html [decimal.Decimal]: https://docs.python.org/3/library/decimal.html",
})

export type GoogleTypeDecimal = Schema.Schema.Type<typeof GoogleTypeDecimalSchema>

export const GoogleCloudChannelV1PercentageAdjustmentSchema = Schema.Struct({
  percentage: Schema.optionalKey(
    GoogleTypeDecimalSchema.annotate({
      description:
        'The percentage of the bill to adjust. For example: Mark down by 1% => "-1.00" Mark up by 1% => "1.00" Pass-Through => "0.00"',
    }),
  ),
}).annotate({
  description: 'An adjustment that applies a flat markup or markdown to an entire bill.',
})

export type GoogleCloudChannelV1PercentageAdjustment = Schema.Schema.Type<
  typeof GoogleCloudChannelV1PercentageAdjustmentSchema
>

export const GoogleCloudChannelV1RepricingAdjustmentSchema = Schema.Struct({
  percentageAdjustment: Schema.optionalKey(
    GoogleCloudChannelV1PercentageAdjustmentSchema.annotate({
      description: 'Flat markup or markdown on an entire bill.',
    }),
  ),
}).annotate({
  description: 'A type that represents the various adjustments you can apply to a bill.',
})

export type GoogleCloudChannelV1RepricingAdjustment = Schema.Schema.Type<
  typeof GoogleCloudChannelV1RepricingAdjustmentSchema
>

export const GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema = Schema.Struct(
  {},
).annotate({
  description:
    'Applies the repricing configuration at the channel partner level. The channel partner value is derived from the resource name. Takes an empty json object.',
})

export type GoogleCloudChannelV1RepricingConfigChannelPartnerGranularity = Schema.Schema.Type<
  typeof GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema
>

export const GoogleCloudChannelV1SkuGroupConditionSchema = Schema.Struct({
  skuGroup: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies a SKU group (https://cloud.google.com/skus/sku-groups). Resource name of SKU group. Format: accounts/{account}/skuGroups/{sku_group}. Example: "accounts/C01234/skuGroups/3d50fd57-3157-4577-a5a9-a219b8490041".',
    }),
  ),
}).annotate({
  description:
    'A condition that applies the override if a line item SKU is found in the SKU group.',
})

export type GoogleCloudChannelV1SkuGroupCondition = Schema.Schema.Type<
  typeof GoogleCloudChannelV1SkuGroupConditionSchema
>

export const GoogleCloudChannelV1RepricingConditionSchema = Schema.Struct({
  skuGroupCondition: Schema.optionalKey(
    GoogleCloudChannelV1SkuGroupConditionSchema.annotate({
      description: 'SKU Group condition for override.',
    }),
  ),
}).annotate({
  description:
    'Represents the various repricing conditions you can use for a conditional override.',
})

export type GoogleCloudChannelV1RepricingCondition = Schema.Schema.Type<
  typeof GoogleCloudChannelV1RepricingConditionSchema
>

export const GoogleCloudChannelV1ConditionalOverrideSchema = Schema.Struct({
  adjustment: Schema.optionalKey(
    GoogleCloudChannelV1RepricingAdjustmentSchema.annotate({
      description: "Required. Information about the applied override's adjustment.",
    }),
  ),
  rebillingBasis: Schema.optionalKey(
    Schema.Literals([
      'REBILLING_BASIS_UNSPECIFIED',
      'COST_AT_LIST',
      'DIRECT_CUSTOMER_COST',
    ]).annotate({
      description:
        'Required. The RebillingBasis to use for the applied override. Shows the relative cost based on your repricing costs.',
    }),
  ),
  repricingCondition: Schema.optionalKey(
    GoogleCloudChannelV1RepricingConditionSchema.annotate({
      description: 'Required. Specifies the condition which, if met, will apply the override.',
    }),
  ),
}).annotate({ description: 'Specifies the override to conditionally apply.' })

export type GoogleCloudChannelV1ConditionalOverride = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ConditionalOverrideSchema
>

export const GoogleTypeDateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type GoogleTypeDate = Schema.Schema.Type<typeof GoogleTypeDateSchema>

export const GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema = Schema.Struct({
  entitlement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the entitlement. Format: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
    }),
  ),
}).annotate({ description: 'Applies the repricing configuration at the entitlement level.' })

export type GoogleCloudChannelV1RepricingConfigEntitlementGranularity = Schema.Schema.Type<
  typeof GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema
>

export const GoogleCloudChannelV1RepricingConfigSchema = Schema.Struct({
  adjustment: Schema.optionalKey(
    GoogleCloudChannelV1RepricingAdjustmentSchema.annotate({
      description: 'Required. Information about the adjustment.',
    }),
  ),
  channelPartnerGranularity: Schema.optionalKey(
    GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema.annotate({
      description:
        'Applies the repricing configuration at the channel partner level. This is the only supported value for ChannelPartnerRepricingConfig.',
    }),
  ),
  conditionalOverrides: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ConditionalOverrideSchema).annotate({
      description:
        "The conditional overrides to apply for this configuration. If you list multiple overrides, only the first valid override is used. If you don't list any overrides, the API uses the normal adjustment and rebilling basis.",
    }),
  ),
  effectiveInvoiceMonth: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description:
        'Required. The YearMonth when these adjustments activate. The Day field needs to be "0" since we only accept YearMonth repricing boundaries.',
    }),
  ),
  entitlementGranularity: Schema.optionalKey(
    GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema.annotate({
      description:
        'Applies the repricing configuration at the entitlement level. This is the only supported value for CustomerRepricingConfig.',
    }),
  ),
  rebillingBasis: Schema.optionalKey(
    Schema.Literals([
      'REBILLING_BASIS_UNSPECIFIED',
      'COST_AT_LIST',
      'DIRECT_CUSTOMER_COST',
    ]).annotate({
      description:
        'Required. The RebillingBasis to use for this bill. Specifies the relative cost based on repricing costs you will apply.',
    }),
  ),
}).annotate({ description: 'Configuration for repricing a Google bill over a period of time.' })

export type GoogleCloudChannelV1RepricingConfig = Schema.Schema.Type<
  typeof GoogleCloudChannelV1RepricingConfigSchema
>

export const GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the ChannelPartnerRepricingConfig. Format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}/channelPartnerRepricingConfigs/{id}.',
      readOnly: true,
    }),
  ),
  repricingConfig: Schema.optionalKey(
    GoogleCloudChannelV1RepricingConfigSchema.annotate({
      description:
        'Required. The configuration for bill modifications made by a reseller before sending it to ChannelPartner.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Configuration for how a distributor will rebill a channel partner (also known as a distributor-authorized reseller).',
})

export type GoogleCloudChannelV1ChannelPartnerRepricingConfig = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema
>

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema = Schema.Struct({
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Domain to fetch for Cloud Identity account customer.',
    }),
  ),
}).annotate({
  description: 'Request message for CloudChannelService.CheckCloudIdentityAccountsExist.',
})

export type GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema
>

export const GoogleCloudChannelV1CloudIdentityCustomerAccountSchema = Schema.Struct({
  customerCloudIdentityId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If existing = true, the Cloud Identity ID of the customer.',
    }),
  ),
  customerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If owned = true, the name of the customer that owns the Cloud Identity account. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
    }),
  ),
  existing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns true if a Cloud Identity account exists for a specific domain.',
    }),
  ),
  owned: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Returns true if the Cloud Identity account is associated with a customer of the Channel Services partner.',
    }),
  ),
}).annotate({
  description:
    'Entity representing a Cloud Identity account that may be associated with a Channel Services API partner.',
})

export type GoogleCloudChannelV1CloudIdentityCustomerAccount = Schema.Schema.Type<
  typeof GoogleCloudChannelV1CloudIdentityCustomerAccountSchema
>

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema = Schema.Struct({
  cloudIdentityAccounts: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1CloudIdentityCustomerAccountSchema).annotate({
      description: 'The Cloud Identity accounts associated with the domain.',
    }),
  ),
}).annotate({
  description: 'Response message for CloudChannelService.CheckCloudIdentityAccountsExist.',
})

export type GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema
>

export const GoogleCloudChannelV1ColumnSchema = Schema.Struct({
  columnId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
    }),
  ),
  dataType: Schema.optionalKey(
    Schema.Literals([
      'DATA_TYPE_UNSPECIFIED',
      'STRING',
      'INT',
      'DECIMAL',
      'MONEY',
      'DATE',
      'DATE_TIME',
    ]).annotate({ description: 'The type of the values for this column.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The column's display name." }),
  ),
}).annotate({
  description:
    'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
})

export type GoogleCloudChannelV1Column = Schema.Schema.Type<typeof GoogleCloudChannelV1ColumnSchema>

export const GoogleCloudChannelV1CommitmentSettingsSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Commitment end timestamp.',
      readOnly: true,
    }),
  ),
  renewalSettings: Schema.optionalKey(
    GoogleCloudChannelV1RenewalSettingsSchema.annotate({
      description: 'Optional. Renewal settings applicable for a commitment-based Offer.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Commitment start timestamp.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Commitment settings for commitment-based offers.' })

export type GoogleCloudChannelV1CommitmentSettings = Schema.Schema.Type<
  typeof GoogleCloudChannelV1CommitmentSettingsSchema
>

export const GoogleCloudChannelV1CustomerConstraintsSchema = Schema.Struct({
  allowedCustomerTypes: Schema.optionalKey(
    Schema.Array(Schema.Literals(['CUSTOMER_TYPE_UNSPECIFIED', 'DOMAIN', 'TEAM'])).annotate({
      description: 'Allowed Customer Type.',
    }),
  ),
  allowedRegions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Allowed geographical regions of the customer.',
    }),
  ),
  promotionalOrderTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'PROMOTIONAL_TYPE_UNSPECIFIED',
        'NEW_UPGRADE',
        'TRANSFER',
        'PROMOTION_SWITCH',
      ]),
    ).annotate({ description: 'Allowed Promotional Order Type. Present for Promotional offers.' }),
  ),
}).annotate({
  description: 'Represents constraints required to purchase the Offer for a customer.',
})

export type GoogleCloudChannelV1CustomerConstraints = Schema.Schema.Type<
  typeof GoogleCloudChannelV1CustomerConstraintsSchema
>

export const GoogleCloudChannelV1ConstraintsSchema = Schema.Struct({
  customerConstraints: Schema.optionalKey(
    GoogleCloudChannelV1CustomerConstraintsSchema.annotate({
      description: 'Represents constraints required to purchase the Offer for a customer.',
    }),
  ),
}).annotate({ description: 'Represents the constraints for buying the Offer.' })

export type GoogleCloudChannelV1Constraints = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ConstraintsSchema
>

export const GoogleCloudChannelV1ContactInfoSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The customer account contact's display name, formatted as a combination of the customer's first and last name.",
      readOnly: true,
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The customer account's contact email. Required for entitlements that create admin.google.com accounts, and serves as the customer's username for those accounts. Use this email to invite Team customers.",
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer account contact's first name. Optional for Team customers.",
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The customer account contact's last name. Optional for Team customers.",
    }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer account's contact phone number." }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: "Optional. The customer account contact's job title." }),
  ),
}).annotate({ description: 'Contact information for a customer account.' })

export type GoogleCloudChannelV1ContactInfo = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ContactInfoSchema
>

export const GoogleCloudChannelV1ProvisionedServiceSchema = Schema.Struct({
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
      readOnly: true,
    }),
  ),
  provisioningId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
      readOnly: true,
    }),
  ),
  skuId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Service provisioned for an entitlement.' })

export type GoogleCloudChannelV1ProvisionedService = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ProvisionedServiceSchema
>

export const GoogleCloudChannelV1TrialSettingsSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
    }),
  ),
  trial: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
    }),
  ),
}).annotate({ description: 'Settings for trial offers.' })

export type GoogleCloudChannelV1TrialSettings = Schema.Schema.Type<
  typeof GoogleCloudChannelV1TrialSettingsSchema
>

export const GoogleCloudChannelV1EntitlementSchema = Schema.Struct({
  associationInfo: Schema.optionalKey(
    GoogleCloudChannelV1AssociationInfoSchema.annotate({
      description: 'Association information to other entitlements.',
    }),
  ),
  commitmentSettings: Schema.optionalKey(
    GoogleCloudChannelV1CommitmentSettingsSchema.annotate({
      description:
        'Commitment settings for a commitment-based Offer. Required for commitment based offers.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the entitlement is created.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
      readOnly: true,
    }),
  ),
  offer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ParameterSchema).annotate({
      description:
        'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
    }),
  ),
  provisionedService: Schema.optionalKey(
    GoogleCloudChannelV1ProvisionedServiceSchema.annotate({
      description: 'Output only. Service provisioning details for the entitlement.',
      readOnly: true,
    }),
  ),
  provisioningState: Schema.optionalKey(
    Schema.Literals(['PROVISIONING_STATE_UNSPECIFIED', 'ACTIVE', 'SUSPENDED']).annotate({
      description: 'Output only. Current provisioning state of the entitlement.',
      readOnly: true,
    }),
  ),
  purchaseOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
    }),
  ),
  suspensionReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'SUSPENSION_REASON_UNSPECIFIED',
        'RESELLER_INITIATED',
        'TRIAL_ENDED',
        'RENEWAL_WITH_TYPE_CANCEL',
        'PENDING_TOS_ACCEPTANCE',
        'OTHER',
      ]),
    ).annotate({
      description: 'Output only. Enumerable of all current suspension reasons for an entitlement.',
      readOnly: true,
    }),
  ),
  trialSettings: Schema.optionalKey(
    GoogleCloudChannelV1TrialSettingsSchema.annotate({
      description: 'Output only. Settings for trial offers.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the entitlement is updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: "An entitlement is a representation of a customer's ability to use a service.",
})

export type GoogleCloudChannelV1Entitlement = Schema.Schema.Type<
  typeof GoogleCloudChannelV1EntitlementSchema
>

export const GoogleCloudChannelV1CreateEntitlementRequestSchema = Schema.Struct({
  entitlement: Schema.optionalKey(
    GoogleCloudChannelV1EntitlementSchema.annotate({
      description: 'Required. The entitlement to create.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.CreateEntitlement' })

export type GoogleCloudChannelV1CreateEntitlementRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1CreateEntitlementRequestSchema
>

export const GoogleTypePostalAddressSchema = Schema.Struct({
  addressLines: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
    }),
  ),
  administrativeArea: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
    }),
  ),
  locality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
    }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. The name of the organization at the address.',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
    }),
  ),
  recipients: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
    }),
  ),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
    }),
  ),
  sortingCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
    }),
  ),
  sublocality: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
    }),
  ),
}).annotate({
  description:
    'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
})

export type GoogleTypePostalAddress = Schema.Schema.Type<typeof GoogleTypePostalAddressSchema>

export const GoogleCloudChannelV1CustomerSchema = Schema.Struct({
  alternateEmail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Secondary contact email. You need to provide an alternate email to create different domains if a primary contact email already exists. Users will receive a notification with credentials when you create an admin.google.com account. Secondary emails are also recovery email addresses. Alternate emails are optional when you create Team customers.',
    }),
  ),
  channelPartnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Cloud Identity ID of the customer's channel partner. Populated only if a channel partner exists for this customer.",
    }),
  ),
  cloudIdentityId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The customer's Cloud Identity ID if the customer has a Cloud Identity resource.",
      readOnly: true,
    }),
  ),
  cloudIdentityInfo: Schema.optionalKey(
    GoogleCloudChannelV1CloudIdentityInfoSchema.annotate({
      description:
        'Output only. Cloud Identity information for the customer. Populated only if a Cloud Identity account exists for this customer.',
      readOnly: true,
    }),
  ),
  correlationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. External CRM ID for the customer. Populated only if a CRM ID exists for this customer.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the customer was created.',
      readOnly: true,
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The customer's primary domain. Must match the primary contact email's domain.",
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
      readOnly: true,
    }),
  ),
  orgDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Name of the organization that the customer entity represents.',
    }),
  ),
  orgPostalAddress: Schema.optionalKey(
    GoogleTypePostalAddressSchema.annotate({
      description:
        "Required. The organization address for the customer. To enforce US laws and embargoes, we require a region and zip code. You must provide valid addresses for every customer. To set the customer's language, use the Customer-level language code.",
    }),
  ),
  primaryContactInfo: Schema.optionalKey(
    GoogleCloudChannelV1ContactInfoSchema.annotate({ description: 'Primary contact info.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Time when the customer was updated.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Entity representing a customer of a reseller or distributor.' })

export type GoogleCloudChannelV1Customer = Schema.Schema.Type<
  typeof GoogleCloudChannelV1CustomerSchema
>

export const GoogleCloudChannelV1CustomerEventSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'PRIMARY_DOMAIN_CHANGED',
      'PRIMARY_DOMAIN_VERIFIED',
    ]).annotate({ description: 'Type of event which happened on the customer.' }),
  ),
}).annotate({ description: 'Represents Pub/Sub message content describing customer update.' })

export type GoogleCloudChannelV1CustomerEvent = Schema.Schema.Type<
  typeof GoogleCloudChannelV1CustomerEventSchema
>

export const GoogleCloudChannelV1CustomerRepricingConfigSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of the CustomerRepricingConfig. Format: accounts/{account_id}/customers/{customer_id}/customerRepricingConfigs/{id}.',
      readOnly: true,
    }),
  ),
  repricingConfig: Schema.optionalKey(
    GoogleCloudChannelV1RepricingConfigSchema.annotate({
      description:
        'Required. The configuration for bill modifications made by a reseller before sending it to customers.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Configuration for how a reseller will reprice a Customer.' })

export type GoogleCloudChannelV1CustomerRepricingConfig = Schema.Schema.Type<
  typeof GoogleCloudChannelV1CustomerRepricingConfigSchema
>

export const GoogleTypeTimeZoneSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IANA Time Zone Database time zone, e.g. "America/New_York".',
    }),
  ),
  version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
    }),
  ),
}).annotate({
  description:
    'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
})

export type GoogleTypeTimeZone = Schema.Schema.Type<typeof GoogleTypeTimeZoneSchema>

export const GoogleTypeDateTimeSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
    }),
  ),
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
  timeZone: Schema.optionalKey(GoogleTypeTimeZoneSchema.annotate({ description: 'Time zone.' })),
  utcOffset: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
    }),
  ),
}).annotate({
  description:
    "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
})

export type GoogleTypeDateTime = Schema.Schema.Type<typeof GoogleTypeDateTimeSchema>

export const GoogleCloudChannelV1DateRangeSchema = Schema.Struct({
  invoiceEndDate: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description:
        'The latest invoice date (exclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the following month.',
    }),
  ),
  invoiceStartDate: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description:
        'The earliest invoice date (inclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the given month.',
    }),
  ),
  usageEndDateTime: Schema.optionalKey(
    GoogleTypeDateTimeSchema.annotate({
      description:
        'The latest usage date time (exclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage end date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
    }),
  ),
  usageStartDateTime: Schema.optionalKey(
    GoogleTypeDateTimeSchema.annotate({
      description:
        'The earliest usage date time (inclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage start date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
    }),
  ),
}).annotate({ description: 'A representation of usage or invoice date ranges.' })

export type GoogleCloudChannelV1DateRange = Schema.Schema.Type<
  typeof GoogleCloudChannelV1DateRangeSchema
>

export const GoogleCloudChannelV1EntitlementChangeSchema = Schema.Struct({
  activationReason: Schema.optionalKey(
    Schema.Literals([
      'ACTIVATION_REASON_UNSPECIFIED',
      'RESELLER_REVOKED_SUSPENSION',
      'CUSTOMER_ACCEPTED_PENDING_TOS',
      'RENEWAL_SETTINGS_CHANGED',
      'OTHER_ACTIVATION_REASON',
    ]).annotate({ description: "The Entitlement's activation reason" }),
  ),
  cancellationReason: Schema.optionalKey(
    Schema.Literals([
      'CANCELLATION_REASON_UNSPECIFIED',
      'SERVICE_TERMINATED',
      'RELATIONSHIP_ENDED',
      'PARTIAL_TRANSFER',
    ]).annotate({ description: 'Cancellation reason for the Entitlement.' }),
  ),
  changeType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The change action type.' }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The submitted time of the change.' }),
  ),
  entitlement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
    }),
  ),
  offer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Resource name of the Offer at the time of change. Takes the form: accounts/{account_id}/offers/{offer_id}.',
    }),
  ),
  operator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Human-readable identifier that shows what operator made a change. When the operator_type is RESELLER, this is the user's email address. For all other operator types, this is empty.",
    }),
  ),
  operatorType: Schema.optionalKey(
    Schema.Literals([
      'OPERATOR_TYPE_UNSPECIFIED',
      'CUSTOMER_SERVICE_REPRESENTATIVE',
      'SYSTEM',
      'CUSTOMER',
      'RESELLER',
    ]).annotate({ description: 'Operator type responsible for the change.' }),
  ),
  otherChangeReason: Schema.optionalKey(
    Schema.String.annotate({ description: 'e.g. purchase_number change reason, entered by CRS.' }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ParameterSchema).annotate({
      description:
        'Extended parameters, such as: purchase_order_number, gcp_details; internal_correlation_id, long_running_operation_id, order_id; etc.',
    }),
  ),
  provisionedService: Schema.optionalKey(
    GoogleCloudChannelV1ProvisionedServiceSchema.annotate({
      description: 'Service provisioned for an Entitlement.',
    }),
  ),
  suspensionReason: Schema.optionalKey(
    Schema.Literals([
      'SUSPENSION_REASON_UNSPECIFIED',
      'RESELLER_INITIATED',
      'TRIAL_ENDED',
      'RENEWAL_WITH_TYPE_CANCEL',
      'PENDING_TOS_ACCEPTANCE',
      'OTHER',
    ]).annotate({ description: 'Suspension reason for the Entitlement.' }),
  ),
}).annotate({ description: 'Change event entry for Entitlement order history' })

export type GoogleCloudChannelV1EntitlementChange = Schema.Schema.Type<
  typeof GoogleCloudChannelV1EntitlementChangeSchema
>

export const GoogleCloudChannelV1EntitlementEventSchema = Schema.Struct({
  entitlement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Type of event which happened on the entitlement.' }),
  ),
}).annotate({ description: 'Represents Pub/Sub message content describing entitlement update.' })

export type GoogleCloudChannelV1EntitlementEvent = Schema.Schema.Type<
  typeof GoogleCloudChannelV1EntitlementEventSchema
>

export const GoogleCloudChannelV1FetchReportResultsRequestSchema = Schema.Struct({
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Optional. Requested page size of the report. The server may return fewer results than requested. If you don't specify a page size, the server uses a sensible default (may change over time). The maximum value is 30,000; the server will change larger values to 30,000.",
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A token that specifies a page of results beyond the first page. Obtained through FetchReportResultsResponse.next_page_token of the previous CloudChannelReportsService.FetchReportResults call.',
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelReportsService.FetchReportResults.' })

export type GoogleCloudChannelV1FetchReportResultsRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1FetchReportResultsRequestSchema
>

export const GoogleCloudChannelV1ReportSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ColumnSchema).annotate({
      description:
        'The list of columns included in the report. This defines the schema of the report results.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of other aspects of the report, such as the products it supports.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-readable name for this report.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
    }),
  ),
}).annotate({
  description:
    'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
})

export type GoogleCloudChannelV1Report = Schema.Schema.Type<typeof GoogleCloudChannelV1ReportSchema>

export const GoogleCloudChannelV1ReportResultsMetadataSchema = Schema.Struct({
  dateRange: Schema.optionalKey(
    GoogleCloudChannelV1DateRangeSchema.annotate({
      description: 'The date range of reported usage.',
    }),
  ),
  precedingDateRange: Schema.optionalKey(
    GoogleCloudChannelV1DateRangeSchema.annotate({
      description:
        'The usage dates immediately preceding `date_range` with the same duration. Use this to calculate trending usage and costs. This is only populated if you request trending data. For example, if `date_range` is July 1-15, `preceding_date_range` will be June 16-30.',
    }),
  ),
  report: Schema.optionalKey(
    GoogleCloudChannelV1ReportSchema.annotate({ description: 'Details of the completed report.' }),
  ),
  rowCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total number of rows of data in the final report.',
    }),
  ),
}).annotate({
  description:
    'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
})

export type GoogleCloudChannelV1ReportResultsMetadata = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ReportResultsMetadataSchema
>

export const GoogleTypeMoneySchema = Schema.Struct({
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The three-letter currency code defined in ISO 4217.' }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
    }),
  ),
  units: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
    }),
  ),
}).annotate({ description: 'Represents an amount of money with its currency type.' })

export type GoogleTypeMoney = Schema.Schema.Type<typeof GoogleTypeMoneySchema>

export const GoogleCloudChannelV1ReportValueSchema = Schema.Struct({
  dateTimeValue: Schema.optionalKey(
    GoogleTypeDateTimeSchema.annotate({
      description:
        'A value of type `google.type.DateTime` (year, month, day, hour, minute, second, and UTC offset or timezone.)',
    }),
  ),
  dateValue: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description: 'A value of type `google.type.Date` (year, month, day).',
    }),
  ),
  decimalValue: Schema.optionalKey(
    GoogleTypeDecimalSchema.annotate({
      description:
        'A value of type `google.type.Decimal`, representing non-integer numeric values.',
    }),
  ),
  intValue: Schema.optionalKey(Schema.String.annotate({ description: 'A value of type `int`.' })),
  moneyValue: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description:
        'A value of type `google.type.Money` (currency code, whole units, decimal units).',
    }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'A value of type `string`.' }),
  ),
}).annotate({ description: 'A single report value.' })

export type GoogleCloudChannelV1ReportValue = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ReportValueSchema
>

export const GoogleCloudChannelV1RowSchema = Schema.Struct({
  values: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ReportValueSchema).annotate({
      description: 'The list of values in the row.',
    }),
  ),
}).annotate({ description: 'A row of report values.' })

export type GoogleCloudChannelV1Row = Schema.Schema.Type<typeof GoogleCloudChannelV1RowSchema>

export const GoogleCloudChannelV1FetchReportResultsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
    }),
  ),
  reportMetadata: Schema.optionalKey(
    GoogleCloudChannelV1ReportResultsMetadataSchema.annotate({
      description:
        'The metadata for the report results (display name, columns, row count, and date ranges).',
    }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1RowSchema).annotate({
      description:
        "The report's lists of values. Each row follows the settings and ordering of the columns from `report_metadata`.",
    }),
  ),
}).annotate({
  description:
    'Response message for CloudChannelReportsService.FetchReportResults. Contains a tabular representation of the report results.',
})

export type GoogleCloudChannelV1FetchReportResultsResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1FetchReportResultsResponseSchema
>

export const GoogleCloudChannelV1ImportCustomerRequestSchema = Schema.Struct({
  authToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
    }),
  ),
  channelPartnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is required for 2-tier transfer scenarios and can be provided via the request Parent binding as well.",
    }),
  ),
  cloudIdentityId: Schema.optionalKey(
    Schema.String.annotate({ description: "Required. Customer's Cloud Identity ID" }),
  ),
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Specifies the customer that will receive imported Cloud Identity information. Format: accounts/{account_id}/customers/{customer_id}',
    }),
  ),
  domain: Schema.optionalKey(Schema.String.annotate({ description: 'Required. Customer domain.' })),
  overwriteIfExists: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Required. Choose to overwrite an existing customer if found. This must be set to true if there is an existing customer with a conflicting region code or domain.',
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.ImportCustomer' })

export type GoogleCloudChannelV1ImportCustomerRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ImportCustomerRequestSchema
>

export const GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema = Schema.Struct({
  channelPartnerLinks: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ChannelPartnerLinkSchema).annotate({
      description: 'The Channel partner links for a reseller.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass to ListChannelPartnerLinksRequest.page_token to obtain that page.',
    }),
  ),
}).annotate({ description: 'Response message for CloudChannelService.ListChannelPartnerLinks.' })

export type GoogleCloudChannelV1ListChannelPartnerLinksResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema
>

export const GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema = Schema.Struct({
  channelPartnerRepricingConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema).annotate({
      description: 'The repricing configs for this channel partner.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass to ListChannelPartnerRepricingConfigsRequest.page_token to obtain that page.',
    }),
  ),
}).annotate({
  description: 'Response message for CloudChannelService.ListChannelPartnerRepricingConfigs.',
})

export type GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema
>

export const GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema = Schema.Struct({
  customerRepricingConfigs: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1CustomerRepricingConfigSchema).annotate({
      description: 'The repricing configs for this channel partner.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass to ListCustomerRepricingConfigsRequest.page_token to obtain that page.',
    }),
  ),
}).annotate({
  description: 'Response message for CloudChannelService.ListCustomerRepricingConfigs.',
})

export type GoogleCloudChannelV1ListCustomerRepricingConfigsResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema
>

export const GoogleCloudChannelV1ListCustomersResponseSchema = Schema.Struct({
  customers: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1CustomerSchema).annotate({
      description: 'The customers belonging to a reseller or distributor.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass to ListCustomersRequest.page_token to obtain that page.',
    }),
  ),
}).annotate({ description: 'Response message for CloudChannelService.ListCustomers.' })

export type GoogleCloudChannelV1ListCustomersResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListCustomersResponseSchema
>

export const GoogleCloudChannelV1ListEntitlementChangesResponseSchema = Schema.Struct({
  entitlementChanges: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1EntitlementChangeSchema).annotate({
      description: 'The list of entitlement changes.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to list the next page of results.' }),
  ),
}).annotate({ description: 'Response message for CloudChannelService.ListEntitlementChanges' })

export type GoogleCloudChannelV1ListEntitlementChangesResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListEntitlementChangesResponseSchema
>

export const GoogleCloudChannelV1ListEntitlementsResponseSchema = Schema.Struct({
  entitlements: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1EntitlementSchema).annotate({
      description: "The reseller customer's entitlements.",
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to list the next page of results. Pass to ListEntitlementsRequest.page_token to obtain that page.',
    }),
  ),
}).annotate({ description: 'Response message for CloudChannelService.ListEntitlements.' })

export type GoogleCloudChannelV1ListEntitlementsResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListEntitlementsResponseSchema
>

export const GoogleCloudChannelV1MediaSchema = Schema.Struct({
  content: Schema.optionalKey(Schema.String.annotate({ description: 'URL of the media.' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Title of the media.' })),
  type: Schema.optionalKey(
    Schema.Literals(['MEDIA_TYPE_UNSPECIFIED', 'MEDIA_TYPE_IMAGE']).annotate({
      description: 'Type of the media.',
    }),
  ),
}).annotate({ description: 'Represents media information.' })

export type GoogleCloudChannelV1Media = Schema.Schema.Type<typeof GoogleCloudChannelV1MediaSchema>

export const GoogleCloudChannelV1MarketingInfoSchema = Schema.Struct({
  defaultLogo: Schema.optionalKey(
    GoogleCloudChannelV1MediaSchema.annotate({ description: 'Default logo.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human readable description. Description can contain HTML.',
    }),
  ),
  displayName: Schema.optionalKey(Schema.String.annotate({ description: 'Human readable name.' })),
}).annotate({ description: 'Represents the marketing information for a Product, SKU or Offer.' })

export type GoogleCloudChannelV1MarketingInfo = Schema.Schema.Type<
  typeof GoogleCloudChannelV1MarketingInfoSchema
>

export const GoogleCloudChannelV1ParameterDefinitionSchema = Schema.Struct({
  allowedValues: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ValueSchema).annotate({
      description:
        'If not empty, parameter values must be drawn from this list. For example, [us-west1, us-west2, ...] Applicable to STRING parameter type.',
    }),
  ),
  maxValue: Schema.optionalKey(
    GoogleCloudChannelV1ValueSchema.annotate({
      description:
        'Maximum value of the parameter, if applicable. Inclusive. For example, maximum seats when purchasing Google Workspace Business Standard. Applicable to INT64 and DOUBLE parameter types.',
    }),
  ),
  minValue: Schema.optionalKey(
    GoogleCloudChannelV1ValueSchema.annotate({
      description:
        'Minimal value of the parameter, if applicable. Inclusive. For example, minimal commitment when purchasing Anthos is 0.01. Applicable to INT64 and DOUBLE parameter types.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the parameter.' })),
  optional: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true, parameter is optional to purchase this Offer.',
    }),
  ),
  parameterType: Schema.optionalKey(
    Schema.Literals(['PARAMETER_TYPE_UNSPECIFIED', 'INT64', 'STRING', 'DOUBLE']).annotate({
      description:
        'Data type of the parameter. Minimal value, Maximum value and allowed values will use specified data type here.',
    }),
  ),
}).annotate({
  description:
    "Parameter's definition. Specifies what parameter is required to use the current Offer to purchase.",
})

export type GoogleCloudChannelV1ParameterDefinition = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ParameterDefinitionSchema
>

export const GoogleCloudChannelV1PlanSchema = Schema.Struct({
  billingAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Reseller Billing account to charge after an offer transaction. Only present for Google Cloud Platform offers.',
    }),
  ),
  paymentCycle: Schema.optionalKey(
    GoogleCloudChannelV1PeriodSchema.annotate({
      description: 'Describes how frequently the reseller will be billed, such as once per month.',
    }),
  ),
  paymentPlan: Schema.optionalKey(
    Schema.Literals([
      'PAYMENT_PLAN_UNSPECIFIED',
      'COMMITMENT',
      'FLEXIBLE',
      'FREE',
      'TRIAL',
      'OFFLINE',
    ]).annotate({ description: 'Describes how a reseller will be billed.' }),
  ),
  paymentType: Schema.optionalKey(
    Schema.Literals(['PAYMENT_TYPE_UNSPECIFIED', 'PREPAY', 'POSTPAY']).annotate({
      description: 'Specifies when the payment needs to happen.',
    }),
  ),
  trialPeriod: Schema.optionalKey(
    GoogleCloudChannelV1PeriodSchema.annotate({
      description:
        'Present for Offers with a trial period. For trial-only Offers, a paid service needs to start before the trial period ends for continued service. For Regular Offers with a trial period, the regular pricing goes into effect when trial period ends, or if paid service is started before the end of the trial period.',
    }),
  ),
}).annotate({ description: 'The payment plan for the Offer. Describes how to make a payment.' })

export type GoogleCloudChannelV1Plan = Schema.Schema.Type<typeof GoogleCloudChannelV1PlanSchema>

export const GoogleCloudChannelV1PriceSchema = Schema.Struct({
  basePrice: Schema.optionalKey(GoogleTypeMoneySchema.annotate({ description: 'Base price.' })),
  discount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Discount percentage, represented as decimal. For example, a 20% discount will be represent as 0.2.',
    }),
  ),
  effectivePrice: Schema.optionalKey(
    GoogleTypeMoneySchema.annotate({
      description: 'Effective Price after applying the discounts.',
    }),
  ),
  externalPriceUri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to external price list, such as link to Google Voice rate card.',
    }),
  ),
}).annotate({ description: 'Represents the price of the Offer.' })

export type GoogleCloudChannelV1Price = Schema.Schema.Type<typeof GoogleCloudChannelV1PriceSchema>

export const GoogleCloudChannelV1PriceTierSchema = Schema.Struct({
  firstResource: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'First resource for which the tier price applies.',
    }),
  ),
  lastResource: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Last resource for which the tier price applies.',
    }),
  ),
  price: Schema.optionalKey(
    GoogleCloudChannelV1PriceSchema.annotate({ description: 'Price of the tier.' }),
  ),
}).annotate({
  description:
    'Defines price at resource tier level. For example, an offer with following definition : * Tier 1: Provide 25% discount for all seats between 1 and 25. * Tier 2: Provide 10% discount for all seats between 26 and 100. * Tier 3: Provide flat 15% discount for all seats above 100. Each of these tiers is represented as a PriceTier.',
})

export type GoogleCloudChannelV1PriceTier = Schema.Schema.Type<
  typeof GoogleCloudChannelV1PriceTierSchema
>

export const GoogleCloudChannelV1PricePhaseSchema = Schema.Struct({
  firstPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Defines first period for the phase.',
    }),
  ),
  lastPeriod: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Defines first period for the phase.',
    }),
  ),
  periodType: Schema.optionalKey(
    Schema.Literals(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR']).annotate({
      description: 'Defines the phase period type.',
    }),
  ),
  price: Schema.optionalKey(
    GoogleCloudChannelV1PriceSchema.annotate({
      description: 'Price of the phase. Present if there are no price tiers.',
    }),
  ),
  priceTiers: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1PriceTierSchema).annotate({
      description: 'Price by the resource tiers.',
    }),
  ),
}).annotate({
  description:
    'Specifies the price by the duration of months. For example, a 20% discount for the first six months, then a 10% discount starting on the seventh month.',
})

export type GoogleCloudChannelV1PricePhase = Schema.Schema.Type<
  typeof GoogleCloudChannelV1PricePhaseSchema
>

export const GoogleCloudChannelV1PriceByResourceSchema = Schema.Struct({
  price: Schema.optionalKey(
    GoogleCloudChannelV1PriceSchema.annotate({
      description: 'Price of the Offer. Present if there are no price phases.',
    }),
  ),
  pricePhases: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1PricePhaseSchema).annotate({
      description: 'Specifies the price by time range.',
    }),
  ),
  resourceType: Schema.optionalKey(
    Schema.Literals([
      'RESOURCE_TYPE_UNSPECIFIED',
      'SEAT',
      'MAU',
      'GB',
      'LICENSED_USER',
      'MINUTES',
      'IAAS_USAGE',
      'SUBSCRIPTION',
    ]).annotate({ description: 'Resource Type. Example: SEAT' }),
  ),
}).annotate({ description: 'Represents price by resource type.' })

export type GoogleCloudChannelV1PriceByResource = Schema.Schema.Type<
  typeof GoogleCloudChannelV1PriceByResourceSchema
>

export const GoogleCloudChannelV1ProductSchema = Schema.Struct({
  marketingInfo: Schema.optionalKey(
    GoogleCloudChannelV1MarketingInfoSchema.annotate({
      description: 'Marketing information for the product.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource Name of the Product. Format: products/{product_id}',
    }),
  ),
}).annotate({
  description:
    'A Product is the entity a customer uses when placing an order. For example, Google Workspace, Google Voice, etc.',
})

export type GoogleCloudChannelV1Product = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ProductSchema
>

export const GoogleCloudChannelV1SkuSchema = Schema.Struct({
  marketingInfo: Schema.optionalKey(
    GoogleCloudChannelV1MarketingInfoSchema.annotate({
      description: 'Marketing information for the SKU.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource Name of the SKU. Format: products/{product_id}/skus/{sku_id}',
    }),
  ),
  product: Schema.optionalKey(
    GoogleCloudChannelV1ProductSchema.annotate({
      description: 'Product the SKU is associated with.',
    }),
  ),
}).annotate({
  description:
    "Represents a product's purchasable Stock Keeping Unit (SKU). SKUs represent the different variations of the product. For example, Google Workspace Business Standard and Google Workspace Business Plus are Google Workspace product SKUs.",
})

export type GoogleCloudChannelV1Sku = Schema.Schema.Type<typeof GoogleCloudChannelV1SkuSchema>

export const GoogleCloudChannelV1OfferSchema = Schema.Struct({
  constraints: Schema.optionalKey(
    GoogleCloudChannelV1ConstraintsSchema.annotate({
      description: 'Constraints on transacting the Offer.',
    }),
  ),
  dealCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The deal code of the offer to get a special promotion or discount.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. End of the Offer validity time.',
      readOnly: true,
    }),
  ),
  marketingInfo: Schema.optionalKey(
    GoogleCloudChannelV1MarketingInfoSchema.annotate({
      description: 'Marketing information for the Offer.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Resource Name of the Offer. Format: accounts/{account_id}/offers/{offer_id}',
    }),
  ),
  parameterDefinitions: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ParameterDefinitionSchema).annotate({
      description: 'Parameters required to use current Offer to purchase.',
    }),
  ),
  plan: Schema.optionalKey(
    GoogleCloudChannelV1PlanSchema.annotate({
      description: 'Describes the payment plan for the Offer.',
    }),
  ),
  priceByResources: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1PriceByResourceSchema).annotate({
      description: 'Price for each monetizable resource type.',
    }),
  ),
  sku: Schema.optionalKey(
    GoogleCloudChannelV1SkuSchema.annotate({ description: 'SKU the offer is associated with.' }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start of the Offer validity time.' }),
  ),
}).annotate({
  description:
    'Represents an offer made to resellers for purchase. An offer is associated with a Sku, has a plan for payment, a price, and defines the constraints for buying.',
})

export type GoogleCloudChannelV1Offer = Schema.Schema.Type<typeof GoogleCloudChannelV1OfferSchema>

export const GoogleCloudChannelV1ListOffersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve the next page of results.' }),
  ),
  offers: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1OfferSchema).annotate({
      description: 'The list of Offers requested.',
    }),
  ),
}).annotate({ description: 'Response message for ListOffers.' })

export type GoogleCloudChannelV1ListOffersResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListOffersResponseSchema
>

export const GoogleCloudChannelV1ListProductsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve the next page of results.' }),
  ),
  products: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ProductSchema).annotate({
      description: 'List of Products requested.',
    }),
  ),
}).annotate({ description: 'Response message for ListProducts.' })

export type GoogleCloudChannelV1ListProductsResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListProductsResponseSchema
>

export const GoogleCloudChannelV1PurchasableOfferSchema = Schema.Struct({
  offer: Schema.optionalKey(GoogleCloudChannelV1OfferSchema.annotate({ description: 'Offer.' })),
}).annotate({
  description:
    'Offer that you can purchase for a customer. This is used in the ListPurchasableOffer API response.',
})

export type GoogleCloudChannelV1PurchasableOffer = Schema.Schema.Type<
  typeof GoogleCloudChannelV1PurchasableOfferSchema
>

export const GoogleCloudChannelV1ListPurchasableOffersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve the next page of results.' }),
  ),
  purchasableOffers: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1PurchasableOfferSchema).annotate({
      description: 'The list of Offers requested.',
    }),
  ),
}).annotate({ description: 'Response message for ListPurchasableOffers.' })

export type GoogleCloudChannelV1ListPurchasableOffersResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListPurchasableOffersResponseSchema
>

export const GoogleCloudChannelV1PurchasableSkuSchema = Schema.Struct({
  sku: Schema.optionalKey(GoogleCloudChannelV1SkuSchema.annotate({ description: 'SKU' })),
}).annotate({
  description: 'SKU that you can purchase. This is used in ListPurchasableSku API response.',
})

export type GoogleCloudChannelV1PurchasableSku = Schema.Schema.Type<
  typeof GoogleCloudChannelV1PurchasableSkuSchema
>

export const GoogleCloudChannelV1ListPurchasableSkusResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve the next page of results.' }),
  ),
  purchasableSkus: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1PurchasableSkuSchema).annotate({
      description: 'The list of SKUs requested.',
    }),
  ),
}).annotate({ description: 'Response message for ListPurchasableSkus.' })

export type GoogleCloudChannelV1ListPurchasableSkusResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListPurchasableSkusResponseSchema
>

export const GoogleCloudChannelV1ListReportsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
    }),
  ),
  reports: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1ReportSchema).annotate({
      description: 'The reports available to the partner.',
    }),
  ),
}).annotate({ description: 'Response message for CloudChannelReportsService.ListReports.' })

export type GoogleCloudChannelV1ListReportsResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListReportsResponseSchema
>

export const GoogleCloudChannelV1ListSkusResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'A token to retrieve the next page of results.' }),
  ),
  skus: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1SkuSchema).annotate({
      description: 'The list of SKUs requested.',
    }),
  ),
}).annotate({ description: 'Response message for ListSkus.' })

export type GoogleCloudChannelV1ListSkusResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListSkusResponseSchema
>

export const GoogleCloudChannelV1ListSubscribersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  serviceAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of service accounts which have subscriber access to the topic.',
    }),
  ),
  topic: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the topic registered with the reseller.' }),
  ),
}).annotate({ description: 'Response Message for ListSubscribers.' })

export type GoogleCloudChannelV1ListSubscribersResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListSubscribersResponseSchema
>

export const GoogleCloudChannelV1ListTransferableOffersRequestSchema = Schema.Struct({
  cloudIdentityId: Schema.optionalKey(
    Schema.String.annotate({ description: "Customer's Cloud Identity ID" }),
  ),
  customerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A reseller should create a customer and use the resource name of that customer here.',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US".',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 offers. The maximum value is 1000; the server will coerce values above 1000.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token for a page of results other than the first page. Obtained using ListTransferableOffersResponse.next_page_token of the previous CloudChannelService.ListTransferableOffers call.',
    }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The SKU to look up Offers for.' }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.ListTransferableOffers' })

export type GoogleCloudChannelV1ListTransferableOffersRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListTransferableOffersRequestSchema
>

export const GoogleCloudChannelV1TransferableOfferSchema = Schema.Struct({
  offer: Schema.optionalKey(
    GoogleCloudChannelV1OfferSchema.annotate({
      description: 'Offer with parameter constraints updated to allow the Transfer.',
    }),
  ),
}).annotate({
  description: 'TransferableOffer represents an Offer that can be used in Transfer. Read-only.',
})

export type GoogleCloudChannelV1TransferableOffer = Schema.Schema.Type<
  typeof GoogleCloudChannelV1TransferableOfferSchema
>

export const GoogleCloudChannelV1ListTransferableOffersResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass to ListTransferableOffersRequest.page_token to obtain that page.',
    }),
  ),
  transferableOffers: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1TransferableOfferSchema).annotate({
      description: 'Information about Offers for a customer that can be used for transfer.',
    }),
  ),
}).annotate({ description: 'Response message for CloudChannelService.ListTransferableOffers.' })

export type GoogleCloudChannelV1ListTransferableOffersResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListTransferableOffersResponseSchema
>

export const GoogleCloudChannelV1ListTransferableSkusRequestSchema = Schema.Struct({
  authToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
    }),
  ),
  cloudIdentityId: Schema.optionalKey(
    Schema.String.annotate({ description: "Customer's Cloud Identity ID" }),
  ),
  customerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A reseller is required to create a customer and use the resource name of the created customer here. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US". Optional.',
    }),
  ),
  pageSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 SKUs. The maximum value is 1000; the server will coerce values above 1000. Optional.',
    }),
  ),
  pageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token for a page of results other than the first page. Obtained using ListTransferableSkusResponse.next_page_token of the previous CloudChannelService.ListTransferableSkus call. Optional.',
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.ListTransferableSkus' })

export type GoogleCloudChannelV1ListTransferableSkusRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListTransferableSkusRequestSchema
>

export const GoogleCloudChannelV1TransferEligibilitySchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Localized description if reseller is not eligible to transfer the SKU.',
    }),
  ),
  ineligibilityReason: Schema.optionalKey(
    Schema.Literals([
      'REASON_UNSPECIFIED',
      'PENDING_TOS_ACCEPTANCE',
      'SKU_NOT_ELIGIBLE',
      'SKU_SUSPENDED',
    ]).annotate({ description: 'Specified the reason for ineligibility.' }),
  ),
  isEligible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether reseller is eligible to transfer the SKU.' }),
  ),
}).annotate({ description: 'Specifies transfer eligibility of a SKU.' })

export type GoogleCloudChannelV1TransferEligibility = Schema.Schema.Type<
  typeof GoogleCloudChannelV1TransferEligibilitySchema
>

export const GoogleCloudChannelV1TransferableSkuSchema = Schema.Struct({
  legacySku: Schema.optionalKey(
    GoogleCloudChannelV1SkuSchema.annotate({
      description:
        'Optional. The customer to transfer has an entitlement with the populated legacy SKU.',
    }),
  ),
  sku: Schema.optionalKey(
    GoogleCloudChannelV1SkuSchema.annotate({
      description: 'The SKU pertaining to the provisioning resource as specified in the Offer.',
    }),
  ),
  transferEligibility: Schema.optionalKey(
    GoogleCloudChannelV1TransferEligibilitySchema.annotate({
      description: 'Describes the transfer eligibility of a SKU.',
    }),
  ),
}).annotate({
  description:
    'TransferableSku represents information a reseller needs to view existing provisioned services for a customer that they do not own. Read-only.',
})

export type GoogleCloudChannelV1TransferableSku = Schema.Schema.Type<
  typeof GoogleCloudChannelV1TransferableSkuSchema
>

export const GoogleCloudChannelV1ListTransferableSkusResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A token to retrieve the next page of results. Pass to ListTransferableSkusRequest.page_token to obtain that page.',
    }),
  ),
  transferableSkus: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1TransferableSkuSchema).annotate({
      description: 'Information about existing SKUs for a customer that needs a transfer.',
    }),
  ),
}).annotate({ description: 'Response message for CloudChannelService.ListTransferableSkus.' })

export type GoogleCloudChannelV1ListTransferableSkusResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ListTransferableSkusResponseSchema
>

export const GoogleCloudChannelV1OperationMetadataSchema = Schema.Struct({
  operationType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The RPC that initiated this Long Running Operation.' }),
  ),
}).annotate({
  description: 'Provides contextual information about a google.longrunning.Operation.',
})

export type GoogleCloudChannelV1OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudChannelV1OperationMetadataSchema
>

export const GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema = Schema.Struct({
  cloudIdentityInfo: Schema.optionalKey(
    GoogleCloudChannelV1CloudIdentityInfoSchema.annotate({
      description: 'CloudIdentity-specific customer information.',
    }),
  ),
  user: Schema.optionalKey(
    GoogleCloudChannelV1AdminUserSchema.annotate({ description: 'Admin user information.' }),
  ),
  validateOnly: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Validate the request and preview the review, but do not post it.',
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.ProvisionCloudIdentity' })

export type GoogleCloudChannelV1ProvisionCloudIdentityRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema
>

export const GoogleCloudChannelV1RegisterSubscriberRequestSchema = Schema.Struct({
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Service account that provides subscriber access to the registered topic.',
    }),
  ),
}).annotate({ description: 'Request Message for RegisterSubscriber.' })

export type GoogleCloudChannelV1RegisterSubscriberRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1RegisterSubscriberRequestSchema
>

export const GoogleCloudChannelV1RegisterSubscriberResponseSchema = Schema.Struct({
  topic: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the topic the subscriber will listen to.' }),
  ),
}).annotate({ description: 'Response Message for RegisterSubscriber.' })

export type GoogleCloudChannelV1RegisterSubscriberResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1RegisterSubscriberResponseSchema
>

export const GoogleCloudChannelV1ReportStatusSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The report generation's completion time." }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The report generation's start time." }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'STARTED', 'WRITING', 'AVAILABLE', 'FAILED']).annotate({
      description: 'The current state of the report generation process.',
    }),
  ),
}).annotate({ description: 'Status of a report generation process.' })

export type GoogleCloudChannelV1ReportStatus = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ReportStatusSchema
>

export const GoogleCloudChannelV1ReportJobSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
    }),
  ),
  reportStatus: Schema.optionalKey(
    GoogleCloudChannelV1ReportStatusSchema.annotate({
      description: 'The current status of report generation.',
    }),
  ),
}).annotate({
  description:
    'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
})

export type GoogleCloudChannelV1ReportJob = Schema.Schema.Type<
  typeof GoogleCloudChannelV1ReportJobSchema
>

export const GoogleCloudChannelV1RunReportJobRequestSchema = Schema.Struct({
  dateRange: Schema.optionalKey(
    GoogleCloudChannelV1DateRangeSchema.annotate({
      description: 'Optional. The range of usage or invoice dates to include in the result.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A structured string that defines conditions on dimension columns to restrict the report output. Filters support logical operators (AND, OR, NOT) and conditional operators (=, !=, <, >, <=, and >=) using `column_id` as keys. For example: `(customer:"accounts/C123abc/customers/S456def" OR customer:"accounts/C123abc/customers/S789ghi") AND invoice_start_date.year >= 2022`',
    }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The BCP-47 language code, such as "en-US". If specified, the response is localized to the corresponding language code if the original data sources support it. Default is "en-US".',
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelReportsService.RunReportJob.' })

export type GoogleCloudChannelV1RunReportJobRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1RunReportJobRequestSchema
>

export const GoogleCloudChannelV1RunReportJobResponseSchema = Schema.Struct({
  reportJob: Schema.optionalKey(
    GoogleCloudChannelV1ReportJobSchema.annotate({
      description:
        "Pass `report_job.name` to FetchReportResultsRequest.report_job to retrieve the report's results.",
    }),
  ),
  reportMetadata: Schema.optionalKey(
    GoogleCloudChannelV1ReportResultsMetadataSchema.annotate({
      description:
        "The metadata for the report's results (display name, columns, row count, and date range). If you view this before the operation finishes, you may see incomplete data.",
    }),
  ),
}).annotate({ description: 'Response message for CloudChannelReportsService.RunReportJob.' })

export type GoogleCloudChannelV1RunReportJobResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1RunReportJobResponseSchema
>

export const GoogleCloudChannelV1StartPaidServiceRequestSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.StartPaidService.' })

export type GoogleCloudChannelV1StartPaidServiceRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1StartPaidServiceRequestSchema
>

export const GoogleCloudChannelV1SubscriberEventSchema = Schema.Struct({
  customerEvent: Schema.optionalKey(
    GoogleCloudChannelV1CustomerEventSchema.annotate({
      description: 'Customer event sent as part of Pub/Sub event to partners.',
    }),
  ),
  entitlementEvent: Schema.optionalKey(
    GoogleCloudChannelV1EntitlementEventSchema.annotate({
      description: 'Entitlement event sent as part of Pub/Sub event to partners.',
    }),
  ),
}).annotate({
  description:
    'Represents information which resellers will get as part of notification from Pub/Sub.',
})

export type GoogleCloudChannelV1SubscriberEvent = Schema.Schema.Type<
  typeof GoogleCloudChannelV1SubscriberEventSchema
>

export const GoogleCloudChannelV1SuspendEntitlementRequestSchema = Schema.Struct({
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.SuspendEntitlement.' })

export type GoogleCloudChannelV1SuspendEntitlementRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1SuspendEntitlementRequestSchema
>

export const GoogleCloudChannelV1TransferEntitlementsRequestSchema = Schema.Struct({
  authToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
    }),
  ),
  entitlements: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1EntitlementSchema).annotate({
      description: 'Required. The new entitlements to create or transfer.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.TransferEntitlements.' })

export type GoogleCloudChannelV1TransferEntitlementsRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1TransferEntitlementsRequestSchema
>

export const GoogleCloudChannelV1TransferEntitlementsResponseSchema = Schema.Struct({
  entitlements: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1EntitlementSchema).annotate({
      description: 'The transferred entitlements.',
    }),
  ),
}).annotate({
  description:
    'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
})

export type GoogleCloudChannelV1TransferEntitlementsResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1TransferEntitlementsResponseSchema
>

export const GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema = Schema.Struct({
  entitlements: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1EntitlementSchema).annotate({
      description: 'Required. The entitlements to transfer to Google.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
    }),
  ),
}).annotate({
  description: 'Request message for CloudChannelService.TransferEntitlementsToGoogle.',
})

export type GoogleCloudChannelV1TransferEntitlementsToGoogleRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema
>

export const GoogleCloudChannelV1UnregisterSubscriberRequestSchema = Schema.Struct({
  serviceAccount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Service account to unregister from subscriber access to the topic.',
    }),
  ),
}).annotate({ description: 'Request Message for UnregisterSubscriber.' })

export type GoogleCloudChannelV1UnregisterSubscriberRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1UnregisterSubscriberRequestSchema
>

export const GoogleCloudChannelV1UnregisterSubscriberResponseSchema = Schema.Struct({
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the topic the service account subscriber access was removed from.',
    }),
  ),
}).annotate({ description: 'Response Message for UnregisterSubscriber.' })

export type GoogleCloudChannelV1UnregisterSubscriberResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1UnregisterSubscriberResponseSchema
>

export const GoogleCloudChannelV1UpdateChannelPartnerLinkRequestSchema = Schema.Struct({
  channelPartnerLink: Schema.optionalKey(
    GoogleCloudChannelV1ChannelPartnerLinkSchema.annotate({
      description:
        'Required. The channel partner link to update. Only channel_partner_link.link_state is allowed for updates.',
    }),
  ),
  updateMask: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The update mask that applies to the resource. The only allowable value for an update mask is channel_partner_link.link_state.',
    }),
  ),
}).annotate({ description: 'Request message for CloudChannelService.UpdateChannelPartnerLink' })

export type GoogleCloudChannelV1UpdateChannelPartnerLinkRequest = Schema.Schema.Type<
  typeof GoogleCloudChannelV1UpdateChannelPartnerLinkRequestSchema
>

export const GoogleCloudChannelV1alpha1AssociationInfoSchema = Schema.Struct({
  baseEntitlement: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the base entitlement, for which this entitlement is an add-on.',
    }),
  ),
}).annotate({ description: 'Association links that an entitlement has to other entitlements.' })

export type GoogleCloudChannelV1alpha1AssociationInfo = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1AssociationInfoSchema
>

export const GoogleCloudChannelV1alpha1ChannelPartnerEventSchema = Schema.Struct({
  channelPartner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the Channel Partner Link. Channel_partner uses the format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}',
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'LINK_STATE_CHANGED',
      'PARTNER_ADVANTAGE_INFO_CHANGED',
    ]).annotate({ description: 'Type of event performed on the Channel Partner.' }),
  ),
}).annotate({
  description:
    'Represents Pub/Sub messages about updates to a Channel Partner. You can retrieve updated values through the ChannelPartnerLinks API.',
})

export type GoogleCloudChannelV1alpha1ChannelPartnerEvent = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1ChannelPartnerEventSchema
>

export const GoogleCloudChannelV1alpha1ColumnSchema = Schema.Struct({
  columnId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
    }),
  ),
  dataType: Schema.optionalKey(
    Schema.Literals([
      'DATA_TYPE_UNSPECIFIED',
      'STRING',
      'INT',
      'DECIMAL',
      'MONEY',
      'DATE',
      'DATE_TIME',
    ]).annotate({ description: 'The type of the values for this column.' }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The column's display name." }),
  ),
}).annotate({
  description:
    'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
})

export type GoogleCloudChannelV1alpha1Column = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1ColumnSchema
>

export const GoogleCloudChannelV1alpha1PeriodSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total duration of Period Type defined.',
    }),
  ),
  periodType: Schema.optionalKey(
    Schema.Literals(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR']).annotate({
      description: 'Period Type.',
    }),
  ),
}).annotate({ description: 'Represents period in days/months/years.' })

export type GoogleCloudChannelV1alpha1Period = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1PeriodSchema
>

export const GoogleCloudChannelV1alpha1RenewalSettingsSchema = Schema.Struct({
  disableCommitment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, disables commitment-based offer on renewal and switches to flexible or pay as you go. Deprecated: Use `payment_plan` instead.',
    }),
  ),
  enableRenewal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If false, the plan will be completed at the end date.',
    }),
  ),
  paymentCycle: Schema.optionalKey(
    GoogleCloudChannelV1alpha1PeriodSchema.annotate({
      description: 'Describes how frequently the reseller will be billed, such as once per month.',
    }),
  ),
  paymentOption: Schema.optionalKey(
    Schema.Literals(['PAYMENT_OPTION_UNSPECIFIED', 'ANNUAL', 'MONTHLY']).annotate({
      description: 'Set if enable_renewal=true. Deprecated: Use `payment_cycle` instead.',
    }),
  ),
  paymentPlan: Schema.optionalKey(
    Schema.Literals([
      'PAYMENT_PLAN_UNSPECIFIED',
      'COMMITMENT',
      'FLEXIBLE',
      'FREE',
      'TRIAL',
      'OFFLINE',
    ]).annotate({ description: 'Describes how a reseller will be billed.' }),
  ),
  resizeUnitCount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
    }),
  ),
  scheduledRenewalOffer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The offer resource name that the entitlement will renew on at the end date. Takes the form: accounts/{account_id}/offers/{offer_id}.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Renewal settings for renewable Offers.' })

export type GoogleCloudChannelV1alpha1RenewalSettings = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1RenewalSettingsSchema
>

export const GoogleCloudChannelV1alpha1CommitmentSettingsSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Commitment end timestamp.',
      readOnly: true,
    }),
  ),
  renewalSettings: Schema.optionalKey(
    GoogleCloudChannelV1alpha1RenewalSettingsSchema.annotate({
      description: 'Optional. Renewal settings applicable for a commitment-based Offer.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Commitment start timestamp.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Commitment settings for commitment-based offers.' })

export type GoogleCloudChannelV1alpha1CommitmentSettings = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1CommitmentSettingsSchema
>

export const GoogleCloudChannelV1alpha1CustomerEventSchema = Schema.Struct({
  customer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
      'TYPE_UNSPECIFIED',
      'PRIMARY_DOMAIN_CHANGED',
      'PRIMARY_DOMAIN_VERIFIED',
    ]).annotate({ description: 'Type of event which happened on the customer.' }),
  ),
}).annotate({ description: 'Represents Pub/Sub message content describing customer update.' })

export type GoogleCloudChannelV1alpha1CustomerEvent = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1CustomerEventSchema
>

export const GoogleCloudChannelV1alpha1DateRangeSchema = Schema.Struct({
  invoiceEndDate: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description:
        'The latest invoice date (exclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the following month.',
    }),
  ),
  invoiceStartDate: Schema.optionalKey(
    GoogleTypeDateSchema.annotate({
      description:
        'The earliest invoice date (inclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the given month.',
    }),
  ),
  usageEndDateTime: Schema.optionalKey(
    GoogleTypeDateTimeSchema.annotate({
      description:
        'The latest usage date time (exclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage end date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
    }),
  ),
  usageStartDateTime: Schema.optionalKey(
    GoogleTypeDateTimeSchema.annotate({
      description:
        'The earliest usage date time (inclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage start date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
    }),
  ),
}).annotate({ description: 'A representation of usage or invoice date ranges.' })

export type GoogleCloudChannelV1alpha1DateRange = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1DateRangeSchema
>

export const GoogleCloudChannelV1alpha1ValueSchema = Schema.Struct({
  boolValue: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Represents a boolean value.' }),
  ),
  doubleValue: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Represents a double value.' }),
  ),
  int64Value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents an int64 value.' }),
  ),
  protoValue: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: "Represents an 'Any' proto value." }),
  ),
  stringValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Represents a string value.' }),
  ),
}).annotate({ description: 'Data type and value of a parameter.' })

export type GoogleCloudChannelV1alpha1Value = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1ValueSchema
>

export const GoogleCloudChannelV1alpha1ParameterSchema = Schema.Struct({
  editable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the parameter.' })),
  value: Schema.optionalKey(
    GoogleCloudChannelV1alpha1ValueSchema.annotate({ description: 'Value of the parameter.' }),
  ),
}).annotate({ description: 'Definition for extended entitlement parameters.' })

export type GoogleCloudChannelV1alpha1Parameter = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1ParameterSchema
>

export const GoogleCloudChannelV1alpha1ProvisionedServiceSchema = Schema.Struct({
  productId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
      readOnly: true,
    }),
  ),
  provisioningId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
      readOnly: true,
    }),
  ),
  skuId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'Service provisioned for an entitlement.' })

export type GoogleCloudChannelV1alpha1ProvisionedService = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1ProvisionedServiceSchema
>

export const GoogleCloudChannelV1alpha1TrialSettingsSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
    }),
  ),
  trial: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
    }),
  ),
}).annotate({ description: 'Settings for trial offers.' })

export type GoogleCloudChannelV1alpha1TrialSettings = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1TrialSettingsSchema
>

export const GoogleCloudChannelV1alpha1EntitlementSchema = Schema.Struct({
  assignedUnits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The current number of users that are assigned a license for the product defined in provisioned_service.skuId. Read-only. Deprecated: Use `parameters` instead.',
    }),
  ),
  associationInfo: Schema.optionalKey(
    GoogleCloudChannelV1alpha1AssociationInfoSchema.annotate({
      description: 'Association information to other entitlements.',
    }),
  ),
  channelPartnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is generally used in 2-tier ordering, where the order is placed by a top-level distributor on behalf of their channel partner or reseller. Required for distributors. Deprecated: `channel_partner_id` has been moved to the Customer.",
    }),
  ),
  commitmentSettings: Schema.optionalKey(
    GoogleCloudChannelV1alpha1CommitmentSettingsSchema.annotate({
      description:
        'Commitment settings for a commitment-based Offer. Required for commitment based offers.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the entitlement is created.',
      readOnly: true,
    }),
  ),
  maxUnits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of units for a non commitment-based Offer, such as Flexible, Trial or Free entitlements. For commitment-based entitlements, this is a read-only field, which only the internal support team can update. Deprecated: Use `parameters` instead.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
      readOnly: true,
    }),
  ),
  numUnits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Number of units for a commitment-based Offer. For example, for seat-based Offers, this would be the number of seats; for license-based Offers, this would be the number of licenses. Required for creating commitment-based Offers. Deprecated: Use `parameters` instead.',
    }),
  ),
  offer: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1alpha1ParameterSchema).annotate({
      description:
        'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
    }),
  ),
  provisionedService: Schema.optionalKey(
    GoogleCloudChannelV1alpha1ProvisionedServiceSchema.annotate({
      description: 'Output only. Service provisioning details for the entitlement.',
      readOnly: true,
    }),
  ),
  provisioningState: Schema.optionalKey(
    Schema.Literals([
      'PROVISIONING_STATE_UNSPECIFIED',
      'ACTIVE',
      'CANCELED',
      'COMPLETE',
      'PENDING',
      'SUSPENDED',
    ]).annotate({
      description: 'Output only. Current provisioning state of the entitlement.',
      readOnly: true,
    }),
  ),
  purchaseOrderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
    }),
  ),
  suspensionReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'SUSPENSION_REASON_UNSPECIFIED',
        'RESELLER_INITIATED',
        'TRIAL_ENDED',
        'RENEWAL_WITH_TYPE_CANCEL',
        'PENDING_TOS_ACCEPTANCE',
        'OTHER',
      ]),
    ).annotate({
      description: 'Output only. Enumerable of all current suspension reasons for an entitlement.',
      readOnly: true,
    }),
  ),
  trialSettings: Schema.optionalKey(
    GoogleCloudChannelV1alpha1TrialSettingsSchema.annotate({
      description: 'Output only. Settings for trial offers.',
      readOnly: true,
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time at which the entitlement is updated.',
      readOnly: true,
    }),
  ),
}).annotate({
  description: "An entitlement is a representation of a customer's ability to use a service.",
})

export type GoogleCloudChannelV1alpha1Entitlement = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1EntitlementSchema
>

export const GoogleCloudChannelV1alpha1EntitlementEventSchema = Schema.Struct({
  entitlement: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
    }),
  ),
  eventType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Type of event which happened on the entitlement.' }),
  ),
}).annotate({ description: 'Represents Pub/Sub message content describing entitlement update.' })

export type GoogleCloudChannelV1alpha1EntitlementEvent = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1EntitlementEventSchema
>

export const GoogleCloudChannelV1alpha1OperationMetadataSchema = Schema.Struct({
  operationType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The RPC that initiated this Long Running Operation.' }),
  ),
}).annotate({
  description: 'Provides contextual information about a google.longrunning.Operation.',
})

export type GoogleCloudChannelV1alpha1OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1OperationMetadataSchema
>

export const GoogleCloudChannelV1alpha1ReportSchema = Schema.Struct({
  columns: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1alpha1ColumnSchema).annotate({
      description:
        'The list of columns included in the report. This defines the schema of the report results.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A description of other aspects of the report, such as the products it supports.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'A human-readable name for this report.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
    }),
  ),
}).annotate({
  description:
    'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
})

export type GoogleCloudChannelV1alpha1Report = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1ReportSchema
>

export const GoogleCloudChannelV1alpha1ReportStatusSchema = Schema.Struct({
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The report generation's completion time." }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: "The report generation's start time." }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'STARTED', 'WRITING', 'AVAILABLE', 'FAILED']).annotate({
      description: 'The current state of the report generation process.',
    }),
  ),
}).annotate({ description: 'Status of a report generation process.' })

export type GoogleCloudChannelV1alpha1ReportStatus = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1ReportStatusSchema
>

export const GoogleCloudChannelV1alpha1ReportJobSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
    }),
  ),
  reportStatus: Schema.optionalKey(
    GoogleCloudChannelV1alpha1ReportStatusSchema.annotate({
      description: 'The current status of report generation.',
    }),
  ),
}).annotate({
  description:
    'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
})

export type GoogleCloudChannelV1alpha1ReportJob = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1ReportJobSchema
>

export const GoogleCloudChannelV1alpha1ReportResultsMetadataSchema = Schema.Struct({
  dateRange: Schema.optionalKey(
    GoogleCloudChannelV1alpha1DateRangeSchema.annotate({
      description: 'The date range of reported usage.',
    }),
  ),
  precedingDateRange: Schema.optionalKey(
    GoogleCloudChannelV1alpha1DateRangeSchema.annotate({
      description:
        'The usage dates immediately preceding `date_range` with the same duration. Use this to calculate trending usage and costs. This is only populated if you request trending data. For example, if `date_range` is July 1-15, `preceding_date_range` will be June 16-30.',
    }),
  ),
  report: Schema.optionalKey(
    GoogleCloudChannelV1alpha1ReportSchema.annotate({
      description: 'Details of the completed report.',
    }),
  ),
  rowCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total number of rows of data in the final report.',
    }),
  ),
}).annotate({
  description:
    'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
})

export type GoogleCloudChannelV1alpha1ReportResultsMetadata = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1ReportResultsMetadataSchema
>

export const GoogleCloudChannelV1alpha1RunReportJobResponseSchema = Schema.Struct({
  reportJob: Schema.optionalKey(
    GoogleCloudChannelV1alpha1ReportJobSchema.annotate({
      description:
        "Pass `report_job.name` to FetchReportResultsRequest.report_job to retrieve the report's results.",
    }),
  ),
  reportMetadata: Schema.optionalKey(
    GoogleCloudChannelV1alpha1ReportResultsMetadataSchema.annotate({
      description:
        "The metadata for the report's results (display name, columns, row count, and date range). If you view this before the operation finishes, you may see incomplete data.",
    }),
  ),
}).annotate({ description: 'Response message for CloudChannelReportsService.RunReportJob.' })

export type GoogleCloudChannelV1alpha1RunReportJobResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1RunReportJobResponseSchema
>

export const GoogleCloudChannelV1alpha1SubscriberEventSchema = Schema.Struct({
  channelPartnerEvent: Schema.optionalKey(
    GoogleCloudChannelV1alpha1ChannelPartnerEventSchema.annotate({
      description: 'Channel Partner event sent as part of Pub/Sub event to partners.',
    }),
  ),
  customerEvent: Schema.optionalKey(
    GoogleCloudChannelV1alpha1CustomerEventSchema.annotate({
      description: 'Customer event sent as part of Pub/Sub event to partners.',
    }),
  ),
  entitlementEvent: Schema.optionalKey(
    GoogleCloudChannelV1alpha1EntitlementEventSchema.annotate({
      description: 'Entitlement event sent as part of Pub/Sub event to partners.',
    }),
  ),
}).annotate({
  description:
    'Represents information which resellers will get as part of notification from Pub/Sub.',
})

export type GoogleCloudChannelV1alpha1SubscriberEvent = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1SubscriberEventSchema
>

export const GoogleCloudChannelV1alpha1TransferEntitlementsResponseSchema = Schema.Struct({
  entitlements: Schema.optionalKey(
    Schema.Array(GoogleCloudChannelV1alpha1EntitlementSchema).annotate({
      description: 'The transferred entitlements.',
    }),
  ),
}).annotate({
  description:
    'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
})

export type GoogleCloudChannelV1alpha1TransferEntitlementsResponse = Schema.Schema.Type<
  typeof GoogleCloudChannelV1alpha1TransferEntitlementsResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type GoogleLongrunningCancelOperationRequest = Schema.Schema.Type<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      account: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListProductsResponseSchema),
})

export const getV1AccountListSubscribersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListSubscribersResponseSchema),
})

export const postV1AccountRegisterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1RegisterSubscriberRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1RegisterSubscriberResponseSchema),
})

export const postV1AccountUnregisterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1UnregisterSubscriberRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1UnregisterSubscriberResponseSchema),
})

export const getV1CustomerListPurchasableOffersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'changeOfferPurchase.entitlement': Schema.optionalKey(Schema.String),
      'changeOfferPurchase.newSku': Schema.optionalKey(Schema.String),
      'createEntitlementPurchase.sku': Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListPurchasableOffersResponseSchema),
})

export const getV1CustomerListPurchasableSkusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'changeOfferPurchase.changeType': Schema.optionalKey(
        Schema.Literals(['CHANGE_TYPE_UNSPECIFIED', 'UPGRADE', 'DOWNGRADE']),
      ),
      'changeOfferPurchase.entitlement': Schema.optionalKey(Schema.String),
      'createEntitlementPurchase.product': Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListPurchasableSkusResponseSchema),
})

export const postV1CustomerProvisionCloudIdentityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customer: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1EntitlementLookupOfferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ entitlement: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1OfferSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.Literals(['UNSPECIFIED', 'BASIC', 'FULL'])),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const patchV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1CustomerRepricingConfigSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1CustomerRepricingConfigSchema),
})

export const postV1NameActivateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1ActivateEntitlementRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleLongrunningCancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1NameChangeOfferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1ChangeOfferRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1NameChangeParametersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1ChangeParametersRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1NameChangeRenewalSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1NameRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1RunReportJobRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1NameStartPaidServiceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1StartPaidServiceRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1NameSuspendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1SuspendEntitlementRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentChannelPartnerLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(Schema.Literals(['UNSPECIFIED', 'BASIC', 'FULL'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema),
})

export const postV1ParentChannelPartnerLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1ChannelPartnerLinkSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ChannelPartnerLinkSchema),
})

export const getV1ParentChannelPartnerRepricingConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema,
  ),
})

export const postV1ParentChannelPartnerRepricingConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema),
})

export const getV1ParentCustomerRepricingConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema,
  ),
})

export const postV1ParentCustomerRepricingConfigsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1CustomerRepricingConfigSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1CustomerRepricingConfigSchema),
})

export const getV1ParentCustomersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListCustomersResponseSchema),
})

export const postV1ParentCustomersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1CustomerSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1CustomerSchema),
})

export const postV1ParentCustomersImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1ImportCustomerRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1CustomerSchema),
})

export const getV1ParentEntitlementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListEntitlementsResponseSchema),
})

export const postV1ParentEntitlementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1CreateEntitlementRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const getV1ParentOffersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
      showFutureOffers: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListOffersResponseSchema),
})

export const getV1ParentReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListReportsResponseSchema),
})

export const getV1ParentSkusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      account: Schema.optionalKey(Schema.String),
      languageCode: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListSkusResponseSchema),
})

export const postV1ParentCheckCloudIdentityAccountsExistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema),
  response: Schema.toStandardSchemaV1(
    GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema,
  ),
})

export const getV1ParentListEntitlementChangesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListEntitlementChangesResponseSchema),
})

export const postV1ParentListTransferableOffersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListTransferableOffersRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListTransferableOffersResponseSchema),
})

export const postV1ParentListTransferableSkusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListTransferableSkusRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1ListTransferableSkusResponseSchema),
})

export const postV1ParentTransferEntitlementsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1TransferEntitlementsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1ParentTransferEntitlementsToGoogleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const postV1ReportJobFetchReportResultsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reportJob: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudChannelV1FetchReportResultsRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudChannelV1FetchReportResultsResponseSchema),
})
