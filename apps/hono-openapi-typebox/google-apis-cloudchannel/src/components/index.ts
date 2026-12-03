import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleCloudChannelV1ActivateEntitlementRequestSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ActivateEntitlementRequest',
    description: 'Request message for CloudChannelService.ActivateEntitlement.',
  },
)

export type GoogleCloudChannelV1ActivateEntitlementRequest = Static<
  typeof GoogleCloudChannelV1ActivateEntitlementRequestSchema
>

export const GoogleCloudChannelV1AdminUserSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: 'Primary email of the admin user.' })),
    familyName: Type.Optional(Type.String({ description: 'Family name of the admin user.' })),
    givenName: Type.Optional(Type.String({ description: 'Given name of the admin user.' })),
  },
  {
    ref: 'GoogleCloudChannelV1AdminUser',
    description: 'Information needed to create an Admin User for Google Workspace.',
  },
)

export type GoogleCloudChannelV1AdminUser = Static<typeof GoogleCloudChannelV1AdminUserSchema>

export const GoogleCloudChannelV1AssociationInfoSchema = Type.Object(
  {
    baseEntitlement: Type.Optional(
      Type.String({
        description: 'The name of the base entitlement, for which this entitlement is an add-on.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1AssociationInfo',
    description: 'Association links that an entitlement has to other entitlements.',
  },
)

export type GoogleCloudChannelV1AssociationInfo = Static<
  typeof GoogleCloudChannelV1AssociationInfoSchema
>

export const GoogleCloudChannelV1CancelEntitlementRequestSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1CancelEntitlementRequest',
    description: 'Request message for CloudChannelService.CancelEntitlement.',
  },
)

export type GoogleCloudChannelV1CancelEntitlementRequest = Static<
  typeof GoogleCloudChannelV1CancelEntitlementRequestSchema
>

export const GoogleCloudChannelV1ValueSchema = Type.Object(
  {
    boolValue: Type.Optional(Type.Boolean({ description: 'Represents a boolean value.' })),
    doubleValue: Type.Optional(Type.Number({ description: 'Represents a double value.' })),
    int64Value: Type.Optional(Type.String({ description: 'Represents an int64 value.' })),
    protoValue: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: "Represents an 'Any' proto value." },
      ),
    ),
    stringValue: Type.Optional(Type.String({ description: 'Represents a string value.' })),
  },
  { ref: 'GoogleCloudChannelV1Value', description: 'Data type and value of a parameter.' },
)

export type GoogleCloudChannelV1Value = Static<typeof GoogleCloudChannelV1ValueSchema>

export const GoogleCloudChannelV1ParameterSchema = Type.Object(
  {
    editable: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the parameter.' })),
    value: Type.Optional(GoogleCloudChannelV1ValueSchema),
  },
  {
    ref: 'GoogleCloudChannelV1Parameter',
    description: 'Definition for extended entitlement parameters.',
  },
)

export type GoogleCloudChannelV1Parameter = Static<typeof GoogleCloudChannelV1ParameterSchema>

export const GoogleCloudChannelV1ChangeOfferRequestSchema = Type.Object(
  {
    offer: Type.Optional(
      Type.String({
        description: 'Required. New Offer. Format: accounts/{account_id}/offers/{offer_id}.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(GoogleCloudChannelV1ParameterSchema, {
        description:
          'Optional. Parameters needed to purchase the Offer. To view the available Parameters refer to the Offer.parameter_definitions from the desired offer.',
      }),
    ),
    purchaseOrderId: Type.Optional(
      Type.String({ description: 'Optional. Purchase order id provided by the reseller.' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ChangeOfferRequest',
    description: 'Request message for CloudChannelService.ChangeOffer.',
  },
)

export type GoogleCloudChannelV1ChangeOfferRequest = Static<
  typeof GoogleCloudChannelV1ChangeOfferRequestSchema
>

export const GoogleCloudChannelV1ChangeParametersRequestSchema = Type.Object(
  {
    parameters: Type.Optional(
      Type.Array(GoogleCloudChannelV1ParameterSchema, {
        description:
          'Required. Entitlement parameters to update. You can only change editable parameters. To view the available Parameters for a request, refer to the Offer.parameter_definitions from the desired offer.',
      }),
    ),
    purchaseOrderId: Type.Optional(
      Type.String({ description: 'Optional. Purchase order ID provided by the reseller.' }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ChangeParametersRequest',
    description: 'Request message for CloudChannelService.ChangeParametersRequest.',
  },
)

export type GoogleCloudChannelV1ChangeParametersRequest = Static<
  typeof GoogleCloudChannelV1ChangeParametersRequestSchema
>

export const GoogleCloudChannelV1PeriodSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.Integer({ description: 'Total duration of Period Type defined.' }),
    ),
    periodType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERIOD_TYPE_UNSPECIFIED'),
          Type.Literal('DAY'),
          Type.Literal('MONTH'),
          Type.Literal('YEAR'),
        ],
        { description: 'Period Type.' },
      ),
    ),
  },
  { ref: 'GoogleCloudChannelV1Period', description: 'Represents period in days/months/years.' },
)

export type GoogleCloudChannelV1Period = Static<typeof GoogleCloudChannelV1PeriodSchema>

export const GoogleCloudChannelV1RenewalSettingsSchema = Type.Object(
  {
    enableRenewal: Type.Optional(
      Type.Boolean({ description: 'If false, the plan will be completed at the end date.' }),
    ),
    paymentCycle: Type.Optional(GoogleCloudChannelV1PeriodSchema),
    paymentPlan: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAYMENT_PLAN_UNSPECIFIED'),
          Type.Literal('COMMITMENT'),
          Type.Literal('FLEXIBLE'),
          Type.Literal('FREE'),
          Type.Literal('TRIAL'),
          Type.Literal('OFFLINE'),
        ],
        { description: 'Describes how a reseller will be billed.' },
      ),
    ),
    resizeUnitCount: Type.Optional(
      Type.Boolean({
        description:
          'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1RenewalSettings',
    description: 'Renewal settings for renewable Offers.',
  },
)

export type GoogleCloudChannelV1RenewalSettings = Static<
  typeof GoogleCloudChannelV1RenewalSettingsSchema
>

export const GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema = Type.Object(
  {
    renewalSettings: Type.Optional(GoogleCloudChannelV1RenewalSettingsSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ChangeRenewalSettingsRequest',
    description: 'Request message for CloudChannelService.ChangeRenewalSettings.',
  },
)

export type GoogleCloudChannelV1ChangeRenewalSettingsRequest = Static<
  typeof GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema
>

export const GoogleCloudChannelV1EduDataSchema = Type.Object(
  {
    instituteSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSTITUTE_SIZE_UNSPECIFIED'),
          Type.Literal('SIZE_1_100'),
          Type.Literal('SIZE_101_500'),
          Type.Literal('SIZE_501_1000'),
          Type.Literal('SIZE_1001_2000'),
          Type.Literal('SIZE_2001_5000'),
          Type.Literal('SIZE_5001_10000'),
          Type.Literal('SIZE_10001_OR_MORE'),
        ],
        { description: 'Size of the institute.' },
      ),
    ),
    instituteType: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSTITUTE_TYPE_UNSPECIFIED'),
          Type.Literal('K12'),
          Type.Literal('UNIVERSITY'),
        ],
        { description: 'Designated institute type of customer.' },
      ),
    ),
    website: Type.Optional(
      Type.String({ description: "Web address for the edu customer's institution." }),
    ),
  },
  { ref: 'GoogleCloudChannelV1EduData', description: 'Required Edu Attributes' },
)

export type GoogleCloudChannelV1EduData = Static<typeof GoogleCloudChannelV1EduDataSchema>

export const GoogleCloudChannelV1CloudIdentityInfoSchema = Type.Object(
  {
    adminConsoleUri: Type.Optional(
      Type.String({
        description: "Output only. URI of Customer's Admin console dashboard.",
        readOnly: true,
      }),
    ),
    alternateEmail: Type.Optional(Type.String({ description: 'The alternate email.' })),
    customerType: Type.Optional(
      Type.Union(
        [Type.Literal('CUSTOMER_TYPE_UNSPECIFIED'), Type.Literal('DOMAIN'), Type.Literal('TEAM')],
        { description: 'CustomerType indicates verification type needed for using services.' },
      ),
    ),
    eduData: Type.Optional(GoogleCloudChannelV1EduDataSchema),
    isDomainVerified: Type.Optional(
      Type.Boolean({
        description:
          "Output only. Whether the domain is verified. This field is not returned for a Customer's cloud_identity_info resource. Partners can use the domains.get() method of the Workspace SDK's Directory API, or listen to the PRIMARY_DOMAIN_VERIFIED Pub/Sub event in to track domain verification of their resolve Workspace customers.",
        readOnly: true,
      }),
    ),
    languageCode: Type.Optional(Type.String({ description: 'Language code.' })),
    phoneNumber: Type.Optional(
      Type.String({ description: 'Phone number associated with the Cloud Identity.' }),
    ),
    primaryDomain: Type.Optional(
      Type.String({ description: 'Output only. The primary domain name.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1CloudIdentityInfo',
    description: 'Cloud Identity information for the Cloud Channel Customer.',
  },
)

export type GoogleCloudChannelV1CloudIdentityInfo = Static<
  typeof GoogleCloudChannelV1CloudIdentityInfoSchema
>

export const GoogleCloudChannelV1ChannelPartnerLinkSchema = Type.Object(
  {
    channelPartnerCloudIdentityInfo: Type.Optional(GoogleCloudChannelV1CloudIdentityInfoSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of when the channel partner link is created.',
        readOnly: true,
      }),
    ),
    inviteLinkUri: Type.Optional(
      Type.String({
        description: 'Output only. URI of the web page where partner accepts the link invitation.',
        readOnly: true,
      }),
    ),
    linkState: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHANNEL_PARTNER_LINK_STATE_UNSPECIFIED'),
          Type.Literal('INVITED'),
          Type.Literal('ACTIVE'),
          Type.Literal('REVOKED'),
          Type.Literal('SUSPENDED'),
        ],
        { description: 'Required. State of the channel partner link.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name for the channel partner link, in the format accounts/{account_id}/channelPartnerLinks/{id}.',
        readOnly: true,
      }),
    ),
    publicId: Type.Optional(
      Type.String({
        description:
          'Output only. Public identifier that a customer must use to generate a transfer token to move to this distributor-reseller combination.',
        readOnly: true,
      }),
    ),
    resellerCloudIdentityId: Type.Optional(
      Type.String({ description: 'Required. Cloud Identity ID of the linked reseller.' }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Timestamp of when the channel partner link is updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ChannelPartnerLink',
    description:
      'Entity representing a link between distributors and their indirect resellers in an n-tier resale channel.',
  },
)

export type GoogleCloudChannelV1ChannelPartnerLink = Static<
  typeof GoogleCloudChannelV1ChannelPartnerLinkSchema
>

export const GoogleTypeDecimalSchema = Type.Object(
  {
    value: Type.Optional(
      Type.String({
        description:
          "The decimal value, as a string. The string representation consists of an optional sign, `+` (`U+002B`) or `-` (`U+002D`), followed by a sequence of zero or more decimal digits (\"the integer\"), optionally followed by a fraction, optionally followed by an exponent. An empty string **should** be interpreted as `0`. The fraction consists of a decimal point followed by zero or more decimal digits. The string must contain at least one digit in either the integer or the fraction. The number formed by the sign, the integer and the fraction is referred to as the significand. The exponent consists of the character `e` (`U+0065`) or `E` (`U+0045`) followed by one or more decimal digits. Services **should** normalize decimal values before storing them by: - Removing an explicitly-provided `+` sign (`+2.5` -> `2.5`). - Replacing a zero-length integer value with `0` (`.5` -> `0.5`). - Coercing the exponent character to upper-case, with explicit sign (`2.5e8` -> `2.5E+8`). - Removing an explicitly-provided zero exponent (`2.5E0` -> `2.5`). Services **may** perform additional normalization based on its own needs and the internal decimal implementation selected, such as shifting the decimal point and exponent value together (example: `2.5E-1` <-> `0.25`). Additionally, services **may** preserve trailing zeroes in the fraction to indicate increased precision, but are not required to do so. Note that only the `.` character is supported to divide the integer and the fraction; `,` **should not** be supported regardless of locale. Additionally, thousand separators **should not** be supported. If a service does support them, values **must** be normalized. The ENBF grammar is: DecimalString = '' | [Sign] Significand [Exponent]; Sign = '+' | '-'; Significand = Digits '.' | [Digits] '.' Digits; Exponent = ('e' | 'E') [Sign] Digits; Digits = { '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' }; Services **should** clearly document the range of supported values, the maximum supported precision (total number of digits), and, if applicable, the scale (number of digits after the decimal point), as well as how it behaves when receiving out-of-bounds values. Services **may** choose to accept values passed as input even when the value has a higher precision or scale than the service supports, and **should** round the value to fit the supported scale. Alternatively, the service **may** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if precision would be lost. Services **should** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if the service receives a value outside of the supported range.",
      }),
    ),
  },
  {
    ref: 'GoogleTypeDecimal',
    description:
      "A representation of a decimal value, such as 2.5. Clients may convert values into language-native decimal formats, such as Java's BigDecimal or Python's decimal.Decimal. [BigDecimal]: https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/math/BigDecimal.html [decimal.Decimal]: https://docs.python.org/3/library/decimal.html",
  },
)

export type GoogleTypeDecimal = Static<typeof GoogleTypeDecimalSchema>

export const GoogleCloudChannelV1PercentageAdjustmentSchema = Type.Object(
  { percentage: Type.Optional(GoogleTypeDecimalSchema) },
  {
    ref: 'GoogleCloudChannelV1PercentageAdjustment',
    description: 'An adjustment that applies a flat markup or markdown to an entire bill.',
  },
)

export type GoogleCloudChannelV1PercentageAdjustment = Static<
  typeof GoogleCloudChannelV1PercentageAdjustmentSchema
>

export const GoogleCloudChannelV1RepricingAdjustmentSchema = Type.Object(
  { percentageAdjustment: Type.Optional(GoogleCloudChannelV1PercentageAdjustmentSchema) },
  {
    ref: 'GoogleCloudChannelV1RepricingAdjustment',
    description: 'A type that represents the various adjustments you can apply to a bill.',
  },
)

export type GoogleCloudChannelV1RepricingAdjustment = Static<
  typeof GoogleCloudChannelV1RepricingAdjustmentSchema
>

export const GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudChannelV1RepricingConfigChannelPartnerGranularity',
    description:
      'Applies the repricing configuration at the channel partner level. The channel partner value is derived from the resource name. Takes an empty json object.',
  },
)

export type GoogleCloudChannelV1RepricingConfigChannelPartnerGranularity = Static<
  typeof GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema
>

export const GoogleCloudChannelV1SkuGroupConditionSchema = Type.Object(
  {
    skuGroup: Type.Optional(
      Type.String({
        description:
          'Specifies a SKU group (https://cloud.google.com/skus/sku-groups). Resource name of SKU group. Format: accounts/{account}/skuGroups/{sku_group}. Example: "accounts/C01234/skuGroups/3d50fd57-3157-4577-a5a9-a219b8490041".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1SkuGroupCondition',
    description:
      'A condition that applies the override if a line item SKU is found in the SKU group.',
  },
)

export type GoogleCloudChannelV1SkuGroupCondition = Static<
  typeof GoogleCloudChannelV1SkuGroupConditionSchema
>

export const GoogleCloudChannelV1RepricingConditionSchema = Type.Object(
  { skuGroupCondition: Type.Optional(GoogleCloudChannelV1SkuGroupConditionSchema) },
  {
    ref: 'GoogleCloudChannelV1RepricingCondition',
    description:
      'Represents the various repricing conditions you can use for a conditional override.',
  },
)

export type GoogleCloudChannelV1RepricingCondition = Static<
  typeof GoogleCloudChannelV1RepricingConditionSchema
>

export const GoogleCloudChannelV1ConditionalOverrideSchema = Type.Object(
  {
    adjustment: Type.Optional(GoogleCloudChannelV1RepricingAdjustmentSchema),
    rebillingBasis: Type.Optional(
      Type.Union(
        [
          Type.Literal('REBILLING_BASIS_UNSPECIFIED'),
          Type.Literal('COST_AT_LIST'),
          Type.Literal('DIRECT_CUSTOMER_COST'),
        ],
        {
          description:
            'Required. The RebillingBasis to use for the applied override. Shows the relative cost based on your repricing costs.',
        },
      ),
    ),
    repricingCondition: Type.Optional(GoogleCloudChannelV1RepricingConditionSchema),
  },
  {
    ref: 'GoogleCloudChannelV1ConditionalOverride',
    description: 'Specifies the override to conditionally apply.',
  },
)

export type GoogleCloudChannelV1ConditionalOverride = Static<
  typeof GoogleCloudChannelV1ConditionalOverrideSchema
>

export const GoogleTypeDateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDate',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type GoogleTypeDate = Static<typeof GoogleTypeDateSchema>

export const GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema = Type.Object(
  {
    entitlement: Type.Optional(
      Type.String({
        description:
          'Resource name of the entitlement. Format: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1RepricingConfigEntitlementGranularity',
    description: 'Applies the repricing configuration at the entitlement level.',
  },
)

export type GoogleCloudChannelV1RepricingConfigEntitlementGranularity = Static<
  typeof GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema
>

export const GoogleCloudChannelV1RepricingConfigSchema = Type.Object(
  {
    adjustment: Type.Optional(GoogleCloudChannelV1RepricingAdjustmentSchema),
    channelPartnerGranularity: Type.Optional(
      GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema,
    ),
    conditionalOverrides: Type.Optional(
      Type.Array(GoogleCloudChannelV1ConditionalOverrideSchema, {
        description:
          "The conditional overrides to apply for this configuration. If you list multiple overrides, only the first valid override is used. If you don't list any overrides, the API uses the normal adjustment and rebilling basis.",
      }),
    ),
    effectiveInvoiceMonth: Type.Optional(GoogleTypeDateSchema),
    entitlementGranularity: Type.Optional(
      GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema,
    ),
    rebillingBasis: Type.Optional(
      Type.Union(
        [
          Type.Literal('REBILLING_BASIS_UNSPECIFIED'),
          Type.Literal('COST_AT_LIST'),
          Type.Literal('DIRECT_CUSTOMER_COST'),
        ],
        {
          description:
            'Required. The RebillingBasis to use for this bill. Specifies the relative cost based on repricing costs you will apply.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1RepricingConfig',
    description: 'Configuration for repricing a Google bill over a period of time.',
  },
)

export type GoogleCloudChannelV1RepricingConfig = Static<
  typeof GoogleCloudChannelV1RepricingConfigSchema
>

export const GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the ChannelPartnerRepricingConfig. Format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}/channelPartnerRepricingConfigs/{id}.',
        readOnly: true,
      }),
    ),
    repricingConfig: Type.Optional(GoogleCloudChannelV1RepricingConfigSchema),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ChannelPartnerRepricingConfig',
    description:
      'Configuration for how a distributor will rebill a channel partner (also known as a distributor-authorized reseller).',
  },
)

export type GoogleCloudChannelV1ChannelPartnerRepricingConfig = Static<
  typeof GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema
>

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.String({
        description: 'Required. Domain to fetch for Cloud Identity account customer.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequest',
    description: 'Request message for CloudChannelService.CheckCloudIdentityAccountsExist.',
  },
)

export type GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequest = Static<
  typeof GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema
>

export const GoogleCloudChannelV1CloudIdentityCustomerAccountSchema = Type.Object(
  {
    customerCloudIdentityId: Type.Optional(
      Type.String({ description: 'If existing = true, the Cloud Identity ID of the customer.' }),
    ),
    customerName: Type.Optional(
      Type.String({
        description:
          'If owned = true, the name of the customer that owns the Cloud Identity account. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
      }),
    ),
    existing: Type.Optional(
      Type.Boolean({
        description: 'Returns true if a Cloud Identity account exists for a specific domain.',
      }),
    ),
    owned: Type.Optional(
      Type.Boolean({
        description:
          'Returns true if the Cloud Identity account is associated with a customer of the Channel Services partner.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1CloudIdentityCustomerAccount',
    description:
      'Entity representing a Cloud Identity account that may be associated with a Channel Services API partner.',
  },
)

export type GoogleCloudChannelV1CloudIdentityCustomerAccount = Static<
  typeof GoogleCloudChannelV1CloudIdentityCustomerAccountSchema
>

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema = Type.Object(
  {
    cloudIdentityAccounts: Type.Optional(
      Type.Array(GoogleCloudChannelV1CloudIdentityCustomerAccountSchema, {
        description: 'The Cloud Identity accounts associated with the domain.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponse',
    description: 'Response message for CloudChannelService.CheckCloudIdentityAccountsExist.',
  },
)

export type GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponse = Static<
  typeof GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema
>

export const GoogleCloudChannelV1ColumnSchema = Type.Object(
  {
    columnId: Type.Optional(
      Type.String({
        description:
          'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
      }),
    ),
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('STRING'),
          Type.Literal('INT'),
          Type.Literal('DECIMAL'),
          Type.Literal('MONEY'),
          Type.Literal('DATE'),
          Type.Literal('DATE_TIME'),
        ],
        { description: 'The type of the values for this column.' },
      ),
    ),
    displayName: Type.Optional(Type.String({ description: "The column's display name." })),
  },
  {
    ref: 'GoogleCloudChannelV1Column',
    description:
      'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
  },
)

export type GoogleCloudChannelV1Column = Static<typeof GoogleCloudChannelV1ColumnSchema>

export const GoogleCloudChannelV1CommitmentSettingsSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'Output only. Commitment end timestamp.', readOnly: true }),
    ),
    renewalSettings: Type.Optional(GoogleCloudChannelV1RenewalSettingsSchema),
    startTime: Type.Optional(
      Type.String({ description: 'Output only. Commitment start timestamp.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1CommitmentSettings',
    description: 'Commitment settings for commitment-based offers.',
  },
)

export type GoogleCloudChannelV1CommitmentSettings = Static<
  typeof GoogleCloudChannelV1CommitmentSettingsSchema
>

export const GoogleCloudChannelV1CustomerConstraintsSchema = Type.Object(
  {
    allowedCustomerTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('CUSTOMER_TYPE_UNSPECIFIED'),
          Type.Literal('DOMAIN'),
          Type.Literal('TEAM'),
        ]),
        { description: 'Allowed Customer Type.' },
      ),
    ),
    allowedRegions: Type.Optional(
      Type.Array(Type.String(), { description: 'Allowed geographical regions of the customer.' }),
    ),
    promotionalOrderTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('PROMOTIONAL_TYPE_UNSPECIFIED'),
          Type.Literal('NEW_UPGRADE'),
          Type.Literal('TRANSFER'),
          Type.Literal('PROMOTION_SWITCH'),
        ]),
        { description: 'Allowed Promotional Order Type. Present for Promotional offers.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1CustomerConstraints',
    description: 'Represents constraints required to purchase the Offer for a customer.',
  },
)

export type GoogleCloudChannelV1CustomerConstraints = Static<
  typeof GoogleCloudChannelV1CustomerConstraintsSchema
>

export const GoogleCloudChannelV1ConstraintsSchema = Type.Object(
  { customerConstraints: Type.Optional(GoogleCloudChannelV1CustomerConstraintsSchema) },
  {
    ref: 'GoogleCloudChannelV1Constraints',
    description: 'Represents the constraints for buying the Offer.',
  },
)

export type GoogleCloudChannelV1Constraints = Static<typeof GoogleCloudChannelV1ConstraintsSchema>

export const GoogleCloudChannelV1ContactInfoSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          "Output only. The customer account contact's display name, formatted as a combination of the customer's first and last name.",
        readOnly: true,
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          "The customer account's contact email. Required for entitlements that create admin.google.com accounts, and serves as the customer's username for those accounts. Use this email to invite Team customers.",
      }),
    ),
    firstName: Type.Optional(
      Type.String({
        description: "The customer account contact's first name. Optional for Team customers.",
      }),
    ),
    lastName: Type.Optional(
      Type.String({
        description: "The customer account contact's last name. Optional for Team customers.",
      }),
    ),
    phone: Type.Optional(
      Type.String({ description: "The customer account's contact phone number." }),
    ),
    title: Type.Optional(
      Type.String({ description: "Optional. The customer account contact's job title." }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ContactInfo',
    description: 'Contact information for a customer account.',
  },
)

export type GoogleCloudChannelV1ContactInfo = Static<typeof GoogleCloudChannelV1ContactInfoSchema>

export const GoogleCloudChannelV1ProvisionedServiceSchema = Type.Object(
  {
    productId: Type.Optional(
      Type.String({
        description:
          'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      }),
    ),
    provisioningId: Type.Optional(
      Type.String({
        description:
          'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
        readOnly: true,
      }),
    ),
    skuId: Type.Optional(
      Type.String({
        description:
          'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ProvisionedService',
    description: 'Service provisioned for an entitlement.',
  },
)

export type GoogleCloudChannelV1ProvisionedService = Static<
  typeof GoogleCloudChannelV1ProvisionedServiceSchema
>

export const GoogleCloudChannelV1TrialSettingsSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
      }),
    ),
    trial: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
      }),
    ),
  },
  { ref: 'GoogleCloudChannelV1TrialSettings', description: 'Settings for trial offers.' },
)

export type GoogleCloudChannelV1TrialSettings = Static<
  typeof GoogleCloudChannelV1TrialSettingsSchema
>

export const GoogleCloudChannelV1EntitlementSchema = Type.Object(
  {
    associationInfo: Type.Optional(GoogleCloudChannelV1AssociationInfoSchema),
    commitmentSettings: Type.Optional(GoogleCloudChannelV1CommitmentSettingsSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the entitlement is created.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
        readOnly: true,
      }),
    ),
    offer: Type.Optional(
      Type.String({
        description:
          'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(GoogleCloudChannelV1ParameterSchema, {
        description:
          'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
      }),
    ),
    provisionedService: Type.Optional(GoogleCloudChannelV1ProvisionedServiceSchema),
    provisioningState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROVISIONING_STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('SUSPENDED'),
        ],
        {
          description: 'Output only. Current provisioning state of the entitlement.',
          readOnly: true,
        },
      ),
    ),
    purchaseOrderId: Type.Optional(
      Type.String({
        description:
          'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
      }),
    ),
    suspensionReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SUSPENSION_REASON_UNSPECIFIED'),
          Type.Literal('RESELLER_INITIATED'),
          Type.Literal('TRIAL_ENDED'),
          Type.Literal('RENEWAL_WITH_TYPE_CANCEL'),
          Type.Literal('PENDING_TOS_ACCEPTANCE'),
          Type.Literal('OTHER'),
        ]),
        {
          description:
            'Output only. Enumerable of all current suspension reasons for an entitlement.',
          readOnly: true,
        },
      ),
    ),
    trialSettings: Type.Optional(GoogleCloudChannelV1TrialSettingsSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the entitlement is updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1Entitlement',
    description: "An entitlement is a representation of a customer's ability to use a service.",
  },
)

export type GoogleCloudChannelV1Entitlement = Static<typeof GoogleCloudChannelV1EntitlementSchema>

export const GoogleCloudChannelV1CreateEntitlementRequestSchema = Type.Object(
  {
    entitlement: Type.Optional(GoogleCloudChannelV1EntitlementSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1CreateEntitlementRequest',
    description: 'Request message for CloudChannelService.CreateEntitlement',
  },
)

export type GoogleCloudChannelV1CreateEntitlementRequest = Static<
  typeof GoogleCloudChannelV1CreateEntitlementRequestSchema
>

export const GoogleTypePostalAddressSchema = Type.Object(
  {
    addressLines: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      }),
    ),
    administrativeArea: Type.Optional(
      Type.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      }),
    ),
    locality: Type.Optional(
      Type.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      }),
    ),
    organization: Type.Optional(
      Type.String({ description: 'Optional. The name of the organization at the address.' }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      }),
    ),
    recipients: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      }),
    ),
    regionCode: Type.Optional(
      Type.String({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      }),
    ),
    revision: Type.Optional(
      Type.Integer({
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      }),
    ),
    sortingCode: Type.Optional(
      Type.String({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      }),
    ),
    sublocality: Type.Optional(
      Type.String({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      }),
    ),
  },
  {
    ref: 'GoogleTypePostalAddress',
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  },
)

export type GoogleTypePostalAddress = Static<typeof GoogleTypePostalAddressSchema>

export const GoogleCloudChannelV1CustomerSchema = Type.Object(
  {
    alternateEmail: Type.Optional(
      Type.String({
        description:
          'Secondary contact email. You need to provide an alternate email to create different domains if a primary contact email already exists. Users will receive a notification with credentials when you create an admin.google.com account. Secondary emails are also recovery email addresses. Alternate emails are optional when you create Team customers.',
      }),
    ),
    channelPartnerId: Type.Optional(
      Type.String({
        description:
          "Cloud Identity ID of the customer's channel partner. Populated only if a channel partner exists for this customer.",
      }),
    ),
    cloudIdentityId: Type.Optional(
      Type.String({
        description:
          "Output only. The customer's Cloud Identity ID if the customer has a Cloud Identity resource.",
        readOnly: true,
      }),
    ),
    cloudIdentityInfo: Type.Optional(GoogleCloudChannelV1CloudIdentityInfoSchema),
    correlationId: Type.Optional(
      Type.String({
        description:
          'Optional. External CRM ID for the customer. Populated only if a CRM ID exists for this customer.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the customer was created.',
        readOnly: true,
      }),
    ),
    domain: Type.Optional(
      Type.String({
        description:
          "Required. The customer's primary domain. Must match the primary contact email's domain.",
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
        readOnly: true,
      }),
    ),
    orgDisplayName: Type.Optional(
      Type.String({
        description: 'Required. Name of the organization that the customer entity represents.',
      }),
    ),
    orgPostalAddress: Type.Optional(GoogleTypePostalAddressSchema),
    primaryContactInfo: Type.Optional(GoogleCloudChannelV1ContactInfoSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the customer was updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1Customer',
    description: 'Entity representing a customer of a reseller or distributor.',
  },
)

export type GoogleCloudChannelV1Customer = Static<typeof GoogleCloudChannelV1CustomerSchema>

export const GoogleCloudChannelV1CustomerEventSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({
        description:
          'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
      }),
    ),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('PRIMARY_DOMAIN_CHANGED'),
          Type.Literal('PRIMARY_DOMAIN_VERIFIED'),
        ],
        { description: 'Type of event which happened on the customer.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1CustomerEvent',
    description: 'Represents Pub/Sub message content describing customer update.',
  },
)

export type GoogleCloudChannelV1CustomerEvent = Static<
  typeof GoogleCloudChannelV1CustomerEventSchema
>

export const GoogleCloudChannelV1CustomerRepricingConfigSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of the CustomerRepricingConfig. Format: accounts/{account_id}/customers/{customer_id}/customerRepricingConfigs/{id}.',
        readOnly: true,
      }),
    ),
    repricingConfig: Type.Optional(GoogleCloudChannelV1RepricingConfigSchema),
    updateTime: Type.Optional(
      Type.String({
        description:
          'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1CustomerRepricingConfig',
    description: 'Configuration for how a reseller will reprice a Customer.',
  },
)

export type GoogleCloudChannelV1CustomerRepricingConfig = Static<
  typeof GoogleCloudChannelV1CustomerRepricingConfigSchema
>

export const GoogleTypeTimeZoneSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: Type.Optional(
      Type.String({
        description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".',
      }),
    ),
  },
  {
    ref: 'GoogleTypeTimeZone',
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export type GoogleTypeTimeZone = Static<typeof GoogleTypeTimeZoneSchema>

export const GoogleTypeDateTimeSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      }),
    ),
    hours: Type.Optional(
      Type.Integer({
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
    timeZone: Type.Optional(GoogleTypeTimeZoneSchema),
    utcOffset: Type.Optional(
      Type.String({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      }),
    ),
  },
  {
    ref: 'GoogleTypeDateTime',
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  },
)

export type GoogleTypeDateTime = Static<typeof GoogleTypeDateTimeSchema>

export const GoogleCloudChannelV1DateRangeSchema = Type.Object(
  {
    invoiceEndDate: Type.Optional(GoogleTypeDateSchema),
    invoiceStartDate: Type.Optional(GoogleTypeDateSchema),
    usageEndDateTime: Type.Optional(GoogleTypeDateTimeSchema),
    usageStartDateTime: Type.Optional(GoogleTypeDateTimeSchema),
  },
  {
    ref: 'GoogleCloudChannelV1DateRange',
    description: 'A representation of usage or invoice date ranges.',
  },
)

export type GoogleCloudChannelV1DateRange = Static<typeof GoogleCloudChannelV1DateRangeSchema>

export const GoogleCloudChannelV1EntitlementChangeSchema = Type.Object(
  {
    activationReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVATION_REASON_UNSPECIFIED'),
          Type.Literal('RESELLER_REVOKED_SUSPENSION'),
          Type.Literal('CUSTOMER_ACCEPTED_PENDING_TOS'),
          Type.Literal('RENEWAL_SETTINGS_CHANGED'),
          Type.Literal('OTHER_ACTIVATION_REASON'),
        ],
        { description: "The Entitlement's activation reason" },
      ),
    ),
    cancellationReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('CANCELLATION_REASON_UNSPECIFIED'),
          Type.Literal('SERVICE_TERMINATED'),
          Type.Literal('RELATIONSHIP_ENDED'),
          Type.Literal('PARTIAL_TRANSFER'),
        ],
        { description: 'Cancellation reason for the Entitlement.' },
      ),
    ),
    changeType: Type.Optional(
      Type.Union(
        [
          Type.Literal('CHANGE_TYPE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('PRICE_PLAN_SWITCHED'),
          Type.Literal('COMMITMENT_CHANGED'),
          Type.Literal('RENEWED'),
          Type.Literal('SUSPENDED'),
          Type.Literal('ACTIVATED'),
          Type.Literal('CANCELLED'),
          Type.Literal('SKU_CHANGED'),
          Type.Literal('RENEWAL_SETTING_CHANGED'),
          Type.Literal('PAID_SUBSCRIPTION_STARTED'),
          Type.Literal('LICENSE_CAP_CHANGED'),
          Type.Literal('SUSPENSION_DETAILS_CHANGED'),
          Type.Literal('TRIAL_END_DATE_EXTENDED'),
          Type.Literal('TRIAL_STARTED'),
        ],
        { description: 'The change action type.' },
      ),
    ),
    createTime: Type.Optional(Type.String({ description: 'The submitted time of the change.' })),
    entitlement: Type.Optional(
      Type.String({
        description:
          'Required. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      }),
    ),
    offer: Type.Optional(
      Type.String({
        description:
          'Required. Resource name of the Offer at the time of change. Takes the form: accounts/{account_id}/offers/{offer_id}.',
      }),
    ),
    operator: Type.Optional(
      Type.String({
        description:
          "Human-readable identifier that shows what operator made a change. When the operator_type is RESELLER, this is the user's email address. For all other operator types, this is empty.",
      }),
    ),
    operatorType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATOR_TYPE_UNSPECIFIED'),
          Type.Literal('CUSTOMER_SERVICE_REPRESENTATIVE'),
          Type.Literal('SYSTEM'),
          Type.Literal('CUSTOMER'),
          Type.Literal('RESELLER'),
        ],
        { description: 'Operator type responsible for the change.' },
      ),
    ),
    otherChangeReason: Type.Optional(
      Type.String({ description: 'e.g. purchase_number change reason, entered by CRS.' }),
    ),
    parameters: Type.Optional(
      Type.Array(GoogleCloudChannelV1ParameterSchema, {
        description:
          'Extended parameters, such as: purchase_order_number, gcp_details; internal_correlation_id, long_running_operation_id, order_id; etc.',
      }),
    ),
    provisionedService: Type.Optional(GoogleCloudChannelV1ProvisionedServiceSchema),
    suspensionReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('SUSPENSION_REASON_UNSPECIFIED'),
          Type.Literal('RESELLER_INITIATED'),
          Type.Literal('TRIAL_ENDED'),
          Type.Literal('RENEWAL_WITH_TYPE_CANCEL'),
          Type.Literal('PENDING_TOS_ACCEPTANCE'),
          Type.Literal('OTHER'),
        ],
        { description: 'Suspension reason for the Entitlement.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1EntitlementChange',
    description: 'Change event entry for Entitlement order history',
  },
)

export type GoogleCloudChannelV1EntitlementChange = Static<
  typeof GoogleCloudChannelV1EntitlementChangeSchema
>

export const GoogleCloudChannelV1EntitlementEventSchema = Type.Object(
  {
    entitlement: Type.Optional(
      Type.String({
        description:
          'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      }),
    ),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('PRICE_PLAN_SWITCHED'),
          Type.Literal('COMMITMENT_CHANGED'),
          Type.Literal('RENEWED'),
          Type.Literal('SUSPENDED'),
          Type.Literal('ACTIVATED'),
          Type.Literal('CANCELLED'),
          Type.Literal('SKU_CHANGED'),
          Type.Literal('RENEWAL_SETTING_CHANGED'),
          Type.Literal('PAID_SERVICE_STARTED'),
          Type.Literal('LICENSE_ASSIGNMENT_CHANGED'),
          Type.Literal('LICENSE_CAP_CHANGED'),
        ],
        { description: 'Type of event which happened on the entitlement.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1EntitlementEvent',
    description: 'Represents Pub/Sub message content describing entitlement update.',
  },
)

export type GoogleCloudChannelV1EntitlementEvent = Static<
  typeof GoogleCloudChannelV1EntitlementEventSchema
>

export const GoogleCloudChannelV1FetchReportResultsRequestSchema = Type.Object(
  {
    pageSize: Type.Optional(
      Type.Integer({
        description:
          "Optional. Requested page size of the report. The server may return fewer results than requested. If you don't specify a page size, the server uses a sensible default (may change over time). The maximum value is 30,000; the server will change larger values to 30,000.",
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'Optional. A token that specifies a page of results beyond the first page. Obtained through FetchReportResultsResponse.next_page_token of the previous CloudChannelReportsService.FetchReportResults call.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1FetchReportResultsRequest',
    description: 'Request message for CloudChannelReportsService.FetchReportResults.',
  },
)

export type GoogleCloudChannelV1FetchReportResultsRequest = Static<
  typeof GoogleCloudChannelV1FetchReportResultsRequestSchema
>

export const GoogleCloudChannelV1ReportSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(GoogleCloudChannelV1ColumnSchema, {
        description:
          'The list of columns included in the report. This defines the schema of the report results.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A description of other aspects of the report, such as the products it supports.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'A human-readable name for this report.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1Report',
    description:
      'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
  },
)

export type GoogleCloudChannelV1Report = Static<typeof GoogleCloudChannelV1ReportSchema>

export const GoogleCloudChannelV1ReportResultsMetadataSchema = Type.Object(
  {
    dateRange: Type.Optional(GoogleCloudChannelV1DateRangeSchema),
    precedingDateRange: Type.Optional(GoogleCloudChannelV1DateRangeSchema),
    report: Type.Optional(GoogleCloudChannelV1ReportSchema),
    rowCount: Type.Optional(
      Type.String({ description: 'The total number of rows of data in the final report.' }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ReportResultsMetadata',
    description:
      'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
  },
)

export type GoogleCloudChannelV1ReportResultsMetadata = Static<
  typeof GoogleCloudChannelV1ReportResultsMetadataSchema
>

export const GoogleTypeMoneySchema = Type.Object(
  {
    currencyCode: Type.Optional(
      Type.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: Type.Optional(
      Type.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { ref: 'GoogleTypeMoney', description: 'Represents an amount of money with its currency type.' },
)

export type GoogleTypeMoney = Static<typeof GoogleTypeMoneySchema>

export const GoogleCloudChannelV1ReportValueSchema = Type.Object(
  {
    dateTimeValue: Type.Optional(GoogleTypeDateTimeSchema),
    dateValue: Type.Optional(GoogleTypeDateSchema),
    decimalValue: Type.Optional(GoogleTypeDecimalSchema),
    intValue: Type.Optional(Type.String({ description: 'A value of type `int`.' })),
    moneyValue: Type.Optional(GoogleTypeMoneySchema),
    stringValue: Type.Optional(Type.String({ description: 'A value of type `string`.' })),
  },
  { ref: 'GoogleCloudChannelV1ReportValue', description: 'A single report value.' },
)

export type GoogleCloudChannelV1ReportValue = Static<typeof GoogleCloudChannelV1ReportValueSchema>

export const GoogleCloudChannelV1RowSchema = Type.Object(
  {
    values: Type.Optional(
      Type.Array(GoogleCloudChannelV1ReportValueSchema, {
        description: 'The list of values in the row.',
      }),
    ),
  },
  { ref: 'GoogleCloudChannelV1Row', description: 'A row of report values.' },
)

export type GoogleCloudChannelV1Row = Static<typeof GoogleCloudChannelV1RowSchema>

export const GoogleCloudChannelV1FetchReportResultsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    reportMetadata: Type.Optional(GoogleCloudChannelV1ReportResultsMetadataSchema),
    rows: Type.Optional(
      Type.Array(GoogleCloudChannelV1RowSchema, {
        description:
          "The report's lists of values. Each row follows the settings and ordering of the columns from `report_metadata`.",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1FetchReportResultsResponse',
    description:
      'Response message for CloudChannelReportsService.FetchReportResults. Contains a tabular representation of the report results.',
  },
)

export type GoogleCloudChannelV1FetchReportResultsResponse = Static<
  typeof GoogleCloudChannelV1FetchReportResultsResponseSchema
>

export const GoogleCloudChannelV1ImportCustomerRequestSchema = Type.Object(
  {
    authToken: Type.Optional(
      Type.String({
        description:
          'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
      }),
    ),
    channelPartnerId: Type.Optional(
      Type.String({
        description:
          "Optional. Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is required for 2-tier transfer scenarios and can be provided via the request Parent binding as well.",
      }),
    ),
    cloudIdentityId: Type.Optional(
      Type.String({ description: "Required. Customer's Cloud Identity ID" }),
    ),
    customer: Type.Optional(
      Type.String({
        description:
          'Optional. Specifies the customer that will receive imported Cloud Identity information. Format: accounts/{account_id}/customers/{customer_id}',
      }),
    ),
    domain: Type.Optional(Type.String({ description: 'Required. Customer domain.' })),
    overwriteIfExists: Type.Optional(
      Type.Boolean({
        description:
          'Required. Choose to overwrite an existing customer if found. This must be set to true if there is an existing customer with a conflicting region code or domain.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ImportCustomerRequest',
    description: 'Request message for CloudChannelService.ImportCustomer',
  },
)

export type GoogleCloudChannelV1ImportCustomerRequest = Static<
  typeof GoogleCloudChannelV1ImportCustomerRequestSchema
>

export const GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema = Type.Object(
  {
    channelPartnerLinks: Type.Optional(
      Type.Array(GoogleCloudChannelV1ChannelPartnerLinkSchema, {
        description: 'The Channel partner links for a reseller.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass to ListChannelPartnerLinksRequest.page_token to obtain that page.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListChannelPartnerLinksResponse',
    description: 'Response message for CloudChannelService.ListChannelPartnerLinks.',
  },
)

export type GoogleCloudChannelV1ListChannelPartnerLinksResponse = Static<
  typeof GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema
>

export const GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema = Type.Object(
  {
    channelPartnerRepricingConfigs: Type.Optional(
      Type.Array(GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema, {
        description: 'The repricing configs for this channel partner.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass to ListChannelPartnerRepricingConfigsRequest.page_token to obtain that page.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponse',
    description: 'Response message for CloudChannelService.ListChannelPartnerRepricingConfigs.',
  },
)

export type GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponse = Static<
  typeof GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema
>

export const GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema = Type.Object(
  {
    customerRepricingConfigs: Type.Optional(
      Type.Array(GoogleCloudChannelV1CustomerRepricingConfigSchema, {
        description: 'The repricing configs for this channel partner.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass to ListCustomerRepricingConfigsRequest.page_token to obtain that page.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListCustomerRepricingConfigsResponse',
    description: 'Response message for CloudChannelService.ListCustomerRepricingConfigs.',
  },
)

export type GoogleCloudChannelV1ListCustomerRepricingConfigsResponse = Static<
  typeof GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema
>

export const GoogleCloudChannelV1ListCustomersResponseSchema = Type.Object(
  {
    customers: Type.Optional(
      Type.Array(GoogleCloudChannelV1CustomerSchema, {
        description: 'The customers belonging to a reseller or distributor.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass to ListCustomersRequest.page_token to obtain that page.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListCustomersResponse',
    description: 'Response message for CloudChannelService.ListCustomers.',
  },
)

export type GoogleCloudChannelV1ListCustomersResponse = Static<
  typeof GoogleCloudChannelV1ListCustomersResponseSchema
>

export const GoogleCloudChannelV1ListEntitlementChangesResponseSchema = Type.Object(
  {
    entitlementChanges: Type.Optional(
      Type.Array(GoogleCloudChannelV1EntitlementChangeSchema, {
        description: 'The list of entitlement changes.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to list the next page of results.' }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListEntitlementChangesResponse',
    description: 'Response message for CloudChannelService.ListEntitlementChanges',
  },
)

export type GoogleCloudChannelV1ListEntitlementChangesResponse = Static<
  typeof GoogleCloudChannelV1ListEntitlementChangesResponseSchema
>

export const GoogleCloudChannelV1ListEntitlementsResponseSchema = Type.Object(
  {
    entitlements: Type.Optional(
      Type.Array(GoogleCloudChannelV1EntitlementSchema, {
        description: "The reseller customer's entitlements.",
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to list the next page of results. Pass to ListEntitlementsRequest.page_token to obtain that page.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListEntitlementsResponse',
    description: 'Response message for CloudChannelService.ListEntitlements.',
  },
)

export type GoogleCloudChannelV1ListEntitlementsResponse = Static<
  typeof GoogleCloudChannelV1ListEntitlementsResponseSchema
>

export const GoogleCloudChannelV1MediaSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'URL of the media.' })),
    title: Type.Optional(Type.String({ description: 'Title of the media.' })),
    type: Type.Optional(
      Type.Union([Type.Literal('MEDIA_TYPE_UNSPECIFIED'), Type.Literal('MEDIA_TYPE_IMAGE')], {
        description: 'Type of the media.',
      }),
    ),
  },
  { ref: 'GoogleCloudChannelV1Media', description: 'Represents media information.' },
)

export type GoogleCloudChannelV1Media = Static<typeof GoogleCloudChannelV1MediaSchema>

export const GoogleCloudChannelV1MarketingInfoSchema = Type.Object(
  {
    defaultLogo: Type.Optional(GoogleCloudChannelV1MediaSchema),
    description: Type.Optional(
      Type.String({ description: 'Human readable description. Description can contain HTML.' }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Human readable name.' })),
  },
  {
    ref: 'GoogleCloudChannelV1MarketingInfo',
    description: 'Represents the marketing information for a Product, SKU or Offer.',
  },
)

export type GoogleCloudChannelV1MarketingInfo = Static<
  typeof GoogleCloudChannelV1MarketingInfoSchema
>

export const GoogleCloudChannelV1ParameterDefinitionSchema = Type.Object(
  {
    allowedValues: Type.Optional(
      Type.Array(GoogleCloudChannelV1ValueSchema, {
        description:
          'If not empty, parameter values must be drawn from this list. For example, [us-west1, us-west2, ...] Applicable to STRING parameter type.',
      }),
    ),
    maxValue: Type.Optional(GoogleCloudChannelV1ValueSchema),
    minValue: Type.Optional(GoogleCloudChannelV1ValueSchema),
    name: Type.Optional(Type.String({ description: 'Name of the parameter.' })),
    optional: Type.Optional(
      Type.Boolean({
        description: 'If set to true, parameter is optional to purchase this Offer.',
      }),
    ),
    parameterType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PARAMETER_TYPE_UNSPECIFIED'),
          Type.Literal('INT64'),
          Type.Literal('STRING'),
          Type.Literal('DOUBLE'),
        ],
        {
          description:
            'Data type of the parameter. Minimal value, Maximum value and allowed values will use specified data type here.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ParameterDefinition',
    description:
      "Parameter's definition. Specifies what parameter is required to use the current Offer to purchase.",
  },
)

export type GoogleCloudChannelV1ParameterDefinition = Static<
  typeof GoogleCloudChannelV1ParameterDefinitionSchema
>

export const GoogleCloudChannelV1PlanSchema = Type.Object(
  {
    billingAccount: Type.Optional(
      Type.String({
        description:
          'Reseller Billing account to charge after an offer transaction. Only present for Google Cloud Platform offers.',
      }),
    ),
    paymentCycle: Type.Optional(GoogleCloudChannelV1PeriodSchema),
    paymentPlan: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAYMENT_PLAN_UNSPECIFIED'),
          Type.Literal('COMMITMENT'),
          Type.Literal('FLEXIBLE'),
          Type.Literal('FREE'),
          Type.Literal('TRIAL'),
          Type.Literal('OFFLINE'),
        ],
        { description: 'Describes how a reseller will be billed.' },
      ),
    ),
    paymentType: Type.Optional(
      Type.Union(
        [Type.Literal('PAYMENT_TYPE_UNSPECIFIED'), Type.Literal('PREPAY'), Type.Literal('POSTPAY')],
        { description: 'Specifies when the payment needs to happen.' },
      ),
    ),
    trialPeriod: Type.Optional(GoogleCloudChannelV1PeriodSchema),
  },
  {
    ref: 'GoogleCloudChannelV1Plan',
    description: 'The payment plan for the Offer. Describes how to make a payment.',
  },
)

export type GoogleCloudChannelV1Plan = Static<typeof GoogleCloudChannelV1PlanSchema>

export const GoogleCloudChannelV1PriceSchema = Type.Object(
  {
    basePrice: Type.Optional(GoogleTypeMoneySchema),
    discount: Type.Optional(
      Type.Number({
        description:
          'Discount percentage, represented as decimal. For example, a 20% discount will be represent as 0.2.',
      }),
    ),
    effectivePrice: Type.Optional(GoogleTypeMoneySchema),
    externalPriceUri: Type.Optional(
      Type.String({
        description: 'Link to external price list, such as link to Google Voice rate card.',
      }),
    ),
  },
  { ref: 'GoogleCloudChannelV1Price', description: 'Represents the price of the Offer.' },
)

export type GoogleCloudChannelV1Price = Static<typeof GoogleCloudChannelV1PriceSchema>

export const GoogleCloudChannelV1PriceTierSchema = Type.Object(
  {
    firstResource: Type.Optional(
      Type.Integer({ description: 'First resource for which the tier price applies.' }),
    ),
    lastResource: Type.Optional(
      Type.Integer({ description: 'Last resource for which the tier price applies.' }),
    ),
    price: Type.Optional(GoogleCloudChannelV1PriceSchema),
  },
  {
    ref: 'GoogleCloudChannelV1PriceTier',
    description:
      'Defines price at resource tier level. For example, an offer with following definition : * Tier 1: Provide 25% discount for all seats between 1 and 25. * Tier 2: Provide 10% discount for all seats between 26 and 100. * Tier 3: Provide flat 15% discount for all seats above 100. Each of these tiers is represented as a PriceTier.',
  },
)

export type GoogleCloudChannelV1PriceTier = Static<typeof GoogleCloudChannelV1PriceTierSchema>

export const GoogleCloudChannelV1PricePhaseSchema = Type.Object(
  {
    firstPeriod: Type.Optional(
      Type.Integer({ description: 'Defines first period for the phase.' }),
    ),
    lastPeriod: Type.Optional(Type.Integer({ description: 'Defines first period for the phase.' })),
    periodType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERIOD_TYPE_UNSPECIFIED'),
          Type.Literal('DAY'),
          Type.Literal('MONTH'),
          Type.Literal('YEAR'),
        ],
        { description: 'Defines the phase period type.' },
      ),
    ),
    price: Type.Optional(GoogleCloudChannelV1PriceSchema),
    priceTiers: Type.Optional(
      Type.Array(GoogleCloudChannelV1PriceTierSchema, {
        description: 'Price by the resource tiers.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1PricePhase',
    description:
      'Specifies the price by the duration of months. For example, a 20% discount for the first six months, then a 10% discount starting on the seventh month.',
  },
)

export type GoogleCloudChannelV1PricePhase = Static<typeof GoogleCloudChannelV1PricePhaseSchema>

export const GoogleCloudChannelV1PriceByResourceSchema = Type.Object(
  {
    price: Type.Optional(GoogleCloudChannelV1PriceSchema),
    pricePhases: Type.Optional(
      Type.Array(GoogleCloudChannelV1PricePhaseSchema, {
        description: 'Specifies the price by time range.',
      }),
    ),
    resourceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESOURCE_TYPE_UNSPECIFIED'),
          Type.Literal('SEAT'),
          Type.Literal('MAU'),
          Type.Literal('GB'),
          Type.Literal('LICENSED_USER'),
          Type.Literal('MINUTES'),
          Type.Literal('IAAS_USAGE'),
          Type.Literal('SUBSCRIPTION'),
        ],
        { description: 'Resource Type. Example: SEAT' },
      ),
    ),
  },
  { ref: 'GoogleCloudChannelV1PriceByResource', description: 'Represents price by resource type.' },
)

export type GoogleCloudChannelV1PriceByResource = Static<
  typeof GoogleCloudChannelV1PriceByResourceSchema
>

export const GoogleCloudChannelV1ProductSchema = Type.Object(
  {
    marketingInfo: Type.Optional(GoogleCloudChannelV1MarketingInfoSchema),
    name: Type.Optional(
      Type.String({ description: 'Resource Name of the Product. Format: products/{product_id}' }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1Product',
    description:
      'A Product is the entity a customer uses when placing an order. For example, Google Workspace, Google Voice, etc.',
  },
)

export type GoogleCloudChannelV1Product = Static<typeof GoogleCloudChannelV1ProductSchema>

export const GoogleCloudChannelV1SkuSchema = Type.Object(
  {
    marketingInfo: Type.Optional(GoogleCloudChannelV1MarketingInfoSchema),
    name: Type.Optional(
      Type.String({
        description: 'Resource Name of the SKU. Format: products/{product_id}/skus/{sku_id}',
      }),
    ),
    product: Type.Optional(GoogleCloudChannelV1ProductSchema),
  },
  {
    ref: 'GoogleCloudChannelV1Sku',
    description:
      "Represents a product's purchasable Stock Keeping Unit (SKU). SKUs represent the different variations of the product. For example, Google Workspace Business Standard and Google Workspace Business Plus are Google Workspace product SKUs.",
  },
)

export type GoogleCloudChannelV1Sku = Static<typeof GoogleCloudChannelV1SkuSchema>

export const GoogleCloudChannelV1OfferSchema = Type.Object(
  {
    constraints: Type.Optional(GoogleCloudChannelV1ConstraintsSchema),
    dealCode: Type.Optional(
      Type.String({
        description: 'The deal code of the offer to get a special promotion or discount.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({ description: 'Output only. End of the Offer validity time.', readOnly: true }),
    ),
    marketingInfo: Type.Optional(GoogleCloudChannelV1MarketingInfoSchema),
    name: Type.Optional(
      Type.String({
        description: 'Resource Name of the Offer. Format: accounts/{account_id}/offers/{offer_id}',
      }),
    ),
    parameterDefinitions: Type.Optional(
      Type.Array(GoogleCloudChannelV1ParameterDefinitionSchema, {
        description: 'Parameters required to use current Offer to purchase.',
      }),
    ),
    plan: Type.Optional(GoogleCloudChannelV1PlanSchema),
    priceByResources: Type.Optional(
      Type.Array(GoogleCloudChannelV1PriceByResourceSchema, {
        description: 'Price for each monetizable resource type.',
      }),
    ),
    sku: Type.Optional(GoogleCloudChannelV1SkuSchema),
    startTime: Type.Optional(Type.String({ description: 'Start of the Offer validity time.' })),
  },
  {
    ref: 'GoogleCloudChannelV1Offer',
    description:
      'Represents an offer made to resellers for purchase. An offer is associated with a Sku, has a plan for payment, a price, and defines the constraints for buying.',
  },
)

export type GoogleCloudChannelV1Offer = Static<typeof GoogleCloudChannelV1OfferSchema>

export const GoogleCloudChannelV1ListOffersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve the next page of results.' }),
    ),
    offers: Type.Optional(
      Type.Array(GoogleCloudChannelV1OfferSchema, { description: 'The list of Offers requested.' }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListOffersResponse',
    description: 'Response message for ListOffers.',
  },
)

export type GoogleCloudChannelV1ListOffersResponse = Static<
  typeof GoogleCloudChannelV1ListOffersResponseSchema
>

export const GoogleCloudChannelV1ListProductsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve the next page of results.' }),
    ),
    products: Type.Optional(
      Type.Array(GoogleCloudChannelV1ProductSchema, { description: 'List of Products requested.' }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListProductsResponse',
    description: 'Response message for ListProducts.',
  },
)

export type GoogleCloudChannelV1ListProductsResponse = Static<
  typeof GoogleCloudChannelV1ListProductsResponseSchema
>

export const GoogleCloudChannelV1PurchasableOfferSchema = Type.Object(
  { offer: Type.Optional(GoogleCloudChannelV1OfferSchema) },
  {
    ref: 'GoogleCloudChannelV1PurchasableOffer',
    description:
      'Offer that you can purchase for a customer. This is used in the ListPurchasableOffer API response.',
  },
)

export type GoogleCloudChannelV1PurchasableOffer = Static<
  typeof GoogleCloudChannelV1PurchasableOfferSchema
>

export const GoogleCloudChannelV1ListPurchasableOffersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve the next page of results.' }),
    ),
    purchasableOffers: Type.Optional(
      Type.Array(GoogleCloudChannelV1PurchasableOfferSchema, {
        description: 'The list of Offers requested.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListPurchasableOffersResponse',
    description: 'Response message for ListPurchasableOffers.',
  },
)

export type GoogleCloudChannelV1ListPurchasableOffersResponse = Static<
  typeof GoogleCloudChannelV1ListPurchasableOffersResponseSchema
>

export const GoogleCloudChannelV1PurchasableSkuSchema = Type.Object(
  { sku: Type.Optional(GoogleCloudChannelV1SkuSchema) },
  {
    ref: 'GoogleCloudChannelV1PurchasableSku',
    description: 'SKU that you can purchase. This is used in ListPurchasableSku API response.',
  },
)

export type GoogleCloudChannelV1PurchasableSku = Static<
  typeof GoogleCloudChannelV1PurchasableSkuSchema
>

export const GoogleCloudChannelV1ListPurchasableSkusResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve the next page of results.' }),
    ),
    purchasableSkus: Type.Optional(
      Type.Array(GoogleCloudChannelV1PurchasableSkuSchema, {
        description: 'The list of SKUs requested.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListPurchasableSkusResponse',
    description: 'Response message for ListPurchasableSkus.',
  },
)

export type GoogleCloudChannelV1ListPurchasableSkusResponse = Static<
  typeof GoogleCloudChannelV1ListPurchasableSkusResponseSchema
>

export const GoogleCloudChannelV1ListReportsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    reports: Type.Optional(
      Type.Array(GoogleCloudChannelV1ReportSchema, {
        description: 'The reports available to the partner.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListReportsResponse',
    description: 'Response message for CloudChannelReportsService.ListReports.',
  },
)

export type GoogleCloudChannelV1ListReportsResponse = Static<
  typeof GoogleCloudChannelV1ListReportsResponseSchema
>

export const GoogleCloudChannelV1ListSkusResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'A token to retrieve the next page of results.' }),
    ),
    skus: Type.Optional(
      Type.Array(GoogleCloudChannelV1SkuSchema, { description: 'The list of SKUs requested.' }),
    ),
  },
  { ref: 'GoogleCloudChannelV1ListSkusResponse', description: 'Response message for ListSkus.' },
)

export type GoogleCloudChannelV1ListSkusResponse = Static<
  typeof GoogleCloudChannelV1ListSkusResponseSchema
>

export const GoogleCloudChannelV1ListSubscribersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    serviceAccounts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of service accounts which have subscriber access to the topic.',
      }),
    ),
    topic: Type.Optional(
      Type.String({ description: 'Name of the topic registered with the reseller.' }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListSubscribersResponse',
    description: 'Response Message for ListSubscribers.',
  },
)

export type GoogleCloudChannelV1ListSubscribersResponse = Static<
  typeof GoogleCloudChannelV1ListSubscribersResponseSchema
>

export const GoogleCloudChannelV1ListTransferableOffersRequestSchema = Type.Object(
  {
    cloudIdentityId: Type.Optional(Type.String({ description: "Customer's Cloud Identity ID" })),
    customerName: Type.Optional(
      Type.String({
        description:
          'A reseller should create a customer and use the resource name of that customer here.',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US".',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'Requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 offers. The maximum value is 1000; the server will coerce values above 1000.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A token for a page of results other than the first page. Obtained using ListTransferableOffersResponse.next_page_token of the previous CloudChannelService.ListTransferableOffers call.',
      }),
    ),
    sku: Type.Optional(Type.String({ description: 'Required. The SKU to look up Offers for.' })),
  },
  {
    ref: 'GoogleCloudChannelV1ListTransferableOffersRequest',
    description: 'Request message for CloudChannelService.ListTransferableOffers',
  },
)

export type GoogleCloudChannelV1ListTransferableOffersRequest = Static<
  typeof GoogleCloudChannelV1ListTransferableOffersRequestSchema
>

export const GoogleCloudChannelV1TransferableOfferSchema = Type.Object(
  { offer: Type.Optional(GoogleCloudChannelV1OfferSchema) },
  {
    ref: 'GoogleCloudChannelV1TransferableOffer',
    description: 'TransferableOffer represents an Offer that can be used in Transfer. Read-only.',
  },
)

export type GoogleCloudChannelV1TransferableOffer = Static<
  typeof GoogleCloudChannelV1TransferableOfferSchema
>

export const GoogleCloudChannelV1ListTransferableOffersResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass to ListTransferableOffersRequest.page_token to obtain that page.',
      }),
    ),
    transferableOffers: Type.Optional(
      Type.Array(GoogleCloudChannelV1TransferableOfferSchema, {
        description: 'Information about Offers for a customer that can be used for transfer.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListTransferableOffersResponse',
    description: 'Response message for CloudChannelService.ListTransferableOffers.',
  },
)

export type GoogleCloudChannelV1ListTransferableOffersResponse = Static<
  typeof GoogleCloudChannelV1ListTransferableOffersResponseSchema
>

export const GoogleCloudChannelV1ListTransferableSkusRequestSchema = Type.Object(
  {
    authToken: Type.Optional(
      Type.String({
        description:
          'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
      }),
    ),
    cloudIdentityId: Type.Optional(Type.String({ description: "Customer's Cloud Identity ID" })),
    customerName: Type.Optional(
      Type.String({
        description:
          'A reseller is required to create a customer and use the resource name of the created customer here. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US". Optional.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description:
          'The requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 SKUs. The maximum value is 1000; the server will coerce values above 1000. Optional.',
      }),
    ),
    pageToken: Type.Optional(
      Type.String({
        description:
          'A token for a page of results other than the first page. Obtained using ListTransferableSkusResponse.next_page_token of the previous CloudChannelService.ListTransferableSkus call. Optional.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListTransferableSkusRequest',
    description: 'Request message for CloudChannelService.ListTransferableSkus',
  },
)

export type GoogleCloudChannelV1ListTransferableSkusRequest = Static<
  typeof GoogleCloudChannelV1ListTransferableSkusRequestSchema
>

export const GoogleCloudChannelV1TransferEligibilitySchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Localized description if reseller is not eligible to transfer the SKU.',
      }),
    ),
    ineligibilityReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('REASON_UNSPECIFIED'),
          Type.Literal('PENDING_TOS_ACCEPTANCE'),
          Type.Literal('SKU_NOT_ELIGIBLE'),
          Type.Literal('SKU_SUSPENDED'),
        ],
        { description: 'Specified the reason for ineligibility.' },
      ),
    ),
    isEligible: Type.Optional(
      Type.Boolean({ description: 'Whether reseller is eligible to transfer the SKU.' }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1TransferEligibility',
    description: 'Specifies transfer eligibility of a SKU.',
  },
)

export type GoogleCloudChannelV1TransferEligibility = Static<
  typeof GoogleCloudChannelV1TransferEligibilitySchema
>

export const GoogleCloudChannelV1TransferableSkuSchema = Type.Object(
  {
    legacySku: Type.Optional(GoogleCloudChannelV1SkuSchema),
    sku: Type.Optional(GoogleCloudChannelV1SkuSchema),
    transferEligibility: Type.Optional(GoogleCloudChannelV1TransferEligibilitySchema),
  },
  {
    ref: 'GoogleCloudChannelV1TransferableSku',
    description:
      'TransferableSku represents information a reseller needs to view existing provisioned services for a customer that they do not own. Read-only.',
  },
)

export type GoogleCloudChannelV1TransferableSku = Static<
  typeof GoogleCloudChannelV1TransferableSkuSchema
>

export const GoogleCloudChannelV1ListTransferableSkusResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'A token to retrieve the next page of results. Pass to ListTransferableSkusRequest.page_token to obtain that page.',
      }),
    ),
    transferableSkus: Type.Optional(
      Type.Array(GoogleCloudChannelV1TransferableSkuSchema, {
        description: 'Information about existing SKUs for a customer that needs a transfer.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ListTransferableSkusResponse',
    description: 'Response message for CloudChannelService.ListTransferableSkus.',
  },
)

export type GoogleCloudChannelV1ListTransferableSkusResponse = Static<
  typeof GoogleCloudChannelV1ListTransferableSkusResponseSchema
>

export const GoogleCloudChannelV1OperationMetadataSchema = Type.Object(
  {
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('CREATE_ENTITLEMENT'),
          Type.Literal('CHANGE_RENEWAL_SETTINGS'),
          Type.Literal('START_PAID_SERVICE'),
          Type.Literal('ACTIVATE_ENTITLEMENT'),
          Type.Literal('SUSPEND_ENTITLEMENT'),
          Type.Literal('CANCEL_ENTITLEMENT'),
          Type.Literal('TRANSFER_ENTITLEMENTS'),
          Type.Literal('TRANSFER_ENTITLEMENTS_TO_GOOGLE'),
          Type.Literal('CHANGE_OFFER'),
          Type.Literal('CHANGE_PARAMETERS'),
          Type.Literal('PROVISION_CLOUD_IDENTITY'),
        ],
        { description: 'The RPC that initiated this Long Running Operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1OperationMetadata',
    description: 'Provides contextual information about a google.longrunning.Operation.',
  },
)

export type GoogleCloudChannelV1OperationMetadata = Static<
  typeof GoogleCloudChannelV1OperationMetadataSchema
>

export const GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema = Type.Object(
  {
    cloudIdentityInfo: Type.Optional(GoogleCloudChannelV1CloudIdentityInfoSchema),
    user: Type.Optional(GoogleCloudChannelV1AdminUserSchema),
    validateOnly: Type.Optional(
      Type.Boolean({
        description: 'Validate the request and preview the review, but do not post it.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ProvisionCloudIdentityRequest',
    description: 'Request message for CloudChannelService.ProvisionCloudIdentity',
  },
)

export type GoogleCloudChannelV1ProvisionCloudIdentityRequest = Static<
  typeof GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema
>

export const GoogleCloudChannelV1RegisterSubscriberRequestSchema = Type.Object(
  {
    serviceAccount: Type.Optional(
      Type.String({
        description:
          'Required. Service account that provides subscriber access to the registered topic.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1RegisterSubscriberRequest',
    description: 'Request Message for RegisterSubscriber.',
  },
)

export type GoogleCloudChannelV1RegisterSubscriberRequest = Static<
  typeof GoogleCloudChannelV1RegisterSubscriberRequestSchema
>

export const GoogleCloudChannelV1RegisterSubscriberResponseSchema = Type.Object(
  {
    topic: Type.Optional(
      Type.String({ description: 'Name of the topic the subscriber will listen to.' }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1RegisterSubscriberResponse',
    description: 'Response Message for RegisterSubscriber.',
  },
)

export type GoogleCloudChannelV1RegisterSubscriberResponse = Static<
  typeof GoogleCloudChannelV1RegisterSubscriberResponseSchema
>

export const GoogleCloudChannelV1ReportStatusSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: "The report generation's completion time." }),
    ),
    startTime: Type.Optional(Type.String({ description: "The report generation's start time." })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('STARTED'),
          Type.Literal('WRITING'),
          Type.Literal('AVAILABLE'),
          Type.Literal('FAILED'),
        ],
        { description: 'The current state of the report generation process.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1ReportStatus',
    description: 'Status of a report generation process.',
  },
)

export type GoogleCloudChannelV1ReportStatus = Static<typeof GoogleCloudChannelV1ReportStatusSchema>

export const GoogleCloudChannelV1ReportJobSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
      }),
    ),
    reportStatus: Type.Optional(GoogleCloudChannelV1ReportStatusSchema),
  },
  {
    ref: 'GoogleCloudChannelV1ReportJob',
    description:
      'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
  },
)

export type GoogleCloudChannelV1ReportJob = Static<typeof GoogleCloudChannelV1ReportJobSchema>

export const GoogleCloudChannelV1RunReportJobRequestSchema = Type.Object(
  {
    dateRange: Type.Optional(GoogleCloudChannelV1DateRangeSchema),
    filter: Type.Optional(
      Type.String({
        description:
          'Optional. A structured string that defines conditions on dimension columns to restrict the report output. Filters support logical operators (AND, OR, NOT) and conditional operators (=, !=, <, >, <=, and >=) using `column_id` as keys. For example: `(customer:"accounts/C123abc/customers/S456def" OR customer:"accounts/C123abc/customers/S789ghi") AND invoice_start_date.year >= 2022`',
      }),
    ),
    languageCode: Type.Optional(
      Type.String({
        description:
          'Optional. The BCP-47 language code, such as "en-US". If specified, the response is localized to the corresponding language code if the original data sources support it. Default is "en-US".',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1RunReportJobRequest',
    description: 'Request message for CloudChannelReportsService.RunReportJob.',
  },
)

export type GoogleCloudChannelV1RunReportJobRequest = Static<
  typeof GoogleCloudChannelV1RunReportJobRequestSchema
>

export const GoogleCloudChannelV1RunReportJobResponseSchema = Type.Object(
  {
    reportJob: Type.Optional(GoogleCloudChannelV1ReportJobSchema),
    reportMetadata: Type.Optional(GoogleCloudChannelV1ReportResultsMetadataSchema),
  },
  {
    ref: 'GoogleCloudChannelV1RunReportJobResponse',
    description: 'Response message for CloudChannelReportsService.RunReportJob.',
  },
)

export type GoogleCloudChannelV1RunReportJobResponse = Static<
  typeof GoogleCloudChannelV1RunReportJobResponseSchema
>

export const GoogleCloudChannelV1StartPaidServiceRequestSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1StartPaidServiceRequest',
    description: 'Request message for CloudChannelService.StartPaidService.',
  },
)

export type GoogleCloudChannelV1StartPaidServiceRequest = Static<
  typeof GoogleCloudChannelV1StartPaidServiceRequestSchema
>

export const GoogleCloudChannelV1SubscriberEventSchema = Type.Object(
  {
    customerEvent: Type.Optional(GoogleCloudChannelV1CustomerEventSchema),
    entitlementEvent: Type.Optional(GoogleCloudChannelV1EntitlementEventSchema),
  },
  {
    ref: 'GoogleCloudChannelV1SubscriberEvent',
    description:
      'Represents information which resellers will get as part of notification from Pub/Sub.',
  },
)

export type GoogleCloudChannelV1SubscriberEvent = Static<
  typeof GoogleCloudChannelV1SubscriberEventSchema
>

export const GoogleCloudChannelV1SuspendEntitlementRequestSchema = Type.Object(
  {
    requestId: Type.Optional(
      Type.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1SuspendEntitlementRequest',
    description: 'Request message for CloudChannelService.SuspendEntitlement.',
  },
)

export type GoogleCloudChannelV1SuspendEntitlementRequest = Static<
  typeof GoogleCloudChannelV1SuspendEntitlementRequestSchema
>

export const GoogleCloudChannelV1TransferEntitlementsRequestSchema = Type.Object(
  {
    authToken: Type.Optional(
      Type.String({
        description:
          'The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
      }),
    ),
    entitlements: Type.Optional(
      Type.Array(GoogleCloudChannelV1EntitlementSchema, {
        description: 'Required. The new entitlements to create or transfer.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1TransferEntitlementsRequest',
    description: 'Request message for CloudChannelService.TransferEntitlements.',
  },
)

export type GoogleCloudChannelV1TransferEntitlementsRequest = Static<
  typeof GoogleCloudChannelV1TransferEntitlementsRequestSchema
>

export const GoogleCloudChannelV1TransferEntitlementsResponseSchema = Type.Object(
  {
    entitlements: Type.Optional(
      Type.Array(GoogleCloudChannelV1EntitlementSchema, {
        description: 'The transferred entitlements.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1TransferEntitlementsResponse',
    description:
      'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
  },
)

export type GoogleCloudChannelV1TransferEntitlementsResponse = Static<
  typeof GoogleCloudChannelV1TransferEntitlementsResponseSchema
>

export const GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema = Type.Object(
  {
    entitlements: Type.Optional(
      Type.Array(GoogleCloudChannelV1EntitlementSchema, {
        description: 'Required. The entitlements to transfer to Google.',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1TransferEntitlementsToGoogleRequest',
    description: 'Request message for CloudChannelService.TransferEntitlementsToGoogle.',
  },
)

export type GoogleCloudChannelV1TransferEntitlementsToGoogleRequest = Static<
  typeof GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema
>

export const GoogleCloudChannelV1UnregisterSubscriberRequestSchema = Type.Object(
  {
    serviceAccount: Type.Optional(
      Type.String({
        description: 'Required. Service account to unregister from subscriber access to the topic.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1UnregisterSubscriberRequest',
    description: 'Request Message for UnregisterSubscriber.',
  },
)

export type GoogleCloudChannelV1UnregisterSubscriberRequest = Static<
  typeof GoogleCloudChannelV1UnregisterSubscriberRequestSchema
>

export const GoogleCloudChannelV1UnregisterSubscriberResponseSchema = Type.Object(
  {
    topic: Type.Optional(
      Type.String({
        description: 'Name of the topic the service account subscriber access was removed from.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1UnregisterSubscriberResponse',
    description: 'Response Message for UnregisterSubscriber.',
  },
)

export type GoogleCloudChannelV1UnregisterSubscriberResponse = Static<
  typeof GoogleCloudChannelV1UnregisterSubscriberResponseSchema
>

export const GoogleCloudChannelV1UpdateChannelPartnerLinkRequestSchema = Type.Object(
  {
    channelPartnerLink: Type.Optional(GoogleCloudChannelV1ChannelPartnerLinkSchema),
    updateMask: Type.Optional(
      Type.String({
        description:
          'Required. The update mask that applies to the resource. The only allowable value for an update mask is channel_partner_link.link_state.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1UpdateChannelPartnerLinkRequest',
    description: 'Request message for CloudChannelService.UpdateChannelPartnerLink',
  },
)

export type GoogleCloudChannelV1UpdateChannelPartnerLinkRequest = Static<
  typeof GoogleCloudChannelV1UpdateChannelPartnerLinkRequestSchema
>

export const GoogleCloudChannelV1alpha1AssociationInfoSchema = Type.Object(
  {
    baseEntitlement: Type.Optional(
      Type.String({
        description: 'The name of the base entitlement, for which this entitlement is an add-on.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1AssociationInfo',
    description: 'Association links that an entitlement has to other entitlements.',
  },
)

export type GoogleCloudChannelV1alpha1AssociationInfo = Static<
  typeof GoogleCloudChannelV1alpha1AssociationInfoSchema
>

export const GoogleCloudChannelV1alpha1ChannelPartnerEventSchema = Type.Object(
  {
    channelPartner: Type.Optional(
      Type.String({
        description:
          'Resource name for the Channel Partner Link. Channel_partner uses the format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}',
      }),
    ),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('LINK_STATE_CHANGED'),
          Type.Literal('PARTNER_ADVANTAGE_INFO_CHANGED'),
        ],
        { description: 'Type of event performed on the Channel Partner.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1ChannelPartnerEvent',
    description:
      'Represents Pub/Sub messages about updates to a Channel Partner. You can retrieve updated values through the ChannelPartnerLinks API.',
  },
)

export type GoogleCloudChannelV1alpha1ChannelPartnerEvent = Static<
  typeof GoogleCloudChannelV1alpha1ChannelPartnerEventSchema
>

export const GoogleCloudChannelV1alpha1ColumnSchema = Type.Object(
  {
    columnId: Type.Optional(
      Type.String({
        description:
          'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
      }),
    ),
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_TYPE_UNSPECIFIED'),
          Type.Literal('STRING'),
          Type.Literal('INT'),
          Type.Literal('DECIMAL'),
          Type.Literal('MONEY'),
          Type.Literal('DATE'),
          Type.Literal('DATE_TIME'),
        ],
        { description: 'The type of the values for this column.' },
      ),
    ),
    displayName: Type.Optional(Type.String({ description: "The column's display name." })),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1Column',
    description:
      'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
  },
)

export type GoogleCloudChannelV1alpha1Column = Static<typeof GoogleCloudChannelV1alpha1ColumnSchema>

export const GoogleCloudChannelV1alpha1PeriodSchema = Type.Object(
  {
    duration: Type.Optional(
      Type.Integer({ description: 'Total duration of Period Type defined.' }),
    ),
    periodType: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERIOD_TYPE_UNSPECIFIED'),
          Type.Literal('DAY'),
          Type.Literal('MONTH'),
          Type.Literal('YEAR'),
        ],
        { description: 'Period Type.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1Period',
    description: 'Represents period in days/months/years.',
  },
)

export type GoogleCloudChannelV1alpha1Period = Static<typeof GoogleCloudChannelV1alpha1PeriodSchema>

export const GoogleCloudChannelV1alpha1RenewalSettingsSchema = Type.Object(
  {
    disableCommitment: Type.Optional(
      Type.Boolean({
        description:
          'If true, disables commitment-based offer on renewal and switches to flexible or pay as you go. Deprecated: Use `payment_plan` instead.',
      }),
    ),
    enableRenewal: Type.Optional(
      Type.Boolean({ description: 'If false, the plan will be completed at the end date.' }),
    ),
    paymentCycle: Type.Optional(GoogleCloudChannelV1alpha1PeriodSchema),
    paymentOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAYMENT_OPTION_UNSPECIFIED'),
          Type.Literal('ANNUAL'),
          Type.Literal('MONTHLY'),
        ],
        { description: 'Set if enable_renewal=true. Deprecated: Use `payment_cycle` instead.' },
      ),
    ),
    paymentPlan: Type.Optional(
      Type.Union(
        [
          Type.Literal('PAYMENT_PLAN_UNSPECIFIED'),
          Type.Literal('COMMITMENT'),
          Type.Literal('FLEXIBLE'),
          Type.Literal('FREE'),
          Type.Literal('TRIAL'),
          Type.Literal('OFFLINE'),
        ],
        { description: 'Describes how a reseller will be billed.' },
      ),
    ),
    resizeUnitCount: Type.Optional(
      Type.Boolean({
        description:
          'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
      }),
    ),
    scheduledRenewalOffer: Type.Optional(
      Type.String({
        description:
          'Output only. The offer resource name that the entitlement will renew on at the end date. Takes the form: accounts/{account_id}/offers/{offer_id}.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1RenewalSettings',
    description: 'Renewal settings for renewable Offers.',
  },
)

export type GoogleCloudChannelV1alpha1RenewalSettings = Static<
  typeof GoogleCloudChannelV1alpha1RenewalSettingsSchema
>

export const GoogleCloudChannelV1alpha1CommitmentSettingsSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: 'Output only. Commitment end timestamp.', readOnly: true }),
    ),
    renewalSettings: Type.Optional(GoogleCloudChannelV1alpha1RenewalSettingsSchema),
    startTime: Type.Optional(
      Type.String({ description: 'Output only. Commitment start timestamp.', readOnly: true }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1CommitmentSettings',
    description: 'Commitment settings for commitment-based offers.',
  },
)

export type GoogleCloudChannelV1alpha1CommitmentSettings = Static<
  typeof GoogleCloudChannelV1alpha1CommitmentSettingsSchema
>

export const GoogleCloudChannelV1alpha1CustomerEventSchema = Type.Object(
  {
    customer: Type.Optional(
      Type.String({
        description:
          'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
      }),
    ),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('PRIMARY_DOMAIN_CHANGED'),
          Type.Literal('PRIMARY_DOMAIN_VERIFIED'),
        ],
        { description: 'Type of event which happened on the customer.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1CustomerEvent',
    description: 'Represents Pub/Sub message content describing customer update.',
  },
)

export type GoogleCloudChannelV1alpha1CustomerEvent = Static<
  typeof GoogleCloudChannelV1alpha1CustomerEventSchema
>

export const GoogleCloudChannelV1alpha1DateRangeSchema = Type.Object(
  {
    invoiceEndDate: Type.Optional(GoogleTypeDateSchema),
    invoiceStartDate: Type.Optional(GoogleTypeDateSchema),
    usageEndDateTime: Type.Optional(GoogleTypeDateTimeSchema),
    usageStartDateTime: Type.Optional(GoogleTypeDateTimeSchema),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1DateRange',
    description: 'A representation of usage or invoice date ranges.',
  },
)

export type GoogleCloudChannelV1alpha1DateRange = Static<
  typeof GoogleCloudChannelV1alpha1DateRangeSchema
>

export const GoogleCloudChannelV1alpha1ValueSchema = Type.Object(
  {
    boolValue: Type.Optional(Type.Boolean({ description: 'Represents a boolean value.' })),
    doubleValue: Type.Optional(Type.Number({ description: 'Represents a double value.' })),
    int64Value: Type.Optional(Type.String({ description: 'Represents an int64 value.' })),
    protoValue: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: "Represents an 'Any' proto value." },
      ),
    ),
    stringValue: Type.Optional(Type.String({ description: 'Represents a string value.' })),
  },
  { ref: 'GoogleCloudChannelV1alpha1Value', description: 'Data type and value of a parameter.' },
)

export type GoogleCloudChannelV1alpha1Value = Static<typeof GoogleCloudChannelV1alpha1ValueSchema>

export const GoogleCloudChannelV1alpha1ParameterSchema = Type.Object(
  {
    editable: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the parameter.' })),
    value: Type.Optional(GoogleCloudChannelV1alpha1ValueSchema),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1Parameter',
    description: 'Definition for extended entitlement parameters.',
  },
)

export type GoogleCloudChannelV1alpha1Parameter = Static<
  typeof GoogleCloudChannelV1alpha1ParameterSchema
>

export const GoogleCloudChannelV1alpha1ProvisionedServiceSchema = Type.Object(
  {
    productId: Type.Optional(
      Type.String({
        description:
          'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      }),
    ),
    provisioningId: Type.Optional(
      Type.String({
        description:
          'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
        readOnly: true,
      }),
    ),
    skuId: Type.Optional(
      Type.String({
        description:
          'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1ProvisionedService',
    description: 'Service provisioned for an entitlement.',
  },
)

export type GoogleCloudChannelV1alpha1ProvisionedService = Static<
  typeof GoogleCloudChannelV1alpha1ProvisionedServiceSchema
>

export const GoogleCloudChannelV1alpha1TrialSettingsSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description:
          'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
      }),
    ),
    trial: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
      }),
    ),
  },
  { ref: 'GoogleCloudChannelV1alpha1TrialSettings', description: 'Settings for trial offers.' },
)

export type GoogleCloudChannelV1alpha1TrialSettings = Static<
  typeof GoogleCloudChannelV1alpha1TrialSettingsSchema
>

export const GoogleCloudChannelV1alpha1EntitlementSchema = Type.Object(
  {
    assignedUnits: Type.Optional(
      Type.Integer({
        description:
          'The current number of users that are assigned a license for the product defined in provisioned_service.skuId. Read-only. Deprecated: Use `parameters` instead.',
      }),
    ),
    associationInfo: Type.Optional(GoogleCloudChannelV1alpha1AssociationInfoSchema),
    channelPartnerId: Type.Optional(
      Type.String({
        description:
          "Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is generally used in 2-tier ordering, where the order is placed by a top-level distributor on behalf of their channel partner or reseller. Required for distributors. Deprecated: `channel_partner_id` has been moved to the Customer.",
      }),
    ),
    commitmentSettings: Type.Optional(GoogleCloudChannelV1alpha1CommitmentSettingsSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the entitlement is created.',
        readOnly: true,
      }),
    ),
    maxUnits: Type.Optional(
      Type.Integer({
        description:
          'Maximum number of units for a non commitment-based Offer, such as Flexible, Trial or Free entitlements. For commitment-based entitlements, this is a read-only field, which only the internal support team can update. Deprecated: Use `parameters` instead.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
        readOnly: true,
      }),
    ),
    numUnits: Type.Optional(
      Type.Integer({
        description:
          'Number of units for a commitment-based Offer. For example, for seat-based Offers, this would be the number of seats; for license-based Offers, this would be the number of licenses. Required for creating commitment-based Offers. Deprecated: Use `parameters` instead.',
      }),
    ),
    offer: Type.Optional(
      Type.String({
        description:
          'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(GoogleCloudChannelV1alpha1ParameterSchema, {
        description:
          'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
      }),
    ),
    provisionedService: Type.Optional(GoogleCloudChannelV1alpha1ProvisionedServiceSchema),
    provisioningState: Type.Optional(
      Type.Union(
        [
          Type.Literal('PROVISIONING_STATE_UNSPECIFIED'),
          Type.Literal('ACTIVE'),
          Type.Literal('CANCELED'),
          Type.Literal('COMPLETE'),
          Type.Literal('PENDING'),
          Type.Literal('SUSPENDED'),
        ],
        {
          description: 'Output only. Current provisioning state of the entitlement.',
          readOnly: true,
        },
      ),
    ),
    purchaseOrderId: Type.Optional(
      Type.String({
        description:
          'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
      }),
    ),
    suspensionReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SUSPENSION_REASON_UNSPECIFIED'),
          Type.Literal('RESELLER_INITIATED'),
          Type.Literal('TRIAL_ENDED'),
          Type.Literal('RENEWAL_WITH_TYPE_CANCEL'),
          Type.Literal('PENDING_TOS_ACCEPTANCE'),
          Type.Literal('OTHER'),
        ]),
        {
          description:
            'Output only. Enumerable of all current suspension reasons for an entitlement.',
          readOnly: true,
        },
      ),
    ),
    trialSettings: Type.Optional(GoogleCloudChannelV1alpha1TrialSettingsSchema),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time at which the entitlement is updated.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1Entitlement',
    description: "An entitlement is a representation of a customer's ability to use a service.",
  },
)

export type GoogleCloudChannelV1alpha1Entitlement = Static<
  typeof GoogleCloudChannelV1alpha1EntitlementSchema
>

export const GoogleCloudChannelV1alpha1EntitlementEventSchema = Type.Object(
  {
    entitlement: Type.Optional(
      Type.String({
        description:
          'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      }),
    ),
    eventType: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('CREATED'),
          Type.Literal('PRICE_PLAN_SWITCHED'),
          Type.Literal('COMMITMENT_CHANGED'),
          Type.Literal('RENEWED'),
          Type.Literal('SUSPENDED'),
          Type.Literal('ACTIVATED'),
          Type.Literal('CANCELLED'),
          Type.Literal('SKU_CHANGED'),
          Type.Literal('RENEWAL_SETTING_CHANGED'),
          Type.Literal('PAID_SERVICE_STARTED'),
          Type.Literal('LICENSE_ASSIGNMENT_CHANGED'),
          Type.Literal('LICENSE_CAP_CHANGED'),
        ],
        { description: 'Type of event which happened on the entitlement.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1EntitlementEvent',
    description: 'Represents Pub/Sub message content describing entitlement update.',
  },
)

export type GoogleCloudChannelV1alpha1EntitlementEvent = Static<
  typeof GoogleCloudChannelV1alpha1EntitlementEventSchema
>

export const GoogleCloudChannelV1alpha1OperationMetadataSchema = Type.Object(
  {
    operationType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATION_TYPE_UNSPECIFIED'),
          Type.Literal('CREATE_ENTITLEMENT'),
          Type.Literal('CHANGE_QUANTITY'),
          Type.Literal('CHANGE_RENEWAL_SETTINGS'),
          Type.Literal('CHANGE_PLAN'),
          Type.Literal('START_PAID_SERVICE'),
          Type.Literal('CHANGE_SKU'),
          Type.Literal('ACTIVATE_ENTITLEMENT'),
          Type.Literal('SUSPEND_ENTITLEMENT'),
          Type.Literal('CANCEL_ENTITLEMENT'),
          Type.Literal('TRANSFER_ENTITLEMENTS'),
          Type.Literal('TRANSFER_ENTITLEMENTS_TO_GOOGLE'),
          Type.Literal('CHANGE_OFFER'),
          Type.Literal('CHANGE_PARAMETERS'),
          Type.Literal('PROVISION_CLOUD_IDENTITY'),
        ],
        { description: 'The RPC that initiated this Long Running Operation.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1OperationMetadata',
    description: 'Provides contextual information about a google.longrunning.Operation.',
  },
)

export type GoogleCloudChannelV1alpha1OperationMetadata = Static<
  typeof GoogleCloudChannelV1alpha1OperationMetadataSchema
>

export const GoogleCloudChannelV1alpha1ReportSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Array(GoogleCloudChannelV1alpha1ColumnSchema, {
        description:
          'The list of columns included in the report. This defines the schema of the report results.',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'A description of other aspects of the report, such as the products it supports.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'A human-readable name for this report.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1Report',
    description:
      'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
  },
)

export type GoogleCloudChannelV1alpha1Report = Static<typeof GoogleCloudChannelV1alpha1ReportSchema>

export const GoogleCloudChannelV1alpha1ReportStatusSchema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({ description: "The report generation's completion time." }),
    ),
    startTime: Type.Optional(Type.String({ description: "The report generation's start time." })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('STARTED'),
          Type.Literal('WRITING'),
          Type.Literal('AVAILABLE'),
          Type.Literal('FAILED'),
        ],
        { description: 'The current state of the report generation process.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1ReportStatus',
    description: 'Status of a report generation process.',
  },
)

export type GoogleCloudChannelV1alpha1ReportStatus = Static<
  typeof GoogleCloudChannelV1alpha1ReportStatusSchema
>

export const GoogleCloudChannelV1alpha1ReportJobSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
      }),
    ),
    reportStatus: Type.Optional(GoogleCloudChannelV1alpha1ReportStatusSchema),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1ReportJob',
    description:
      'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
  },
)

export type GoogleCloudChannelV1alpha1ReportJob = Static<
  typeof GoogleCloudChannelV1alpha1ReportJobSchema
>

export const GoogleCloudChannelV1alpha1ReportResultsMetadataSchema = Type.Object(
  {
    dateRange: Type.Optional(GoogleCloudChannelV1alpha1DateRangeSchema),
    precedingDateRange: Type.Optional(GoogleCloudChannelV1alpha1DateRangeSchema),
    report: Type.Optional(GoogleCloudChannelV1alpha1ReportSchema),
    rowCount: Type.Optional(
      Type.String({ description: 'The total number of rows of data in the final report.' }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1ReportResultsMetadata',
    description:
      'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
  },
)

export type GoogleCloudChannelV1alpha1ReportResultsMetadata = Static<
  typeof GoogleCloudChannelV1alpha1ReportResultsMetadataSchema
>

export const GoogleCloudChannelV1alpha1RunReportJobResponseSchema = Type.Object(
  {
    reportJob: Type.Optional(GoogleCloudChannelV1alpha1ReportJobSchema),
    reportMetadata: Type.Optional(GoogleCloudChannelV1alpha1ReportResultsMetadataSchema),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1RunReportJobResponse',
    description: 'Response message for CloudChannelReportsService.RunReportJob.',
  },
)

export type GoogleCloudChannelV1alpha1RunReportJobResponse = Static<
  typeof GoogleCloudChannelV1alpha1RunReportJobResponseSchema
>

export const GoogleCloudChannelV1alpha1SubscriberEventSchema = Type.Object(
  {
    channelPartnerEvent: Type.Optional(GoogleCloudChannelV1alpha1ChannelPartnerEventSchema),
    customerEvent: Type.Optional(GoogleCloudChannelV1alpha1CustomerEventSchema),
    entitlementEvent: Type.Optional(GoogleCloudChannelV1alpha1EntitlementEventSchema),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1SubscriberEvent',
    description:
      'Represents information which resellers will get as part of notification from Pub/Sub.',
  },
)

export type GoogleCloudChannelV1alpha1SubscriberEvent = Static<
  typeof GoogleCloudChannelV1alpha1SubscriberEventSchema
>

export const GoogleCloudChannelV1alpha1TransferEntitlementsResponseSchema = Type.Object(
  {
    entitlements: Type.Optional(
      Type.Array(GoogleCloudChannelV1alpha1EntitlementSchema, {
        description: 'The transferred entitlements.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudChannelV1alpha1TransferEntitlementsResponse',
    description:
      'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
  },
)

export type GoogleCloudChannelV1alpha1TransferEntitlementsResponse = Static<
  typeof GoogleCloudChannelV1alpha1TransferEntitlementsResponseSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleLongrunningCancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type GoogleLongrunningCancelOperationRequest = Static<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
