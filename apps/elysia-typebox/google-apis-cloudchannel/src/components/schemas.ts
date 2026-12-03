import { t } from 'elysia'

export const GoogleCloudChannelV1ActivateEntitlementRequestSchema = t.Object(
  {
    requestId: t.Optional(
      t.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.ActivateEntitlement.' },
)

export const GoogleCloudChannelV1AdminUserSchema = t.Object(
  {
    email: t.Optional(t.String({ description: 'Primary email of the admin user.' })),
    familyName: t.Optional(t.String({ description: 'Family name of the admin user.' })),
    givenName: t.Optional(t.String({ description: 'Given name of the admin user.' })),
  },
  { description: 'Information needed to create an Admin User for Google Workspace.' },
)

export const GoogleCloudChannelV1AssociationInfoSchema = t.Object(
  {
    baseEntitlement: t.Optional(
      t.String({
        description: 'The name of the base entitlement, for which this entitlement is an add-on.',
      }),
    ),
  },
  { description: 'Association links that an entitlement has to other entitlements.' },
)

export const GoogleCloudChannelV1CancelEntitlementRequestSchema = t.Object(
  {
    requestId: t.Optional(
      t.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.CancelEntitlement.' },
)

export const GoogleCloudChannelV1ValueSchema = t.Object(
  {
    boolValue: t.Optional(t.Boolean({ description: 'Represents a boolean value.' })),
    doubleValue: t.Optional(
      t.Number({ format: 'double', description: 'Represents a double value.' }),
    ),
    int64Value: t.Optional(t.String({ description: 'Represents an int64 value.' })),
    protoValue: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: "Represents an 'Any' proto value." }),
    ),
    stringValue: t.Optional(t.String({ description: 'Represents a string value.' })),
  },
  { description: 'Data type and value of a parameter.' },
)

export const GoogleCloudChannelV1ParameterSchema = t.Object(
  {
    editable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the parameter.' })),
    value: t.Optional(GoogleCloudChannelV1ValueSchema),
  },
  { description: 'Definition for extended entitlement parameters.' },
)

export const GoogleCloudChannelV1ChangeOfferRequestSchema = t.Object(
  {
    offer: t.Optional(
      t.String({
        description: 'Required. New Offer. Format: accounts/{account_id}/offers/{offer_id}.',
      }),
    ),
    parameters: t.Optional(
      t.Array(GoogleCloudChannelV1ParameterSchema, {
        description:
          'Optional. Parameters needed to purchase the Offer. To view the available Parameters refer to the Offer.parameter_definitions from the desired offer.',
      }),
    ),
    purchaseOrderId: t.Optional(
      t.String({ description: 'Optional. Purchase order id provided by the reseller.' }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.ChangeOffer.' },
)

export const GoogleCloudChannelV1ChangeParametersRequestSchema = t.Object(
  {
    parameters: t.Optional(
      t.Array(GoogleCloudChannelV1ParameterSchema, {
        description:
          'Required. Entitlement parameters to update. You can only change editable parameters. To view the available Parameters for a request, refer to the Offer.parameter_definitions from the desired offer.',
      }),
    ),
    purchaseOrderId: t.Optional(
      t.String({ description: 'Optional. Purchase order ID provided by the reseller.' }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.ChangeParametersRequest.' },
)

export const GoogleCloudChannelV1PeriodSchema = t.Object(
  {
    duration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total duration of Period Type defined.',
      }),
    ),
    periodType: t.Optional(
      t.UnionEnum(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR'], {
        description: 'Period Type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents period in days/months/years.' },
)

export const GoogleCloudChannelV1RenewalSettingsSchema = t.Object(
  {
    enableRenewal: t.Optional(
      t.Boolean({ description: 'If false, the plan will be completed at the end date.' }),
    ),
    paymentCycle: t.Optional(GoogleCloudChannelV1PeriodSchema),
    paymentPlan: t.Optional(
      t.UnionEnum(
        ['PAYMENT_PLAN_UNSPECIFIED', 'COMMITMENT', 'FLEXIBLE', 'FREE', 'TRIAL', 'OFFLINE'],
        { description: 'Describes how a reseller will be billed.', default: undefined },
      ),
    ),
    resizeUnitCount: t.Optional(
      t.Boolean({
        description:
          'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
      }),
    ),
  },
  { description: 'Renewal settings for renewable Offers.' },
)

export const GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema = t.Object(
  {
    renewalSettings: t.Optional(GoogleCloudChannelV1RenewalSettingsSchema),
    requestId: t.Optional(
      t.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.ChangeRenewalSettings.' },
)

export const GoogleCloudChannelV1EduDataSchema = t.Object(
  {
    instituteSize: t.Optional(
      t.UnionEnum(
        [
          'INSTITUTE_SIZE_UNSPECIFIED',
          'SIZE_1_100',
          'SIZE_101_500',
          'SIZE_501_1000',
          'SIZE_1001_2000',
          'SIZE_2001_5000',
          'SIZE_5001_10000',
          'SIZE_10001_OR_MORE',
        ],
        { description: 'Size of the institute.', default: undefined },
      ),
    ),
    instituteType: t.Optional(
      t.UnionEnum(['INSTITUTE_TYPE_UNSPECIFIED', 'K12', 'UNIVERSITY'], {
        description: 'Designated institute type of customer.',
        default: undefined,
      }),
    ),
    website: t.Optional(
      t.String({ description: "Web address for the edu customer's institution." }),
    ),
  },
  { description: 'Required Edu Attributes' },
)

export const GoogleCloudChannelV1CloudIdentityInfoSchema = t.Object(
  {
    adminConsoleUri: t.ReadonlyOptional(
      t.String({
        description: "Output only. URI of Customer's Admin console dashboard.",
        readOnly: true,
      }),
    ),
    alternateEmail: t.Optional(t.String({ description: 'The alternate email.' })),
    customerType: t.Optional(
      t.UnionEnum(['CUSTOMER_TYPE_UNSPECIFIED', 'DOMAIN', 'TEAM'], {
        description: 'CustomerType indicates verification type needed for using services.',
        default: undefined,
      }),
    ),
    eduData: t.Optional(GoogleCloudChannelV1EduDataSchema),
    isDomainVerified: t.ReadonlyOptional(
      t.Boolean({
        description:
          "Output only. Whether the domain is verified. This field is not returned for a Customer's cloud_identity_info resource. Partners can use the domains.get() method of the Workspace SDK's Directory API, or listen to the PRIMARY_DOMAIN_VERIFIED Pub/Sub event in to track domain verification of their resolve Workspace customers.",
        readOnly: true,
      }),
    ),
    languageCode: t.Optional(t.String({ description: 'Language code.' })),
    phoneNumber: t.Optional(
      t.String({ description: 'Phone number associated with the Cloud Identity.' }),
    ),
    primaryDomain: t.ReadonlyOptional(
      t.String({ description: 'Output only. The primary domain name.', readOnly: true }),
    ),
  },
  { description: 'Cloud Identity information for the Cloud Channel Customer.' },
)

export const GoogleCloudChannelV1ChannelPartnerLinkSchema = t.Object(
  {
    channelPartnerCloudIdentityInfo: t.ReadonlyOptional(
      GoogleCloudChannelV1CloudIdentityInfoSchema,
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp of when the channel partner link is created.',
        readOnly: true,
      }),
    ),
    inviteLinkUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. URI of the web page where partner accepts the link invitation.',
        readOnly: true,
      }),
    ),
    linkState: t.Optional(
      t.UnionEnum(
        ['CHANNEL_PARTNER_LINK_STATE_UNSPECIFIED', 'INVITED', 'ACTIVE', 'REVOKED', 'SUSPENDED'],
        { description: 'Required. State of the channel partner link.', default: undefined },
      ),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name for the channel partner link, in the format accounts/{account_id}/channelPartnerLinks/{id}.',
        readOnly: true,
      }),
    ),
    publicId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Public identifier that a customer must use to generate a transfer token to move to this distributor-reseller combination.',
        readOnly: true,
      }),
    ),
    resellerCloudIdentityId: t.Optional(
      t.String({ description: 'Required. Cloud Identity ID of the linked reseller.' }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Timestamp of when the channel partner link is updated.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Entity representing a link between distributors and their indirect resellers in an n-tier resale channel.',
  },
)

export const GoogleTypeDecimalSchema = t.Object(
  {
    value: t.Optional(
      t.String({
        description:
          "The decimal value, as a string. The string representation consists of an optional sign, `+` (`U+002B`) or `-` (`U+002D`), followed by a sequence of zero or more decimal digits (\"the integer\"), optionally followed by a fraction, optionally followed by an exponent. An empty string **should** be interpreted as `0`. The fraction consists of a decimal point followed by zero or more decimal digits. The string must contain at least one digit in either the integer or the fraction. The number formed by the sign, the integer and the fraction is referred to as the significand. The exponent consists of the character `e` (`U+0065`) or `E` (`U+0045`) followed by one or more decimal digits. Services **should** normalize decimal values before storing them by: - Removing an explicitly-provided `+` sign (`+2.5` -> `2.5`). - Replacing a zero-length integer value with `0` (`.5` -> `0.5`). - Coercing the exponent character to upper-case, with explicit sign (`2.5e8` -> `2.5E+8`). - Removing an explicitly-provided zero exponent (`2.5E0` -> `2.5`). Services **may** perform additional normalization based on its own needs and the internal decimal implementation selected, such as shifting the decimal point and exponent value together (example: `2.5E-1` <-> `0.25`). Additionally, services **may** preserve trailing zeroes in the fraction to indicate increased precision, but are not required to do so. Note that only the `.` character is supported to divide the integer and the fraction; `,` **should not** be supported regardless of locale. Additionally, thousand separators **should not** be supported. If a service does support them, values **must** be normalized. The ENBF grammar is: DecimalString = '' | [Sign] Significand [Exponent]; Sign = '+' | '-'; Significand = Digits '.' | [Digits] '.' Digits; Exponent = ('e' | 'E') [Sign] Digits; Digits = { '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' }; Services **should** clearly document the range of supported values, the maximum supported precision (total number of digits), and, if applicable, the scale (number of digits after the decimal point), as well as how it behaves when receiving out-of-bounds values. Services **may** choose to accept values passed as input even when the value has a higher precision or scale than the service supports, and **should** round the value to fit the supported scale. Alternatively, the service **may** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if precision would be lost. Services **should** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if the service receives a value outside of the supported range.",
      }),
    ),
  },
  {
    description:
      "A representation of a decimal value, such as 2.5. Clients may convert values into language-native decimal formats, such as Java's BigDecimal or Python's decimal.Decimal. [BigDecimal]: https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/math/BigDecimal.html [decimal.Decimal]: https://docs.python.org/3/library/decimal.html",
  },
)

export const GoogleCloudChannelV1PercentageAdjustmentSchema = t.Object(
  { percentage: t.Optional(GoogleTypeDecimalSchema) },
  { description: 'An adjustment that applies a flat markup or markdown to an entire bill.' },
)

export const GoogleCloudChannelV1RepricingAdjustmentSchema = t.Object(
  { percentageAdjustment: t.Optional(GoogleCloudChannelV1PercentageAdjustmentSchema) },
  { description: 'A type that represents the various adjustments you can apply to a bill.' },
)

export const GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema = t.Object(
  {},
  {
    description:
      'Applies the repricing configuration at the channel partner level. The channel partner value is derived from the resource name. Takes an empty json object.',
  },
)

export const GoogleCloudChannelV1SkuGroupConditionSchema = t.Object(
  {
    skuGroup: t.Optional(
      t.String({
        description:
          'Specifies a SKU group (https://cloud.google.com/skus/sku-groups). Resource name of SKU group. Format: accounts/{account}/skuGroups/{sku_group}. Example: "accounts/C01234/skuGroups/3d50fd57-3157-4577-a5a9-a219b8490041".',
      }),
    ),
  },
  {
    description:
      'A condition that applies the override if a line item SKU is found in the SKU group.',
  },
)

export const GoogleCloudChannelV1RepricingConditionSchema = t.Object(
  { skuGroupCondition: t.Optional(GoogleCloudChannelV1SkuGroupConditionSchema) },
  {
    description:
      'Represents the various repricing conditions you can use for a conditional override.',
  },
)

export const GoogleCloudChannelV1ConditionalOverrideSchema = t.Object(
  {
    adjustment: t.Optional(GoogleCloudChannelV1RepricingAdjustmentSchema),
    rebillingBasis: t.Optional(
      t.UnionEnum(['REBILLING_BASIS_UNSPECIFIED', 'COST_AT_LIST', 'DIRECT_CUSTOMER_COST'], {
        description:
          'Required. The RebillingBasis to use for the applied override. Shows the relative cost based on your repricing costs.',
        default: undefined,
      }),
    ),
    repricingCondition: t.Optional(GoogleCloudChannelV1RepricingConditionSchema),
  },
  { description: 'Specifies the override to conditionally apply.' },
)

export const GoogleTypeDateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema = t.Object(
  {
    entitlement: t.Optional(
      t.String({
        description:
          'Resource name of the entitlement. Format: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      }),
    ),
  },
  { description: 'Applies the repricing configuration at the entitlement level.' },
)

export const GoogleCloudChannelV1RepricingConfigSchema = t.Object(
  {
    adjustment: t.Optional(GoogleCloudChannelV1RepricingAdjustmentSchema),
    channelPartnerGranularity: t.Optional(
      GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema,
    ),
    conditionalOverrides: t.Optional(
      t.Array(GoogleCloudChannelV1ConditionalOverrideSchema, {
        description:
          "The conditional overrides to apply for this configuration. If you list multiple overrides, only the first valid override is used. If you don't list any overrides, the API uses the normal adjustment and rebilling basis.",
      }),
    ),
    effectiveInvoiceMonth: t.Optional(GoogleTypeDateSchema),
    entitlementGranularity: t.Optional(
      GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema,
    ),
    rebillingBasis: t.Optional(
      t.UnionEnum(['REBILLING_BASIS_UNSPECIFIED', 'COST_AT_LIST', 'DIRECT_CUSTOMER_COST'], {
        description:
          'Required. The RebillingBasis to use for this bill. Specifies the relative cost based on repricing costs you will apply.',
        default: undefined,
      }),
    ),
  },
  { description: 'Configuration for repricing a Google bill over a period of time.' },
)

export const GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of the ChannelPartnerRepricingConfig. Format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}/channelPartnerRepricingConfigs/{id}.',
        readOnly: true,
      }),
    ),
    repricingConfig: t.Optional(GoogleCloudChannelV1RepricingConfigSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Configuration for how a distributor will rebill a channel partner (also known as a distributor-authorized reseller).',
  },
)

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema = t.Object(
  {
    domain: t.Optional(
      t.String({ description: 'Required. Domain to fetch for Cloud Identity account customer.' }),
    ),
  },
  { description: 'Request message for CloudChannelService.CheckCloudIdentityAccountsExist.' },
)

export const GoogleCloudChannelV1CloudIdentityCustomerAccountSchema = t.Object(
  {
    customerCloudIdentityId: t.Optional(
      t.String({ description: 'If existing = true, the Cloud Identity ID of the customer.' }),
    ),
    customerName: t.Optional(
      t.String({
        description:
          'If owned = true, the name of the customer that owns the Cloud Identity account. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
      }),
    ),
    existing: t.Optional(
      t.Boolean({
        description: 'Returns true if a Cloud Identity account exists for a specific domain.',
      }),
    ),
    owned: t.Optional(
      t.Boolean({
        description:
          'Returns true if the Cloud Identity account is associated with a customer of the Channel Services partner.',
      }),
    ),
  },
  {
    description:
      'Entity representing a Cloud Identity account that may be associated with a Channel Services API partner.',
  },
)

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema = t.Object(
  {
    cloudIdentityAccounts: t.Optional(
      t.Array(GoogleCloudChannelV1CloudIdentityCustomerAccountSchema, {
        description: 'The Cloud Identity accounts associated with the domain.',
      }),
    ),
  },
  { description: 'Response message for CloudChannelService.CheckCloudIdentityAccountsExist.' },
)

export const GoogleCloudChannelV1ColumnSchema = t.Object(
  {
    columnId: t.Optional(
      t.String({
        description:
          'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
      }),
    ),
    dataType: t.Optional(
      t.UnionEnum(
        ['DATA_TYPE_UNSPECIFIED', 'STRING', 'INT', 'DECIMAL', 'MONEY', 'DATE', 'DATE_TIME'],
        { description: 'The type of the values for this column.', default: undefined },
      ),
    ),
    displayName: t.Optional(t.String({ description: "The column's display name." })),
  },
  {
    description:
      'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
  },
)

export const GoogleCloudChannelV1CommitmentSettingsSchema = t.Object(
  {
    endTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Commitment end timestamp.', readOnly: true }),
    ),
    renewalSettings: t.Optional(GoogleCloudChannelV1RenewalSettingsSchema),
    startTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Commitment start timestamp.', readOnly: true }),
    ),
  },
  { description: 'Commitment settings for commitment-based offers.' },
)

export const GoogleCloudChannelV1CustomerConstraintsSchema = t.Object(
  {
    allowedCustomerTypes: t.Optional(
      t.Array(
        t.UnionEnum(['CUSTOMER_TYPE_UNSPECIFIED', 'DOMAIN', 'TEAM'], { default: undefined }),
        { description: 'Allowed Customer Type.' },
      ),
    ),
    allowedRegions: t.Optional(
      t.Array(t.String(), { description: 'Allowed geographical regions of the customer.' }),
    ),
    promotionalOrderTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          ['PROMOTIONAL_TYPE_UNSPECIFIED', 'NEW_UPGRADE', 'TRANSFER', 'PROMOTION_SWITCH'],
          { default: undefined },
        ),
        { description: 'Allowed Promotional Order Type. Present for Promotional offers.' },
      ),
    ),
  },
  { description: 'Represents constraints required to purchase the Offer for a customer.' },
)

export const GoogleCloudChannelV1ConstraintsSchema = t.Object(
  { customerConstraints: t.Optional(GoogleCloudChannelV1CustomerConstraintsSchema) },
  { description: 'Represents the constraints for buying the Offer.' },
)

export const GoogleCloudChannelV1ContactInfoSchema = t.Object(
  {
    displayName: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The customer account contact's display name, formatted as a combination of the customer's first and last name.",
        readOnly: true,
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          "The customer account's contact email. Required for entitlements that create admin.google.com accounts, and serves as the customer's username for those accounts. Use this email to invite Team customers.",
      }),
    ),
    firstName: t.Optional(
      t.String({
        description: "The customer account contact's first name. Optional for Team customers.",
      }),
    ),
    lastName: t.Optional(
      t.String({
        description: "The customer account contact's last name. Optional for Team customers.",
      }),
    ),
    phone: t.Optional(t.String({ description: "The customer account's contact phone number." })),
    title: t.Optional(
      t.String({ description: "Optional. The customer account contact's job title." }),
    ),
  },
  { description: 'Contact information for a customer account.' },
)

export const GoogleCloudChannelV1ProvisionedServiceSchema = t.Object(
  {
    productId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      }),
    ),
    provisioningId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
        readOnly: true,
      }),
    ),
    skuId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Service provisioned for an entitlement.' },
)

export const GoogleCloudChannelV1TrialSettingsSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
      }),
    ),
    trial: t.Optional(
      t.Boolean({
        description:
          'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
      }),
    ),
  },
  { description: 'Settings for trial offers.' },
)

export const GoogleCloudChannelV1EntitlementSchema = t.Object(
  {
    associationInfo: t.Optional(GoogleCloudChannelV1AssociationInfoSchema),
    commitmentSettings: t.Optional(GoogleCloudChannelV1CommitmentSettingsSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the entitlement is created.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
        readOnly: true,
      }),
    ),
    offer: t.Optional(
      t.String({
        description:
          'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
      }),
    ),
    parameters: t.Optional(
      t.Array(GoogleCloudChannelV1ParameterSchema, {
        description:
          'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
      }),
    ),
    provisionedService: t.ReadonlyOptional(GoogleCloudChannelV1ProvisionedServiceSchema),
    provisioningState: t.ReadonlyOptional(
      t.UnionEnum(['PROVISIONING_STATE_UNSPECIFIED', 'ACTIVE', 'SUSPENDED'], {
        description: 'Output only. Current provisioning state of the entitlement.',
        readOnly: true,
        default: undefined,
      }),
    ),
    purchaseOrderId: t.Optional(
      t.String({
        description:
          'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
      }),
    ),
    suspensionReasons: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(
          [
            'SUSPENSION_REASON_UNSPECIFIED',
            'RESELLER_INITIATED',
            'TRIAL_ENDED',
            'RENEWAL_WITH_TYPE_CANCEL',
            'PENDING_TOS_ACCEPTANCE',
            'OTHER',
          ],
          { default: undefined },
        ),
        {
          description:
            'Output only. Enumerable of all current suspension reasons for an entitlement.',
          readOnly: true,
        },
      ),
    ),
    trialSettings: t.ReadonlyOptional(GoogleCloudChannelV1TrialSettingsSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the entitlement is updated.',
        readOnly: true,
      }),
    ),
  },
  { description: "An entitlement is a representation of a customer's ability to use a service." },
)

export const GoogleCloudChannelV1CreateEntitlementRequestSchema = t.Object(
  {
    entitlement: t.Optional(GoogleCloudChannelV1EntitlementSchema),
    requestId: t.Optional(
      t.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.CreateEntitlement' },
)

export const GoogleTypePostalAddressSchema = t.Object(
  {
    addressLines: t.Optional(
      t.Array(t.String(), {
        description:
          'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
      }),
    ),
    administrativeArea: t.Optional(
      t.String({
        description:
          'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
      }),
    ),
    locality: t.Optional(
      t.String({
        description:
          'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
      }),
    ),
    organization: t.Optional(
      t.String({ description: 'Optional. The name of the organization at the address.' }),
    ),
    postalCode: t.Optional(
      t.String({
        description:
          'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
      }),
    ),
    recipients: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
      }),
    ),
    regionCode: t.Optional(
      t.String({
        description:
          'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
      }),
    ),
    revision: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
      }),
    ),
    sortingCode: t.Optional(
      t.String({
        description:
          'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
      }),
    ),
    sublocality: t.Optional(
      t.String({
        description:
          'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
      }),
    ),
  },
  {
    description:
      'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
  },
)

export const GoogleCloudChannelV1CustomerSchema = t.Object(
  {
    alternateEmail: t.Optional(
      t.String({
        description:
          'Secondary contact email. You need to provide an alternate email to create different domains if a primary contact email already exists. Users will receive a notification with credentials when you create an admin.google.com account. Secondary emails are also recovery email addresses. Alternate emails are optional when you create Team customers.',
      }),
    ),
    channelPartnerId: t.Optional(
      t.String({
        description:
          "Cloud Identity ID of the customer's channel partner. Populated only if a channel partner exists for this customer.",
      }),
    ),
    cloudIdentityId: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The customer's Cloud Identity ID if the customer has a Cloud Identity resource.",
        readOnly: true,
      }),
    ),
    cloudIdentityInfo: t.ReadonlyOptional(GoogleCloudChannelV1CloudIdentityInfoSchema),
    correlationId: t.Optional(
      t.String({
        description:
          'Optional. External CRM ID for the customer. Populated only if a CRM ID exists for this customer.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when the customer was created.', readOnly: true }),
    ),
    domain: t.Optional(
      t.String({
        description:
          "Required. The customer's primary domain. Must match the primary contact email's domain.",
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
        readOnly: true,
      }),
    ),
    orgDisplayName: t.Optional(
      t.String({
        description: 'Required. Name of the organization that the customer entity represents.',
      }),
    ),
    orgPostalAddress: t.Optional(GoogleTypePostalAddressSchema),
    primaryContactInfo: t.Optional(GoogleCloudChannelV1ContactInfoSchema),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when the customer was updated.', readOnly: true }),
    ),
  },
  { description: 'Entity representing a customer of a reseller or distributor.' },
)

export const GoogleCloudChannelV1CustomerEventSchema = t.Object(
  {
    customer: t.Optional(
      t.String({
        description:
          'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
      }),
    ),
    eventType: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'PRIMARY_DOMAIN_CHANGED', 'PRIMARY_DOMAIN_VERIFIED'], {
        description: 'Type of event which happened on the customer.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents Pub/Sub message content describing customer update.' },
)

export const GoogleCloudChannelV1CustomerRepricingConfigSchema = t.Object(
  {
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of the CustomerRepricingConfig. Format: accounts/{account_id}/customers/{customer_id}/customerRepricingConfigs/{id}.',
        readOnly: true,
      }),
    ),
    repricingConfig: t.Optional(GoogleCloudChannelV1RepricingConfigSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Configuration for how a reseller will reprice a Customer.' },
)

export const GoogleTypeTimeZoneSchema = t.Object(
  {
    id: t.Optional(
      t.String({ description: 'IANA Time Zone Database time zone, e.g. "America/New_York".' }),
    ),
    version: t.Optional(
      t.String({ description: 'Optional. IANA Time Zone Database version number, e.g. "2019a".' }),
    ),
  },
  {
    description:
      'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
  },
)

export const GoogleTypeDateTimeSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
      }),
    ),
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
    timeZone: t.Optional(GoogleTypeTimeZoneSchema),
    utcOffset: t.Optional(
      t.String({
        description:
          'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
      }),
    ),
  },
  {
    description:
      "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
  },
)

export const GoogleCloudChannelV1DateRangeSchema = t.Object(
  {
    invoiceEndDate: t.Optional(GoogleTypeDateSchema),
    invoiceStartDate: t.Optional(GoogleTypeDateSchema),
    usageEndDateTime: t.Optional(GoogleTypeDateTimeSchema),
    usageStartDateTime: t.Optional(GoogleTypeDateTimeSchema),
  },
  { description: 'A representation of usage or invoice date ranges.' },
)

export const GoogleCloudChannelV1EntitlementChangeSchema = t.Object(
  {
    activationReason: t.Optional(
      t.UnionEnum(
        [
          'ACTIVATION_REASON_UNSPECIFIED',
          'RESELLER_REVOKED_SUSPENSION',
          'CUSTOMER_ACCEPTED_PENDING_TOS',
          'RENEWAL_SETTINGS_CHANGED',
          'OTHER_ACTIVATION_REASON',
        ],
        { description: "The Entitlement's activation reason", default: undefined },
      ),
    ),
    cancellationReason: t.Optional(
      t.UnionEnum(
        [
          'CANCELLATION_REASON_UNSPECIFIED',
          'SERVICE_TERMINATED',
          'RELATIONSHIP_ENDED',
          'PARTIAL_TRANSFER',
        ],
        { description: 'Cancellation reason for the Entitlement.', default: undefined },
      ),
    ),
    changeType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The change action type.', default: undefined },
      ),
    ),
    createTime: t.Optional(t.String({ description: 'The submitted time of the change.' })),
    entitlement: t.Optional(
      t.String({
        description:
          'Required. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      }),
    ),
    offer: t.Optional(
      t.String({
        description:
          'Required. Resource name of the Offer at the time of change. Takes the form: accounts/{account_id}/offers/{offer_id}.',
      }),
    ),
    operator: t.Optional(
      t.String({
        description:
          "Human-readable identifier that shows what operator made a change. When the operator_type is RESELLER, this is the user's email address. For all other operator types, this is empty.",
      }),
    ),
    operatorType: t.Optional(
      t.UnionEnum(
        [
          'OPERATOR_TYPE_UNSPECIFIED',
          'CUSTOMER_SERVICE_REPRESENTATIVE',
          'SYSTEM',
          'CUSTOMER',
          'RESELLER',
        ],
        { description: 'Operator type responsible for the change.', default: undefined },
      ),
    ),
    otherChangeReason: t.Optional(
      t.String({ description: 'e.g. purchase_number change reason, entered by CRS.' }),
    ),
    parameters: t.Optional(
      t.Array(GoogleCloudChannelV1ParameterSchema, {
        description:
          'Extended parameters, such as: purchase_order_number, gcp_details; internal_correlation_id, long_running_operation_id, order_id; etc.',
      }),
    ),
    provisionedService: t.Optional(GoogleCloudChannelV1ProvisionedServiceSchema),
    suspensionReason: t.Optional(
      t.UnionEnum(
        [
          'SUSPENSION_REASON_UNSPECIFIED',
          'RESELLER_INITIATED',
          'TRIAL_ENDED',
          'RENEWAL_WITH_TYPE_CANCEL',
          'PENDING_TOS_ACCEPTANCE',
          'OTHER',
        ],
        { description: 'Suspension reason for the Entitlement.', default: undefined },
      ),
    ),
  },
  { description: 'Change event entry for Entitlement order history' },
)

export const GoogleCloudChannelV1EntitlementEventSchema = t.Object(
  {
    entitlement: t.Optional(
      t.String({
        description:
          'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      }),
    ),
    eventType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Type of event which happened on the entitlement.', default: undefined },
      ),
    ),
  },
  { description: 'Represents Pub/Sub message content describing entitlement update.' },
)

export const GoogleCloudChannelV1FetchReportResultsRequestSchema = t.Object(
  {
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Optional. Requested page size of the report. The server may return fewer results than requested. If you don't specify a page size, the server uses a sensible default (may change over time). The maximum value is 30,000; the server will change larger values to 30,000.",
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'Optional. A token that specifies a page of results beyond the first page. Obtained through FetchReportResultsResponse.next_page_token of the previous CloudChannelReportsService.FetchReportResults call.',
      }),
    ),
  },
  { description: 'Request message for CloudChannelReportsService.FetchReportResults.' },
)

export const GoogleCloudChannelV1ReportSchema = t.Object(
  {
    columns: t.Optional(
      t.Array(GoogleCloudChannelV1ColumnSchema, {
        description:
          'The list of columns included in the report. This defines the schema of the report results.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A description of other aspects of the report, such as the products it supports.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'A human-readable name for this report.' })),
    name: t.Optional(
      t.String({
        description:
          "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
      }),
    ),
  },
  {
    description:
      'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
  },
)

export const GoogleCloudChannelV1ReportResultsMetadataSchema = t.Object(
  {
    dateRange: t.Optional(GoogleCloudChannelV1DateRangeSchema),
    precedingDateRange: t.Optional(GoogleCloudChannelV1DateRangeSchema),
    report: t.Optional(GoogleCloudChannelV1ReportSchema),
    rowCount: t.Optional(
      t.String({ description: 'The total number of rows of data in the final report.' }),
    ),
  },
  {
    description:
      'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
  },
)

export const GoogleTypeMoneySchema = t.Object(
  {
    currencyCode: t.Optional(
      t.String({ description: 'The three-letter currency code defined in ISO 4217.' }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
      }),
    ),
    units: t.Optional(
      t.String({
        description:
          'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
      }),
    ),
  },
  { description: 'Represents an amount of money with its currency type.' },
)

export const GoogleCloudChannelV1ReportValueSchema = t.Object(
  {
    dateTimeValue: t.Optional(GoogleTypeDateTimeSchema),
    dateValue: t.Optional(GoogleTypeDateSchema),
    decimalValue: t.Optional(GoogleTypeDecimalSchema),
    intValue: t.Optional(t.String({ description: 'A value of type `int`.' })),
    moneyValue: t.Optional(GoogleTypeMoneySchema),
    stringValue: t.Optional(t.String({ description: 'A value of type `string`.' })),
  },
  { description: 'A single report value.' },
)

export const GoogleCloudChannelV1RowSchema = t.Object(
  {
    values: t.Optional(
      t.Array(GoogleCloudChannelV1ReportValueSchema, {
        description: 'The list of values in the row.',
      }),
    ),
  },
  { description: 'A row of report values.' },
)

export const GoogleCloudChannelV1FetchReportResultsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    reportMetadata: t.Optional(GoogleCloudChannelV1ReportResultsMetadataSchema),
    rows: t.Optional(
      t.Array(GoogleCloudChannelV1RowSchema, {
        description:
          "The report's lists of values. Each row follows the settings and ordering of the columns from `report_metadata`.",
      }),
    ),
  },
  {
    description:
      'Response message for CloudChannelReportsService.FetchReportResults. Contains a tabular representation of the report results.',
  },
)

export const GoogleCloudChannelV1ImportCustomerRequestSchema = t.Object(
  {
    authToken: t.Optional(
      t.String({
        description:
          'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
      }),
    ),
    channelPartnerId: t.Optional(
      t.String({
        description:
          "Optional. Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is required for 2-tier transfer scenarios and can be provided via the request Parent binding as well.",
      }),
    ),
    cloudIdentityId: t.Optional(
      t.String({ description: "Required. Customer's Cloud Identity ID" }),
    ),
    customer: t.Optional(
      t.String({
        description:
          'Optional. Specifies the customer that will receive imported Cloud Identity information. Format: accounts/{account_id}/customers/{customer_id}',
      }),
    ),
    domain: t.Optional(t.String({ description: 'Required. Customer domain.' })),
    overwriteIfExists: t.Optional(
      t.Boolean({
        description:
          'Required. Choose to overwrite an existing customer if found. This must be set to true if there is an existing customer with a conflicting region code or domain.',
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.ImportCustomer' },
)

export const GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema = t.Object(
  {
    channelPartnerLinks: t.Optional(
      t.Array(GoogleCloudChannelV1ChannelPartnerLinkSchema, {
        description: 'The Channel partner links for a reseller.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass to ListChannelPartnerLinksRequest.page_token to obtain that page.',
      }),
    ),
  },
  { description: 'Response message for CloudChannelService.ListChannelPartnerLinks.' },
)

export const GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema = t.Object(
  {
    channelPartnerRepricingConfigs: t.Optional(
      t.Array(GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema, {
        description: 'The repricing configs for this channel partner.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass to ListChannelPartnerRepricingConfigsRequest.page_token to obtain that page.',
      }),
    ),
  },
  { description: 'Response message for CloudChannelService.ListChannelPartnerRepricingConfigs.' },
)

export const GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema = t.Object(
  {
    customerRepricingConfigs: t.Optional(
      t.Array(GoogleCloudChannelV1CustomerRepricingConfigSchema, {
        description: 'The repricing configs for this channel partner.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass to ListCustomerRepricingConfigsRequest.page_token to obtain that page.',
      }),
    ),
  },
  { description: 'Response message for CloudChannelService.ListCustomerRepricingConfigs.' },
)

export const GoogleCloudChannelV1ListCustomersResponseSchema = t.Object(
  {
    customers: t.Optional(
      t.Array(GoogleCloudChannelV1CustomerSchema, {
        description: 'The customers belonging to a reseller or distributor.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass to ListCustomersRequest.page_token to obtain that page.',
      }),
    ),
  },
  { description: 'Response message for CloudChannelService.ListCustomers.' },
)

export const GoogleCloudChannelV1ListEntitlementChangesResponseSchema = t.Object(
  {
    entitlementChanges: t.Optional(
      t.Array(GoogleCloudChannelV1EntitlementChangeSchema, {
        description: 'The list of entitlement changes.',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token to list the next page of results.' }),
    ),
  },
  { description: 'Response message for CloudChannelService.ListEntitlementChanges' },
)

export const GoogleCloudChannelV1ListEntitlementsResponseSchema = t.Object(
  {
    entitlements: t.Optional(
      t.Array(GoogleCloudChannelV1EntitlementSchema, {
        description: "The reseller customer's entitlements.",
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to list the next page of results. Pass to ListEntitlementsRequest.page_token to obtain that page.',
      }),
    ),
  },
  { description: 'Response message for CloudChannelService.ListEntitlements.' },
)

export const GoogleCloudChannelV1MediaSchema = t.Object(
  {
    content: t.Optional(t.String({ description: 'URL of the media.' })),
    title: t.Optional(t.String({ description: 'Title of the media.' })),
    type: t.Optional(
      t.UnionEnum(['MEDIA_TYPE_UNSPECIFIED', 'MEDIA_TYPE_IMAGE'], {
        description: 'Type of the media.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents media information.' },
)

export const GoogleCloudChannelV1MarketingInfoSchema = t.Object(
  {
    defaultLogo: t.Optional(GoogleCloudChannelV1MediaSchema),
    description: t.Optional(
      t.String({ description: 'Human readable description. Description can contain HTML.' }),
    ),
    displayName: t.Optional(t.String({ description: 'Human readable name.' })),
  },
  { description: 'Represents the marketing information for a Product, SKU or Offer.' },
)

export const GoogleCloudChannelV1ParameterDefinitionSchema = t.Object(
  {
    allowedValues: t.Optional(
      t.Array(GoogleCloudChannelV1ValueSchema, {
        description:
          'If not empty, parameter values must be drawn from this list. For example, [us-west1, us-west2, ...] Applicable to STRING parameter type.',
      }),
    ),
    maxValue: t.Optional(GoogleCloudChannelV1ValueSchema),
    minValue: t.Optional(GoogleCloudChannelV1ValueSchema),
    name: t.Optional(t.String({ description: 'Name of the parameter.' })),
    optional: t.Optional(
      t.Boolean({ description: 'If set to true, parameter is optional to purchase this Offer.' }),
    ),
    parameterType: t.Optional(
      t.UnionEnum(['PARAMETER_TYPE_UNSPECIFIED', 'INT64', 'STRING', 'DOUBLE'], {
        description:
          'Data type of the parameter. Minimal value, Maximum value and allowed values will use specified data type here.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      "Parameter's definition. Specifies what parameter is required to use the current Offer to purchase.",
  },
)

export const GoogleCloudChannelV1PlanSchema = t.Object(
  {
    billingAccount: t.Optional(
      t.String({
        description:
          'Reseller Billing account to charge after an offer transaction. Only present for Google Cloud Platform offers.',
      }),
    ),
    paymentCycle: t.Optional(GoogleCloudChannelV1PeriodSchema),
    paymentPlan: t.Optional(
      t.UnionEnum(
        ['PAYMENT_PLAN_UNSPECIFIED', 'COMMITMENT', 'FLEXIBLE', 'FREE', 'TRIAL', 'OFFLINE'],
        { description: 'Describes how a reseller will be billed.', default: undefined },
      ),
    ),
    paymentType: t.Optional(
      t.UnionEnum(['PAYMENT_TYPE_UNSPECIFIED', 'PREPAY', 'POSTPAY'], {
        description: 'Specifies when the payment needs to happen.',
        default: undefined,
      }),
    ),
    trialPeriod: t.Optional(GoogleCloudChannelV1PeriodSchema),
  },
  { description: 'The payment plan for the Offer. Describes how to make a payment.' },
)

export const GoogleCloudChannelV1PriceSchema = t.Object(
  {
    basePrice: t.Optional(GoogleTypeMoneySchema),
    discount: t.Optional(
      t.Number({
        format: 'double',
        description:
          'Discount percentage, represented as decimal. For example, a 20% discount will be represent as 0.2.',
      }),
    ),
    effectivePrice: t.Optional(GoogleTypeMoneySchema),
    externalPriceUri: t.Optional(
      t.String({
        description: 'Link to external price list, such as link to Google Voice rate card.',
      }),
    ),
  },
  { description: 'Represents the price of the Offer.' },
)

export const GoogleCloudChannelV1PriceTierSchema = t.Object(
  {
    firstResource: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'First resource for which the tier price applies.',
      }),
    ),
    lastResource: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Last resource for which the tier price applies.',
      }),
    ),
    price: t.Optional(GoogleCloudChannelV1PriceSchema),
  },
  {
    description:
      'Defines price at resource tier level. For example, an offer with following definition : * Tier 1: Provide 25% discount for all seats between 1 and 25. * Tier 2: Provide 10% discount for all seats between 26 and 100. * Tier 3: Provide flat 15% discount for all seats above 100. Each of these tiers is represented as a PriceTier.',
  },
)

export const GoogleCloudChannelV1PricePhaseSchema = t.Object(
  {
    firstPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Defines first period for the phase.',
      }),
    ),
    lastPeriod: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Defines first period for the phase.',
      }),
    ),
    periodType: t.Optional(
      t.UnionEnum(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR'], {
        description: 'Defines the phase period type.',
        default: undefined,
      }),
    ),
    price: t.Optional(GoogleCloudChannelV1PriceSchema),
    priceTiers: t.Optional(
      t.Array(GoogleCloudChannelV1PriceTierSchema, { description: 'Price by the resource tiers.' }),
    ),
  },
  {
    description:
      'Specifies the price by the duration of months. For example, a 20% discount for the first six months, then a 10% discount starting on the seventh month.',
  },
)

export const GoogleCloudChannelV1PriceByResourceSchema = t.Object(
  {
    price: t.Optional(GoogleCloudChannelV1PriceSchema),
    pricePhases: t.Optional(
      t.Array(GoogleCloudChannelV1PricePhaseSchema, {
        description: 'Specifies the price by time range.',
      }),
    ),
    resourceType: t.Optional(
      t.UnionEnum(
        [
          'RESOURCE_TYPE_UNSPECIFIED',
          'SEAT',
          'MAU',
          'GB',
          'LICENSED_USER',
          'MINUTES',
          'IAAS_USAGE',
          'SUBSCRIPTION',
        ],
        { description: 'Resource Type. Example: SEAT', default: undefined },
      ),
    ),
  },
  { description: 'Represents price by resource type.' },
)

export const GoogleCloudChannelV1ProductSchema = t.Object(
  {
    marketingInfo: t.Optional(GoogleCloudChannelV1MarketingInfoSchema),
    name: t.Optional(
      t.String({ description: 'Resource Name of the Product. Format: products/{product_id}' }),
    ),
  },
  {
    description:
      'A Product is the entity a customer uses when placing an order. For example, Google Workspace, Google Voice, etc.',
  },
)

export const GoogleCloudChannelV1SkuSchema = t.Object(
  {
    marketingInfo: t.Optional(GoogleCloudChannelV1MarketingInfoSchema),
    name: t.Optional(
      t.String({
        description: 'Resource Name of the SKU. Format: products/{product_id}/skus/{sku_id}',
      }),
    ),
    product: t.Optional(GoogleCloudChannelV1ProductSchema),
  },
  {
    description:
      "Represents a product's purchasable Stock Keeping Unit (SKU). SKUs represent the different variations of the product. For example, Google Workspace Business Standard and Google Workspace Business Plus are Google Workspace product SKUs.",
  },
)

export const GoogleCloudChannelV1OfferSchema = t.Object(
  {
    constraints: t.Optional(GoogleCloudChannelV1ConstraintsSchema),
    dealCode: t.Optional(
      t.String({
        description: 'The deal code of the offer to get a special promotion or discount.',
      }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. End of the Offer validity time.', readOnly: true }),
    ),
    marketingInfo: t.Optional(GoogleCloudChannelV1MarketingInfoSchema),
    name: t.Optional(
      t.String({
        description: 'Resource Name of the Offer. Format: accounts/{account_id}/offers/{offer_id}',
      }),
    ),
    parameterDefinitions: t.Optional(
      t.Array(GoogleCloudChannelV1ParameterDefinitionSchema, {
        description: 'Parameters required to use current Offer to purchase.',
      }),
    ),
    plan: t.Optional(GoogleCloudChannelV1PlanSchema),
    priceByResources: t.Optional(
      t.Array(GoogleCloudChannelV1PriceByResourceSchema, {
        description: 'Price for each monetizable resource type.',
      }),
    ),
    sku: t.Optional(GoogleCloudChannelV1SkuSchema),
    startTime: t.Optional(t.String({ description: 'Start of the Offer validity time.' })),
  },
  {
    description:
      'Represents an offer made to resellers for purchase. An offer is associated with a Sku, has a plan for payment, a price, and defines the constraints for buying.',
  },
)

export const GoogleCloudChannelV1ListOffersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve the next page of results.' }),
    ),
    offers: t.Optional(
      t.Array(GoogleCloudChannelV1OfferSchema, { description: 'The list of Offers requested.' }),
    ),
  },
  { description: 'Response message for ListOffers.' },
)

export const GoogleCloudChannelV1ListProductsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve the next page of results.' }),
    ),
    products: t.Optional(
      t.Array(GoogleCloudChannelV1ProductSchema, { description: 'List of Products requested.' }),
    ),
  },
  { description: 'Response message for ListProducts.' },
)

export const GoogleCloudChannelV1PurchasableOfferSchema = t.Object(
  { offer: t.Optional(GoogleCloudChannelV1OfferSchema) },
  {
    description:
      'Offer that you can purchase for a customer. This is used in the ListPurchasableOffer API response.',
  },
)

export const GoogleCloudChannelV1ListPurchasableOffersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve the next page of results.' }),
    ),
    purchasableOffers: t.Optional(
      t.Array(GoogleCloudChannelV1PurchasableOfferSchema, {
        description: 'The list of Offers requested.',
      }),
    ),
  },
  { description: 'Response message for ListPurchasableOffers.' },
)

export const GoogleCloudChannelV1PurchasableSkuSchema = t.Object(
  { sku: t.Optional(GoogleCloudChannelV1SkuSchema) },
  { description: 'SKU that you can purchase. This is used in ListPurchasableSku API response.' },
)

export const GoogleCloudChannelV1ListPurchasableSkusResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve the next page of results.' }),
    ),
    purchasableSkus: t.Optional(
      t.Array(GoogleCloudChannelV1PurchasableSkuSchema, {
        description: 'The list of SKUs requested.',
      }),
    ),
  },
  { description: 'Response message for ListPurchasableSkus.' },
)

export const GoogleCloudChannelV1ListReportsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
      }),
    ),
    reports: t.Optional(
      t.Array(GoogleCloudChannelV1ReportSchema, {
        description: 'The reports available to the partner.',
      }),
    ),
  },
  { description: 'Response message for CloudChannelReportsService.ListReports.' },
)

export const GoogleCloudChannelV1ListSkusResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'A token to retrieve the next page of results.' }),
    ),
    skus: t.Optional(
      t.Array(GoogleCloudChannelV1SkuSchema, { description: 'The list of SKUs requested.' }),
    ),
  },
  { description: 'Response message for ListSkus.' },
)

export const GoogleCloudChannelV1ListSubscribersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    serviceAccounts: t.Optional(
      t.Array(t.String(), {
        description: 'List of service accounts which have subscriber access to the topic.',
      }),
    ),
    topic: t.Optional(t.String({ description: 'Name of the topic registered with the reseller.' })),
  },
  { description: 'Response Message for ListSubscribers.' },
)

export const GoogleCloudChannelV1ListTransferableOffersRequestSchema = t.Object(
  {
    cloudIdentityId: t.Optional(t.String({ description: "Customer's Cloud Identity ID" })),
    customerName: t.Optional(
      t.String({
        description:
          'A reseller should create a customer and use the resource name of that customer here.',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US".',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 offers. The maximum value is 1000; the server will coerce values above 1000.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'A token for a page of results other than the first page. Obtained using ListTransferableOffersResponse.next_page_token of the previous CloudChannelService.ListTransferableOffers call.',
      }),
    ),
    sku: t.Optional(t.String({ description: 'Required. The SKU to look up Offers for.' })),
  },
  { description: 'Request message for CloudChannelService.ListTransferableOffers' },
)

export const GoogleCloudChannelV1TransferableOfferSchema = t.Object(
  { offer: t.Optional(GoogleCloudChannelV1OfferSchema) },
  { description: 'TransferableOffer represents an Offer that can be used in Transfer. Read-only.' },
)

export const GoogleCloudChannelV1ListTransferableOffersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass to ListTransferableOffersRequest.page_token to obtain that page.',
      }),
    ),
    transferableOffers: t.Optional(
      t.Array(GoogleCloudChannelV1TransferableOfferSchema, {
        description: 'Information about Offers for a customer that can be used for transfer.',
      }),
    ),
  },
  { description: 'Response message for CloudChannelService.ListTransferableOffers.' },
)

export const GoogleCloudChannelV1ListTransferableSkusRequestSchema = t.Object(
  {
    authToken: t.Optional(
      t.String({
        description:
          'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
      }),
    ),
    cloudIdentityId: t.Optional(t.String({ description: "Customer's Cloud Identity ID" })),
    customerName: t.Optional(
      t.String({
        description:
          'A reseller is required to create a customer and use the resource name of the created customer here. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US". Optional.',
      }),
    ),
    pageSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 SKUs. The maximum value is 1000; the server will coerce values above 1000. Optional.',
      }),
    ),
    pageToken: t.Optional(
      t.String({
        description:
          'A token for a page of results other than the first page. Obtained using ListTransferableSkusResponse.next_page_token of the previous CloudChannelService.ListTransferableSkus call. Optional.',
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.ListTransferableSkus' },
)

export const GoogleCloudChannelV1TransferEligibilitySchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description: 'Localized description if reseller is not eligible to transfer the SKU.',
      }),
    ),
    ineligibilityReason: t.Optional(
      t.UnionEnum(
        ['REASON_UNSPECIFIED', 'PENDING_TOS_ACCEPTANCE', 'SKU_NOT_ELIGIBLE', 'SKU_SUSPENDED'],
        { description: 'Specified the reason for ineligibility.', default: undefined },
      ),
    ),
    isEligible: t.Optional(
      t.Boolean({ description: 'Whether reseller is eligible to transfer the SKU.' }),
    ),
  },
  { description: 'Specifies transfer eligibility of a SKU.' },
)

export const GoogleCloudChannelV1TransferableSkuSchema = t.Object(
  {
    legacySku: t.Optional(GoogleCloudChannelV1SkuSchema),
    sku: t.Optional(GoogleCloudChannelV1SkuSchema),
    transferEligibility: t.Optional(GoogleCloudChannelV1TransferEligibilitySchema),
  },
  {
    description:
      'TransferableSku represents information a reseller needs to view existing provisioned services for a customer that they do not own. Read-only.',
  },
)

export const GoogleCloudChannelV1ListTransferableSkusResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token to retrieve the next page of results. Pass to ListTransferableSkusRequest.page_token to obtain that page.',
      }),
    ),
    transferableSkus: t.Optional(
      t.Array(GoogleCloudChannelV1TransferableSkuSchema, {
        description: 'Information about existing SKUs for a customer that needs a transfer.',
      }),
    ),
  },
  { description: 'Response message for CloudChannelService.ListTransferableSkus.' },
)

export const GoogleCloudChannelV1OperationMetadataSchema = t.Object(
  {
    operationType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The RPC that initiated this Long Running Operation.', default: undefined },
      ),
    ),
  },
  { description: 'Provides contextual information about a google.longrunning.Operation.' },
)

export const GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema = t.Object(
  {
    cloudIdentityInfo: t.Optional(GoogleCloudChannelV1CloudIdentityInfoSchema),
    user: t.Optional(GoogleCloudChannelV1AdminUserSchema),
    validateOnly: t.Optional(
      t.Boolean({
        description: 'Validate the request and preview the review, but do not post it.',
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.ProvisionCloudIdentity' },
)

export const GoogleCloudChannelV1RegisterSubscriberRequestSchema = t.Object(
  {
    serviceAccount: t.Optional(
      t.String({
        description:
          'Required. Service account that provides subscriber access to the registered topic.',
      }),
    ),
  },
  { description: 'Request Message for RegisterSubscriber.' },
)

export const GoogleCloudChannelV1RegisterSubscriberResponseSchema = t.Object(
  {
    topic: t.Optional(
      t.String({ description: 'Name of the topic the subscriber will listen to.' }),
    ),
  },
  { description: 'Response Message for RegisterSubscriber.' },
)

export const GoogleCloudChannelV1ReportStatusSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: "The report generation's completion time." })),
    startTime: t.Optional(t.String({ description: "The report generation's start time." })),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'STARTED', 'WRITING', 'AVAILABLE', 'FAILED'], {
        description: 'The current state of the report generation process.',
        default: undefined,
      }),
    ),
  },
  { description: 'Status of a report generation process.' },
)

export const GoogleCloudChannelV1ReportJobSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
      }),
    ),
    reportStatus: t.Optional(GoogleCloudChannelV1ReportStatusSchema),
  },
  {
    description:
      'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
  },
)

export const GoogleCloudChannelV1RunReportJobRequestSchema = t.Object(
  {
    dateRange: t.Optional(GoogleCloudChannelV1DateRangeSchema),
    filter: t.Optional(
      t.String({
        description:
          'Optional. A structured string that defines conditions on dimension columns to restrict the report output. Filters support logical operators (AND, OR, NOT) and conditional operators (=, !=, <, >, <=, and >=) using `column_id` as keys. For example: `(customer:"accounts/C123abc/customers/S456def" OR customer:"accounts/C123abc/customers/S789ghi") AND invoice_start_date.year >= 2022`',
      }),
    ),
    languageCode: t.Optional(
      t.String({
        description:
          'Optional. The BCP-47 language code, such as "en-US". If specified, the response is localized to the corresponding language code if the original data sources support it. Default is "en-US".',
      }),
    ),
  },
  { description: 'Request message for CloudChannelReportsService.RunReportJob.' },
)

export const GoogleCloudChannelV1RunReportJobResponseSchema = t.Object(
  {
    reportJob: t.Optional(GoogleCloudChannelV1ReportJobSchema),
    reportMetadata: t.Optional(GoogleCloudChannelV1ReportResultsMetadataSchema),
  },
  { description: 'Response message for CloudChannelReportsService.RunReportJob.' },
)

export const GoogleCloudChannelV1StartPaidServiceRequestSchema = t.Object(
  {
    requestId: t.Optional(
      t.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.StartPaidService.' },
)

export const GoogleCloudChannelV1SubscriberEventSchema = t.Object(
  {
    customerEvent: t.Optional(GoogleCloudChannelV1CustomerEventSchema),
    entitlementEvent: t.Optional(GoogleCloudChannelV1EntitlementEventSchema),
  },
  {
    description:
      'Represents information which resellers will get as part of notification from Pub/Sub.',
  },
)

export const GoogleCloudChannelV1SuspendEntitlementRequestSchema = t.Object(
  {
    requestId: t.Optional(
      t.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.SuspendEntitlement.' },
)

export const GoogleCloudChannelV1TransferEntitlementsRequestSchema = t.Object(
  {
    authToken: t.Optional(
      t.String({
        description:
          'The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
      }),
    ),
    entitlements: t.Optional(
      t.Array(GoogleCloudChannelV1EntitlementSchema, {
        description: 'Required. The new entitlements to create or transfer.',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.TransferEntitlements.' },
)

export const GoogleCloudChannelV1TransferEntitlementsResponseSchema = t.Object(
  {
    entitlements: t.Optional(
      t.Array(GoogleCloudChannelV1EntitlementSchema, {
        description: 'The transferred entitlements.',
      }),
    ),
  },
  {
    description:
      'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
  },
)

export const GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema = t.Object(
  {
    entitlements: t.Optional(
      t.Array(GoogleCloudChannelV1EntitlementSchema, {
        description: 'Required. The entitlements to transfer to Google.',
      }),
    ),
    requestId: t.Optional(
      t.String({
        description:
          "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.TransferEntitlementsToGoogle.' },
)

export const GoogleCloudChannelV1UnregisterSubscriberRequestSchema = t.Object(
  {
    serviceAccount: t.Optional(
      t.String({
        description: 'Required. Service account to unregister from subscriber access to the topic.',
      }),
    ),
  },
  { description: 'Request Message for UnregisterSubscriber.' },
)

export const GoogleCloudChannelV1UnregisterSubscriberResponseSchema = t.Object(
  {
    topic: t.Optional(
      t.String({
        description: 'Name of the topic the service account subscriber access was removed from.',
      }),
    ),
  },
  { description: 'Response Message for UnregisterSubscriber.' },
)

export const GoogleCloudChannelV1UpdateChannelPartnerLinkRequestSchema = t.Object(
  {
    channelPartnerLink: t.Optional(GoogleCloudChannelV1ChannelPartnerLinkSchema),
    updateMask: t.Optional(
      t.String({
        description:
          'Required. The update mask that applies to the resource. The only allowable value for an update mask is channel_partner_link.link_state.',
      }),
    ),
  },
  { description: 'Request message for CloudChannelService.UpdateChannelPartnerLink' },
)

export const GoogleCloudChannelV1alpha1AssociationInfoSchema = t.Object(
  {
    baseEntitlement: t.Optional(
      t.String({
        description: 'The name of the base entitlement, for which this entitlement is an add-on.',
      }),
    ),
  },
  { description: 'Association links that an entitlement has to other entitlements.' },
)

export const GoogleCloudChannelV1alpha1ChannelPartnerEventSchema = t.Object(
  {
    channelPartner: t.Optional(
      t.String({
        description:
          'Resource name for the Channel Partner Link. Channel_partner uses the format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}',
      }),
    ),
    eventType: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'LINK_STATE_CHANGED', 'PARTNER_ADVANTAGE_INFO_CHANGED'], {
        description: 'Type of event performed on the Channel Partner.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Represents Pub/Sub messages about updates to a Channel Partner. You can retrieve updated values through the ChannelPartnerLinks API.',
  },
)

export const GoogleCloudChannelV1alpha1ColumnSchema = t.Object(
  {
    columnId: t.Optional(
      t.String({
        description:
          'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
      }),
    ),
    dataType: t.Optional(
      t.UnionEnum(
        ['DATA_TYPE_UNSPECIFIED', 'STRING', 'INT', 'DECIMAL', 'MONEY', 'DATE', 'DATE_TIME'],
        { description: 'The type of the values for this column.', default: undefined },
      ),
    ),
    displayName: t.Optional(t.String({ description: "The column's display name." })),
  },
  {
    description:
      'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
  },
)

export const GoogleCloudChannelV1alpha1PeriodSchema = t.Object(
  {
    duration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Total duration of Period Type defined.',
      }),
    ),
    periodType: t.Optional(
      t.UnionEnum(['PERIOD_TYPE_UNSPECIFIED', 'DAY', 'MONTH', 'YEAR'], {
        description: 'Period Type.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents period in days/months/years.' },
)

export const GoogleCloudChannelV1alpha1RenewalSettingsSchema = t.Object(
  {
    disableCommitment: t.Optional(
      t.Boolean({
        description:
          'If true, disables commitment-based offer on renewal and switches to flexible or pay as you go. Deprecated: Use `payment_plan` instead.',
      }),
    ),
    enableRenewal: t.Optional(
      t.Boolean({ description: 'If false, the plan will be completed at the end date.' }),
    ),
    paymentCycle: t.Optional(GoogleCloudChannelV1alpha1PeriodSchema),
    paymentOption: t.Optional(
      t.UnionEnum(['PAYMENT_OPTION_UNSPECIFIED', 'ANNUAL', 'MONTHLY'], {
        description: 'Set if enable_renewal=true. Deprecated: Use `payment_cycle` instead.',
        default: undefined,
      }),
    ),
    paymentPlan: t.Optional(
      t.UnionEnum(
        ['PAYMENT_PLAN_UNSPECIFIED', 'COMMITMENT', 'FLEXIBLE', 'FREE', 'TRIAL', 'OFFLINE'],
        { description: 'Describes how a reseller will be billed.', default: undefined },
      ),
    ),
    resizeUnitCount: t.Optional(
      t.Boolean({
        description:
          'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
      }),
    ),
    scheduledRenewalOffer: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The offer resource name that the entitlement will renew on at the end date. Takes the form: accounts/{account_id}/offers/{offer_id}.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Renewal settings for renewable Offers.' },
)

export const GoogleCloudChannelV1alpha1CommitmentSettingsSchema = t.Object(
  {
    endTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Commitment end timestamp.', readOnly: true }),
    ),
    renewalSettings: t.Optional(GoogleCloudChannelV1alpha1RenewalSettingsSchema),
    startTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Commitment start timestamp.', readOnly: true }),
    ),
  },
  { description: 'Commitment settings for commitment-based offers.' },
)

export const GoogleCloudChannelV1alpha1CustomerEventSchema = t.Object(
  {
    customer: t.Optional(
      t.String({
        description:
          'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
      }),
    ),
    eventType: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'PRIMARY_DOMAIN_CHANGED', 'PRIMARY_DOMAIN_VERIFIED'], {
        description: 'Type of event which happened on the customer.',
        default: undefined,
      }),
    ),
  },
  { description: 'Represents Pub/Sub message content describing customer update.' },
)

export const GoogleCloudChannelV1alpha1DateRangeSchema = t.Object(
  {
    invoiceEndDate: t.Optional(GoogleTypeDateSchema),
    invoiceStartDate: t.Optional(GoogleTypeDateSchema),
    usageEndDateTime: t.Optional(GoogleTypeDateTimeSchema),
    usageStartDateTime: t.Optional(GoogleTypeDateTimeSchema),
  },
  { description: 'A representation of usage or invoice date ranges.' },
)

export const GoogleCloudChannelV1alpha1ValueSchema = t.Object(
  {
    boolValue: t.Optional(t.Boolean({ description: 'Represents a boolean value.' })),
    doubleValue: t.Optional(
      t.Number({ format: 'double', description: 'Represents a double value.' }),
    ),
    int64Value: t.Optional(t.String({ description: 'Represents an int64 value.' })),
    protoValue: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: "Represents an 'Any' proto value." }),
    ),
    stringValue: t.Optional(t.String({ description: 'Represents a string value.' })),
  },
  { description: 'Data type and value of a parameter.' },
)

export const GoogleCloudChannelV1alpha1ParameterSchema = t.Object(
  {
    editable: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
        readOnly: true,
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of the parameter.' })),
    value: t.Optional(GoogleCloudChannelV1alpha1ValueSchema),
  },
  { description: 'Definition for extended entitlement parameters.' },
)

export const GoogleCloudChannelV1alpha1ProvisionedServiceSchema = t.Object(
  {
    productId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      }),
    ),
    provisioningId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
        readOnly: true,
      }),
    ),
    skuId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Service provisioned for an entitlement.' },
)

export const GoogleCloudChannelV1alpha1TrialSettingsSchema = t.Object(
  {
    endTime: t.Optional(
      t.String({
        description:
          'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
      }),
    ),
    trial: t.Optional(
      t.Boolean({
        description:
          'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
      }),
    ),
  },
  { description: 'Settings for trial offers.' },
)

export const GoogleCloudChannelV1alpha1EntitlementSchema = t.Object(
  {
    assignedUnits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The current number of users that are assigned a license for the product defined in provisioned_service.skuId. Read-only. Deprecated: Use `parameters` instead.',
      }),
    ),
    associationInfo: t.Optional(GoogleCloudChannelV1alpha1AssociationInfoSchema),
    channelPartnerId: t.Optional(
      t.String({
        description:
          "Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is generally used in 2-tier ordering, where the order is placed by a top-level distributor on behalf of their channel partner or reseller. Required for distributors. Deprecated: `channel_partner_id` has been moved to the Customer.",
      }),
    ),
    commitmentSettings: t.Optional(GoogleCloudChannelV1alpha1CommitmentSettingsSchema),
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the entitlement is created.',
        readOnly: true,
      }),
    ),
    maxUnits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of units for a non commitment-based Offer, such as Flexible, Trial or Free entitlements. For commitment-based entitlements, this is a read-only field, which only the internal support team can update. Deprecated: Use `parameters` instead.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
        readOnly: true,
      }),
    ),
    numUnits: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of units for a commitment-based Offer. For example, for seat-based Offers, this would be the number of seats; for license-based Offers, this would be the number of licenses. Required for creating commitment-based Offers. Deprecated: Use `parameters` instead.',
      }),
    ),
    offer: t.Optional(
      t.String({
        description:
          'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
      }),
    ),
    parameters: t.Optional(
      t.Array(GoogleCloudChannelV1alpha1ParameterSchema, {
        description:
          'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
      }),
    ),
    provisionedService: t.ReadonlyOptional(GoogleCloudChannelV1alpha1ProvisionedServiceSchema),
    provisioningState: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'PROVISIONING_STATE_UNSPECIFIED',
          'ACTIVE',
          'CANCELED',
          'COMPLETE',
          'PENDING',
          'SUSPENDED',
        ],
        {
          description: 'Output only. Current provisioning state of the entitlement.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    purchaseOrderId: t.Optional(
      t.String({
        description:
          'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
      }),
    ),
    suspensionReasons: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(
          [
            'SUSPENSION_REASON_UNSPECIFIED',
            'RESELLER_INITIATED',
            'TRIAL_ENDED',
            'RENEWAL_WITH_TYPE_CANCEL',
            'PENDING_TOS_ACCEPTANCE',
            'OTHER',
          ],
          { default: undefined },
        ),
        {
          description:
            'Output only. Enumerable of all current suspension reasons for an entitlement.',
          readOnly: true,
        },
      ),
    ),
    trialSettings: t.ReadonlyOptional(GoogleCloudChannelV1alpha1TrialSettingsSchema),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time at which the entitlement is updated.',
        readOnly: true,
      }),
    ),
  },
  { description: "An entitlement is a representation of a customer's ability to use a service." },
)

export const GoogleCloudChannelV1alpha1EntitlementEventSchema = t.Object(
  {
    entitlement: t.Optional(
      t.String({
        description:
          'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
      }),
    ),
    eventType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Type of event which happened on the entitlement.', default: undefined },
      ),
    ),
  },
  { description: 'Represents Pub/Sub message content describing entitlement update.' },
)

export const GoogleCloudChannelV1alpha1OperationMetadataSchema = t.Object(
  {
    operationType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The RPC that initiated this Long Running Operation.', default: undefined },
      ),
    ),
  },
  { description: 'Provides contextual information about a google.longrunning.Operation.' },
)

export const GoogleCloudChannelV1alpha1ReportSchema = t.Object(
  {
    columns: t.Optional(
      t.Array(GoogleCloudChannelV1alpha1ColumnSchema, {
        description:
          'The list of columns included in the report. This defines the schema of the report results.',
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'A description of other aspects of the report, such as the products it supports.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'A human-readable name for this report.' })),
    name: t.Optional(
      t.String({
        description:
          "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
      }),
    ),
  },
  {
    description:
      'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
  },
)

export const GoogleCloudChannelV1alpha1ReportStatusSchema = t.Object(
  {
    endTime: t.Optional(t.String({ description: "The report generation's completion time." })),
    startTime: t.Optional(t.String({ description: "The report generation's start time." })),
    state: t.Optional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'STARTED', 'WRITING', 'AVAILABLE', 'FAILED'], {
        description: 'The current state of the report generation process.',
        default: undefined,
      }),
    ),
  },
  { description: 'Status of a report generation process.' },
)

export const GoogleCloudChannelV1alpha1ReportJobSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
      }),
    ),
    reportStatus: t.Optional(GoogleCloudChannelV1alpha1ReportStatusSchema),
  },
  {
    description:
      'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
  },
)

export const GoogleCloudChannelV1alpha1ReportResultsMetadataSchema = t.Object(
  {
    dateRange: t.Optional(GoogleCloudChannelV1alpha1DateRangeSchema),
    precedingDateRange: t.Optional(GoogleCloudChannelV1alpha1DateRangeSchema),
    report: t.Optional(GoogleCloudChannelV1alpha1ReportSchema),
    rowCount: t.Optional(
      t.String({ description: 'The total number of rows of data in the final report.' }),
    ),
  },
  {
    description:
      'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
  },
)

export const GoogleCloudChannelV1alpha1RunReportJobResponseSchema = t.Object(
  {
    reportJob: t.Optional(GoogleCloudChannelV1alpha1ReportJobSchema),
    reportMetadata: t.Optional(GoogleCloudChannelV1alpha1ReportResultsMetadataSchema),
  },
  { description: 'Response message for CloudChannelReportsService.RunReportJob.' },
)

export const GoogleCloudChannelV1alpha1SubscriberEventSchema = t.Object(
  {
    channelPartnerEvent: t.Optional(GoogleCloudChannelV1alpha1ChannelPartnerEventSchema),
    customerEvent: t.Optional(GoogleCloudChannelV1alpha1CustomerEventSchema),
    entitlementEvent: t.Optional(GoogleCloudChannelV1alpha1EntitlementEventSchema),
  },
  {
    description:
      'Represents information which resellers will get as part of notification from Pub/Sub.',
  },
)

export const GoogleCloudChannelV1alpha1TransferEntitlementsResponseSchema = t.Object(
  {
    entitlements: t.Optional(
      t.Array(GoogleCloudChannelV1alpha1EntitlementSchema, {
        description: 'The transferred entitlements.',
      }),
    ),
  },
  {
    description:
      'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
  },
)

export const GoogleLongrunningCancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
