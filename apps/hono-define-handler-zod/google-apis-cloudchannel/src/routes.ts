import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoogleCloudChannelV1ActivateEntitlementRequestSchema = z
  .object({
    requestId: z
      .string()
      .meta({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.ActivateEntitlement.' })

export type GoogleCloudChannelV1ActivateEntitlementRequest = z.infer<
  typeof GoogleCloudChannelV1ActivateEntitlementRequestSchema
>

export const GoogleCloudChannelV1AdminUserSchema = z
  .object({
    email: z.string().meta({ description: 'Primary email of the admin user.' }).exactOptional(),
    familyName: z.string().meta({ description: 'Family name of the admin user.' }).exactOptional(),
    givenName: z.string().meta({ description: 'Given name of the admin user.' }).exactOptional(),
  })
  .meta({ description: 'Information needed to create an Admin User for Google Workspace.' })

export type GoogleCloudChannelV1AdminUser = z.infer<typeof GoogleCloudChannelV1AdminUserSchema>

export const GoogleCloudChannelV1AssociationInfoSchema = z
  .object({
    baseEntitlement: z
      .string()
      .meta({
        description: 'The name of the base entitlement, for which this entitlement is an add-on.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Association links that an entitlement has to other entitlements.' })

export type GoogleCloudChannelV1AssociationInfo = z.infer<
  typeof GoogleCloudChannelV1AssociationInfoSchema
>

export const GoogleCloudChannelV1CancelEntitlementRequestSchema = z
  .object({
    requestId: z
      .string()
      .meta({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.CancelEntitlement.' })

export type GoogleCloudChannelV1CancelEntitlementRequest = z.infer<
  typeof GoogleCloudChannelV1CancelEntitlementRequestSchema
>

export const GoogleCloudChannelV1ValueSchema = z
  .object({
    boolValue: z.boolean().meta({ description: 'Represents a boolean value.' }).exactOptional(),
    doubleValue: z.number().meta({ description: 'Represents a double value.' }).exactOptional(),
    int64Value: z.string().meta({ description: 'Represents an int64 value.' }).exactOptional(),
    protoValue: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: "Represents an 'Any' proto value." })
      .exactOptional(),
    stringValue: z.string().meta({ description: 'Represents a string value.' }).exactOptional(),
  })
  .meta({ description: 'Data type and value of a parameter.' })

export type GoogleCloudChannelV1Value = z.infer<typeof GoogleCloudChannelV1ValueSchema>

export const GoogleCloudChannelV1ParameterSchema = z
  .object({
    editable: z
      .boolean()
      .meta({
        description:
          'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the parameter.' }).exactOptional(),
    value: GoogleCloudChannelV1ValueSchema.meta({
      description: 'Value of the parameter.',
    }).exactOptional(),
  })
  .meta({ description: 'Definition for extended entitlement parameters.' })

export type GoogleCloudChannelV1Parameter = z.infer<typeof GoogleCloudChannelV1ParameterSchema>

export const GoogleCloudChannelV1ChangeOfferRequestSchema = z
  .object({
    offer: z
      .string()
      .meta({
        description: 'Required. New Offer. Format: accounts/{account_id}/offers/{offer_id}.',
      })
      .exactOptional(),
    parameters: z
      .array(GoogleCloudChannelV1ParameterSchema)
      .meta({
        description:
          'Optional. Parameters needed to purchase the Offer. To view the available Parameters refer to the Offer.parameter_definitions from the desired offer.',
      })
      .exactOptional(),
    purchaseOrderId: z
      .string()
      .meta({ description: 'Optional. Purchase order id provided by the reseller.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.ChangeOffer.' })

export type GoogleCloudChannelV1ChangeOfferRequest = z.infer<
  typeof GoogleCloudChannelV1ChangeOfferRequestSchema
>

export const GoogleCloudChannelV1ChangeParametersRequestSchema = z
  .object({
    parameters: z
      .array(GoogleCloudChannelV1ParameterSchema)
      .meta({
        description:
          'Required. Entitlement parameters to update. You can only change editable parameters. To view the available Parameters for a request, refer to the Offer.parameter_definitions from the desired offer.',
      })
      .exactOptional(),
    purchaseOrderId: z
      .string()
      .meta({ description: 'Optional. Purchase order ID provided by the reseller.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.ChangeParametersRequest.' })

export type GoogleCloudChannelV1ChangeParametersRequest = z.infer<
  typeof GoogleCloudChannelV1ChangeParametersRequestSchema
>

export const GoogleCloudChannelV1PeriodSchema = z
  .object({
    duration: z
      .int32()
      .meta({ description: 'Total duration of Period Type defined.' })
      .exactOptional(),
    periodType: z
      .enum(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR'])
      .meta({ description: 'Period Type.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents period in days/months/years.' })

export type GoogleCloudChannelV1Period = z.infer<typeof GoogleCloudChannelV1PeriodSchema>

export const GoogleCloudChannelV1RenewalSettingsSchema = z
  .object({
    enableRenewal: z
      .boolean()
      .meta({ description: 'If false, the plan will be completed at the end date.' })
      .exactOptional(),
    paymentCycle: GoogleCloudChannelV1PeriodSchema.meta({
      description: 'Describes how frequently the reseller will be billed, such as once per month.',
    }).exactOptional(),
    paymentPlan: z
      .enum(['PAYMENT_PLAN_UNSPECIFIED', 'COMMITMENT', 'FLEXIBLE', 'FREE', 'TRIAL', 'OFFLINE'])
      .meta({ description: 'Describes how a reseller will be billed.' })
      .exactOptional(),
    resizeUnitCount: z
      .boolean()
      .meta({
        description:
          'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Renewal settings for renewable Offers.' })

export type GoogleCloudChannelV1RenewalSettings = z.infer<
  typeof GoogleCloudChannelV1RenewalSettingsSchema
>

export const GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema = z
  .object({
    renewalSettings: GoogleCloudChannelV1RenewalSettingsSchema.meta({
      description: 'Required. New renewal settings.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.ChangeRenewalSettings.' })

export type GoogleCloudChannelV1ChangeRenewalSettingsRequest = z.infer<
  typeof GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema
>

export const GoogleCloudChannelV1EduDataSchema = z
  .object({
    instituteSize: z
      .enum([
        'INSTITUTE_SIZE_UNSPECIFIED',
        'SIZE_1_100',
        'SIZE_101_500',
        'SIZE_501_1000',
        'SIZE_1001_2000',
        'SIZE_2001_5000',
        'SIZE_5001_10000',
        'SIZE_10001_OR_MORE',
      ])
      .meta({ description: 'Size of the institute.' })
      .exactOptional(),
    instituteType: z
      .enum(['INSTITUTE_TYPE_UNSPECIFIED', 'K12', 'UNIVERSITY'])
      .meta({ description: 'Designated institute type of customer.' })
      .exactOptional(),
    website: z
      .string()
      .meta({ description: "Web address for the edu customer's institution." })
      .exactOptional(),
  })
  .meta({ description: 'Required Edu Attributes' })

export type GoogleCloudChannelV1EduData = z.infer<typeof GoogleCloudChannelV1EduDataSchema>

export const GoogleCloudChannelV1CloudIdentityInfoSchema = z
  .object({
    adminConsoleUri: z
      .string()
      .meta({
        description: "Output only. URI of Customer's Admin console dashboard.",
        readOnly: true,
      })
      .exactOptional(),
    alternateEmail: z.string().meta({ description: 'The alternate email.' }).exactOptional(),
    customerType: z
      .enum(['CUSTOMER_TYPE_UNSPECIFIED', 'DOMAIN', 'TEAM'])
      .meta({ description: 'CustomerType indicates verification type needed for using services.' })
      .exactOptional(),
    eduData: GoogleCloudChannelV1EduDataSchema.meta({
      description: 'Edu information about the customer.',
    }).exactOptional(),
    isDomainVerified: z
      .boolean()
      .meta({
        description:
          "Output only. Whether the domain is verified. This field is not returned for a Customer's cloud_identity_info resource. Partners can use the domains.get() method of the Workspace SDK's Directory API, or listen to the PRIMARY_DOMAIN_VERIFIED Pub/Sub event in to track domain verification of their resolve Workspace customers.",
        readOnly: true,
      })
      .exactOptional(),
    languageCode: z.string().meta({ description: 'Language code.' }).exactOptional(),
    phoneNumber: z
      .string()
      .meta({ description: 'Phone number associated with the Cloud Identity.' })
      .exactOptional(),
    primaryDomain: z
      .string()
      .meta({ description: 'Output only. The primary domain name.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Cloud Identity information for the Cloud Channel Customer.' })

export type GoogleCloudChannelV1CloudIdentityInfo = z.infer<
  typeof GoogleCloudChannelV1CloudIdentityInfoSchema
>

export const GoogleCloudChannelV1ChannelPartnerLinkSchema = z
  .object({
    channelPartnerCloudIdentityInfo: GoogleCloudChannelV1CloudIdentityInfoSchema.meta({
      description: 'Output only. Cloud Identity info of the channel partner (IR).',
      readOnly: true,
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp of when the channel partner link is created.',
        readOnly: true,
      })
      .exactOptional(),
    inviteLinkUri: z
      .string()
      .meta({
        description: 'Output only. URI of the web page where partner accepts the link invitation.',
        readOnly: true,
      })
      .exactOptional(),
    linkState: z
      .enum(['CHANNEL_PARTNER_LINK_STATE_UNSPECIFIED', 'INVITED', 'ACTIVE', 'REVOKED', 'SUSPENDED'])
      .meta({ description: 'Required. State of the channel partner link.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name for the channel partner link, in the format accounts/{account_id}/channelPartnerLinks/{id}.',
        readOnly: true,
      })
      .exactOptional(),
    publicId: z
      .string()
      .meta({
        description:
          'Output only. Public identifier that a customer must use to generate a transfer token to move to this distributor-reseller combination.',
        readOnly: true,
      })
      .exactOptional(),
    resellerCloudIdentityId: z
      .string()
      .meta({ description: 'Required. Cloud Identity ID of the linked reseller.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. Timestamp of when the channel partner link is updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Entity representing a link between distributors and their indirect resellers in an n-tier resale channel.',
  })

export type GoogleCloudChannelV1ChannelPartnerLink = z.infer<
  typeof GoogleCloudChannelV1ChannelPartnerLinkSchema
>

export const GoogleTypeDecimalSchema = z
  .object({
    value: z
      .string()
      .meta({
        description:
          "The decimal value, as a string. The string representation consists of an optional sign, `+` (`U+002B`) or `-` (`U+002D`), followed by a sequence of zero or more decimal digits (\"the integer\"), optionally followed by a fraction, optionally followed by an exponent. An empty string **should** be interpreted as `0`. The fraction consists of a decimal point followed by zero or more decimal digits. The string must contain at least one digit in either the integer or the fraction. The number formed by the sign, the integer and the fraction is referred to as the significand. The exponent consists of the character `e` (`U+0065`) or `E` (`U+0045`) followed by one or more decimal digits. Services **should** normalize decimal values before storing them by: - Removing an explicitly-provided `+` sign (`+2.5` -> `2.5`). - Replacing a zero-length integer value with `0` (`.5` -> `0.5`). - Coercing the exponent character to upper-case, with explicit sign (`2.5e8` -> `2.5E+8`). - Removing an explicitly-provided zero exponent (`2.5E0` -> `2.5`). Services **may** perform additional normalization based on its own needs and the internal decimal implementation selected, such as shifting the decimal point and exponent value together (example: `2.5E-1` <-> `0.25`). Additionally, services **may** preserve trailing zeroes in the fraction to indicate increased precision, but are not required to do so. Note that only the `.` character is supported to divide the integer and the fraction; `,` **should not** be supported regardless of locale. Additionally, thousand separators **should not** be supported. If a service does support them, values **must** be normalized. The ENBF grammar is: DecimalString = '' | [Sign] Significand [Exponent]; Sign = '+' | '-'; Significand = Digits '.' | [Digits] '.' Digits; Exponent = ('e' | 'E') [Sign] Digits; Digits = { '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' }; Services **should** clearly document the range of supported values, the maximum supported precision (total number of digits), and, if applicable, the scale (number of digits after the decimal point), as well as how it behaves when receiving out-of-bounds values. Services **may** choose to accept values passed as input even when the value has a higher precision or scale than the service supports, and **should** round the value to fit the supported scale. Alternatively, the service **may** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if precision would be lost. Services **should** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if the service receives a value outside of the supported range.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "A representation of a decimal value, such as 2.5. Clients may convert values into language-native decimal formats, such as Java's BigDecimal or Python's decimal.Decimal. [BigDecimal]: https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/math/BigDecimal.html [decimal.Decimal]: https://docs.python.org/3/library/decimal.html",
  })

export type GoogleTypeDecimal = z.infer<typeof GoogleTypeDecimalSchema>

export const GoogleCloudChannelV1PercentageAdjustmentSchema = z
  .object({
    percentage: GoogleTypeDecimalSchema.meta({
      description:
        'The percentage of the bill to adjust. For example: Mark down by 1% => "-1.00" Mark up by 1% => "1.00" Pass-Through => "0.00"',
    }).exactOptional(),
  })
  .meta({ description: 'An adjustment that applies a flat markup or markdown to an entire bill.' })

export type GoogleCloudChannelV1PercentageAdjustment = z.infer<
  typeof GoogleCloudChannelV1PercentageAdjustmentSchema
>

export const GoogleCloudChannelV1RepricingAdjustmentSchema = z
  .object({
    percentageAdjustment: GoogleCloudChannelV1PercentageAdjustmentSchema.meta({
      description: 'Flat markup or markdown on an entire bill.',
    }).exactOptional(),
  })
  .meta({ description: 'A type that represents the various adjustments you can apply to a bill.' })

export type GoogleCloudChannelV1RepricingAdjustment = z.infer<
  typeof GoogleCloudChannelV1RepricingAdjustmentSchema
>

export const GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema = z
  .object({})
  .meta({
    description:
      'Applies the repricing configuration at the channel partner level. The channel partner value is derived from the resource name. Takes an empty json object.',
  })

export type GoogleCloudChannelV1RepricingConfigChannelPartnerGranularity = z.infer<
  typeof GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema
>

export const GoogleCloudChannelV1SkuGroupConditionSchema = z
  .object({
    skuGroup: z
      .string()
      .meta({
        description:
          'Specifies a SKU group (https://cloud.google.com/skus/sku-groups). Resource name of SKU group. Format: accounts/{account}/skuGroups/{sku_group}. Example: "accounts/C01234/skuGroups/3d50fd57-3157-4577-a5a9-a219b8490041".',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A condition that applies the override if a line item SKU is found in the SKU group.',
  })

export type GoogleCloudChannelV1SkuGroupCondition = z.infer<
  typeof GoogleCloudChannelV1SkuGroupConditionSchema
>

export const GoogleCloudChannelV1RepricingConditionSchema = z
  .object({
    skuGroupCondition: GoogleCloudChannelV1SkuGroupConditionSchema.meta({
      description: 'SKU Group condition for override.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents the various repricing conditions you can use for a conditional override.',
  })

export type GoogleCloudChannelV1RepricingCondition = z.infer<
  typeof GoogleCloudChannelV1RepricingConditionSchema
>

export const GoogleCloudChannelV1ConditionalOverrideSchema = z
  .object({
    adjustment: GoogleCloudChannelV1RepricingAdjustmentSchema.meta({
      description: "Required. Information about the applied override's adjustment.",
    }).exactOptional(),
    rebillingBasis: z
      .enum(['REBILLING_BASIS_UNSPECIFIED', 'COST_AT_LIST', 'DIRECT_CUSTOMER_COST'])
      .meta({
        description:
          'Required. The RebillingBasis to use for the applied override. Shows the relative cost based on your repricing costs.',
      })
      .exactOptional(),
    repricingCondition: GoogleCloudChannelV1RepricingConditionSchema.meta({
      description: 'Required. Specifies the condition which, if met, will apply the override.',
    }).exactOptional(),
  })
  .meta({ description: 'Specifies the override to conditionally apply.' })

export type GoogleCloudChannelV1ConditionalOverride = z.infer<
  typeof GoogleCloudChannelV1ConditionalOverrideSchema
>

export const GoogleTypeDateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type GoogleTypeDate = z.infer<typeof GoogleTypeDateSchema>

export const GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema = z
  .object({
    entitlement: z
      .string()
      .meta({
        description:
          'Resource name of the entitlement. Format: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      })
      .exactOptional(),
  })
  .meta({ description: 'Applies the repricing configuration at the entitlement level.' })

export type GoogleCloudChannelV1RepricingConfigEntitlementGranularity = z.infer<
  typeof GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema
>

export const GoogleCloudChannelV1RepricingConfigSchema = z
  .object({
    adjustment: GoogleCloudChannelV1RepricingAdjustmentSchema.meta({
      description: 'Required. Information about the adjustment.',
    }).exactOptional(),
    channelPartnerGranularity:
      GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema.meta({
        description:
          'Applies the repricing configuration at the channel partner level. This is the only supported value for ChannelPartnerRepricingConfig.',
      }).exactOptional(),
    conditionalOverrides: z
      .array(GoogleCloudChannelV1ConditionalOverrideSchema)
      .meta({
        description:
          "The conditional overrides to apply for this configuration. If you list multiple overrides, only the first valid override is used. If you don't list any overrides, the API uses the normal adjustment and rebilling basis.",
      })
      .exactOptional(),
    effectiveInvoiceMonth: GoogleTypeDateSchema.meta({
      description:
        'Required. The YearMonth when these adjustments activate. The Day field needs to be "0" since we only accept YearMonth repricing boundaries.',
    }).exactOptional(),
    entitlementGranularity: GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema.meta({
      description:
        'Applies the repricing configuration at the entitlement level. This is the only supported value for CustomerRepricingConfig.',
    }).exactOptional(),
    rebillingBasis: z
      .enum(['REBILLING_BASIS_UNSPECIFIED', 'COST_AT_LIST', 'DIRECT_CUSTOMER_COST'])
      .meta({
        description:
          'Required. The RebillingBasis to use for this bill. Specifies the relative cost based on repricing costs you will apply.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for repricing a Google bill over a period of time.' })

export type GoogleCloudChannelV1RepricingConfig = z.infer<
  typeof GoogleCloudChannelV1RepricingConfigSchema
>

export const GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of the ChannelPartnerRepricingConfig. Format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}/channelPartnerRepricingConfigs/{id}.',
        readOnly: true,
      })
      .exactOptional(),
    repricingConfig: GoogleCloudChannelV1RepricingConfigSchema.meta({
      description:
        'Required. The configuration for bill modifications made by a reseller before sending it to ChannelPartner.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for how a distributor will rebill a channel partner (also known as a distributor-authorized reseller).',
  })

export type GoogleCloudChannelV1ChannelPartnerRepricingConfig = z.infer<
  typeof GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema
>

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema = z
  .object({
    domain: z
      .string()
      .meta({ description: 'Required. Domain to fetch for Cloud Identity account customer.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.CheckCloudIdentityAccountsExist.' })

export type GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequest = z.infer<
  typeof GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema
>

export const GoogleCloudChannelV1CloudIdentityCustomerAccountSchema = z
  .object({
    customerCloudIdentityId: z
      .string()
      .meta({ description: 'If existing = true, the Cloud Identity ID of the customer.' })
      .exactOptional(),
    customerName: z
      .string()
      .meta({
        description:
          'If owned = true, the name of the customer that owns the Cloud Identity account. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
      })
      .exactOptional(),
    existing: z
      .boolean()
      .meta({
        description: 'Returns true if a Cloud Identity account exists for a specific domain.',
      })
      .exactOptional(),
    owned: z
      .boolean()
      .meta({
        description:
          'Returns true if the Cloud Identity account is associated with a customer of the Channel Services partner.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Entity representing a Cloud Identity account that may be associated with a Channel Services API partner.',
  })

export type GoogleCloudChannelV1CloudIdentityCustomerAccount = z.infer<
  typeof GoogleCloudChannelV1CloudIdentityCustomerAccountSchema
>

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema = z
  .object({
    cloudIdentityAccounts: z
      .array(GoogleCloudChannelV1CloudIdentityCustomerAccountSchema)
      .meta({ description: 'The Cloud Identity accounts associated with the domain.' })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for CloudChannelService.CheckCloudIdentityAccountsExist.',
  })

export type GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponse = z.infer<
  typeof GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema
>

export const GoogleCloudChannelV1ColumnSchema = z
  .object({
    columnId: z
      .string()
      .meta({
        description:
          'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
      })
      .exactOptional(),
    dataType: z
      .enum(['DATA_TYPE_UNSPECIFIED', 'STRING', 'INT', 'DECIMAL', 'MONEY', 'DATE', 'DATE_TIME'])
      .meta({ description: 'The type of the values for this column.' })
      .exactOptional(),
    displayName: z.string().meta({ description: "The column's display name." }).exactOptional(),
  })
  .meta({
    description:
      'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
  })

export type GoogleCloudChannelV1Column = z.infer<typeof GoogleCloudChannelV1ColumnSchema>

export const GoogleCloudChannelV1CommitmentSettingsSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'Output only. Commitment end timestamp.', readOnly: true })
      .exactOptional(),
    renewalSettings: GoogleCloudChannelV1RenewalSettingsSchema.meta({
      description: 'Optional. Renewal settings applicable for a commitment-based Offer.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. Commitment start timestamp.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Commitment settings for commitment-based offers.' })

export type GoogleCloudChannelV1CommitmentSettings = z.infer<
  typeof GoogleCloudChannelV1CommitmentSettingsSchema
>

export const GoogleCloudChannelV1CustomerConstraintsSchema = z
  .object({
    allowedCustomerTypes: z
      .array(z.enum(['CUSTOMER_TYPE_UNSPECIFIED', 'DOMAIN', 'TEAM']))
      .meta({ description: 'Allowed Customer Type.' })
      .exactOptional(),
    allowedRegions: z
      .array(z.string())
      .meta({ description: 'Allowed geographical regions of the customer.' })
      .exactOptional(),
    promotionalOrderTypes: z
      .array(
        z.enum(['PROMOTIONAL_TYPE_UNSPECIFIED', 'NEW_UPGRADE', 'TRANSFER', 'PROMOTION_SWITCH']),
      )
      .meta({ description: 'Allowed Promotional Order Type. Present for Promotional offers.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents constraints required to purchase the Offer for a customer.' })

export type GoogleCloudChannelV1CustomerConstraints = z.infer<
  typeof GoogleCloudChannelV1CustomerConstraintsSchema
>

export const GoogleCloudChannelV1ConstraintsSchema = z
  .object({
    customerConstraints: GoogleCloudChannelV1CustomerConstraintsSchema.meta({
      description: 'Represents constraints required to purchase the Offer for a customer.',
    }).exactOptional(),
  })
  .meta({ description: 'Represents the constraints for buying the Offer.' })

export type GoogleCloudChannelV1Constraints = z.infer<typeof GoogleCloudChannelV1ConstraintsSchema>

export const GoogleCloudChannelV1ContactInfoSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          "Output only. The customer account contact's display name, formatted as a combination of the customer's first and last name.",
        readOnly: true,
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          "The customer account's contact email. Required for entitlements that create admin.google.com accounts, and serves as the customer's username for those accounts. Use this email to invite Team customers.",
      })
      .exactOptional(),
    firstName: z
      .string()
      .meta({
        description: "The customer account contact's first name. Optional for Team customers.",
      })
      .exactOptional(),
    lastName: z
      .string()
      .meta({
        description: "The customer account contact's last name. Optional for Team customers.",
      })
      .exactOptional(),
    phone: z
      .string()
      .meta({ description: "The customer account's contact phone number." })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: "Optional. The customer account contact's job title." })
      .exactOptional(),
  })
  .meta({ description: 'Contact information for a customer account.' })

export type GoogleCloudChannelV1ContactInfo = z.infer<typeof GoogleCloudChannelV1ContactInfoSchema>

export const GoogleCloudChannelV1ProvisionedServiceSchema = z
  .object({
    productId: z
      .string()
      .meta({
        description:
          'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      })
      .exactOptional(),
    provisioningId: z
      .string()
      .meta({
        description:
          'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
        readOnly: true,
      })
      .exactOptional(),
    skuId: z
      .string()
      .meta({
        description:
          'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Service provisioned for an entitlement.' })

export type GoogleCloudChannelV1ProvisionedService = z.infer<
  typeof GoogleCloudChannelV1ProvisionedServiceSchema
>

export const GoogleCloudChannelV1TrialSettingsSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
      })
      .exactOptional(),
    trial: z
      .boolean()
      .meta({
        description:
          'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings for trial offers.' })

export type GoogleCloudChannelV1TrialSettings = z.infer<
  typeof GoogleCloudChannelV1TrialSettingsSchema
>

export const GoogleCloudChannelV1EntitlementSchema = z
  .object({
    associationInfo: GoogleCloudChannelV1AssociationInfoSchema.meta({
      description: 'Association information to other entitlements.',
    }).exactOptional(),
    commitmentSettings: GoogleCloudChannelV1CommitmentSettingsSchema.meta({
      description:
        'Commitment settings for a commitment-based Offer. Required for commitment based offers.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the entitlement is created.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
        readOnly: true,
      })
      .exactOptional(),
    offer: z
      .string()
      .meta({
        description:
          'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
      })
      .exactOptional(),
    parameters: z
      .array(GoogleCloudChannelV1ParameterSchema)
      .meta({
        description:
          'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
      })
      .exactOptional(),
    provisionedService: GoogleCloudChannelV1ProvisionedServiceSchema.meta({
      description: 'Output only. Service provisioning details for the entitlement.',
      readOnly: true,
    }).exactOptional(),
    provisioningState: z
      .enum(['PROVISIONING_STATE_UNSPECIFIED', 'ACTIVE', 'SUSPENDED'])
      .meta({
        description: 'Output only. Current provisioning state of the entitlement.',
        readOnly: true,
      })
      .exactOptional(),
    purchaseOrderId: z
      .string()
      .meta({
        description:
          'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
      })
      .exactOptional(),
    suspensionReasons: z
      .array(
        z.enum([
          'SUSPENSION_REASON_UNSPECIFIED',
          'RESELLER_INITIATED',
          'TRIAL_ENDED',
          'RENEWAL_WITH_TYPE_CANCEL',
          'PENDING_TOS_ACCEPTANCE',
          'OTHER',
        ]),
      )
      .meta({
        description:
          'Output only. Enumerable of all current suspension reasons for an entitlement.',
        readOnly: true,
      })
      .exactOptional(),
    trialSettings: GoogleCloudChannelV1TrialSettingsSchema.meta({
      description: 'Output only. Settings for trial offers.',
      readOnly: true,
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the entitlement is updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: "An entitlement is a representation of a customer's ability to use a service.",
  })

export type GoogleCloudChannelV1Entitlement = z.infer<typeof GoogleCloudChannelV1EntitlementSchema>

export const GoogleCloudChannelV1CreateEntitlementRequestSchema = z
  .object({
    entitlement: GoogleCloudChannelV1EntitlementSchema.meta({
      description: 'Required. The entitlement to create.',
    }).exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.CreateEntitlement' })

export type GoogleCloudChannelV1CreateEntitlementRequest = z.infer<
  typeof GoogleCloudChannelV1CreateEntitlementRequestSchema
>

export const GoogleTypePostalAddressSchema = z
  .object({
    addressLines: z
      .array(z.string())
      .meta({
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      })
      .exactOptional(),
    administrativeArea: z
      .string()
      .meta({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      })
      .exactOptional(),
    locality: z
      .string()
      .meta({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      })
      .exactOptional(),
    organization: z
      .string()
      .meta({ description: 'Optional. The name of the organization at the address.' })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      })
      .exactOptional(),
    recipients: z
      .array(z.string())
      .meta({
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      })
      .exactOptional(),
    revision: z
      .int32()
      .meta({
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      })
      .exactOptional(),
    sortingCode: z
      .string()
      .meta({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      })
      .exactOptional(),
    sublocality: z
      .string()
      .meta({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  })

export type GoogleTypePostalAddress = z.infer<typeof GoogleTypePostalAddressSchema>

export const GoogleCloudChannelV1CustomerSchema = z
  .object({
    alternateEmail: z
      .string()
      .meta({
        description:
          'Secondary contact email. You need to provide an alternate email to create different domains if a primary contact email already exists. Users will receive a notification with credentials when you create an admin.google.com account. Secondary emails are also recovery email addresses. Alternate emails are optional when you create Team customers.',
      })
      .exactOptional(),
    channelPartnerId: z
      .string()
      .meta({
        description:
          "Cloud Identity ID of the customer's channel partner. Populated only if a channel partner exists for this customer.",
      })
      .exactOptional(),
    cloudIdentityId: z
      .string()
      .meta({
        description:
          "Output only. The customer's Cloud Identity ID if the customer has a Cloud Identity resource.",
        readOnly: true,
      })
      .exactOptional(),
    cloudIdentityInfo: GoogleCloudChannelV1CloudIdentityInfoSchema.meta({
      description:
        'Output only. Cloud Identity information for the customer. Populated only if a Cloud Identity account exists for this customer.',
      readOnly: true,
    }).exactOptional(),
    correlationId: z
      .string()
      .meta({
        description:
          'Optional. External CRM ID for the customer. Populated only if a CRM ID exists for this customer.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. Time when the customer was created.', readOnly: true })
      .exactOptional(),
    domain: z
      .string()
      .meta({
        description:
          "Required. The customer's primary domain. Must match the primary contact email's domain.",
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
        readOnly: true,
      })
      .exactOptional(),
    orgDisplayName: z
      .string()
      .meta({
        description: 'Required. Name of the organization that the customer entity represents.',
      })
      .exactOptional(),
    orgPostalAddress: GoogleTypePostalAddressSchema.meta({
      description:
        "Required. The organization address for the customer. To enforce US laws and embargoes, we require a region and zip code. You must provide valid addresses for every customer. To set the customer's language, use the Customer-level language code.",
    }).exactOptional(),
    primaryContactInfo: GoogleCloudChannelV1ContactInfoSchema.meta({
      description: 'Primary contact info.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Output only. Time when the customer was updated.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Entity representing a customer of a reseller or distributor.' })

export type GoogleCloudChannelV1Customer = z.infer<typeof GoogleCloudChannelV1CustomerSchema>

export const GoogleCloudChannelV1CustomerEventSchema = z
  .object({
    customer: z
      .string()
      .meta({
        description:
          'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
      })
      .exactOptional(),
    eventType: z
      .enum(['TYPE_UNSPECIFIED', 'PRIMARY_DOMAIN_CHANGED', 'PRIMARY_DOMAIN_VERIFIED'])
      .meta({ description: 'Type of event which happened on the customer.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents Pub/Sub message content describing customer update.' })

export type GoogleCloudChannelV1CustomerEvent = z.infer<
  typeof GoogleCloudChannelV1CustomerEventSchema
>

export const GoogleCloudChannelV1CustomerRepricingConfigSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of the CustomerRepricingConfig. Format: accounts/{account_id}/customers/{customer_id}/customerRepricingConfigs/{id}.',
        readOnly: true,
      })
      .exactOptional(),
    repricingConfig: GoogleCloudChannelV1RepricingConfigSchema.meta({
      description:
        'Required. The configuration for bill modifications made by a reseller before sending it to customers.',
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description:
          'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Configuration for how a reseller will reprice a Customer.' })

export type GoogleCloudChannelV1CustomerRepricingConfig = z.infer<
  typeof GoogleCloudChannelV1CustomerRepricingConfigSchema
>

export const GoogleTypeTimeZoneSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' })
      .exactOptional(),
    version: z
      .string()
      .meta({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  })

export type GoogleTypeTimeZone = z.infer<typeof GoogleTypeTimeZoneSchema>

export const GoogleTypeDateTimeSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      })
      .exactOptional(),
    hours: z
      .int32()
      .meta({
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      })
      .exactOptional(),
    timeZone: GoogleTypeTimeZoneSchema.meta({ description: 'Time zone.' }).exactOptional(),
    utcOffset: z
      .string()
      .meta({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  })

export type GoogleTypeDateTime = z.infer<typeof GoogleTypeDateTimeSchema>

export const GoogleCloudChannelV1DateRangeSchema = z
  .object({
    invoiceEndDate: GoogleTypeDateSchema.meta({
      description:
        'The latest invoice date (exclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the following month.',
    }).exactOptional(),
    invoiceStartDate: GoogleTypeDateSchema.meta({
      description:
        'The earliest invoice date (inclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the given month.',
    }).exactOptional(),
    usageEndDateTime: GoogleTypeDateTimeSchema.meta({
      description:
        'The latest usage date time (exclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage end date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
    }).exactOptional(),
    usageStartDateTime: GoogleTypeDateTimeSchema.meta({
      description:
        'The earliest usage date time (inclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage start date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
    }).exactOptional(),
  })
  .meta({ description: 'A representation of usage or invoice date ranges.' })

export type GoogleCloudChannelV1DateRange = z.infer<typeof GoogleCloudChannelV1DateRangeSchema>

export const GoogleCloudChannelV1EntitlementChangeSchema = z
  .object({
    activationReason: z
      .enum([
        'ACTIVATION_REASON_UNSPECIFIED',
        'RESELLER_REVOKED_SUSPENSION',
        'CUSTOMER_ACCEPTED_PENDING_TOS',
        'RENEWAL_SETTINGS_CHANGED',
        'OTHER_ACTIVATION_REASON',
      ])
      .meta({ description: "The Entitlement's activation reason" })
      .exactOptional(),
    cancellationReason: z
      .enum([
        'CANCELLATION_REASON_UNSPECIFIED',
        'SERVICE_TERMINATED',
        'RELATIONSHIP_ENDED',
        'PARTIAL_TRANSFER',
      ])
      .meta({ description: 'Cancellation reason for the Entitlement.' })
      .exactOptional(),
    changeType: z
      .enum([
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
      ])
      .meta({ description: 'The change action type.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The submitted time of the change.' })
      .exactOptional(),
    entitlement: z
      .string()
      .meta({
        description:
          'Required. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      })
      .exactOptional(),
    offer: z
      .string()
      .meta({
        description:
          'Required. Resource name of the Offer at the time of change. Takes the form: accounts/{account_id}/offers/{offer_id}.',
      })
      .exactOptional(),
    operator: z
      .string()
      .meta({
        description:
          "Human-readable identifier that shows what operator made a change. When the operator_type is RESELLER, this is the user's email address. For all other operator types, this is empty.",
      })
      .exactOptional(),
    operatorType: z
      .enum([
        'OPERATOR_TYPE_UNSPECIFIED',
        'CUSTOMER_SERVICE_REPRESENTATIVE',
        'SYSTEM',
        'CUSTOMER',
        'RESELLER',
      ])
      .meta({ description: 'Operator type responsible for the change.' })
      .exactOptional(),
    otherChangeReason: z
      .string()
      .meta({ description: 'e.g. purchase_number change reason, entered by CRS.' })
      .exactOptional(),
    parameters: z
      .array(GoogleCloudChannelV1ParameterSchema)
      .meta({
        description:
          'Extended parameters, such as: purchase_order_number, gcp_details; internal_correlation_id, long_running_operation_id, order_id; etc.',
      })
      .exactOptional(),
    provisionedService: GoogleCloudChannelV1ProvisionedServiceSchema.meta({
      description: 'Service provisioned for an Entitlement.',
    }).exactOptional(),
    suspensionReason: z
      .enum([
        'SUSPENSION_REASON_UNSPECIFIED',
        'RESELLER_INITIATED',
        'TRIAL_ENDED',
        'RENEWAL_WITH_TYPE_CANCEL',
        'PENDING_TOS_ACCEPTANCE',
        'OTHER',
      ])
      .meta({ description: 'Suspension reason for the Entitlement.' })
      .exactOptional(),
  })
  .meta({ description: 'Change event entry for Entitlement order history' })

export type GoogleCloudChannelV1EntitlementChange = z.infer<
  typeof GoogleCloudChannelV1EntitlementChangeSchema
>

export const GoogleCloudChannelV1EntitlementEventSchema = z
  .object({
    entitlement: z
      .string()
      .meta({
        description:
          'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      })
      .exactOptional(),
    eventType: z
      .enum([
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
      ])
      .meta({ description: 'Type of event which happened on the entitlement.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents Pub/Sub message content describing entitlement update.' })

export type GoogleCloudChannelV1EntitlementEvent = z.infer<
  typeof GoogleCloudChannelV1EntitlementEventSchema
>

export const GoogleCloudChannelV1FetchReportResultsRequestSchema = z
  .object({
    pageSize: z
      .int32()
      .meta({
        description:
          "Optional. Requested page size of the report. The server may return fewer results than requested. If you don't specify a page size, the server uses a sensible default (may change over time). The maximum value is 30,000; the server will change larger values to 30,000.",
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'Optional. A token that specifies a page of results beyond the first page. Obtained through FetchReportResultsResponse.next_page_token of the previous CloudChannelReportsService.FetchReportResults call.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelReportsService.FetchReportResults.' })

export type GoogleCloudChannelV1FetchReportResultsRequest = z.infer<
  typeof GoogleCloudChannelV1FetchReportResultsRequestSchema
>

export const GoogleCloudChannelV1ReportSchema = z
  .object({
    columns: z
      .array(GoogleCloudChannelV1ColumnSchema)
      .meta({
        description:
          'The list of columns included in the report. This defines the schema of the report results.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of other aspects of the report, such as the products it supports.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'A human-readable name for this report.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
  })

export type GoogleCloudChannelV1Report = z.infer<typeof GoogleCloudChannelV1ReportSchema>

export const GoogleCloudChannelV1ReportResultsMetadataSchema = z
  .object({
    dateRange: GoogleCloudChannelV1DateRangeSchema.meta({
      description: 'The date range of reported usage.',
    }).exactOptional(),
    precedingDateRange: GoogleCloudChannelV1DateRangeSchema.meta({
      description:
        'The usage dates immediately preceding `date_range` with the same duration. Use this to calculate trending usage and costs. This is only populated if you request trending data. For example, if `date_range` is July 1-15, `preceding_date_range` will be June 16-30.',
    }).exactOptional(),
    report: GoogleCloudChannelV1ReportSchema.meta({
      description: 'Details of the completed report.',
    }).exactOptional(),
    rowCount: z
      .string()
      .meta({ description: 'The total number of rows of data in the final report.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
  })

export type GoogleCloudChannelV1ReportResultsMetadata = z.infer<
  typeof GoogleCloudChannelV1ReportResultsMetadataSchema
>

export const GoogleTypeMoneySchema = z
  .object({
    currencyCode: z
      .string()
      .meta({ description: 'The three-letter currency code defined in ISO 4217.' })
      .exactOptional(),
    nanos: z
      .int32()
      .meta({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      })
      .exactOptional(),
    units: z
      .string()
      .meta({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an amount of money with its currency type.' })

export type GoogleTypeMoney = z.infer<typeof GoogleTypeMoneySchema>

export const GoogleCloudChannelV1ReportValueSchema = z
  .object({
    dateTimeValue: GoogleTypeDateTimeSchema.meta({
      description:
        'A value of type `google.type.DateTime` (year, month, day, hour, minute, second, and UTC offset or timezone.)',
    }).exactOptional(),
    dateValue: GoogleTypeDateSchema.meta({
      description: 'A value of type `google.type.Date` (year, month, day).',
    }).exactOptional(),
    decimalValue: GoogleTypeDecimalSchema.meta({
      description:
        'A value of type `google.type.Decimal`, representing non-integer numeric values.',
    }).exactOptional(),
    intValue: z.string().meta({ description: 'A value of type `int`.' }).exactOptional(),
    moneyValue: GoogleTypeMoneySchema.meta({
      description:
        'A value of type `google.type.Money` (currency code, whole units, decimal units).',
    }).exactOptional(),
    stringValue: z.string().meta({ description: 'A value of type `string`.' }).exactOptional(),
  })
  .meta({ description: 'A single report value.' })

export type GoogleCloudChannelV1ReportValue = z.infer<typeof GoogleCloudChannelV1ReportValueSchema>

export const GoogleCloudChannelV1RowSchema = z
  .object({
    values: z
      .array(GoogleCloudChannelV1ReportValueSchema)
      .meta({ description: 'The list of values in the row.' })
      .exactOptional(),
  })
  .meta({ description: 'A row of report values.' })

export type GoogleCloudChannelV1Row = z.infer<typeof GoogleCloudChannelV1RowSchema>

export const GoogleCloudChannelV1FetchReportResultsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
      })
      .exactOptional(),
    reportMetadata: GoogleCloudChannelV1ReportResultsMetadataSchema.meta({
      description:
        'The metadata for the report results (display name, columns, row count, and date ranges).',
    }).exactOptional(),
    rows: z
      .array(GoogleCloudChannelV1RowSchema)
      .meta({
        description:
          "The report's lists of values. Each row follows the settings and ordering of the columns from `report_metadata`.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for CloudChannelReportsService.FetchReportResults. Contains a tabular representation of the report results.',
  })

export type GoogleCloudChannelV1FetchReportResultsResponse = z.infer<
  typeof GoogleCloudChannelV1FetchReportResultsResponseSchema
>

export const GoogleCloudChannelV1ImportCustomerRequestSchema = z
  .object({
    authToken: z
      .string()
      .meta({
        description:
          'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
      })
      .exactOptional(),
    channelPartnerId: z
      .string()
      .meta({
        description:
          "Optional. Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is required for 2-tier transfer scenarios and can be provided via the request Parent binding as well.",
      })
      .exactOptional(),
    cloudIdentityId: z
      .string()
      .meta({ description: "Required. Customer's Cloud Identity ID" })
      .exactOptional(),
    customer: z
      .string()
      .meta({
        description:
          'Optional. Specifies the customer that will receive imported Cloud Identity information. Format: accounts/{account_id}/customers/{customer_id}',
      })
      .exactOptional(),
    domain: z.string().meta({ description: 'Required. Customer domain.' }).exactOptional(),
    overwriteIfExists: z
      .boolean()
      .meta({
        description:
          'Required. Choose to overwrite an existing customer if found. This must be set to true if there is an existing customer with a conflicting region code or domain.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.ImportCustomer' })

export type GoogleCloudChannelV1ImportCustomerRequest = z.infer<
  typeof GoogleCloudChannelV1ImportCustomerRequestSchema
>

export const GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema = z
  .object({
    channelPartnerLinks: z
      .array(GoogleCloudChannelV1ChannelPartnerLinkSchema)
      .meta({ description: 'The Channel partner links for a reseller.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass to ListChannelPartnerLinksRequest.page_token to obtain that page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for CloudChannelService.ListChannelPartnerLinks.' })

export type GoogleCloudChannelV1ListChannelPartnerLinksResponse = z.infer<
  typeof GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema
>

export const GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema = z
  .object({
    channelPartnerRepricingConfigs: z
      .array(GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema)
      .meta({ description: 'The repricing configs for this channel partner.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass to ListChannelPartnerRepricingConfigsRequest.page_token to obtain that page.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for CloudChannelService.ListChannelPartnerRepricingConfigs.',
  })

export type GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponse = z.infer<
  typeof GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema
>

export const GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema = z
  .object({
    customerRepricingConfigs: z
      .array(GoogleCloudChannelV1CustomerRepricingConfigSchema)
      .meta({ description: 'The repricing configs for this channel partner.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass to ListCustomerRepricingConfigsRequest.page_token to obtain that page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for CloudChannelService.ListCustomerRepricingConfigs.' })

export type GoogleCloudChannelV1ListCustomerRepricingConfigsResponse = z.infer<
  typeof GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema
>

export const GoogleCloudChannelV1ListCustomersResponseSchema = z
  .object({
    customers: z
      .array(GoogleCloudChannelV1CustomerSchema)
      .meta({ description: 'The customers belonging to a reseller or distributor.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass to ListCustomersRequest.page_token to obtain that page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for CloudChannelService.ListCustomers.' })

export type GoogleCloudChannelV1ListCustomersResponse = z.infer<
  typeof GoogleCloudChannelV1ListCustomersResponseSchema
>

export const GoogleCloudChannelV1ListEntitlementChangesResponseSchema = z
  .object({
    entitlementChanges: z
      .array(GoogleCloudChannelV1EntitlementChangeSchema)
      .meta({ description: 'The list of entitlement changes.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'A token to list the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for CloudChannelService.ListEntitlementChanges' })

export type GoogleCloudChannelV1ListEntitlementChangesResponse = z.infer<
  typeof GoogleCloudChannelV1ListEntitlementChangesResponseSchema
>

export const GoogleCloudChannelV1ListEntitlementsResponseSchema = z
  .object({
    entitlements: z
      .array(GoogleCloudChannelV1EntitlementSchema)
      .meta({ description: "The reseller customer's entitlements." })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to list the next page of results. Pass to ListEntitlementsRequest.page_token to obtain that page.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for CloudChannelService.ListEntitlements.' })

export type GoogleCloudChannelV1ListEntitlementsResponse = z.infer<
  typeof GoogleCloudChannelV1ListEntitlementsResponseSchema
>

export const GoogleCloudChannelV1MediaSchema = z
  .object({
    content: z.string().meta({ description: 'URL of the media.' }).exactOptional(),
    title: z.string().meta({ description: 'Title of the media.' }).exactOptional(),
    type: z
      .enum(['MEDIA_TYPE_UNSPECIFIED', 'MEDIA_TYPE_IMAGE'])
      .meta({ description: 'Type of the media.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents media information.' })

export type GoogleCloudChannelV1Media = z.infer<typeof GoogleCloudChannelV1MediaSchema>

export const GoogleCloudChannelV1MarketingInfoSchema = z
  .object({
    defaultLogo: GoogleCloudChannelV1MediaSchema.meta({
      description: 'Default logo.',
    }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Human readable description. Description can contain HTML.' })
      .exactOptional(),
    displayName: z.string().meta({ description: 'Human readable name.' }).exactOptional(),
  })
  .meta({ description: 'Represents the marketing information for a Product, SKU or Offer.' })

export type GoogleCloudChannelV1MarketingInfo = z.infer<
  typeof GoogleCloudChannelV1MarketingInfoSchema
>

export const GoogleCloudChannelV1ParameterDefinitionSchema = z
  .object({
    allowedValues: z
      .array(GoogleCloudChannelV1ValueSchema)
      .meta({
        description:
          'If not empty, parameter values must be drawn from this list. For example, [us-west1, us-west2, ...] Applicable to STRING parameter type.',
      })
      .exactOptional(),
    maxValue: GoogleCloudChannelV1ValueSchema.meta({
      description:
        'Maximum value of the parameter, if applicable. Inclusive. For example, maximum seats when purchasing Google Workspace Business Standard. Applicable to INT64 and DOUBLE parameter types.',
    }).exactOptional(),
    minValue: GoogleCloudChannelV1ValueSchema.meta({
      description:
        'Minimal value of the parameter, if applicable. Inclusive. For example, minimal commitment when purchasing Anthos is 0.01. Applicable to INT64 and DOUBLE parameter types.',
    }).exactOptional(),
    name: z.string().meta({ description: 'Name of the parameter.' }).exactOptional(),
    optional: z
      .boolean()
      .meta({ description: 'If set to true, parameter is optional to purchase this Offer.' })
      .exactOptional(),
    parameterType: z
      .enum(['PARAMETER_TYPE_UNSPECIFIED', 'INT64', 'STRING', 'DOUBLE'])
      .meta({
        description:
          'Data type of the parameter. Minimal value, Maximum value and allowed values will use specified data type here.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Parameter's definition. Specifies what parameter is required to use the current Offer to purchase.",
  })

export type GoogleCloudChannelV1ParameterDefinition = z.infer<
  typeof GoogleCloudChannelV1ParameterDefinitionSchema
>

export const GoogleCloudChannelV1PlanSchema = z
  .object({
    billingAccount: z
      .string()
      .meta({
        description:
          'Reseller Billing account to charge after an offer transaction. Only present for Google Cloud Platform offers.',
      })
      .exactOptional(),
    paymentCycle: GoogleCloudChannelV1PeriodSchema.meta({
      description: 'Describes how frequently the reseller will be billed, such as once per month.',
    }).exactOptional(),
    paymentPlan: z
      .enum(['PAYMENT_PLAN_UNSPECIFIED', 'COMMITMENT', 'FLEXIBLE', 'FREE', 'TRIAL', 'OFFLINE'])
      .meta({ description: 'Describes how a reseller will be billed.' })
      .exactOptional(),
    paymentType: z
      .enum(['PAYMENT_TYPE_UNSPECIFIED', 'PREPAY', 'POSTPAY'])
      .meta({ description: 'Specifies when the payment needs to happen.' })
      .exactOptional(),
    trialPeriod: GoogleCloudChannelV1PeriodSchema.meta({
      description:
        'Present for Offers with a trial period. For trial-only Offers, a paid service needs to start before the trial period ends for continued service. For Regular Offers with a trial period, the regular pricing goes into effect when trial period ends, or if paid service is started before the end of the trial period.',
    }).exactOptional(),
  })
  .meta({ description: 'The payment plan for the Offer. Describes how to make a payment.' })

export type GoogleCloudChannelV1Plan = z.infer<typeof GoogleCloudChannelV1PlanSchema>

export const GoogleCloudChannelV1PriceSchema = z
  .object({
    basePrice: GoogleTypeMoneySchema.meta({ description: 'Base price.' }).exactOptional(),
    discount: z
      .number()
      .meta({
        description:
          'Discount percentage, represented as decimal. For example, a 20% discount will be represent as 0.2.',
      })
      .exactOptional(),
    effectivePrice: GoogleTypeMoneySchema.meta({
      description: 'Effective Price after applying the discounts.',
    }).exactOptional(),
    externalPriceUri: z
      .string()
      .meta({ description: 'Link to external price list, such as link to Google Voice rate card.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the price of the Offer.' })

export type GoogleCloudChannelV1Price = z.infer<typeof GoogleCloudChannelV1PriceSchema>

export const GoogleCloudChannelV1PriceTierSchema = z
  .object({
    firstResource: z
      .int32()
      .meta({ description: 'First resource for which the tier price applies.' })
      .exactOptional(),
    lastResource: z
      .int32()
      .meta({ description: 'Last resource for which the tier price applies.' })
      .exactOptional(),
    price: GoogleCloudChannelV1PriceSchema.meta({
      description: 'Price of the tier.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Defines price at resource tier level. For example, an offer with following definition : * Tier 1: Provide 25% discount for all seats between 1 and 25. * Tier 2: Provide 10% discount for all seats between 26 and 100. * Tier 3: Provide flat 15% discount for all seats above 100. Each of these tiers is represented as a PriceTier.',
  })

export type GoogleCloudChannelV1PriceTier = z.infer<typeof GoogleCloudChannelV1PriceTierSchema>

export const GoogleCloudChannelV1PricePhaseSchema = z
  .object({
    firstPeriod: z
      .int32()
      .meta({ description: 'Defines first period for the phase.' })
      .exactOptional(),
    lastPeriod: z
      .int32()
      .meta({ description: 'Defines first period for the phase.' })
      .exactOptional(),
    periodType: z
      .enum(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR'])
      .meta({ description: 'Defines the phase period type.' })
      .exactOptional(),
    price: GoogleCloudChannelV1PriceSchema.meta({
      description: 'Price of the phase. Present if there are no price tiers.',
    }).exactOptional(),
    priceTiers: z
      .array(GoogleCloudChannelV1PriceTierSchema)
      .meta({ description: 'Price by the resource tiers.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the price by the duration of months. For example, a 20% discount for the first six months, then a 10% discount starting on the seventh month.',
  })

export type GoogleCloudChannelV1PricePhase = z.infer<typeof GoogleCloudChannelV1PricePhaseSchema>

export const GoogleCloudChannelV1PriceByResourceSchema = z
  .object({
    price: GoogleCloudChannelV1PriceSchema.meta({
      description: 'Price of the Offer. Present if there are no price phases.',
    }).exactOptional(),
    pricePhases: z
      .array(GoogleCloudChannelV1PricePhaseSchema)
      .meta({ description: 'Specifies the price by time range.' })
      .exactOptional(),
    resourceType: z
      .enum([
        'RESOURCE_TYPE_UNSPECIFIED',
        'SEAT',
        'MAU',
        'GB',
        'LICENSED_USER',
        'MINUTES',
        'IAAS_USAGE',
        'SUBSCRIPTION',
      ])
      .meta({ description: 'Resource Type. Example: SEAT' })
      .exactOptional(),
  })
  .meta({ description: 'Represents price by resource type.' })

export type GoogleCloudChannelV1PriceByResource = z.infer<
  typeof GoogleCloudChannelV1PriceByResourceSchema
>

export const GoogleCloudChannelV1ProductSchema = z
  .object({
    marketingInfo: GoogleCloudChannelV1MarketingInfoSchema.meta({
      description: 'Marketing information for the product.',
    }).exactOptional(),
    name: z
      .string()
      .meta({ description: 'Resource Name of the Product. Format: products/{product_id}' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Product is the entity a customer uses when placing an order. For example, Google Workspace, Google Voice, etc.',
  })

export type GoogleCloudChannelV1Product = z.infer<typeof GoogleCloudChannelV1ProductSchema>

export const GoogleCloudChannelV1SkuSchema = z
  .object({
    marketingInfo: GoogleCloudChannelV1MarketingInfoSchema.meta({
      description: 'Marketing information for the SKU.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Resource Name of the SKU. Format: products/{product_id}/skus/{sku_id}',
      })
      .exactOptional(),
    product: GoogleCloudChannelV1ProductSchema.meta({
      description: 'Product the SKU is associated with.',
    }).exactOptional(),
  })
  .meta({
    description:
      "Represents a product's purchasable Stock Keeping Unit (SKU). SKUs represent the different variations of the product. For example, Google Workspace Business Standard and Google Workspace Business Plus are Google Workspace product SKUs.",
  })

export type GoogleCloudChannelV1Sku = z.infer<typeof GoogleCloudChannelV1SkuSchema>

export const GoogleCloudChannelV1OfferSchema = z
  .object({
    constraints: GoogleCloudChannelV1ConstraintsSchema.meta({
      description: 'Constraints on transacting the Offer.',
    }).exactOptional(),
    dealCode: z
      .string()
      .meta({ description: 'The deal code of the offer to get a special promotion or discount.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. End of the Offer validity time.', readOnly: true })
      .exactOptional(),
    marketingInfo: GoogleCloudChannelV1MarketingInfoSchema.meta({
      description: 'Marketing information for the Offer.',
    }).exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Resource Name of the Offer. Format: accounts/{account_id}/offers/{offer_id}',
      })
      .exactOptional(),
    parameterDefinitions: z
      .array(GoogleCloudChannelV1ParameterDefinitionSchema)
      .meta({ description: 'Parameters required to use current Offer to purchase.' })
      .exactOptional(),
    plan: GoogleCloudChannelV1PlanSchema.meta({
      description: 'Describes the payment plan for the Offer.',
    }).exactOptional(),
    priceByResources: z
      .array(GoogleCloudChannelV1PriceByResourceSchema)
      .meta({ description: 'Price for each monetizable resource type.' })
      .exactOptional(),
    sku: GoogleCloudChannelV1SkuSchema.meta({
      description: 'SKU the offer is associated with.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Start of the Offer validity time.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an offer made to resellers for purchase. An offer is associated with a Sku, has a plan for payment, a price, and defines the constraints for buying.',
  })

export type GoogleCloudChannelV1Offer = z.infer<typeof GoogleCloudChannelV1OfferSchema>

export const GoogleCloudChannelV1ListOffersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve the next page of results.' })
      .exactOptional(),
    offers: z
      .array(GoogleCloudChannelV1OfferSchema)
      .meta({ description: 'The list of Offers requested.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListOffers.' })

export type GoogleCloudChannelV1ListOffersResponse = z.infer<
  typeof GoogleCloudChannelV1ListOffersResponseSchema
>

export const GoogleCloudChannelV1ListProductsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve the next page of results.' })
      .exactOptional(),
    products: z
      .array(GoogleCloudChannelV1ProductSchema)
      .meta({ description: 'List of Products requested.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListProducts.' })

export type GoogleCloudChannelV1ListProductsResponse = z.infer<
  typeof GoogleCloudChannelV1ListProductsResponseSchema
>

export const GoogleCloudChannelV1PurchasableOfferSchema = z
  .object({
    offer: GoogleCloudChannelV1OfferSchema.meta({ description: 'Offer.' }).exactOptional(),
  })
  .meta({
    description:
      'Offer that you can purchase for a customer. This is used in the ListPurchasableOffer API response.',
  })

export type GoogleCloudChannelV1PurchasableOffer = z.infer<
  typeof GoogleCloudChannelV1PurchasableOfferSchema
>

export const GoogleCloudChannelV1ListPurchasableOffersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve the next page of results.' })
      .exactOptional(),
    purchasableOffers: z
      .array(GoogleCloudChannelV1PurchasableOfferSchema)
      .meta({ description: 'The list of Offers requested.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListPurchasableOffers.' })

export type GoogleCloudChannelV1ListPurchasableOffersResponse = z.infer<
  typeof GoogleCloudChannelV1ListPurchasableOffersResponseSchema
>

export const GoogleCloudChannelV1PurchasableSkuSchema = z
  .object({ sku: GoogleCloudChannelV1SkuSchema.meta({ description: 'SKU' }).exactOptional() })
  .meta({
    description: 'SKU that you can purchase. This is used in ListPurchasableSku API response.',
  })

export type GoogleCloudChannelV1PurchasableSku = z.infer<
  typeof GoogleCloudChannelV1PurchasableSkuSchema
>

export const GoogleCloudChannelV1ListPurchasableSkusResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve the next page of results.' })
      .exactOptional(),
    purchasableSkus: z
      .array(GoogleCloudChannelV1PurchasableSkuSchema)
      .meta({ description: 'The list of SKUs requested.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListPurchasableSkus.' })

export type GoogleCloudChannelV1ListPurchasableSkusResponse = z.infer<
  typeof GoogleCloudChannelV1ListPurchasableSkusResponseSchema
>

export const GoogleCloudChannelV1ListReportsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
      })
      .exactOptional(),
    reports: z
      .array(GoogleCloudChannelV1ReportSchema)
      .meta({ description: 'The reports available to the partner.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for CloudChannelReportsService.ListReports.' })

export type GoogleCloudChannelV1ListReportsResponse = z.infer<
  typeof GoogleCloudChannelV1ListReportsResponseSchema
>

export const GoogleCloudChannelV1ListSkusResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'A token to retrieve the next page of results.' })
      .exactOptional(),
    skus: z
      .array(GoogleCloudChannelV1SkuSchema)
      .meta({ description: 'The list of SKUs requested.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for ListSkus.' })

export type GoogleCloudChannelV1ListSkusResponse = z.infer<
  typeof GoogleCloudChannelV1ListSkusResponseSchema
>

export const GoogleCloudChannelV1ListSubscribersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    serviceAccounts: z
      .array(z.string())
      .meta({ description: 'List of service accounts which have subscriber access to the topic.' })
      .exactOptional(),
    topic: z
      .string()
      .meta({ description: 'Name of the topic registered with the reseller.' })
      .exactOptional(),
  })
  .meta({ description: 'Response Message for ListSubscribers.' })

export type GoogleCloudChannelV1ListSubscribersResponse = z.infer<
  typeof GoogleCloudChannelV1ListSubscribersResponseSchema
>

export const GoogleCloudChannelV1ListTransferableOffersRequestSchema = z
  .object({
    cloudIdentityId: z
      .string()
      .meta({ description: "Customer's Cloud Identity ID" })
      .exactOptional(),
    customerName: z
      .string()
      .meta({
        description:
          'A reseller should create a customer and use the resource name of that customer here.',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US".',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'Requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 offers. The maximum value is 1000; the server will coerce values above 1000.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'A token for a page of results other than the first page. Obtained using ListTransferableOffersResponse.next_page_token of the previous CloudChannelService.ListTransferableOffers call.',
      })
      .exactOptional(),
    sku: z
      .string()
      .meta({ description: 'Required. The SKU to look up Offers for.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.ListTransferableOffers' })

export type GoogleCloudChannelV1ListTransferableOffersRequest = z.infer<
  typeof GoogleCloudChannelV1ListTransferableOffersRequestSchema
>

export const GoogleCloudChannelV1TransferableOfferSchema = z
  .object({
    offer: GoogleCloudChannelV1OfferSchema.meta({
      description: 'Offer with parameter constraints updated to allow the Transfer.',
    }).exactOptional(),
  })
  .meta({
    description: 'TransferableOffer represents an Offer that can be used in Transfer. Read-only.',
  })

export type GoogleCloudChannelV1TransferableOffer = z.infer<
  typeof GoogleCloudChannelV1TransferableOfferSchema
>

export const GoogleCloudChannelV1ListTransferableOffersResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass to ListTransferableOffersRequest.page_token to obtain that page.',
      })
      .exactOptional(),
    transferableOffers: z
      .array(GoogleCloudChannelV1TransferableOfferSchema)
      .meta({
        description: 'Information about Offers for a customer that can be used for transfer.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for CloudChannelService.ListTransferableOffers.' })

export type GoogleCloudChannelV1ListTransferableOffersResponse = z.infer<
  typeof GoogleCloudChannelV1ListTransferableOffersResponseSchema
>

export const GoogleCloudChannelV1ListTransferableSkusRequestSchema = z
  .object({
    authToken: z
      .string()
      .meta({
        description:
          'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
      })
      .exactOptional(),
    cloudIdentityId: z
      .string()
      .meta({ description: "Customer's Cloud Identity ID" })
      .exactOptional(),
    customerName: z
      .string()
      .meta({
        description:
          'A reseller is required to create a customer and use the resource name of the created customer here. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US". Optional.',
      })
      .exactOptional(),
    pageSize: z
      .int32()
      .meta({
        description:
          'The requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 SKUs. The maximum value is 1000; the server will coerce values above 1000. Optional.',
      })
      .exactOptional(),
    pageToken: z
      .string()
      .meta({
        description:
          'A token for a page of results other than the first page. Obtained using ListTransferableSkusResponse.next_page_token of the previous CloudChannelService.ListTransferableSkus call. Optional.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.ListTransferableSkus' })

export type GoogleCloudChannelV1ListTransferableSkusRequest = z.infer<
  typeof GoogleCloudChannelV1ListTransferableSkusRequestSchema
>

export const GoogleCloudChannelV1TransferEligibilitySchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Localized description if reseller is not eligible to transfer the SKU.',
      })
      .exactOptional(),
    ineligibilityReason: z
      .enum(['REASON_UNSPECIFIED', 'PENDING_TOS_ACCEPTANCE', 'SKU_NOT_ELIGIBLE', 'SKU_SUSPENDED'])
      .meta({ description: 'Specified the reason for ineligibility.' })
      .exactOptional(),
    isEligible: z
      .boolean()
      .meta({ description: 'Whether reseller is eligible to transfer the SKU.' })
      .exactOptional(),
  })
  .meta({ description: 'Specifies transfer eligibility of a SKU.' })

export type GoogleCloudChannelV1TransferEligibility = z.infer<
  typeof GoogleCloudChannelV1TransferEligibilitySchema
>

export const GoogleCloudChannelV1TransferableSkuSchema = z
  .object({
    legacySku: GoogleCloudChannelV1SkuSchema.meta({
      description:
        'Optional. The customer to transfer has an entitlement with the populated legacy SKU.',
    }).exactOptional(),
    sku: GoogleCloudChannelV1SkuSchema.meta({
      description: 'The SKU pertaining to the provisioning resource as specified in the Offer.',
    }).exactOptional(),
    transferEligibility: GoogleCloudChannelV1TransferEligibilitySchema.meta({
      description: 'Describes the transfer eligibility of a SKU.',
    }).exactOptional(),
  })
  .meta({
    description:
      'TransferableSku represents information a reseller needs to view existing provisioned services for a customer that they do not own. Read-only.',
  })

export type GoogleCloudChannelV1TransferableSku = z.infer<
  typeof GoogleCloudChannelV1TransferableSkuSchema
>

export const GoogleCloudChannelV1ListTransferableSkusResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'A token to retrieve the next page of results. Pass to ListTransferableSkusRequest.page_token to obtain that page.',
      })
      .exactOptional(),
    transferableSkus: z
      .array(GoogleCloudChannelV1TransferableSkuSchema)
      .meta({
        description: 'Information about existing SKUs for a customer that needs a transfer.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for CloudChannelService.ListTransferableSkus.' })

export type GoogleCloudChannelV1ListTransferableSkusResponse = z.infer<
  typeof GoogleCloudChannelV1ListTransferableSkusResponseSchema
>

export const GoogleCloudChannelV1OperationMetadataSchema = z
  .object({
    operationType: z
      .enum([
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
      ])
      .meta({ description: 'The RPC that initiated this Long Running Operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Provides contextual information about a google.longrunning.Operation.' })

export type GoogleCloudChannelV1OperationMetadata = z.infer<
  typeof GoogleCloudChannelV1OperationMetadataSchema
>

export const GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema = z
  .object({
    cloudIdentityInfo: GoogleCloudChannelV1CloudIdentityInfoSchema.meta({
      description: 'CloudIdentity-specific customer information.',
    }).exactOptional(),
    user: GoogleCloudChannelV1AdminUserSchema.meta({
      description: 'Admin user information.',
    }).exactOptional(),
    validateOnly: z
      .boolean()
      .meta({ description: 'Validate the request and preview the review, but do not post it.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.ProvisionCloudIdentity' })

export type GoogleCloudChannelV1ProvisionCloudIdentityRequest = z.infer<
  typeof GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema
>

export const GoogleCloudChannelV1RegisterSubscriberRequestSchema = z
  .object({
    serviceAccount: z
      .string()
      .meta({
        description:
          'Required. Service account that provides subscriber access to the registered topic.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request Message for RegisterSubscriber.' })

export type GoogleCloudChannelV1RegisterSubscriberRequest = z.infer<
  typeof GoogleCloudChannelV1RegisterSubscriberRequestSchema
>

export const GoogleCloudChannelV1RegisterSubscriberResponseSchema = z
  .object({
    topic: z
      .string()
      .meta({ description: 'Name of the topic the subscriber will listen to.' })
      .exactOptional(),
  })
  .meta({ description: 'Response Message for RegisterSubscriber.' })

export type GoogleCloudChannelV1RegisterSubscriberResponse = z.infer<
  typeof GoogleCloudChannelV1RegisterSubscriberResponseSchema
>

export const GoogleCloudChannelV1ReportStatusSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: "The report generation's completion time." })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: "The report generation's start time." })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'STARTED', 'WRITING', 'AVAILABLE', 'FAILED'])
      .meta({ description: 'The current state of the report generation process.' })
      .exactOptional(),
  })
  .meta({ description: 'Status of a report generation process.' })

export type GoogleCloudChannelV1ReportStatus = z.infer<
  typeof GoogleCloudChannelV1ReportStatusSchema
>

export const GoogleCloudChannelV1ReportJobSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
      })
      .exactOptional(),
    reportStatus: GoogleCloudChannelV1ReportStatusSchema.meta({
      description: 'The current status of report generation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
  })

export type GoogleCloudChannelV1ReportJob = z.infer<typeof GoogleCloudChannelV1ReportJobSchema>

export const GoogleCloudChannelV1RunReportJobRequestSchema = z
  .object({
    dateRange: GoogleCloudChannelV1DateRangeSchema.meta({
      description: 'Optional. The range of usage or invoice dates to include in the result.',
    }).exactOptional(),
    filter: z
      .string()
      .meta({
        description:
          'Optional. A structured string that defines conditions on dimension columns to restrict the report output. Filters support logical operators (AND, OR, NOT) and conditional operators (=, !=, <, >, <=, and >=) using `column_id` as keys. For example: `(customer:"accounts/C123abc/customers/S456def" OR customer:"accounts/C123abc/customers/S789ghi") AND invoice_start_date.year >= 2022`',
      })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({
        description:
          'Optional. The BCP-47 language code, such as "en-US". If specified, the response is localized to the corresponding language code if the original data sources support it. Default is "en-US".',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelReportsService.RunReportJob.' })

export type GoogleCloudChannelV1RunReportJobRequest = z.infer<
  typeof GoogleCloudChannelV1RunReportJobRequestSchema
>

export const GoogleCloudChannelV1RunReportJobResponseSchema = z
  .object({
    reportJob: GoogleCloudChannelV1ReportJobSchema.meta({
      description:
        "Pass `report_job.name` to FetchReportResultsRequest.report_job to retrieve the report's results.",
    }).exactOptional(),
    reportMetadata: GoogleCloudChannelV1ReportResultsMetadataSchema.meta({
      description:
        "The metadata for the report's results (display name, columns, row count, and date range). If you view this before the operation finishes, you may see incomplete data.",
    }).exactOptional(),
  })
  .meta({ description: 'Response message for CloudChannelReportsService.RunReportJob.' })

export type GoogleCloudChannelV1RunReportJobResponse = z.infer<
  typeof GoogleCloudChannelV1RunReportJobResponseSchema
>

export const GoogleCloudChannelV1StartPaidServiceRequestSchema = z
  .object({
    requestId: z
      .string()
      .meta({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.StartPaidService.' })

export type GoogleCloudChannelV1StartPaidServiceRequest = z.infer<
  typeof GoogleCloudChannelV1StartPaidServiceRequestSchema
>

export const GoogleCloudChannelV1SubscriberEventSchema = z
  .object({
    customerEvent: GoogleCloudChannelV1CustomerEventSchema.meta({
      description: 'Customer event sent as part of Pub/Sub event to partners.',
    }).exactOptional(),
    entitlementEvent: GoogleCloudChannelV1EntitlementEventSchema.meta({
      description: 'Entitlement event sent as part of Pub/Sub event to partners.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents information which resellers will get as part of notification from Pub/Sub.',
  })

export type GoogleCloudChannelV1SubscriberEvent = z.infer<
  typeof GoogleCloudChannelV1SubscriberEventSchema
>

export const GoogleCloudChannelV1SuspendEntitlementRequestSchema = z
  .object({
    requestId: z
      .string()
      .meta({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.SuspendEntitlement.' })

export type GoogleCloudChannelV1SuspendEntitlementRequest = z.infer<
  typeof GoogleCloudChannelV1SuspendEntitlementRequestSchema
>

export const GoogleCloudChannelV1TransferEntitlementsRequestSchema = z
  .object({
    authToken: z
      .string()
      .meta({
        description:
          'The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
      })
      .exactOptional(),
    entitlements: z
      .array(GoogleCloudChannelV1EntitlementSchema)
      .meta({ description: 'Required. The new entitlements to create or transfer.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.TransferEntitlements.' })

export type GoogleCloudChannelV1TransferEntitlementsRequest = z.infer<
  typeof GoogleCloudChannelV1TransferEntitlementsRequestSchema
>

export const GoogleCloudChannelV1TransferEntitlementsResponseSchema = z
  .object({
    entitlements: z
      .array(GoogleCloudChannelV1EntitlementSchema)
      .meta({ description: 'The transferred entitlements.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
  })

export type GoogleCloudChannelV1TransferEntitlementsResponse = z.infer<
  typeof GoogleCloudChannelV1TransferEntitlementsResponseSchema
>

export const GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema = z
  .object({
    entitlements: z
      .array(GoogleCloudChannelV1EntitlementSchema)
      .meta({ description: 'Required. The entitlements to transfer to Google.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.TransferEntitlementsToGoogle.' })

export type GoogleCloudChannelV1TransferEntitlementsToGoogleRequest = z.infer<
  typeof GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema
>

export const GoogleCloudChannelV1UnregisterSubscriberRequestSchema = z
  .object({
    serviceAccount: z
      .string()
      .meta({
        description: 'Required. Service account to unregister from subscriber access to the topic.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request Message for UnregisterSubscriber.' })

export type GoogleCloudChannelV1UnregisterSubscriberRequest = z.infer<
  typeof GoogleCloudChannelV1UnregisterSubscriberRequestSchema
>

export const GoogleCloudChannelV1UnregisterSubscriberResponseSchema = z
  .object({
    topic: z
      .string()
      .meta({
        description: 'Name of the topic the service account subscriber access was removed from.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response Message for UnregisterSubscriber.' })

export type GoogleCloudChannelV1UnregisterSubscriberResponse = z.infer<
  typeof GoogleCloudChannelV1UnregisterSubscriberResponseSchema
>

export const GoogleCloudChannelV1UpdateChannelPartnerLinkRequestSchema = z
  .object({
    channelPartnerLink: GoogleCloudChannelV1ChannelPartnerLinkSchema.meta({
      description:
        'Required. The channel partner link to update. Only channel_partner_link.link_state is allowed for updates.',
    }).exactOptional(),
    updateMask: z
      .string()
      .meta({
        description:
          'Required. The update mask that applies to the resource. The only allowable value for an update mask is channel_partner_link.link_state.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for CloudChannelService.UpdateChannelPartnerLink' })

export type GoogleCloudChannelV1UpdateChannelPartnerLinkRequest = z.infer<
  typeof GoogleCloudChannelV1UpdateChannelPartnerLinkRequestSchema
>

export const GoogleCloudChannelV1alpha1AssociationInfoSchema = z
  .object({
    baseEntitlement: z
      .string()
      .meta({
        description: 'The name of the base entitlement, for which this entitlement is an add-on.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Association links that an entitlement has to other entitlements.' })

export type GoogleCloudChannelV1alpha1AssociationInfo = z.infer<
  typeof GoogleCloudChannelV1alpha1AssociationInfoSchema
>

export const GoogleCloudChannelV1alpha1ChannelPartnerEventSchema = z
  .object({
    channelPartner: z
      .string()
      .meta({
        description:
          'Resource name for the Channel Partner Link. Channel_partner uses the format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}',
      })
      .exactOptional(),
    eventType: z
      .enum(['TYPE_UNSPECIFIED', 'LINK_STATE_CHANGED', 'PARTNER_ADVANTAGE_INFO_CHANGED'])
      .meta({ description: 'Type of event performed on the Channel Partner.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents Pub/Sub messages about updates to a Channel Partner. You can retrieve updated values through the ChannelPartnerLinks API.',
  })

export type GoogleCloudChannelV1alpha1ChannelPartnerEvent = z.infer<
  typeof GoogleCloudChannelV1alpha1ChannelPartnerEventSchema
>

export const GoogleCloudChannelV1alpha1ColumnSchema = z
  .object({
    columnId: z
      .string()
      .meta({
        description:
          'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
      })
      .exactOptional(),
    dataType: z
      .enum(['DATA_TYPE_UNSPECIFIED', 'STRING', 'INT', 'DECIMAL', 'MONEY', 'DATE', 'DATE_TIME'])
      .meta({ description: 'The type of the values for this column.' })
      .exactOptional(),
    displayName: z.string().meta({ description: "The column's display name." }).exactOptional(),
  })
  .meta({
    description:
      'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
  })

export type GoogleCloudChannelV1alpha1Column = z.infer<
  typeof GoogleCloudChannelV1alpha1ColumnSchema
>

export const GoogleCloudChannelV1alpha1PeriodSchema = z
  .object({
    duration: z
      .int32()
      .meta({ description: 'Total duration of Period Type defined.' })
      .exactOptional(),
    periodType: z
      .enum(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR'])
      .meta({ description: 'Period Type.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents period in days/months/years.' })

export type GoogleCloudChannelV1alpha1Period = z.infer<
  typeof GoogleCloudChannelV1alpha1PeriodSchema
>

export const GoogleCloudChannelV1alpha1RenewalSettingsSchema = z
  .object({
    disableCommitment: z
      .boolean()
      .meta({
        description:
          'If true, disables commitment-based offer on renewal and switches to flexible or pay as you go. Deprecated: Use `payment_plan` instead.',
      })
      .exactOptional(),
    enableRenewal: z
      .boolean()
      .meta({ description: 'If false, the plan will be completed at the end date.' })
      .exactOptional(),
    paymentCycle: GoogleCloudChannelV1alpha1PeriodSchema.meta({
      description: 'Describes how frequently the reseller will be billed, such as once per month.',
    }).exactOptional(),
    paymentOption: z
      .enum(['PAYMENT_OPTION_UNSPECIFIED', 'ANNUAL', 'MONTHLY'])
      .meta({ description: 'Set if enable_renewal=true. Deprecated: Use `payment_cycle` instead.' })
      .exactOptional(),
    paymentPlan: z
      .enum(['PAYMENT_PLAN_UNSPECIFIED', 'COMMITMENT', 'FLEXIBLE', 'FREE', 'TRIAL', 'OFFLINE'])
      .meta({ description: 'Describes how a reseller will be billed.' })
      .exactOptional(),
    resizeUnitCount: z
      .boolean()
      .meta({
        description:
          'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
      })
      .exactOptional(),
    scheduledRenewalOffer: z
      .string()
      .meta({
        description:
          'Output only. The offer resource name that the entitlement will renew on at the end date. Takes the form: accounts/{account_id}/offers/{offer_id}.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Renewal settings for renewable Offers.' })

export type GoogleCloudChannelV1alpha1RenewalSettings = z.infer<
  typeof GoogleCloudChannelV1alpha1RenewalSettingsSchema
>

export const GoogleCloudChannelV1alpha1CommitmentSettingsSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'Output only. Commitment end timestamp.', readOnly: true })
      .exactOptional(),
    renewalSettings: GoogleCloudChannelV1alpha1RenewalSettingsSchema.meta({
      description: 'Optional. Renewal settings applicable for a commitment-based Offer.',
    }).exactOptional(),
    startTime: z
      .string()
      .meta({ description: 'Output only. Commitment start timestamp.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'Commitment settings for commitment-based offers.' })

export type GoogleCloudChannelV1alpha1CommitmentSettings = z.infer<
  typeof GoogleCloudChannelV1alpha1CommitmentSettingsSchema
>

export const GoogleCloudChannelV1alpha1CustomerEventSchema = z
  .object({
    customer: z
      .string()
      .meta({
        description:
          'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
      })
      .exactOptional(),
    eventType: z
      .enum(['TYPE_UNSPECIFIED', 'PRIMARY_DOMAIN_CHANGED', 'PRIMARY_DOMAIN_VERIFIED'])
      .meta({ description: 'Type of event which happened on the customer.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents Pub/Sub message content describing customer update.' })

export type GoogleCloudChannelV1alpha1CustomerEvent = z.infer<
  typeof GoogleCloudChannelV1alpha1CustomerEventSchema
>

export const GoogleCloudChannelV1alpha1DateRangeSchema = z
  .object({
    invoiceEndDate: GoogleTypeDateSchema.meta({
      description:
        'The latest invoice date (exclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the following month.',
    }).exactOptional(),
    invoiceStartDate: GoogleTypeDateSchema.meta({
      description:
        'The earliest invoice date (inclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the given month.',
    }).exactOptional(),
    usageEndDateTime: GoogleTypeDateTimeSchema.meta({
      description:
        'The latest usage date time (exclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage end date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
    }).exactOptional(),
    usageStartDateTime: GoogleTypeDateTimeSchema.meta({
      description:
        'The earliest usage date time (inclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage start date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
    }).exactOptional(),
  })
  .meta({ description: 'A representation of usage or invoice date ranges.' })

export type GoogleCloudChannelV1alpha1DateRange = z.infer<
  typeof GoogleCloudChannelV1alpha1DateRangeSchema
>

export const GoogleCloudChannelV1alpha1ValueSchema = z
  .object({
    boolValue: z.boolean().meta({ description: 'Represents a boolean value.' }).exactOptional(),
    doubleValue: z.number().meta({ description: 'Represents a double value.' }).exactOptional(),
    int64Value: z.string().meta({ description: 'Represents an int64 value.' }).exactOptional(),
    protoValue: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({ description: "Represents an 'Any' proto value." })
      .exactOptional(),
    stringValue: z.string().meta({ description: 'Represents a string value.' }).exactOptional(),
  })
  .meta({ description: 'Data type and value of a parameter.' })

export type GoogleCloudChannelV1alpha1Value = z.infer<typeof GoogleCloudChannelV1alpha1ValueSchema>

export const GoogleCloudChannelV1alpha1ParameterSchema = z
  .object({
    editable: z
      .boolean()
      .meta({
        description:
          'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
        readOnly: true,
      })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the parameter.' }).exactOptional(),
    value: GoogleCloudChannelV1alpha1ValueSchema.meta({
      description: 'Value of the parameter.',
    }).exactOptional(),
  })
  .meta({ description: 'Definition for extended entitlement parameters.' })

export type GoogleCloudChannelV1alpha1Parameter = z.infer<
  typeof GoogleCloudChannelV1alpha1ParameterSchema
>

export const GoogleCloudChannelV1alpha1ProvisionedServiceSchema = z
  .object({
    productId: z
      .string()
      .meta({
        description:
          'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      })
      .exactOptional(),
    provisioningId: z
      .string()
      .meta({
        description:
          'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
        readOnly: true,
      })
      .exactOptional(),
    skuId: z
      .string()
      .meta({
        description:
          'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Service provisioned for an entitlement.' })

export type GoogleCloudChannelV1alpha1ProvisionedService = z.infer<
  typeof GoogleCloudChannelV1alpha1ProvisionedServiceSchema
>

export const GoogleCloudChannelV1alpha1TrialSettingsSchema = z
  .object({
    endTime: z
      .string()
      .meta({
        description:
          'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
      })
      .exactOptional(),
    trial: z
      .boolean()
      .meta({
        description:
          'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Settings for trial offers.' })

export type GoogleCloudChannelV1alpha1TrialSettings = z.infer<
  typeof GoogleCloudChannelV1alpha1TrialSettingsSchema
>

export const GoogleCloudChannelV1alpha1EntitlementSchema = z
  .object({
    assignedUnits: z
      .int32()
      .meta({
        description:
          'The current number of users that are assigned a license for the product defined in provisioned_service.skuId. Read-only. Deprecated: Use `parameters` instead.',
      })
      .exactOptional(),
    associationInfo: GoogleCloudChannelV1alpha1AssociationInfoSchema.meta({
      description: 'Association information to other entitlements.',
    }).exactOptional(),
    channelPartnerId: z
      .string()
      .meta({
        description:
          "Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is generally used in 2-tier ordering, where the order is placed by a top-level distributor on behalf of their channel partner or reseller. Required for distributors. Deprecated: `channel_partner_id` has been moved to the Customer.",
      })
      .exactOptional(),
    commitmentSettings: GoogleCloudChannelV1alpha1CommitmentSettingsSchema.meta({
      description:
        'Commitment settings for a commitment-based Offer. Required for commitment based offers.',
    }).exactOptional(),
    createTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the entitlement is created.',
        readOnly: true,
      })
      .exactOptional(),
    maxUnits: z
      .int32()
      .meta({
        description:
          'Maximum number of units for a non commitment-based Offer, such as Flexible, Trial or Free entitlements. For commitment-based entitlements, this is a read-only field, which only the internal support team can update. Deprecated: Use `parameters` instead.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
        readOnly: true,
      })
      .exactOptional(),
    numUnits: z
      .int32()
      .meta({
        description:
          'Number of units for a commitment-based Offer. For example, for seat-based Offers, this would be the number of seats; for license-based Offers, this would be the number of licenses. Required for creating commitment-based Offers. Deprecated: Use `parameters` instead.',
      })
      .exactOptional(),
    offer: z
      .string()
      .meta({
        description:
          'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
      })
      .exactOptional(),
    parameters: z
      .array(GoogleCloudChannelV1alpha1ParameterSchema)
      .meta({
        description:
          'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
      })
      .exactOptional(),
    provisionedService: GoogleCloudChannelV1alpha1ProvisionedServiceSchema.meta({
      description: 'Output only. Service provisioning details for the entitlement.',
      readOnly: true,
    }).exactOptional(),
    provisioningState: z
      .enum([
        'PROVISIONING_STATE_UNSPECIFIED',
        'ACTIVE',
        'CANCELED',
        'COMPLETE',
        'PENDING',
        'SUSPENDED',
      ])
      .meta({
        description: 'Output only. Current provisioning state of the entitlement.',
        readOnly: true,
      })
      .exactOptional(),
    purchaseOrderId: z
      .string()
      .meta({
        description:
          'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
      })
      .exactOptional(),
    suspensionReasons: z
      .array(
        z.enum([
          'SUSPENSION_REASON_UNSPECIFIED',
          'RESELLER_INITIATED',
          'TRIAL_ENDED',
          'RENEWAL_WITH_TYPE_CANCEL',
          'PENDING_TOS_ACCEPTANCE',
          'OTHER',
        ]),
      )
      .meta({
        description:
          'Output only. Enumerable of all current suspension reasons for an entitlement.',
        readOnly: true,
      })
      .exactOptional(),
    trialSettings: GoogleCloudChannelV1alpha1TrialSettingsSchema.meta({
      description: 'Output only. Settings for trial offers.',
      readOnly: true,
    }).exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. The time at which the entitlement is updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description: "An entitlement is a representation of a customer's ability to use a service.",
  })

export type GoogleCloudChannelV1alpha1Entitlement = z.infer<
  typeof GoogleCloudChannelV1alpha1EntitlementSchema
>

export const GoogleCloudChannelV1alpha1EntitlementEventSchema = z
  .object({
    entitlement: z
      .string()
      .meta({
        description:
          'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      })
      .exactOptional(),
    eventType: z
      .enum([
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
      ])
      .meta({ description: 'Type of event which happened on the entitlement.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents Pub/Sub message content describing entitlement update.' })

export type GoogleCloudChannelV1alpha1EntitlementEvent = z.infer<
  typeof GoogleCloudChannelV1alpha1EntitlementEventSchema
>

export const GoogleCloudChannelV1alpha1OperationMetadataSchema = z
  .object({
    operationType: z
      .enum([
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
      ])
      .meta({ description: 'The RPC that initiated this Long Running Operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Provides contextual information about a google.longrunning.Operation.' })

export type GoogleCloudChannelV1alpha1OperationMetadata = z.infer<
  typeof GoogleCloudChannelV1alpha1OperationMetadataSchema
>

export const GoogleCloudChannelV1alpha1ReportSchema = z
  .object({
    columns: z
      .array(GoogleCloudChannelV1alpha1ColumnSchema)
      .meta({
        description:
          'The list of columns included in the report. This defines the schema of the report results.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'A description of other aspects of the report, such as the products it supports.',
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ description: 'A human-readable name for this report.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
  })

export type GoogleCloudChannelV1alpha1Report = z.infer<
  typeof GoogleCloudChannelV1alpha1ReportSchema
>

export const GoogleCloudChannelV1alpha1ReportStatusSchema = z
  .object({
    endTime: z
      .string()
      .meta({ description: "The report generation's completion time." })
      .exactOptional(),
    startTime: z
      .string()
      .meta({ description: "The report generation's start time." })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'STARTED', 'WRITING', 'AVAILABLE', 'FAILED'])
      .meta({ description: 'The current state of the report generation process.' })
      .exactOptional(),
  })
  .meta({ description: 'Status of a report generation process.' })

export type GoogleCloudChannelV1alpha1ReportStatus = z.infer<
  typeof GoogleCloudChannelV1alpha1ReportStatusSchema
>

export const GoogleCloudChannelV1alpha1ReportJobSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
      })
      .exactOptional(),
    reportStatus: GoogleCloudChannelV1alpha1ReportStatusSchema.meta({
      description: 'The current status of report generation.',
    }).exactOptional(),
  })
  .meta({
    description:
      'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
  })

export type GoogleCloudChannelV1alpha1ReportJob = z.infer<
  typeof GoogleCloudChannelV1alpha1ReportJobSchema
>

export const GoogleCloudChannelV1alpha1ReportResultsMetadataSchema = z
  .object({
    dateRange: GoogleCloudChannelV1alpha1DateRangeSchema.meta({
      description: 'The date range of reported usage.',
    }).exactOptional(),
    precedingDateRange: GoogleCloudChannelV1alpha1DateRangeSchema.meta({
      description:
        'The usage dates immediately preceding `date_range` with the same duration. Use this to calculate trending usage and costs. This is only populated if you request trending data. For example, if `date_range` is July 1-15, `preceding_date_range` will be June 16-30.',
    }).exactOptional(),
    report: GoogleCloudChannelV1alpha1ReportSchema.meta({
      description: 'Details of the completed report.',
    }).exactOptional(),
    rowCount: z
      .string()
      .meta({ description: 'The total number of rows of data in the final report.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
  })

export type GoogleCloudChannelV1alpha1ReportResultsMetadata = z.infer<
  typeof GoogleCloudChannelV1alpha1ReportResultsMetadataSchema
>

export const GoogleCloudChannelV1alpha1RunReportJobResponseSchema = z
  .object({
    reportJob: GoogleCloudChannelV1alpha1ReportJobSchema.meta({
      description:
        "Pass `report_job.name` to FetchReportResultsRequest.report_job to retrieve the report's results.",
    }).exactOptional(),
    reportMetadata: GoogleCloudChannelV1alpha1ReportResultsMetadataSchema.meta({
      description:
        "The metadata for the report's results (display name, columns, row count, and date range). If you view this before the operation finishes, you may see incomplete data.",
    }).exactOptional(),
  })
  .meta({ description: 'Response message for CloudChannelReportsService.RunReportJob.' })

export type GoogleCloudChannelV1alpha1RunReportJobResponse = z.infer<
  typeof GoogleCloudChannelV1alpha1RunReportJobResponseSchema
>

export const GoogleCloudChannelV1alpha1SubscriberEventSchema = z
  .object({
    channelPartnerEvent: GoogleCloudChannelV1alpha1ChannelPartnerEventSchema.meta({
      description: 'Channel Partner event sent as part of Pub/Sub event to partners.',
    }).exactOptional(),
    customerEvent: GoogleCloudChannelV1alpha1CustomerEventSchema.meta({
      description: 'Customer event sent as part of Pub/Sub event to partners.',
    }).exactOptional(),
    entitlementEvent: GoogleCloudChannelV1alpha1EntitlementEventSchema.meta({
      description: 'Entitlement event sent as part of Pub/Sub event to partners.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Represents information which resellers will get as part of notification from Pub/Sub.',
  })

export type GoogleCloudChannelV1alpha1SubscriberEvent = z.infer<
  typeof GoogleCloudChannelV1alpha1SubscriberEventSchema
>

export const GoogleCloudChannelV1alpha1TransferEntitlementsResponseSchema = z
  .object({
    entitlements: z
      .array(GoogleCloudChannelV1alpha1EntitlementSchema)
      .meta({ description: 'The transferred entitlements.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
  })

export type GoogleCloudChannelV1alpha1TransferEntitlementsResponse = z.infer<
  typeof GoogleCloudChannelV1alpha1TransferEntitlementsResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type GoogleLongrunningCancelOperationRequest = z.infer<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })

export type GoogleRpcStatus = z.infer<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: GoogleRpcStatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })

export type GoogleLongrunningOperation = z.infer<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(GoogleLongrunningOperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = z.infer<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type GoogleProtobufEmpty = z.infer<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    account: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListProductsResponseSchema,
})

export const getV1AccountListSubscribersHandler = defineHandler({
  param: z.object({ account: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListSubscribersResponseSchema,
})

export const postV1AccountRegisterHandler = defineHandler({
  param: z.object({ account: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1RegisterSubscriberRequestSchema,
  response: GoogleCloudChannelV1RegisterSubscriberResponseSchema,
})

export const postV1AccountUnregisterHandler = defineHandler({
  param: z.object({ account: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1UnregisterSubscriberRequestSchema,
  response: GoogleCloudChannelV1UnregisterSubscriberResponseSchema,
})

export const getV1CustomerListPurchasableOffersHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'changeOfferPurchase.entitlement': z.string().exactOptional(),
    'changeOfferPurchase.newSku': z.string().exactOptional(),
    'createEntitlementPurchase.sku': z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListPurchasableOffersResponseSchema,
})

export const getV1CustomerListPurchasableSkusHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    'changeOfferPurchase.changeType': z
      .enum(['CHANGE_TYPE_UNSPECIFIED', 'UPGRADE', 'DOWNGRADE'])
      .exactOptional(),
    'changeOfferPurchase.entitlement': z.string().exactOptional(),
    'createEntitlementPurchase.product': z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListPurchasableSkusResponseSchema,
})

export const postV1CustomerProvisionCloudIdentityHandler = defineHandler({
  param: z.object({ customer: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1EntitlementLookupOfferHandler = defineHandler({
  param: z.object({ entitlement: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1OfferSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.enum(['UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleLongrunningListOperationsResponseSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: GoogleProtobufEmptySchema,
})

export const patchV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1CustomerRepricingConfigSchema,
  response: GoogleCloudChannelV1CustomerRepricingConfigSchema,
})

export const postV1NameActivateHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1ActivateEntitlementRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleLongrunningCancelOperationRequestSchema,
  response: GoogleProtobufEmptySchema,
})

export const postV1NameChangeOfferHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1ChangeOfferRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameChangeParametersHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1ChangeParametersRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameChangeRenewalSettingsHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameRunHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1RunReportJobRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameStartPaidServiceHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1StartPaidServiceRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1NameSuspendHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1SuspendEntitlementRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentChannelPartnerLinksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    view: z.enum(['UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
  }),
  response: GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema,
})

export const postV1ParentChannelPartnerLinksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1ChannelPartnerLinkSchema,
  response: GoogleCloudChannelV1ChannelPartnerLinkSchema,
})

export const getV1ParentChannelPartnerRepricingConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema,
})

export const postV1ParentChannelPartnerRepricingConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema,
  response: GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema,
})

export const getV1ParentCustomerRepricingConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema,
})

export const postV1ParentCustomerRepricingConfigsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1CustomerRepricingConfigSchema,
  response: GoogleCloudChannelV1CustomerRepricingConfigSchema,
})

export const getV1ParentCustomersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListCustomersResponseSchema,
})

export const postV1ParentCustomersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1CustomerSchema,
  response: GoogleCloudChannelV1CustomerSchema,
})

export const postV1ParentCustomersImportHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1ImportCustomerRequestSchema,
  response: GoogleCloudChannelV1CustomerSchema,
})

export const getV1ParentEntitlementsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListEntitlementsResponseSchema,
})

export const postV1ParentEntitlementsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1CreateEntitlementRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const getV1ParentOffersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
    showFutureOffers: z.stringbool().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListOffersResponseSchema,
})

export const getV1ParentReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListReportsResponseSchema,
})

export const getV1ParentSkusHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    account: z.string().exactOptional(),
    languageCode: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListSkusResponseSchema,
})

export const postV1ParentCheckCloudIdentityAccountsExistHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema,
  response: GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema,
})

export const getV1ParentListEntitlementChangesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: GoogleCloudChannelV1ListEntitlementChangesResponseSchema,
})

export const postV1ParentListTransferableOffersHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1ListTransferableOffersRequestSchema,
  response: GoogleCloudChannelV1ListTransferableOffersResponseSchema,
})

export const postV1ParentListTransferableSkusHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1ListTransferableSkusRequestSchema,
  response: GoogleCloudChannelV1ListTransferableSkusResponseSchema,
})

export const postV1ParentTransferEntitlementsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1TransferEntitlementsRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ParentTransferEntitlementsToGoogleHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema,
  response: GoogleLongrunningOperationSchema,
})

export const postV1ReportJobFetchReportResultsHandler = defineHandler({
  param: z.object({ reportJob: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: GoogleCloudChannelV1FetchReportResultsRequestSchema,
  response: GoogleCloudChannelV1FetchReportResultsResponseSchema,
})
