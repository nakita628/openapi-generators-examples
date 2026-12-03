import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudChannelV1ActivateEntitlementRequestSchema = type({
  'requestId?': type('string').describe(
    "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
  ),
}).describe('Request message for CloudChannelService.ActivateEntitlement.')

export type GoogleCloudChannelV1ActivateEntitlementRequest =
  typeof GoogleCloudChannelV1ActivateEntitlementRequestSchema.infer

export const GoogleCloudChannelV1AdminUserSchema = type({
  'email?': type('string').describe('Primary email of the admin user.'),
  'familyName?': type('string').describe('Family name of the admin user.'),
  'givenName?': type('string').describe('Given name of the admin user.'),
}).describe('Information needed to create an Admin User for Google Workspace.')

export type GoogleCloudChannelV1AdminUser = typeof GoogleCloudChannelV1AdminUserSchema.infer

export const GoogleCloudChannelV1AssociationInfoSchema = type({
  'baseEntitlement?': type('string').describe(
    'The name of the base entitlement, for which this entitlement is an add-on.',
  ),
}).describe('Association links that an entitlement has to other entitlements.')

export type GoogleCloudChannelV1AssociationInfo =
  typeof GoogleCloudChannelV1AssociationInfoSchema.infer

export const GoogleCloudChannelV1CancelEntitlementRequestSchema = type({
  'requestId?': type('string').describe(
    "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
  ),
}).describe('Request message for CloudChannelService.CancelEntitlement.')

export type GoogleCloudChannelV1CancelEntitlementRequest =
  typeof GoogleCloudChannelV1CancelEntitlementRequestSchema.infer

export const GoogleCloudChannelV1ValueSchema = type({
  'boolValue?': type('boolean').describe('Represents a boolean value.'),
  'doubleValue?': type('number').describe('Represents a double value.'),
  'int64Value?': type('string').describe('Represents an int64 value.'),
  'protoValue?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe("Represents an 'Any' proto value."),
  'stringValue?': type('string').describe('Represents a string value.'),
}).describe('Data type and value of a parameter.')

export type GoogleCloudChannelV1Value = typeof GoogleCloudChannelV1ValueSchema.infer

export const GoogleCloudChannelV1ParameterSchema = type({
  'editable?': type('boolean').describe(
    'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
  ),
  'name?': type('string').describe('Name of the parameter.'),
  'value?': GoogleCloudChannelV1ValueSchema.describe('Value of the parameter.'),
}).describe('Definition for extended entitlement parameters.')

export type GoogleCloudChannelV1Parameter = typeof GoogleCloudChannelV1ParameterSchema.infer

export const GoogleCloudChannelV1ChangeOfferRequestSchema = type({
  'offer?': type('string').describe(
    'Required. New Offer. Format: accounts/{account_id}/offers/{offer_id}.',
  ),
  'parameters?': type(GoogleCloudChannelV1ParameterSchema)
    .array()
    .describe(
      'Optional. Parameters needed to purchase the Offer. To view the available Parameters refer to the Offer.parameter_definitions from the desired offer.',
    ),
  'purchaseOrderId?': type('string').describe(
    'Optional. Purchase order id provided by the reseller.',
  ),
  'requestId?': type('string').describe(
    "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
  ),
}).describe('Request message for CloudChannelService.ChangeOffer.')

export type GoogleCloudChannelV1ChangeOfferRequest =
  typeof GoogleCloudChannelV1ChangeOfferRequestSchema.infer

export const GoogleCloudChannelV1ChangeParametersRequestSchema = type({
  'parameters?': type(GoogleCloudChannelV1ParameterSchema)
    .array()
    .describe(
      'Required. Entitlement parameters to update. You can only change editable parameters. To view the available Parameters for a request, refer to the Offer.parameter_definitions from the desired offer.',
    ),
  'purchaseOrderId?': type('string').describe(
    'Optional. Purchase order ID provided by the reseller.',
  ),
  'requestId?': type('string').describe(
    "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
  ),
}).describe('Request message for CloudChannelService.ChangeParametersRequest.')

export type GoogleCloudChannelV1ChangeParametersRequest =
  typeof GoogleCloudChannelV1ChangeParametersRequestSchema.infer

export const GoogleCloudChannelV1PeriodSchema = type({
  'duration?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total duration of Period Type defined.',
  ),
  'periodType?': type("'PERIOD_TYPE_UNSPECIFIED' | 'DAY' | 'MONTH' | 'YEAR'").describe(
    'Period Type.',
  ),
}).describe('Represents period in days/months/years.')

export type GoogleCloudChannelV1Period = typeof GoogleCloudChannelV1PeriodSchema.infer

export const GoogleCloudChannelV1RenewalSettingsSchema = type({
  'enableRenewal?': type('boolean').describe(
    'If false, the plan will be completed at the end date.',
  ),
  'paymentCycle?': GoogleCloudChannelV1PeriodSchema.describe(
    'Describes how frequently the reseller will be billed, such as once per month.',
  ),
  'paymentPlan?': type(
    "'PAYMENT_PLAN_UNSPECIFIED' | 'COMMITMENT' | 'FLEXIBLE' | 'FREE' | 'TRIAL' | 'OFFLINE'",
  ).describe('Describes how a reseller will be billed.'),
  'resizeUnitCount?': type('boolean').describe(
    'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
  ),
}).describe('Renewal settings for renewable Offers.')

export type GoogleCloudChannelV1RenewalSettings =
  typeof GoogleCloudChannelV1RenewalSettingsSchema.infer

export const GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema = type({
  'renewalSettings?': GoogleCloudChannelV1RenewalSettingsSchema.describe(
    'Required. New renewal settings.',
  ),
  'requestId?': type('string').describe(
    "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
  ),
}).describe('Request message for CloudChannelService.ChangeRenewalSettings.')

export type GoogleCloudChannelV1ChangeRenewalSettingsRequest =
  typeof GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema.infer

export const GoogleCloudChannelV1EduDataSchema = type({
  'instituteSize?': type(
    "'INSTITUTE_SIZE_UNSPECIFIED' | 'SIZE_1_100' | 'SIZE_101_500' | 'SIZE_501_1000' | 'SIZE_1001_2000' | 'SIZE_2001_5000' | 'SIZE_5001_10000' | 'SIZE_10001_OR_MORE'",
  ).describe('Size of the institute.'),
  'instituteType?': type("'INSTITUTE_TYPE_UNSPECIFIED' | 'K12' | 'UNIVERSITY'").describe(
    'Designated institute type of customer.',
  ),
  'website?': type('string').describe("Web address for the edu customer's institution."),
}).describe('Required Edu Attributes')

export type GoogleCloudChannelV1EduData = typeof GoogleCloudChannelV1EduDataSchema.infer

export const GoogleCloudChannelV1CloudIdentityInfoSchema = type({
  'adminConsoleUri?': type('string').describe(
    "Output only. URI of Customer's Admin console dashboard.",
  ),
  'alternateEmail?': type('string').describe('The alternate email.'),
  'customerType?': type("'CUSTOMER_TYPE_UNSPECIFIED' | 'DOMAIN' | 'TEAM'").describe(
    'CustomerType indicates verification type needed for using services.',
  ),
  'eduData?': GoogleCloudChannelV1EduDataSchema.describe('Edu information about the customer.'),
  'isDomainVerified?': type('boolean').describe(
    "Output only. Whether the domain is verified. This field is not returned for a Customer's cloud_identity_info resource. Partners can use the domains.get() method of the Workspace SDK's Directory API, or listen to the PRIMARY_DOMAIN_VERIFIED Pub/Sub event in to track domain verification of their resolve Workspace customers.",
  ),
  'languageCode?': type('string').describe('Language code.'),
  'phoneNumber?': type('string').describe('Phone number associated with the Cloud Identity.'),
  'primaryDomain?': type('string').describe('Output only. The primary domain name.'),
}).describe('Cloud Identity information for the Cloud Channel Customer.')

export type GoogleCloudChannelV1CloudIdentityInfo =
  typeof GoogleCloudChannelV1CloudIdentityInfoSchema.infer

export const GoogleCloudChannelV1ChannelPartnerLinkSchema = type({
  'channelPartnerCloudIdentityInfo?': GoogleCloudChannelV1CloudIdentityInfoSchema.describe(
    'Output only. Cloud Identity info of the channel partner (IR).',
  ),
  'createTime?': type('string').describe(
    'Output only. Timestamp of when the channel partner link is created.',
  ),
  'inviteLinkUri?': type('string').describe(
    'Output only. URI of the web page where partner accepts the link invitation.',
  ),
  'linkState?': type(
    "'CHANNEL_PARTNER_LINK_STATE_UNSPECIFIED' | 'INVITED' | 'ACTIVE' | 'REVOKED' | 'SUSPENDED'",
  ).describe('Required. State of the channel partner link.'),
  'name?': type('string').describe(
    'Output only. Resource name for the channel partner link, in the format accounts/{account_id}/channelPartnerLinks/{id}.',
  ),
  'publicId?': type('string').describe(
    'Output only. Public identifier that a customer must use to generate a transfer token to move to this distributor-reseller combination.',
  ),
  'resellerCloudIdentityId?': type('string').describe(
    'Required. Cloud Identity ID of the linked reseller.',
  ),
  'updateTime?': type('string').describe(
    'Output only. Timestamp of when the channel partner link is updated.',
  ),
}).describe(
  'Entity representing a link between distributors and their indirect resellers in an n-tier resale channel.',
)

export type GoogleCloudChannelV1ChannelPartnerLink =
  typeof GoogleCloudChannelV1ChannelPartnerLinkSchema.infer

export const GoogleTypeDecimalSchema = type({
  'value?': type('string').describe(
    "The decimal value, as a string. The string representation consists of an optional sign, `+` (`U+002B`) or `-` (`U+002D`), followed by a sequence of zero or more decimal digits (\"the integer\"), optionally followed by a fraction, optionally followed by an exponent. An empty string **should** be interpreted as `0`. The fraction consists of a decimal point followed by zero or more decimal digits. The string must contain at least one digit in either the integer or the fraction. The number formed by the sign, the integer and the fraction is referred to as the significand. The exponent consists of the character `e` (`U+0065`) or `E` (`U+0045`) followed by one or more decimal digits. Services **should** normalize decimal values before storing them by: - Removing an explicitly-provided `+` sign (`+2.5` -> `2.5`). - Replacing a zero-length integer value with `0` (`.5` -> `0.5`). - Coercing the exponent character to upper-case, with explicit sign (`2.5e8` -> `2.5E+8`). - Removing an explicitly-provided zero exponent (`2.5E0` -> `2.5`). Services **may** perform additional normalization based on its own needs and the internal decimal implementation selected, such as shifting the decimal point and exponent value together (example: `2.5E-1` <-> `0.25`). Additionally, services **may** preserve trailing zeroes in the fraction to indicate increased precision, but are not required to do so. Note that only the `.` character is supported to divide the integer and the fraction; `,` **should not** be supported regardless of locale. Additionally, thousand separators **should not** be supported. If a service does support them, values **must** be normalized. The ENBF grammar is: DecimalString = '' | [Sign] Significand [Exponent]; Sign = '+' | '-'; Significand = Digits '.' | [Digits] '.' Digits; Exponent = ('e' | 'E') [Sign] Digits; Digits = { '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' }; Services **should** clearly document the range of supported values, the maximum supported precision (total number of digits), and, if applicable, the scale (number of digits after the decimal point), as well as how it behaves when receiving out-of-bounds values. Services **may** choose to accept values passed as input even when the value has a higher precision or scale than the service supports, and **should** round the value to fit the supported scale. Alternatively, the service **may** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if precision would be lost. Services **should** error with `400 Bad Request` (`INVALID_ARGUMENT` in gRPC) if the service receives a value outside of the supported range.",
  ),
}).describe(
  "A representation of a decimal value, such as 2.5. Clients may convert values into language-native decimal formats, such as Java's BigDecimal or Python's decimal.Decimal. [BigDecimal]: https://docs.oracle.com/en/java/javase/11/docs/api/java.base/java/math/BigDecimal.html [decimal.Decimal]: https://docs.python.org/3/library/decimal.html",
)

export type GoogleTypeDecimal = typeof GoogleTypeDecimalSchema.infer

export const GoogleCloudChannelV1PercentageAdjustmentSchema = type({
  'percentage?': GoogleTypeDecimalSchema.describe(
    'The percentage of the bill to adjust. For example: Mark down by 1% => "-1.00" Mark up by 1% => "1.00" Pass-Through => "0.00"',
  ),
}).describe('An adjustment that applies a flat markup or markdown to an entire bill.')

export type GoogleCloudChannelV1PercentageAdjustment =
  typeof GoogleCloudChannelV1PercentageAdjustmentSchema.infer

export const GoogleCloudChannelV1RepricingAdjustmentSchema = type({
  'percentageAdjustment?': GoogleCloudChannelV1PercentageAdjustmentSchema.describe(
    'Flat markup or markdown on an entire bill.',
  ),
}).describe('A type that represents the various adjustments you can apply to a bill.')

export type GoogleCloudChannelV1RepricingAdjustment =
  typeof GoogleCloudChannelV1RepricingAdjustmentSchema.infer

export const GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema = type({}).describe(
  'Applies the repricing configuration at the channel partner level. The channel partner value is derived from the resource name. Takes an empty json object.',
)

export type GoogleCloudChannelV1RepricingConfigChannelPartnerGranularity =
  typeof GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema.infer

export const GoogleCloudChannelV1SkuGroupConditionSchema = type({
  'skuGroup?': type('string').describe(
    'Specifies a SKU group (https://cloud.google.com/skus/sku-groups). Resource name of SKU group. Format: accounts/{account}/skuGroups/{sku_group}. Example: "accounts/C01234/skuGroups/3d50fd57-3157-4577-a5a9-a219b8490041".',
  ),
}).describe('A condition that applies the override if a line item SKU is found in the SKU group.')

export type GoogleCloudChannelV1SkuGroupCondition =
  typeof GoogleCloudChannelV1SkuGroupConditionSchema.infer

export const GoogleCloudChannelV1RepricingConditionSchema = type({
  'skuGroupCondition?': GoogleCloudChannelV1SkuGroupConditionSchema.describe(
    'SKU Group condition for override.',
  ),
}).describe('Represents the various repricing conditions you can use for a conditional override.')

export type GoogleCloudChannelV1RepricingCondition =
  typeof GoogleCloudChannelV1RepricingConditionSchema.infer

export const GoogleCloudChannelV1ConditionalOverrideSchema = type({
  'adjustment?': GoogleCloudChannelV1RepricingAdjustmentSchema.describe(
    "Required. Information about the applied override's adjustment.",
  ),
  'rebillingBasis?': type(
    "'REBILLING_BASIS_UNSPECIFIED' | 'COST_AT_LIST' | 'DIRECT_CUSTOMER_COST'",
  ).describe(
    'Required. The RebillingBasis to use for the applied override. Shows the relative cost based on your repricing costs.',
  ),
  'repricingCondition?': GoogleCloudChannelV1RepricingConditionSchema.describe(
    'Required. Specifies the condition which, if met, will apply the override.',
  ),
}).describe('Specifies the override to conditionally apply.')

export type GoogleCloudChannelV1ConditionalOverride =
  typeof GoogleCloudChannelV1ConditionalOverrideSchema.infer

export const GoogleTypeDateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type GoogleTypeDate = typeof GoogleTypeDateSchema.infer

export const GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema = type({
  'entitlement?': type('string').describe(
    'Resource name of the entitlement. Format: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
  ),
}).describe('Applies the repricing configuration at the entitlement level.')

export type GoogleCloudChannelV1RepricingConfigEntitlementGranularity =
  typeof GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema.infer

export const GoogleCloudChannelV1RepricingConfigSchema = type({
  'adjustment?': GoogleCloudChannelV1RepricingAdjustmentSchema.describe(
    'Required. Information about the adjustment.',
  ),
  'channelPartnerGranularity?':
    GoogleCloudChannelV1RepricingConfigChannelPartnerGranularitySchema.describe(
      'Applies the repricing configuration at the channel partner level. This is the only supported value for ChannelPartnerRepricingConfig.',
    ),
  'conditionalOverrides?': type(GoogleCloudChannelV1ConditionalOverrideSchema)
    .array()
    .describe(
      "The conditional overrides to apply for this configuration. If you list multiple overrides, only the first valid override is used. If you don't list any overrides, the API uses the normal adjustment and rebilling basis.",
    ),
  'effectiveInvoiceMonth?': GoogleTypeDateSchema.describe(
    'Required. The YearMonth when these adjustments activate. The Day field needs to be "0" since we only accept YearMonth repricing boundaries.',
  ),
  'entitlementGranularity?':
    GoogleCloudChannelV1RepricingConfigEntitlementGranularitySchema.describe(
      'Applies the repricing configuration at the entitlement level. This is the only supported value for CustomerRepricingConfig.',
    ),
  'rebillingBasis?': type(
    "'REBILLING_BASIS_UNSPECIFIED' | 'COST_AT_LIST' | 'DIRECT_CUSTOMER_COST'",
  ).describe(
    'Required. The RebillingBasis to use for this bill. Specifies the relative cost based on repricing costs you will apply.',
  ),
}).describe('Configuration for repricing a Google bill over a period of time.')

export type GoogleCloudChannelV1RepricingConfig =
  typeof GoogleCloudChannelV1RepricingConfigSchema.infer

export const GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema = type({
  'name?': type('string').describe(
    'Output only. Resource name of the ChannelPartnerRepricingConfig. Format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}/channelPartnerRepricingConfigs/{id}.',
  ),
  'repricingConfig?': GoogleCloudChannelV1RepricingConfigSchema.describe(
    'Required. The configuration for bill modifications made by a reseller before sending it to ChannelPartner.',
  ),
  'updateTime?': type('string').describe(
    'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
  ),
}).describe(
  'Configuration for how a distributor will rebill a channel partner (also known as a distributor-authorized reseller).',
)

export type GoogleCloudChannelV1ChannelPartnerRepricingConfig =
  typeof GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema.infer

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema = type({
  'domain?': type('string').describe(
    'Required. Domain to fetch for Cloud Identity account customer.',
  ),
}).describe('Request message for CloudChannelService.CheckCloudIdentityAccountsExist.')

export type GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequest =
  typeof GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema.infer

export const GoogleCloudChannelV1CloudIdentityCustomerAccountSchema = type({
  'customerCloudIdentityId?': type('string').describe(
    'If existing = true, the Cloud Identity ID of the customer.',
  ),
  'customerName?': type('string').describe(
    'If owned = true, the name of the customer that owns the Cloud Identity account. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
  ),
  'existing?': type('boolean').describe(
    'Returns true if a Cloud Identity account exists for a specific domain.',
  ),
  'owned?': type('boolean').describe(
    'Returns true if the Cloud Identity account is associated with a customer of the Channel Services partner.',
  ),
}).describe(
  'Entity representing a Cloud Identity account that may be associated with a Channel Services API partner.',
)

export type GoogleCloudChannelV1CloudIdentityCustomerAccount =
  typeof GoogleCloudChannelV1CloudIdentityCustomerAccountSchema.infer

export const GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema = type({
  'cloudIdentityAccounts?': type(GoogleCloudChannelV1CloudIdentityCustomerAccountSchema)
    .array()
    .describe('The Cloud Identity accounts associated with the domain.'),
}).describe('Response message for CloudChannelService.CheckCloudIdentityAccountsExist.')

export type GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponse =
  typeof GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema.infer

export const GoogleCloudChannelV1ColumnSchema = type({
  'columnId?': type('string').describe(
    'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
  ),
  'dataType?': type(
    "'DATA_TYPE_UNSPECIFIED' | 'STRING' | 'INT' | 'DECIMAL' | 'MONEY' | 'DATE' | 'DATE_TIME'",
  ).describe('The type of the values for this column.'),
  'displayName?': type('string').describe("The column's display name."),
}).describe(
  'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
)

export type GoogleCloudChannelV1Column = typeof GoogleCloudChannelV1ColumnSchema.infer

export const GoogleCloudChannelV1CommitmentSettingsSchema = type({
  'endTime?': type('string').describe('Output only. Commitment end timestamp.'),
  'renewalSettings?': GoogleCloudChannelV1RenewalSettingsSchema.describe(
    'Optional. Renewal settings applicable for a commitment-based Offer.',
  ),
  'startTime?': type('string').describe('Output only. Commitment start timestamp.'),
}).describe('Commitment settings for commitment-based offers.')

export type GoogleCloudChannelV1CommitmentSettings =
  typeof GoogleCloudChannelV1CommitmentSettingsSchema.infer

export const GoogleCloudChannelV1CustomerConstraintsSchema = type({
  'allowedCustomerTypes?': type("'CUSTOMER_TYPE_UNSPECIFIED' | 'DOMAIN' | 'TEAM'")
    .array()
    .describe('Allowed Customer Type.'),
  'allowedRegions?': type('string[]').describe('Allowed geographical regions of the customer.'),
  'promotionalOrderTypes?': type(
    "'PROMOTIONAL_TYPE_UNSPECIFIED' | 'NEW_UPGRADE' | 'TRANSFER' | 'PROMOTION_SWITCH'",
  )
    .array()
    .describe('Allowed Promotional Order Type. Present for Promotional offers.'),
}).describe('Represents constraints required to purchase the Offer for a customer.')

export type GoogleCloudChannelV1CustomerConstraints =
  typeof GoogleCloudChannelV1CustomerConstraintsSchema.infer

export const GoogleCloudChannelV1ConstraintsSchema = type({
  'customerConstraints?': GoogleCloudChannelV1CustomerConstraintsSchema.describe(
    'Represents constraints required to purchase the Offer for a customer.',
  ),
}).describe('Represents the constraints for buying the Offer.')

export type GoogleCloudChannelV1Constraints = typeof GoogleCloudChannelV1ConstraintsSchema.infer

export const GoogleCloudChannelV1ContactInfoSchema = type({
  'displayName?': type('string').describe(
    "Output only. The customer account contact's display name, formatted as a combination of the customer's first and last name.",
  ),
  'email?': type('string').describe(
    "The customer account's contact email. Required for entitlements that create admin.google.com accounts, and serves as the customer's username for those accounts. Use this email to invite Team customers.",
  ),
  'firstName?': type('string').describe(
    "The customer account contact's first name. Optional for Team customers.",
  ),
  'lastName?': type('string').describe(
    "The customer account contact's last name. Optional for Team customers.",
  ),
  'phone?': type('string').describe("The customer account's contact phone number."),
  'title?': type('string').describe("Optional. The customer account contact's job title."),
}).describe('Contact information for a customer account.')

export type GoogleCloudChannelV1ContactInfo = typeof GoogleCloudChannelV1ContactInfoSchema.infer

export const GoogleCloudChannelV1ProvisionedServiceSchema = type({
  'productId?': type('string').describe(
    'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
  ),
  'provisioningId?': type('string').describe(
    'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
  ),
  'skuId?': type('string').describe(
    'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
  ),
}).describe('Service provisioned for an entitlement.')

export type GoogleCloudChannelV1ProvisionedService =
  typeof GoogleCloudChannelV1ProvisionedServiceSchema.infer

export const GoogleCloudChannelV1TrialSettingsSchema = type({
  'endTime?': type('string').describe(
    'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
  ),
  'trial?': type('boolean').describe(
    'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
  ),
}).describe('Settings for trial offers.')

export type GoogleCloudChannelV1TrialSettings = typeof GoogleCloudChannelV1TrialSettingsSchema.infer

export const GoogleCloudChannelV1EntitlementSchema = type({
  'associationInfo?': GoogleCloudChannelV1AssociationInfoSchema.describe(
    'Association information to other entitlements.',
  ),
  'commitmentSettings?': GoogleCloudChannelV1CommitmentSettingsSchema.describe(
    'Commitment settings for a commitment-based Offer. Required for commitment based offers.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time at which the entitlement is created.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
  ),
  'offer?': type('string').describe(
    'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
  ),
  'parameters?': type(GoogleCloudChannelV1ParameterSchema)
    .array()
    .describe(
      'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
    ),
  'provisionedService?': GoogleCloudChannelV1ProvisionedServiceSchema.describe(
    'Output only. Service provisioning details for the entitlement.',
  ),
  'provisioningState?': type("'PROVISIONING_STATE_UNSPECIFIED' | 'ACTIVE' | 'SUSPENDED'").describe(
    'Output only. Current provisioning state of the entitlement.',
  ),
  'purchaseOrderId?': type('string').describe(
    'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
  ),
  'suspensionReasons?': type(
    "'SUSPENSION_REASON_UNSPECIFIED' | 'RESELLER_INITIATED' | 'TRIAL_ENDED' | 'RENEWAL_WITH_TYPE_CANCEL' | 'PENDING_TOS_ACCEPTANCE' | 'OTHER'",
  )
    .array()
    .describe('Output only. Enumerable of all current suspension reasons for an entitlement.'),
  'trialSettings?': GoogleCloudChannelV1TrialSettingsSchema.describe(
    'Output only. Settings for trial offers.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time at which the entitlement is updated.',
  ),
}).describe("An entitlement is a representation of a customer's ability to use a service.")

export type GoogleCloudChannelV1Entitlement = typeof GoogleCloudChannelV1EntitlementSchema.infer

export const GoogleCloudChannelV1CreateEntitlementRequestSchema = type({
  'entitlement?': GoogleCloudChannelV1EntitlementSchema.describe(
    'Required. The entitlement to create.',
  ),
  'requestId?': type('string').describe(
    "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
  ),
}).describe('Request message for CloudChannelService.CreateEntitlement')

export type GoogleCloudChannelV1CreateEntitlementRequest =
  typeof GoogleCloudChannelV1CreateEntitlementRequestSchema.infer

export const GoogleTypePostalAddressSchema = type({
  'addressLines?': type('string[]').describe(
    'Unstructured address lines describing the lower levels of an address. Because values in address_lines do not have type information and may sometimes contain multiple values in a single field (e.g. "Austin, TX"), it is important that the line order is clear. The order of address lines should be "envelope order" for the country/region of the address. In places where this can vary (e.g. Japan), address_language is used to make it explicit (e.g. "ja" for large-to-small ordering and "ja-Latn" or "en" for small-to-large). This way, the most specific line of an address can be selected based on the language. The minimum permitted structural representation of an address consists of a region_code with all remaining information placed in the address_lines. It would be possible to format such an address very approximately without geocoding, but no semantic reasoning could be made about any of the address components until it was at least partially resolved. Creating an address only containing a region_code and address_lines, and then geocoding is the recommended way to handle completely unstructured addresses (as opposed to guessing which parts of the address should be localities or administrative areas).',
  ),
  'administrativeArea?': type('string').describe(
    'Optional. Highest administrative subdivision which is used for postal addresses of a country or region. For example, this can be a state, a province, an oblast, or a prefecture. Specifically, for Spain this is the province and not the autonomous community (e.g. "Barcelona" and not "Catalonia"). Many countries don\'t use an administrative area in postal addresses. E.g. in Switzerland this should be left unpopulated.',
  ),
  'languageCode?': type('string').describe(
    'Optional. BCP-47 language code of the contents of this address (if known). This is often the UI language of the input form or is expected to match one of the languages used in the address\' country/region, or their transliterated equivalents. This can affect formatting in certain countries, but is not critical to the correctness of the data and will never affect any validation or other non-formatting related operations. If this value is not known, it should be omitted (rather than specifying a possibly incorrect default). Examples: "zh-Hant", "ja", "ja-Latn", "en".',
  ),
  'locality?': type('string').describe(
    'Optional. Generally refers to the city/town portion of the address. Examples: US city, IT comune, UK post town. In regions of the world where localities are not well defined or do not fit into this structure well, leave locality empty and use address_lines.',
  ),
  'organization?': type('string').describe(
    'Optional. The name of the organization at the address.',
  ),
  'postalCode?': type('string').describe(
    'Optional. Postal code of the address. Not all countries use or require postal codes to be present, but where they are used, they may trigger additional validation with other parts of the address (e.g. state/zip validation in the U.S.A.).',
  ),
  'recipients?': type('string[]').describe(
    'Optional. The recipient at the address. This field may, under certain circumstances, contain multiline information. For example, it might contain "care of" information.',
  ),
  'regionCode?': type('string').describe(
    'Required. CLDR region code of the country/region of the address. This is never inferred and it is up to the user to ensure the value is correct. See https://cldr.unicode.org/ and https://www.unicode.org/cldr/charts/30/supplemental/territory_information.html for details. Example: "CH" for Switzerland.',
  ),
  'revision?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The schema revision of the `PostalAddress`. This must be set to 0, which is the latest revision. All new revisions **must** be backward compatible with old revisions.',
  ),
  'sortingCode?': type('string').describe(
    'Optional. Additional, country-specific, sorting code. This is not used in most regions. Where it is used, the value is either a string like "CEDEX", optionally followed by a number (e.g. "CEDEX 7"), or just a number alone, representing the "sector code" (Jamaica), "delivery area indicator" (Malawi) or "post office indicator" (e.g. Côte d\'Ivoire).',
  ),
  'sublocality?': type('string').describe(
    'Optional. Sublocality of the address. For example, this can be neighborhoods, boroughs, districts.',
  ),
}).describe(
  'Represents a postal address, e.g. for postal delivery or payments addresses. Given a postal address, a postal service can deliver items to a premise, P.O. Box or similar. It is not intended to model geographical locations (roads, towns, mountains). In typical usage an address would be created via user input or from importing existing data, depending on the type of process. Advice on address input / editing: - Use an internationalization-ready address widget such as https://github.com/google/libaddressinput) - Users should not be presented with UI elements for input or editing of fields outside countries where that field is used. For more guidance on how to use this schema, please see: https://support.google.com/business/answer/6397478',
)

export type GoogleTypePostalAddress = typeof GoogleTypePostalAddressSchema.infer

export const GoogleCloudChannelV1CustomerSchema = type({
  'alternateEmail?': type('string').describe(
    'Secondary contact email. You need to provide an alternate email to create different domains if a primary contact email already exists. Users will receive a notification with credentials when you create an admin.google.com account. Secondary emails are also recovery email addresses. Alternate emails are optional when you create Team customers.',
  ),
  'channelPartnerId?': type('string').describe(
    "Cloud Identity ID of the customer's channel partner. Populated only if a channel partner exists for this customer.",
  ),
  'cloudIdentityId?': type('string').describe(
    "Output only. The customer's Cloud Identity ID if the customer has a Cloud Identity resource.",
  ),
  'cloudIdentityInfo?': GoogleCloudChannelV1CloudIdentityInfoSchema.describe(
    'Output only. Cloud Identity information for the customer. Populated only if a Cloud Identity account exists for this customer.',
  ),
  'correlationId?': type('string').describe(
    'Optional. External CRM ID for the customer. Populated only if a CRM ID exists for this customer.',
  ),
  'createTime?': type('string').describe('Output only. Time when the customer was created.'),
  'domain?': type('string').describe(
    "Required. The customer's primary domain. Must match the primary contact email's domain.",
  ),
  'languageCode?': type('string').describe(
    'Optional. The BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see https://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
  ),
  'orgDisplayName?': type('string').describe(
    'Required. Name of the organization that the customer entity represents.',
  ),
  'orgPostalAddress?': GoogleTypePostalAddressSchema.describe(
    "Required. The organization address for the customer. To enforce US laws and embargoes, we require a region and zip code. You must provide valid addresses for every customer. To set the customer's language, use the Customer-level language code.",
  ),
  'primaryContactInfo?': GoogleCloudChannelV1ContactInfoSchema.describe('Primary contact info.'),
  'updateTime?': type('string').describe('Output only. Time when the customer was updated.'),
}).describe('Entity representing a customer of a reseller or distributor.')

export type GoogleCloudChannelV1Customer = typeof GoogleCloudChannelV1CustomerSchema.infer

export const GoogleCloudChannelV1CustomerEventSchema = type({
  'customer?': type('string').describe(
    'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
  ),
  'eventType?': type(
    "'TYPE_UNSPECIFIED' | 'PRIMARY_DOMAIN_CHANGED' | 'PRIMARY_DOMAIN_VERIFIED'",
  ).describe('Type of event which happened on the customer.'),
}).describe('Represents Pub/Sub message content describing customer update.')

export type GoogleCloudChannelV1CustomerEvent = typeof GoogleCloudChannelV1CustomerEventSchema.infer

export const GoogleCloudChannelV1CustomerRepricingConfigSchema = type({
  'name?': type('string').describe(
    'Output only. Resource name of the CustomerRepricingConfig. Format: accounts/{account_id}/customers/{customer_id}/customerRepricingConfigs/{id}.',
  ),
  'repricingConfig?': GoogleCloudChannelV1RepricingConfigSchema.describe(
    'Required. The configuration for bill modifications made by a reseller before sending it to customers.',
  ),
  'updateTime?': type('string').describe(
    'Output only. Timestamp of an update to the repricing rule. If `update_time` is after RepricingConfig.effective_invoice_month then it indicates this was set mid-month.',
  ),
}).describe('Configuration for how a reseller will reprice a Customer.')

export type GoogleCloudChannelV1CustomerRepricingConfig =
  typeof GoogleCloudChannelV1CustomerRepricingConfigSchema.infer

export const GoogleTypeTimeZoneSchema = type({
  'id?': type('string').describe('IANA Time Zone Database time zone, e.g. "America/New_York".'),
  'version?': type('string').describe(
    'Optional. IANA Time Zone Database version number, e.g. "2019a".',
  ),
}).describe(
  'Represents a time zone from the [IANA Time Zone Database](https://www.iana.org/time-zones).',
)

export type GoogleTypeTimeZone = typeof GoogleTypeTimeZoneSchema.infer

export const GoogleTypeDateTimeSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Day of month. Must be from 1 to 31 and valid for the year and month, or 0 if specifying a datetime without a day.',
  ),
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Hours of day in 24 hour format. Should be from 0 to 23, defaults to 0 (midnight). An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Minutes of hour of day. Must be from 0 to 59, defaults to 0.',
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Month of year. Must be from 1 to 12, or 0 if specifying a datetime without a month.',
  ),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999, defaults to 0.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Seconds of minutes of the time. Must normally be from 0 to 59, defaults to 0. An API may allow the value 60 if it allows leap-seconds.',
  ),
  'timeZone?': GoogleTypeTimeZoneSchema.describe('Time zone.'),
  'utcOffset?': type('string').describe(
    'UTC offset. Must be whole seconds, between -18 hours and +18 hours. For example, a UTC offset of -4:00 would be represented as { seconds: -14400 }.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Optional. Year of date. Must be from 1 to 9999, or 0 if specifying a datetime without a year.',
  ),
}).describe(
  "Represents civil time (or occasionally physical time). This type can represent a civil time in one of a few possible ways: * When utc_offset is set and time_zone is unset: a civil time on a calendar day with a particular offset from UTC. * When time_zone is set and utc_offset is unset: a civil time on a calendar day in a particular time zone. * When neither time_zone nor utc_offset is set: a civil time on a calendar day in local time. The date is relative to the Proleptic Gregorian Calendar. If year, month, or day are 0, the DateTime is considered not to have a specific year, month, or day respectively. This type may also be used to represent a physical time if all the date and time fields are set and either case of the `time_offset` oneof is set. Consider using `Timestamp` message for physical time instead. If your use case also would like to store the user's timezone, that can be done in another field. This type is more flexible than some applications may want. Make sure to document and validate your application's limitations.",
)

export type GoogleTypeDateTime = typeof GoogleTypeDateTimeSchema.infer

export const GoogleCloudChannelV1DateRangeSchema = type({
  'invoiceEndDate?': GoogleTypeDateSchema.describe(
    'The latest invoice date (exclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the following month.',
  ),
  'invoiceStartDate?': GoogleTypeDateSchema.describe(
    'The earliest invoice date (inclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the given month.',
  ),
  'usageEndDateTime?': GoogleTypeDateTimeSchema.describe(
    'The latest usage date time (exclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage end date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
  ),
  'usageStartDateTime?': GoogleTypeDateTimeSchema.describe(
    'The earliest usage date time (inclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage start date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
  ),
}).describe('A representation of usage or invoice date ranges.')

export type GoogleCloudChannelV1DateRange = typeof GoogleCloudChannelV1DateRangeSchema.infer

export const GoogleCloudChannelV1EntitlementChangeSchema = type({
  'activationReason?': type(
    "'ACTIVATION_REASON_UNSPECIFIED' | 'RESELLER_REVOKED_SUSPENSION' | 'CUSTOMER_ACCEPTED_PENDING_TOS' | 'RENEWAL_SETTINGS_CHANGED' | 'OTHER_ACTIVATION_REASON'",
  ).describe("The Entitlement's activation reason"),
  'cancellationReason?': type(
    "'CANCELLATION_REASON_UNSPECIFIED' | 'SERVICE_TERMINATED' | 'RELATIONSHIP_ENDED' | 'PARTIAL_TRANSFER'",
  ).describe('Cancellation reason for the Entitlement.'),
  'changeType?': type(
    "'CHANGE_TYPE_UNSPECIFIED' | 'CREATED' | 'PRICE_PLAN_SWITCHED' | 'COMMITMENT_CHANGED' | 'RENEWED' | 'SUSPENDED' | 'ACTIVATED' | 'CANCELLED' | 'SKU_CHANGED' | 'RENEWAL_SETTING_CHANGED' | 'PAID_SUBSCRIPTION_STARTED' | 'LICENSE_CAP_CHANGED' | 'SUSPENSION_DETAILS_CHANGED' | 'TRIAL_END_DATE_EXTENDED' | 'TRIAL_STARTED'",
  ).describe('The change action type.'),
  'createTime?': type('string').describe('The submitted time of the change.'),
  'entitlement?': type('string').describe(
    'Required. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
  ),
  'offer?': type('string').describe(
    'Required. Resource name of the Offer at the time of change. Takes the form: accounts/{account_id}/offers/{offer_id}.',
  ),
  'operator?': type('string').describe(
    "Human-readable identifier that shows what operator made a change. When the operator_type is RESELLER, this is the user's email address. For all other operator types, this is empty.",
  ),
  'operatorType?': type(
    "'OPERATOR_TYPE_UNSPECIFIED' | 'CUSTOMER_SERVICE_REPRESENTATIVE' | 'SYSTEM' | 'CUSTOMER' | 'RESELLER'",
  ).describe('Operator type responsible for the change.'),
  'otherChangeReason?': type('string').describe(
    'e.g. purchase_number change reason, entered by CRS.',
  ),
  'parameters?': type(GoogleCloudChannelV1ParameterSchema)
    .array()
    .describe(
      'Extended parameters, such as: purchase_order_number, gcp_details; internal_correlation_id, long_running_operation_id, order_id; etc.',
    ),
  'provisionedService?': GoogleCloudChannelV1ProvisionedServiceSchema.describe(
    'Service provisioned for an Entitlement.',
  ),
  'suspensionReason?': type(
    "'SUSPENSION_REASON_UNSPECIFIED' | 'RESELLER_INITIATED' | 'TRIAL_ENDED' | 'RENEWAL_WITH_TYPE_CANCEL' | 'PENDING_TOS_ACCEPTANCE' | 'OTHER'",
  ).describe('Suspension reason for the Entitlement.'),
}).describe('Change event entry for Entitlement order history')

export type GoogleCloudChannelV1EntitlementChange =
  typeof GoogleCloudChannelV1EntitlementChangeSchema.infer

export const GoogleCloudChannelV1EntitlementEventSchema = type({
  'entitlement?': type('string').describe(
    'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
  ),
  'eventType?': type(
    "'TYPE_UNSPECIFIED' | 'CREATED' | 'PRICE_PLAN_SWITCHED' | 'COMMITMENT_CHANGED' | 'RENEWED' | 'SUSPENDED' | 'ACTIVATED' | 'CANCELLED' | 'SKU_CHANGED' | 'RENEWAL_SETTING_CHANGED' | 'PAID_SERVICE_STARTED' | 'LICENSE_ASSIGNMENT_CHANGED' | 'LICENSE_CAP_CHANGED'",
  ).describe('Type of event which happened on the entitlement.'),
}).describe('Represents Pub/Sub message content describing entitlement update.')

export type GoogleCloudChannelV1EntitlementEvent =
  typeof GoogleCloudChannelV1EntitlementEventSchema.infer

export const GoogleCloudChannelV1FetchReportResultsRequestSchema = type({
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Optional. Requested page size of the report. The server may return fewer results than requested. If you don't specify a page size, the server uses a sensible default (may change over time). The maximum value is 30,000; the server will change larger values to 30,000.",
  ),
  'pageToken?': type('string').describe(
    'Optional. A token that specifies a page of results beyond the first page. Obtained through FetchReportResultsResponse.next_page_token of the previous CloudChannelReportsService.FetchReportResults call.',
  ),
}).describe('Request message for CloudChannelReportsService.FetchReportResults.')

export type GoogleCloudChannelV1FetchReportResultsRequest =
  typeof GoogleCloudChannelV1FetchReportResultsRequestSchema.infer

export const GoogleCloudChannelV1ReportSchema = type({
  'columns?': type(GoogleCloudChannelV1ColumnSchema)
    .array()
    .describe(
      'The list of columns included in the report. This defines the schema of the report results.',
    ),
  'description?': type('string').describe(
    'A description of other aspects of the report, such as the products it supports.',
  ),
  'displayName?': type('string').describe('A human-readable name for this report.'),
  'name?': type('string').describe(
    "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
  ),
}).describe(
  'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
)

export type GoogleCloudChannelV1Report = typeof GoogleCloudChannelV1ReportSchema.infer

export const GoogleCloudChannelV1ReportResultsMetadataSchema = type({
  'dateRange?': GoogleCloudChannelV1DateRangeSchema.describe('The date range of reported usage.'),
  'precedingDateRange?': GoogleCloudChannelV1DateRangeSchema.describe(
    'The usage dates immediately preceding `date_range` with the same duration. Use this to calculate trending usage and costs. This is only populated if you request trending data. For example, if `date_range` is July 1-15, `preceding_date_range` will be June 16-30.',
  ),
  'report?': GoogleCloudChannelV1ReportSchema.describe('Details of the completed report.'),
  'rowCount?': type('string').describe('The total number of rows of data in the final report.'),
}).describe(
  'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
)

export type GoogleCloudChannelV1ReportResultsMetadata =
  typeof GoogleCloudChannelV1ReportResultsMetadataSchema.infer

export const GoogleTypeMoneySchema = type({
  'currencyCode?': type('string').describe('The three-letter currency code defined in ISO 4217.'),
  'nanos?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of nano (10^-9) units of the amount. The value must be between -999,999,999 and +999,999,999 inclusive. If `units` is positive, `nanos` must be positive or zero. If `units` is zero, `nanos` can be positive, zero, or negative. If `units` is negative, `nanos` must be negative or zero. For example $-1.75 is represented as `units`=-1 and `nanos`=-750,000,000.',
  ),
  'units?': type('string').describe(
    'The whole units of the amount. For example if `currencyCode` is `"USD"`, then 1 unit is one US dollar.',
  ),
}).describe('Represents an amount of money with its currency type.')

export type GoogleTypeMoney = typeof GoogleTypeMoneySchema.infer

export const GoogleCloudChannelV1ReportValueSchema = type({
  'dateTimeValue?': GoogleTypeDateTimeSchema.describe(
    'A value of type `google.type.DateTime` (year, month, day, hour, minute, second, and UTC offset or timezone.)',
  ),
  'dateValue?': GoogleTypeDateSchema.describe(
    'A value of type `google.type.Date` (year, month, day).',
  ),
  'decimalValue?': GoogleTypeDecimalSchema.describe(
    'A value of type `google.type.Decimal`, representing non-integer numeric values.',
  ),
  'intValue?': type('string').describe('A value of type `int`.'),
  'moneyValue?': GoogleTypeMoneySchema.describe(
    'A value of type `google.type.Money` (currency code, whole units, decimal units).',
  ),
  'stringValue?': type('string').describe('A value of type `string`.'),
}).describe('A single report value.')

export type GoogleCloudChannelV1ReportValue = typeof GoogleCloudChannelV1ReportValueSchema.infer

export const GoogleCloudChannelV1RowSchema = type({
  'values?': type(GoogleCloudChannelV1ReportValueSchema)
    .array()
    .describe('The list of values in the row.'),
}).describe('A row of report values.')

export type GoogleCloudChannelV1Row = typeof GoogleCloudChannelV1RowSchema.infer

export const GoogleCloudChannelV1FetchReportResultsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
  ),
  'reportMetadata?': GoogleCloudChannelV1ReportResultsMetadataSchema.describe(
    'The metadata for the report results (display name, columns, row count, and date ranges).',
  ),
  'rows?': type(GoogleCloudChannelV1RowSchema)
    .array()
    .describe(
      "The report's lists of values. Each row follows the settings and ordering of the columns from `report_metadata`.",
    ),
}).describe(
  'Response message for CloudChannelReportsService.FetchReportResults. Contains a tabular representation of the report results.',
)

export type GoogleCloudChannelV1FetchReportResultsResponse =
  typeof GoogleCloudChannelV1FetchReportResultsResponseSchema.infer

export const GoogleCloudChannelV1ImportCustomerRequestSchema = type({
  'authToken?': type('string').describe(
    'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
  ),
  'channelPartnerId?': type('string').describe(
    "Optional. Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is required for 2-tier transfer scenarios and can be provided via the request Parent binding as well.",
  ),
  'cloudIdentityId?': type('string').describe("Required. Customer's Cloud Identity ID"),
  'customer?': type('string').describe(
    'Optional. Specifies the customer that will receive imported Cloud Identity information. Format: accounts/{account_id}/customers/{customer_id}',
  ),
  'domain?': type('string').describe('Required. Customer domain.'),
  'overwriteIfExists?': type('boolean').describe(
    'Required. Choose to overwrite an existing customer if found. This must be set to true if there is an existing customer with a conflicting region code or domain.',
  ),
}).describe('Request message for CloudChannelService.ImportCustomer')

export type GoogleCloudChannelV1ImportCustomerRequest =
  typeof GoogleCloudChannelV1ImportCustomerRequestSchema.infer

export const GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema = type({
  'channelPartnerLinks?': type(GoogleCloudChannelV1ChannelPartnerLinkSchema)
    .array()
    .describe('The Channel partner links for a reseller.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass to ListChannelPartnerLinksRequest.page_token to obtain that page.',
  ),
}).describe('Response message for CloudChannelService.ListChannelPartnerLinks.')

export type GoogleCloudChannelV1ListChannelPartnerLinksResponse =
  typeof GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema.infer

export const GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema = type({
  'channelPartnerRepricingConfigs?': type(GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema)
    .array()
    .describe('The repricing configs for this channel partner.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass to ListChannelPartnerRepricingConfigsRequest.page_token to obtain that page.',
  ),
}).describe('Response message for CloudChannelService.ListChannelPartnerRepricingConfigs.')

export type GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponse =
  typeof GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema.infer

export const GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema = type({
  'customerRepricingConfigs?': type(GoogleCloudChannelV1CustomerRepricingConfigSchema)
    .array()
    .describe('The repricing configs for this channel partner.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass to ListCustomerRepricingConfigsRequest.page_token to obtain that page.',
  ),
}).describe('Response message for CloudChannelService.ListCustomerRepricingConfigs.')

export type GoogleCloudChannelV1ListCustomerRepricingConfigsResponse =
  typeof GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema.infer

export const GoogleCloudChannelV1ListCustomersResponseSchema = type({
  'customers?': type(GoogleCloudChannelV1CustomerSchema)
    .array()
    .describe('The customers belonging to a reseller or distributor.'),
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass to ListCustomersRequest.page_token to obtain that page.',
  ),
}).describe('Response message for CloudChannelService.ListCustomers.')

export type GoogleCloudChannelV1ListCustomersResponse =
  typeof GoogleCloudChannelV1ListCustomersResponseSchema.infer

export const GoogleCloudChannelV1ListEntitlementChangesResponseSchema = type({
  'entitlementChanges?': type(GoogleCloudChannelV1EntitlementChangeSchema)
    .array()
    .describe('The list of entitlement changes.'),
  'nextPageToken?': type('string').describe('A token to list the next page of results.'),
}).describe('Response message for CloudChannelService.ListEntitlementChanges')

export type GoogleCloudChannelV1ListEntitlementChangesResponse =
  typeof GoogleCloudChannelV1ListEntitlementChangesResponseSchema.infer

export const GoogleCloudChannelV1ListEntitlementsResponseSchema = type({
  'entitlements?': type(GoogleCloudChannelV1EntitlementSchema)
    .array()
    .describe("The reseller customer's entitlements."),
  'nextPageToken?': type('string').describe(
    'A token to list the next page of results. Pass to ListEntitlementsRequest.page_token to obtain that page.',
  ),
}).describe('Response message for CloudChannelService.ListEntitlements.')

export type GoogleCloudChannelV1ListEntitlementsResponse =
  typeof GoogleCloudChannelV1ListEntitlementsResponseSchema.infer

export const GoogleCloudChannelV1MediaSchema = type({
  'content?': type('string').describe('URL of the media.'),
  'title?': type('string').describe('Title of the media.'),
  'type?': type("'MEDIA_TYPE_UNSPECIFIED' | 'MEDIA_TYPE_IMAGE'").describe('Type of the media.'),
}).describe('Represents media information.')

export type GoogleCloudChannelV1Media = typeof GoogleCloudChannelV1MediaSchema.infer

export const GoogleCloudChannelV1MarketingInfoSchema = type({
  'defaultLogo?': GoogleCloudChannelV1MediaSchema.describe('Default logo.'),
  'description?': type('string').describe(
    'Human readable description. Description can contain HTML.',
  ),
  'displayName?': type('string').describe('Human readable name.'),
}).describe('Represents the marketing information for a Product, SKU or Offer.')

export type GoogleCloudChannelV1MarketingInfo = typeof GoogleCloudChannelV1MarketingInfoSchema.infer

export const GoogleCloudChannelV1ParameterDefinitionSchema = type({
  'allowedValues?': type(GoogleCloudChannelV1ValueSchema)
    .array()
    .describe(
      'If not empty, parameter values must be drawn from this list. For example, [us-west1, us-west2, ...] Applicable to STRING parameter type.',
    ),
  'maxValue?': GoogleCloudChannelV1ValueSchema.describe(
    'Maximum value of the parameter, if applicable. Inclusive. For example, maximum seats when purchasing Google Workspace Business Standard. Applicable to INT64 and DOUBLE parameter types.',
  ),
  'minValue?': GoogleCloudChannelV1ValueSchema.describe(
    'Minimal value of the parameter, if applicable. Inclusive. For example, minimal commitment when purchasing Anthos is 0.01. Applicable to INT64 and DOUBLE parameter types.',
  ),
  'name?': type('string').describe('Name of the parameter.'),
  'optional?': type('boolean').describe(
    'If set to true, parameter is optional to purchase this Offer.',
  ),
  'parameterType?': type("'PARAMETER_TYPE_UNSPECIFIED' | 'INT64' | 'STRING' | 'DOUBLE'").describe(
    'Data type of the parameter. Minimal value, Maximum value and allowed values will use specified data type here.',
  ),
}).describe(
  "Parameter's definition. Specifies what parameter is required to use the current Offer to purchase.",
)

export type GoogleCloudChannelV1ParameterDefinition =
  typeof GoogleCloudChannelV1ParameterDefinitionSchema.infer

export const GoogleCloudChannelV1PlanSchema = type({
  'billingAccount?': type('string').describe(
    'Reseller Billing account to charge after an offer transaction. Only present for Google Cloud Platform offers.',
  ),
  'paymentCycle?': GoogleCloudChannelV1PeriodSchema.describe(
    'Describes how frequently the reseller will be billed, such as once per month.',
  ),
  'paymentPlan?': type(
    "'PAYMENT_PLAN_UNSPECIFIED' | 'COMMITMENT' | 'FLEXIBLE' | 'FREE' | 'TRIAL' | 'OFFLINE'",
  ).describe('Describes how a reseller will be billed.'),
  'paymentType?': type("'PAYMENT_TYPE_UNSPECIFIED' | 'PREPAY' | 'POSTPAY'").describe(
    'Specifies when the payment needs to happen.',
  ),
  'trialPeriod?': GoogleCloudChannelV1PeriodSchema.describe(
    'Present for Offers with a trial period. For trial-only Offers, a paid service needs to start before the trial period ends for continued service. For Regular Offers with a trial period, the regular pricing goes into effect when trial period ends, or if paid service is started before the end of the trial period.',
  ),
}).describe('The payment plan for the Offer. Describes how to make a payment.')

export type GoogleCloudChannelV1Plan = typeof GoogleCloudChannelV1PlanSchema.infer

export const GoogleCloudChannelV1PriceSchema = type({
  'basePrice?': GoogleTypeMoneySchema.describe('Base price.'),
  'discount?': type('number').describe(
    'Discount percentage, represented as decimal. For example, a 20% discount will be represent as 0.2.',
  ),
  'effectivePrice?': GoogleTypeMoneySchema.describe(
    'Effective Price after applying the discounts.',
  ),
  'externalPriceUri?': type('string').describe(
    'Link to external price list, such as link to Google Voice rate card.',
  ),
}).describe('Represents the price of the Offer.')

export type GoogleCloudChannelV1Price = typeof GoogleCloudChannelV1PriceSchema.infer

export const GoogleCloudChannelV1PriceTierSchema = type({
  'firstResource?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'First resource for which the tier price applies.',
  ),
  'lastResource?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Last resource for which the tier price applies.',
  ),
  'price?': GoogleCloudChannelV1PriceSchema.describe('Price of the tier.'),
}).describe(
  'Defines price at resource tier level. For example, an offer with following definition : * Tier 1: Provide 25% discount for all seats between 1 and 25. * Tier 2: Provide 10% discount for all seats between 26 and 100. * Tier 3: Provide flat 15% discount for all seats above 100. Each of these tiers is represented as a PriceTier.',
)

export type GoogleCloudChannelV1PriceTier = typeof GoogleCloudChannelV1PriceTierSchema.infer

export const GoogleCloudChannelV1PricePhaseSchema = type({
  'firstPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Defines first period for the phase.',
  ),
  'lastPeriod?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Defines first period for the phase.',
  ),
  'periodType?': type("'PERIOD_TYPE_UNSPECIFIED' | 'DAY' | 'MONTH' | 'YEAR'").describe(
    'Defines the phase period type.',
  ),
  'price?': GoogleCloudChannelV1PriceSchema.describe(
    'Price of the phase. Present if there are no price tiers.',
  ),
  'priceTiers?': type(GoogleCloudChannelV1PriceTierSchema)
    .array()
    .describe('Price by the resource tiers.'),
}).describe(
  'Specifies the price by the duration of months. For example, a 20% discount for the first six months, then a 10% discount starting on the seventh month.',
)

export type GoogleCloudChannelV1PricePhase = typeof GoogleCloudChannelV1PricePhaseSchema.infer

export const GoogleCloudChannelV1PriceByResourceSchema = type({
  'price?': GoogleCloudChannelV1PriceSchema.describe(
    'Price of the Offer. Present if there are no price phases.',
  ),
  'pricePhases?': type(GoogleCloudChannelV1PricePhaseSchema)
    .array()
    .describe('Specifies the price by time range.'),
  'resourceType?': type(
    "'RESOURCE_TYPE_UNSPECIFIED' | 'SEAT' | 'MAU' | 'GB' | 'LICENSED_USER' | 'MINUTES' | 'IAAS_USAGE' | 'SUBSCRIPTION'",
  ).describe('Resource Type. Example: SEAT'),
}).describe('Represents price by resource type.')

export type GoogleCloudChannelV1PriceByResource =
  typeof GoogleCloudChannelV1PriceByResourceSchema.infer

export const GoogleCloudChannelV1ProductSchema = type({
  'marketingInfo?': GoogleCloudChannelV1MarketingInfoSchema.describe(
    'Marketing information for the product.',
  ),
  'name?': type('string').describe('Resource Name of the Product. Format: products/{product_id}'),
}).describe(
  'A Product is the entity a customer uses when placing an order. For example, Google Workspace, Google Voice, etc.',
)

export type GoogleCloudChannelV1Product = typeof GoogleCloudChannelV1ProductSchema.infer

export const GoogleCloudChannelV1SkuSchema = type({
  'marketingInfo?': GoogleCloudChannelV1MarketingInfoSchema.describe(
    'Marketing information for the SKU.',
  ),
  'name?': type('string').describe(
    'Resource Name of the SKU. Format: products/{product_id}/skus/{sku_id}',
  ),
  'product?': GoogleCloudChannelV1ProductSchema.describe('Product the SKU is associated with.'),
}).describe(
  "Represents a product's purchasable Stock Keeping Unit (SKU). SKUs represent the different variations of the product. For example, Google Workspace Business Standard and Google Workspace Business Plus are Google Workspace product SKUs.",
)

export type GoogleCloudChannelV1Sku = typeof GoogleCloudChannelV1SkuSchema.infer

export const GoogleCloudChannelV1OfferSchema = type({
  'constraints?': GoogleCloudChannelV1ConstraintsSchema.describe(
    'Constraints on transacting the Offer.',
  ),
  'dealCode?': type('string').describe(
    'The deal code of the offer to get a special promotion or discount.',
  ),
  'endTime?': type('string').describe('Output only. End of the Offer validity time.'),
  'marketingInfo?': GoogleCloudChannelV1MarketingInfoSchema.describe(
    'Marketing information for the Offer.',
  ),
  'name?': type('string').describe(
    'Resource Name of the Offer. Format: accounts/{account_id}/offers/{offer_id}',
  ),
  'parameterDefinitions?': type(GoogleCloudChannelV1ParameterDefinitionSchema)
    .array()
    .describe('Parameters required to use current Offer to purchase.'),
  'plan?': GoogleCloudChannelV1PlanSchema.describe('Describes the payment plan for the Offer.'),
  'priceByResources?': type(GoogleCloudChannelV1PriceByResourceSchema)
    .array()
    .describe('Price for each monetizable resource type.'),
  'sku?': GoogleCloudChannelV1SkuSchema.describe('SKU the offer is associated with.'),
  'startTime?': type('string').describe('Start of the Offer validity time.'),
}).describe(
  'Represents an offer made to resellers for purchase. An offer is associated with a Sku, has a plan for payment, a price, and defines the constraints for buying.',
)

export type GoogleCloudChannelV1Offer = typeof GoogleCloudChannelV1OfferSchema.infer

export const GoogleCloudChannelV1ListOffersResponseSchema = type({
  'nextPageToken?': type('string').describe('A token to retrieve the next page of results.'),
  'offers?': type(GoogleCloudChannelV1OfferSchema)
    .array()
    .describe('The list of Offers requested.'),
}).describe('Response message for ListOffers.')

export type GoogleCloudChannelV1ListOffersResponse =
  typeof GoogleCloudChannelV1ListOffersResponseSchema.infer

export const GoogleCloudChannelV1ListProductsResponseSchema = type({
  'nextPageToken?': type('string').describe('A token to retrieve the next page of results.'),
  'products?': type(GoogleCloudChannelV1ProductSchema)
    .array()
    .describe('List of Products requested.'),
}).describe('Response message for ListProducts.')

export type GoogleCloudChannelV1ListProductsResponse =
  typeof GoogleCloudChannelV1ListProductsResponseSchema.infer

export const GoogleCloudChannelV1PurchasableOfferSchema = type({
  'offer?': GoogleCloudChannelV1OfferSchema.describe('Offer.'),
}).describe(
  'Offer that you can purchase for a customer. This is used in the ListPurchasableOffer API response.',
)

export type GoogleCloudChannelV1PurchasableOffer =
  typeof GoogleCloudChannelV1PurchasableOfferSchema.infer

export const GoogleCloudChannelV1ListPurchasableOffersResponseSchema = type({
  'nextPageToken?': type('string').describe('A token to retrieve the next page of results.'),
  'purchasableOffers?': type(GoogleCloudChannelV1PurchasableOfferSchema)
    .array()
    .describe('The list of Offers requested.'),
}).describe('Response message for ListPurchasableOffers.')

export type GoogleCloudChannelV1ListPurchasableOffersResponse =
  typeof GoogleCloudChannelV1ListPurchasableOffersResponseSchema.infer

export const GoogleCloudChannelV1PurchasableSkuSchema = type({
  'sku?': GoogleCloudChannelV1SkuSchema.describe('SKU'),
}).describe('SKU that you can purchase. This is used in ListPurchasableSku API response.')

export type GoogleCloudChannelV1PurchasableSku =
  typeof GoogleCloudChannelV1PurchasableSkuSchema.infer

export const GoogleCloudChannelV1ListPurchasableSkusResponseSchema = type({
  'nextPageToken?': type('string').describe('A token to retrieve the next page of results.'),
  'purchasableSkus?': type(GoogleCloudChannelV1PurchasableSkuSchema)
    .array()
    .describe('The list of SKUs requested.'),
}).describe('Response message for ListPurchasableSkus.')

export type GoogleCloudChannelV1ListPurchasableSkusResponse =
  typeof GoogleCloudChannelV1ListPurchasableSkusResponseSchema.infer

export const GoogleCloudChannelV1ListReportsResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Pass this token to FetchReportResultsRequest.page_token to retrieve the next page of results.',
  ),
  'reports?': type(GoogleCloudChannelV1ReportSchema)
    .array()
    .describe('The reports available to the partner.'),
}).describe('Response message for CloudChannelReportsService.ListReports.')

export type GoogleCloudChannelV1ListReportsResponse =
  typeof GoogleCloudChannelV1ListReportsResponseSchema.infer

export const GoogleCloudChannelV1ListSkusResponseSchema = type({
  'nextPageToken?': type('string').describe('A token to retrieve the next page of results.'),
  'skus?': type(GoogleCloudChannelV1SkuSchema).array().describe('The list of SKUs requested.'),
}).describe('Response message for ListSkus.')

export type GoogleCloudChannelV1ListSkusResponse =
  typeof GoogleCloudChannelV1ListSkusResponseSchema.infer

export const GoogleCloudChannelV1ListSubscribersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token that can be sent as `page_token` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
  ),
  'serviceAccounts?': type('string[]').describe(
    'List of service accounts which have subscriber access to the topic.',
  ),
  'topic?': type('string').describe('Name of the topic registered with the reseller.'),
}).describe('Response Message for ListSubscribers.')

export type GoogleCloudChannelV1ListSubscribersResponse =
  typeof GoogleCloudChannelV1ListSubscribersResponseSchema.infer

export const GoogleCloudChannelV1ListTransferableOffersRequestSchema = type({
  'cloudIdentityId?': type('string').describe("Customer's Cloud Identity ID"),
  'customerName?': type('string').describe(
    'A reseller should create a customer and use the resource name of that customer here.',
  ),
  'languageCode?': type('string').describe(
    'Optional. The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US".',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 offers. The maximum value is 1000; the server will coerce values above 1000.',
  ),
  'pageToken?': type('string').describe(
    'A token for a page of results other than the first page. Obtained using ListTransferableOffersResponse.next_page_token of the previous CloudChannelService.ListTransferableOffers call.',
  ),
  'sku?': type('string').describe('Required. The SKU to look up Offers for.'),
}).describe('Request message for CloudChannelService.ListTransferableOffers')

export type GoogleCloudChannelV1ListTransferableOffersRequest =
  typeof GoogleCloudChannelV1ListTransferableOffersRequestSchema.infer

export const GoogleCloudChannelV1TransferableOfferSchema = type({
  'offer?': GoogleCloudChannelV1OfferSchema.describe(
    'Offer with parameter constraints updated to allow the Transfer.',
  ),
}).describe('TransferableOffer represents an Offer that can be used in Transfer. Read-only.')

export type GoogleCloudChannelV1TransferableOffer =
  typeof GoogleCloudChannelV1TransferableOfferSchema.infer

export const GoogleCloudChannelV1ListTransferableOffersResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass to ListTransferableOffersRequest.page_token to obtain that page.',
  ),
  'transferableOffers?': type(GoogleCloudChannelV1TransferableOfferSchema)
    .array()
    .describe('Information about Offers for a customer that can be used for transfer.'),
}).describe('Response message for CloudChannelService.ListTransferableOffers.')

export type GoogleCloudChannelV1ListTransferableOffersResponse =
  typeof GoogleCloudChannelV1ListTransferableOffersResponseSchema.infer

export const GoogleCloudChannelV1ListTransferableSkusRequestSchema = type({
  'authToken?': type('string').describe(
    'Optional. The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
  ),
  'cloudIdentityId?': type('string').describe("Customer's Cloud Identity ID"),
  'customerName?': type('string').describe(
    'A reseller is required to create a customer and use the resource name of the created customer here. Customer_name uses the format: accounts/{account_id}/customers/{customer_id}',
  ),
  'languageCode?': type('string').describe(
    'The BCP-47 language code. For example, "en-US". The response will localize in the corresponding language code, if specified. The default value is "en-US". Optional.',
  ),
  'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The requested page size. Server might return fewer results than requested. If unspecified, returns at most 100 SKUs. The maximum value is 1000; the server will coerce values above 1000. Optional.',
  ),
  'pageToken?': type('string').describe(
    'A token for a page of results other than the first page. Obtained using ListTransferableSkusResponse.next_page_token of the previous CloudChannelService.ListTransferableSkus call. Optional.',
  ),
}).describe('Request message for CloudChannelService.ListTransferableSkus')

export type GoogleCloudChannelV1ListTransferableSkusRequest =
  typeof GoogleCloudChannelV1ListTransferableSkusRequestSchema.infer

export const GoogleCloudChannelV1TransferEligibilitySchema = type({
  'description?': type('string').describe(
    'Localized description if reseller is not eligible to transfer the SKU.',
  ),
  'ineligibilityReason?': type(
    "'REASON_UNSPECIFIED' | 'PENDING_TOS_ACCEPTANCE' | 'SKU_NOT_ELIGIBLE' | 'SKU_SUSPENDED'",
  ).describe('Specified the reason for ineligibility.'),
  'isEligible?': type('boolean').describe('Whether reseller is eligible to transfer the SKU.'),
}).describe('Specifies transfer eligibility of a SKU.')

export type GoogleCloudChannelV1TransferEligibility =
  typeof GoogleCloudChannelV1TransferEligibilitySchema.infer

export const GoogleCloudChannelV1TransferableSkuSchema = type({
  'legacySku?': GoogleCloudChannelV1SkuSchema.describe(
    'Optional. The customer to transfer has an entitlement with the populated legacy SKU.',
  ),
  'sku?': GoogleCloudChannelV1SkuSchema.describe(
    'The SKU pertaining to the provisioning resource as specified in the Offer.',
  ),
  'transferEligibility?': GoogleCloudChannelV1TransferEligibilitySchema.describe(
    'Describes the transfer eligibility of a SKU.',
  ),
}).describe(
  'TransferableSku represents information a reseller needs to view existing provisioned services for a customer that they do not own. Read-only.',
)

export type GoogleCloudChannelV1TransferableSku =
  typeof GoogleCloudChannelV1TransferableSkuSchema.infer

export const GoogleCloudChannelV1ListTransferableSkusResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'A token to retrieve the next page of results. Pass to ListTransferableSkusRequest.page_token to obtain that page.',
  ),
  'transferableSkus?': type(GoogleCloudChannelV1TransferableSkuSchema)
    .array()
    .describe('Information about existing SKUs for a customer that needs a transfer.'),
}).describe('Response message for CloudChannelService.ListTransferableSkus.')

export type GoogleCloudChannelV1ListTransferableSkusResponse =
  typeof GoogleCloudChannelV1ListTransferableSkusResponseSchema.infer

export const GoogleCloudChannelV1OperationMetadataSchema = type({
  'operationType?': type(
    "'OPERATION_TYPE_UNSPECIFIED' | 'CREATE_ENTITLEMENT' | 'CHANGE_RENEWAL_SETTINGS' | 'START_PAID_SERVICE' | 'ACTIVATE_ENTITLEMENT' | 'SUSPEND_ENTITLEMENT' | 'CANCEL_ENTITLEMENT' | 'TRANSFER_ENTITLEMENTS' | 'TRANSFER_ENTITLEMENTS_TO_GOOGLE' | 'CHANGE_OFFER' | 'CHANGE_PARAMETERS' | 'PROVISION_CLOUD_IDENTITY'",
  ).describe('The RPC that initiated this Long Running Operation.'),
}).describe('Provides contextual information about a google.longrunning.Operation.')

export type GoogleCloudChannelV1OperationMetadata =
  typeof GoogleCloudChannelV1OperationMetadataSchema.infer

export const GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema = type({
  'cloudIdentityInfo?': GoogleCloudChannelV1CloudIdentityInfoSchema.describe(
    'CloudIdentity-specific customer information.',
  ),
  'user?': GoogleCloudChannelV1AdminUserSchema.describe('Admin user information.'),
  'validateOnly?': type('boolean').describe(
    'Validate the request and preview the review, but do not post it.',
  ),
}).describe('Request message for CloudChannelService.ProvisionCloudIdentity')

export type GoogleCloudChannelV1ProvisionCloudIdentityRequest =
  typeof GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema.infer

export const GoogleCloudChannelV1RegisterSubscriberRequestSchema = type({
  'serviceAccount?': type('string').describe(
    'Required. Service account that provides subscriber access to the registered topic.',
  ),
}).describe('Request Message for RegisterSubscriber.')

export type GoogleCloudChannelV1RegisterSubscriberRequest =
  typeof GoogleCloudChannelV1RegisterSubscriberRequestSchema.infer

export const GoogleCloudChannelV1RegisterSubscriberResponseSchema = type({
  'topic?': type('string').describe('Name of the topic the subscriber will listen to.'),
}).describe('Response Message for RegisterSubscriber.')

export type GoogleCloudChannelV1RegisterSubscriberResponse =
  typeof GoogleCloudChannelV1RegisterSubscriberResponseSchema.infer

export const GoogleCloudChannelV1ReportStatusSchema = type({
  'endTime?': type('string').describe("The report generation's completion time."),
  'startTime?': type('string').describe("The report generation's start time."),
  'state?': type("'STATE_UNSPECIFIED' | 'STARTED' | 'WRITING' | 'AVAILABLE' | 'FAILED'").describe(
    'The current state of the report generation process.',
  ),
}).describe('Status of a report generation process.')

export type GoogleCloudChannelV1ReportStatus = typeof GoogleCloudChannelV1ReportStatusSchema.infer

export const GoogleCloudChannelV1ReportJobSchema = type({
  'name?': type('string').describe(
    'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
  ),
  'reportStatus?': GoogleCloudChannelV1ReportStatusSchema.describe(
    'The current status of report generation.',
  ),
}).describe(
  'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
)

export type GoogleCloudChannelV1ReportJob = typeof GoogleCloudChannelV1ReportJobSchema.infer

export const GoogleCloudChannelV1RunReportJobRequestSchema = type({
  'dateRange?': GoogleCloudChannelV1DateRangeSchema.describe(
    'Optional. The range of usage or invoice dates to include in the result.',
  ),
  'filter?': type('string').describe(
    'Optional. A structured string that defines conditions on dimension columns to restrict the report output. Filters support logical operators (AND, OR, NOT) and conditional operators (=, !=, <, >, <=, and >=) using `column_id` as keys. For example: `(customer:"accounts/C123abc/customers/S456def" OR customer:"accounts/C123abc/customers/S789ghi") AND invoice_start_date.year >= 2022`',
  ),
  'languageCode?': type('string').describe(
    'Optional. The BCP-47 language code, such as "en-US". If specified, the response is localized to the corresponding language code if the original data sources support it. Default is "en-US".',
  ),
}).describe('Request message for CloudChannelReportsService.RunReportJob.')

export type GoogleCloudChannelV1RunReportJobRequest =
  typeof GoogleCloudChannelV1RunReportJobRequestSchema.infer

export const GoogleCloudChannelV1RunReportJobResponseSchema = type({
  'reportJob?': GoogleCloudChannelV1ReportJobSchema.describe(
    "Pass `report_job.name` to FetchReportResultsRequest.report_job to retrieve the report's results.",
  ),
  'reportMetadata?': GoogleCloudChannelV1ReportResultsMetadataSchema.describe(
    "The metadata for the report's results (display name, columns, row count, and date range). If you view this before the operation finishes, you may see incomplete data.",
  ),
}).describe('Response message for CloudChannelReportsService.RunReportJob.')

export type GoogleCloudChannelV1RunReportJobResponse =
  typeof GoogleCloudChannelV1RunReportJobResponseSchema.infer

export const GoogleCloudChannelV1StartPaidServiceRequestSchema = type({
  'requestId?': type('string').describe(
    "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
  ),
}).describe('Request message for CloudChannelService.StartPaidService.')

export type GoogleCloudChannelV1StartPaidServiceRequest =
  typeof GoogleCloudChannelV1StartPaidServiceRequestSchema.infer

export const GoogleCloudChannelV1SubscriberEventSchema = type({
  'customerEvent?': GoogleCloudChannelV1CustomerEventSchema.describe(
    'Customer event sent as part of Pub/Sub event to partners.',
  ),
  'entitlementEvent?': GoogleCloudChannelV1EntitlementEventSchema.describe(
    'Entitlement event sent as part of Pub/Sub event to partners.',
  ),
}).describe('Represents information which resellers will get as part of notification from Pub/Sub.')

export type GoogleCloudChannelV1SubscriberEvent =
  typeof GoogleCloudChannelV1SubscriberEventSchema.infer

export const GoogleCloudChannelV1SuspendEntitlementRequestSchema = type({
  'requestId?': type('string').describe(
    "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
  ),
}).describe('Request message for CloudChannelService.SuspendEntitlement.')

export type GoogleCloudChannelV1SuspendEntitlementRequest =
  typeof GoogleCloudChannelV1SuspendEntitlementRequestSchema.infer

export const GoogleCloudChannelV1TransferEntitlementsRequestSchema = type({
  'authToken?': type('string').describe(
    'The super admin of the resold customer generates this token to authorize a reseller to access their Cloud Identity and purchase entitlements on their behalf. You can omit this token after authorization. See https://support.google.com/a/answer/7643790 for more details.',
  ),
  'entitlements?': type(GoogleCloudChannelV1EntitlementSchema)
    .array()
    .describe('Required. The new entitlements to create or transfer.'),
  'requestId?': type('string').describe(
    "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
  ),
}).describe('Request message for CloudChannelService.TransferEntitlements.')

export type GoogleCloudChannelV1TransferEntitlementsRequest =
  typeof GoogleCloudChannelV1TransferEntitlementsRequestSchema.infer

export const GoogleCloudChannelV1TransferEntitlementsResponseSchema = type({
  'entitlements?': type(GoogleCloudChannelV1EntitlementSchema)
    .array()
    .describe('The transferred entitlements.'),
}).describe(
  'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
)

export type GoogleCloudChannelV1TransferEntitlementsResponse =
  typeof GoogleCloudChannelV1TransferEntitlementsResponseSchema.infer

export const GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema = type({
  'entitlements?': type(GoogleCloudChannelV1EntitlementSchema)
    .array()
    .describe('Required. The entitlements to transfer to Google.'),
  'requestId?': type('string').describe(
    "Optional. You can specify an optional unique request ID, and if you need to retry your request, the server will know to ignore the request if it's complete. For example, you make an initial request and the request times out. If you make the request again with the same request ID, the server can check if it received the original operation with the same request ID. If it did, it will ignore the second request. The request ID must be a valid [UUID](https://tools.ietf.org/html/rfc4122) with the exception that zero UUID is not supported (`00000000-0000-0000-0000-000000000000`).",
  ),
}).describe('Request message for CloudChannelService.TransferEntitlementsToGoogle.')

export type GoogleCloudChannelV1TransferEntitlementsToGoogleRequest =
  typeof GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema.infer

export const GoogleCloudChannelV1UnregisterSubscriberRequestSchema = type({
  'serviceAccount?': type('string').describe(
    'Required. Service account to unregister from subscriber access to the topic.',
  ),
}).describe('Request Message for UnregisterSubscriber.')

export type GoogleCloudChannelV1UnregisterSubscriberRequest =
  typeof GoogleCloudChannelV1UnregisterSubscriberRequestSchema.infer

export const GoogleCloudChannelV1UnregisterSubscriberResponseSchema = type({
  'topic?': type('string').describe(
    'Name of the topic the service account subscriber access was removed from.',
  ),
}).describe('Response Message for UnregisterSubscriber.')

export type GoogleCloudChannelV1UnregisterSubscriberResponse =
  typeof GoogleCloudChannelV1UnregisterSubscriberResponseSchema.infer

export const GoogleCloudChannelV1UpdateChannelPartnerLinkRequestSchema = type({
  'channelPartnerLink?': GoogleCloudChannelV1ChannelPartnerLinkSchema.describe(
    'Required. The channel partner link to update. Only channel_partner_link.link_state is allowed for updates.',
  ),
  'updateMask?': type('string').describe(
    'Required. The update mask that applies to the resource. The only allowable value for an update mask is channel_partner_link.link_state.',
  ),
}).describe('Request message for CloudChannelService.UpdateChannelPartnerLink')

export type GoogleCloudChannelV1UpdateChannelPartnerLinkRequest =
  typeof GoogleCloudChannelV1UpdateChannelPartnerLinkRequestSchema.infer

export const GoogleCloudChannelV1alpha1AssociationInfoSchema = type({
  'baseEntitlement?': type('string').describe(
    'The name of the base entitlement, for which this entitlement is an add-on.',
  ),
}).describe('Association links that an entitlement has to other entitlements.')

export type GoogleCloudChannelV1alpha1AssociationInfo =
  typeof GoogleCloudChannelV1alpha1AssociationInfoSchema.infer

export const GoogleCloudChannelV1alpha1ChannelPartnerEventSchema = type({
  'channelPartner?': type('string').describe(
    'Resource name for the Channel Partner Link. Channel_partner uses the format: accounts/{account_id}/channelPartnerLinks/{channel_partner_id}',
  ),
  'eventType?': type(
    "'TYPE_UNSPECIFIED' | 'LINK_STATE_CHANGED' | 'PARTNER_ADVANTAGE_INFO_CHANGED'",
  ).describe('Type of event performed on the Channel Partner.'),
}).describe(
  'Represents Pub/Sub messages about updates to a Channel Partner. You can retrieve updated values through the ChannelPartnerLinks API.',
)

export type GoogleCloudChannelV1alpha1ChannelPartnerEvent =
  typeof GoogleCloudChannelV1alpha1ChannelPartnerEventSchema.infer

export const GoogleCloudChannelV1alpha1ColumnSchema = type({
  'columnId?': type('string').describe(
    'The unique name of the column (for example, customer_domain, channel_partner, customer_cost). You can use column IDs in RunReportJobRequest.filter. To see all reports and their columns, call CloudChannelReportsService.ListReports.',
  ),
  'dataType?': type(
    "'DATA_TYPE_UNSPECIFIED' | 'STRING' | 'INT' | 'DECIMAL' | 'MONEY' | 'DATE' | 'DATE_TIME'",
  ).describe('The type of the values for this column.'),
  'displayName?': type('string').describe("The column's display name."),
}).describe(
  'The definition of a report column. Specifies the data properties in the corresponding position of the report rows.',
)

export type GoogleCloudChannelV1alpha1Column = typeof GoogleCloudChannelV1alpha1ColumnSchema.infer

export const GoogleCloudChannelV1alpha1PeriodSchema = type({
  'duration?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total duration of Period Type defined.',
  ),
  'periodType?': type("'PERIOD_TYPE_UNSPECIFIED' | 'DAY' | 'MONTH' | 'YEAR'").describe(
    'Period Type.',
  ),
}).describe('Represents period in days/months/years.')

export type GoogleCloudChannelV1alpha1Period = typeof GoogleCloudChannelV1alpha1PeriodSchema.infer

export const GoogleCloudChannelV1alpha1RenewalSettingsSchema = type({
  'disableCommitment?': type('boolean').describe(
    'If true, disables commitment-based offer on renewal and switches to flexible or pay as you go. Deprecated: Use `payment_plan` instead.',
  ),
  'enableRenewal?': type('boolean').describe(
    'If false, the plan will be completed at the end date.',
  ),
  'paymentCycle?': GoogleCloudChannelV1alpha1PeriodSchema.describe(
    'Describes how frequently the reseller will be billed, such as once per month.',
  ),
  'paymentOption?': type("'PAYMENT_OPTION_UNSPECIFIED' | 'ANNUAL' | 'MONTHLY'").describe(
    'Set if enable_renewal=true. Deprecated: Use `payment_cycle` instead.',
  ),
  'paymentPlan?': type(
    "'PAYMENT_PLAN_UNSPECIFIED' | 'COMMITMENT' | 'FLEXIBLE' | 'FREE' | 'TRIAL' | 'OFFLINE'",
  ).describe('Describes how a reseller will be billed.'),
  'resizeUnitCount?': type('boolean').describe(
    'If true and enable_renewal = true, the unit (for example seats or licenses) will be set to the number of active units at renewal time.',
  ),
  'scheduledRenewalOffer?': type('string').describe(
    'Output only. The offer resource name that the entitlement will renew on at the end date. Takes the form: accounts/{account_id}/offers/{offer_id}.',
  ),
}).describe('Renewal settings for renewable Offers.')

export type GoogleCloudChannelV1alpha1RenewalSettings =
  typeof GoogleCloudChannelV1alpha1RenewalSettingsSchema.infer

export const GoogleCloudChannelV1alpha1CommitmentSettingsSchema = type({
  'endTime?': type('string').describe('Output only. Commitment end timestamp.'),
  'renewalSettings?': GoogleCloudChannelV1alpha1RenewalSettingsSchema.describe(
    'Optional. Renewal settings applicable for a commitment-based Offer.',
  ),
  'startTime?': type('string').describe('Output only. Commitment start timestamp.'),
}).describe('Commitment settings for commitment-based offers.')

export type GoogleCloudChannelV1alpha1CommitmentSettings =
  typeof GoogleCloudChannelV1alpha1CommitmentSettingsSchema.infer

export const GoogleCloudChannelV1alpha1CustomerEventSchema = type({
  'customer?': type('string').describe(
    'Resource name of the customer. Format: accounts/{account_id}/customers/{customer_id}',
  ),
  'eventType?': type(
    "'TYPE_UNSPECIFIED' | 'PRIMARY_DOMAIN_CHANGED' | 'PRIMARY_DOMAIN_VERIFIED'",
  ).describe('Type of event which happened on the customer.'),
}).describe('Represents Pub/Sub message content describing customer update.')

export type GoogleCloudChannelV1alpha1CustomerEvent =
  typeof GoogleCloudChannelV1alpha1CustomerEventSchema.infer

export const GoogleCloudChannelV1alpha1DateRangeSchema = type({
  'invoiceEndDate?': GoogleTypeDateSchema.describe(
    'The latest invoice date (exclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the following month.',
  ),
  'invoiceStartDate?': GoogleTypeDateSchema.describe(
    'The earliest invoice date (inclusive). If your product uses monthly invoices, and this value is not the beginning of a month, this will adjust the date to the first day of the given month.',
  ),
  'usageEndDateTime?': GoogleTypeDateTimeSchema.describe(
    'The latest usage date time (exclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage end date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
  ),
  'usageStartDateTime?': GoogleTypeDateTimeSchema.describe(
    'The earliest usage date time (inclusive). If you use time groupings (daily, weekly, etc), each group uses midnight to midnight (Pacific time). The usage start date is rounded down to include all usage from the specified date. We recommend that clients pass `usage_start_date_time` in Pacific time.',
  ),
}).describe('A representation of usage or invoice date ranges.')

export type GoogleCloudChannelV1alpha1DateRange =
  typeof GoogleCloudChannelV1alpha1DateRangeSchema.infer

export const GoogleCloudChannelV1alpha1ValueSchema = type({
  'boolValue?': type('boolean').describe('Represents a boolean value.'),
  'doubleValue?': type('number').describe('Represents a double value.'),
  'int64Value?': type('string').describe('Represents an int64 value.'),
  'protoValue?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe("Represents an 'Any' proto value."),
  'stringValue?': type('string').describe('Represents a string value.'),
}).describe('Data type and value of a parameter.')

export type GoogleCloudChannelV1alpha1Value = typeof GoogleCloudChannelV1alpha1ValueSchema.infer

export const GoogleCloudChannelV1alpha1ParameterSchema = type({
  'editable?': type('boolean').describe(
    'Output only. Specifies whether this parameter is allowed to be changed. For example, for a Google Workspace Business Starter entitlement in commitment plan, num_units is editable when entitlement is active.',
  ),
  'name?': type('string').describe('Name of the parameter.'),
  'value?': GoogleCloudChannelV1alpha1ValueSchema.describe('Value of the parameter.'),
}).describe('Definition for extended entitlement parameters.')

export type GoogleCloudChannelV1alpha1Parameter =
  typeof GoogleCloudChannelV1alpha1ParameterSchema.infer

export const GoogleCloudChannelV1alpha1ProvisionedServiceSchema = type({
  'productId?': type('string').describe(
    'Output only. The product pertaining to the provisioning resource as specified in the Offer.',
  ),
  'provisioningId?': type('string').describe(
    'Output only. Provisioning ID of the entitlement. For Google Workspace, this is the underlying Subscription ID. For Google Cloud Platform, this is the Billing Account ID of the billing subaccount."',
  ),
  'skuId?': type('string').describe(
    'Output only. The SKU pertaining to the provisioning resource as specified in the Offer.',
  ),
}).describe('Service provisioned for an entitlement.')

export type GoogleCloudChannelV1alpha1ProvisionedService =
  typeof GoogleCloudChannelV1alpha1ProvisionedServiceSchema.infer

export const GoogleCloudChannelV1alpha1TrialSettingsSchema = type({
  'endTime?': type('string').describe(
    'Date when the trial ends. The value is in milliseconds using the UNIX Epoch format. See an example [Epoch converter](https://www.epochconverter.com).',
  ),
  'trial?': type('boolean').describe(
    'Determines if the entitlement is in a trial or not: * `true` - The entitlement is in trial. * `false` - The entitlement is not in trial.',
  ),
}).describe('Settings for trial offers.')

export type GoogleCloudChannelV1alpha1TrialSettings =
  typeof GoogleCloudChannelV1alpha1TrialSettingsSchema.infer

export const GoogleCloudChannelV1alpha1EntitlementSchema = type({
  'assignedUnits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The current number of users that are assigned a license for the product defined in provisioned_service.skuId. Read-only. Deprecated: Use `parameters` instead.',
  ),
  'associationInfo?': GoogleCloudChannelV1alpha1AssociationInfoSchema.describe(
    'Association information to other entitlements.',
  ),
  'channelPartnerId?': type('string').describe(
    "Cloud Identity ID of a channel partner who will be the direct reseller for the customer's order. This field is generally used in 2-tier ordering, where the order is placed by a top-level distributor on behalf of their channel partner or reseller. Required for distributors. Deprecated: `channel_partner_id` has been moved to the Customer.",
  ),
  'commitmentSettings?': GoogleCloudChannelV1alpha1CommitmentSettingsSchema.describe(
    'Commitment settings for a commitment-based Offer. Required for commitment based offers.',
  ),
  'createTime?': type('string').describe(
    'Output only. The time at which the entitlement is created.',
  ),
  'maxUnits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of units for a non commitment-based Offer, such as Flexible, Trial or Free entitlements. For commitment-based entitlements, this is a read-only field, which only the internal support team can update. Deprecated: Use `parameters` instead.',
  ),
  'name?': type('string').describe(
    'Output only. Resource name of an entitlement in the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}.',
  ),
  'numUnits?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of units for a commitment-based Offer. For example, for seat-based Offers, this would be the number of seats; for license-based Offers, this would be the number of licenses. Required for creating commitment-based Offers. Deprecated: Use `parameters` instead.',
  ),
  'offer?': type('string').describe(
    'Required. The offer resource name for which the entitlement is to be created. Takes the form: accounts/{account_id}/offers/{offer_id}.',
  ),
  'parameters?': type(GoogleCloudChannelV1alpha1ParameterSchema)
    .array()
    .describe(
      'Extended entitlement parameters. When creating an entitlement, valid parameter names and values are defined in the Offer.parameter_definitions. For Google Workspace, the following Parameters may be accepted as input: - max_units: The maximum assignable units for a flexible offer OR - num_units: The total commitment for commitment-based offers The response may additionally include the following output-only Parameters: - assigned_units: The number of licenses assigned to users. For GCP billing subaccounts, the following Parameter may be accepted as input: - display_name: The display name of the billing subaccount.',
    ),
  'provisionedService?': GoogleCloudChannelV1alpha1ProvisionedServiceSchema.describe(
    'Output only. Service provisioning details for the entitlement.',
  ),
  'provisioningState?': type(
    "'PROVISIONING_STATE_UNSPECIFIED' | 'ACTIVE' | 'CANCELED' | 'COMPLETE' | 'PENDING' | 'SUSPENDED'",
  ).describe('Output only. Current provisioning state of the entitlement.'),
  'purchaseOrderId?': type('string').describe(
    'Optional. This purchase order (PO) information is for resellers to use for their company tracking usage. If a purchaseOrderId value is given, it appears in the API responses and shows up in the invoice. The property accepts up to 80 plain text characters. This is only supported for Google Workspace entitlements.',
  ),
  'suspensionReasons?': type(
    "'SUSPENSION_REASON_UNSPECIFIED' | 'RESELLER_INITIATED' | 'TRIAL_ENDED' | 'RENEWAL_WITH_TYPE_CANCEL' | 'PENDING_TOS_ACCEPTANCE' | 'OTHER'",
  )
    .array()
    .describe('Output only. Enumerable of all current suspension reasons for an entitlement.'),
  'trialSettings?': GoogleCloudChannelV1alpha1TrialSettingsSchema.describe(
    'Output only. Settings for trial offers.',
  ),
  'updateTime?': type('string').describe(
    'Output only. The time at which the entitlement is updated.',
  ),
}).describe("An entitlement is a representation of a customer's ability to use a service.")

export type GoogleCloudChannelV1alpha1Entitlement =
  typeof GoogleCloudChannelV1alpha1EntitlementSchema.infer

export const GoogleCloudChannelV1alpha1EntitlementEventSchema = type({
  'entitlement?': type('string').describe(
    'Resource name of an entitlement of the form: accounts/{account_id}/customers/{customer_id}/entitlements/{entitlement_id}',
  ),
  'eventType?': type(
    "'TYPE_UNSPECIFIED' | 'CREATED' | 'PRICE_PLAN_SWITCHED' | 'COMMITMENT_CHANGED' | 'RENEWED' | 'SUSPENDED' | 'ACTIVATED' | 'CANCELLED' | 'SKU_CHANGED' | 'RENEWAL_SETTING_CHANGED' | 'PAID_SERVICE_STARTED' | 'LICENSE_ASSIGNMENT_CHANGED' | 'LICENSE_CAP_CHANGED'",
  ).describe('Type of event which happened on the entitlement.'),
}).describe('Represents Pub/Sub message content describing entitlement update.')

export type GoogleCloudChannelV1alpha1EntitlementEvent =
  typeof GoogleCloudChannelV1alpha1EntitlementEventSchema.infer

export const GoogleCloudChannelV1alpha1OperationMetadataSchema = type({
  'operationType?': type(
    "'OPERATION_TYPE_UNSPECIFIED' | 'CREATE_ENTITLEMENT' | 'CHANGE_QUANTITY' | 'CHANGE_RENEWAL_SETTINGS' | 'CHANGE_PLAN' | 'START_PAID_SERVICE' | 'CHANGE_SKU' | 'ACTIVATE_ENTITLEMENT' | 'SUSPEND_ENTITLEMENT' | 'CANCEL_ENTITLEMENT' | 'TRANSFER_ENTITLEMENTS' | 'TRANSFER_ENTITLEMENTS_TO_GOOGLE' | 'CHANGE_OFFER' | 'CHANGE_PARAMETERS' | 'PROVISION_CLOUD_IDENTITY'",
  ).describe('The RPC that initiated this Long Running Operation.'),
}).describe('Provides contextual information about a google.longrunning.Operation.')

export type GoogleCloudChannelV1alpha1OperationMetadata =
  typeof GoogleCloudChannelV1alpha1OperationMetadataSchema.infer

export const GoogleCloudChannelV1alpha1ReportSchema = type({
  'columns?': type(GoogleCloudChannelV1alpha1ColumnSchema)
    .array()
    .describe(
      'The list of columns included in the report. This defines the schema of the report results.',
    ),
  'description?': type('string').describe(
    'A description of other aspects of the report, such as the products it supports.',
  ),
  'displayName?': type('string').describe('A human-readable name for this report.'),
  'name?': type('string').describe(
    "Required. The report's resource name. Specifies the account and report used to generate report data. The report_id identifier is a UID (for example, `613bf59q`). Name uses the format: accounts/{account_id}/reports/{report_id}",
  ),
}).describe(
  'The ID and description of a report that was used to generate report data. For example, "GCP Daily Spend", "Google Workspace License Activity", etc.',
)

export type GoogleCloudChannelV1alpha1Report = typeof GoogleCloudChannelV1alpha1ReportSchema.infer

export const GoogleCloudChannelV1alpha1ReportStatusSchema = type({
  'endTime?': type('string').describe("The report generation's completion time."),
  'startTime?': type('string').describe("The report generation's start time."),
  'state?': type("'STATE_UNSPECIFIED' | 'STARTED' | 'WRITING' | 'AVAILABLE' | 'FAILED'").describe(
    'The current state of the report generation process.',
  ),
}).describe('Status of a report generation process.')

export type GoogleCloudChannelV1alpha1ReportStatus =
  typeof GoogleCloudChannelV1alpha1ReportStatusSchema.infer

export const GoogleCloudChannelV1alpha1ReportJobSchema = type({
  'name?': type('string').describe(
    'Required. The resource name of a report job. Name uses the format: `accounts/{account_id}/reportJobs/{report_job_id}`',
  ),
  'reportStatus?': GoogleCloudChannelV1alpha1ReportStatusSchema.describe(
    'The current status of report generation.',
  ),
}).describe(
  'The result of a RunReportJob operation. Contains the name to use in FetchReportResultsRequest.report_job and the status of the operation.',
)

export type GoogleCloudChannelV1alpha1ReportJob =
  typeof GoogleCloudChannelV1alpha1ReportJobSchema.infer

export const GoogleCloudChannelV1alpha1ReportResultsMetadataSchema = type({
  'dateRange?': GoogleCloudChannelV1alpha1DateRangeSchema.describe(
    'The date range of reported usage.',
  ),
  'precedingDateRange?': GoogleCloudChannelV1alpha1DateRangeSchema.describe(
    'The usage dates immediately preceding `date_range` with the same duration. Use this to calculate trending usage and costs. This is only populated if you request trending data. For example, if `date_range` is July 1-15, `preceding_date_range` will be June 16-30.',
  ),
  'report?': GoogleCloudChannelV1alpha1ReportSchema.describe('Details of the completed report.'),
  'rowCount?': type('string').describe('The total number of rows of data in the final report.'),
}).describe(
  'The features describing the data. Returned by CloudChannelReportsService.RunReportJob and CloudChannelReportsService.FetchReportResults.',
)

export type GoogleCloudChannelV1alpha1ReportResultsMetadata =
  typeof GoogleCloudChannelV1alpha1ReportResultsMetadataSchema.infer

export const GoogleCloudChannelV1alpha1RunReportJobResponseSchema = type({
  'reportJob?': GoogleCloudChannelV1alpha1ReportJobSchema.describe(
    "Pass `report_job.name` to FetchReportResultsRequest.report_job to retrieve the report's results.",
  ),
  'reportMetadata?': GoogleCloudChannelV1alpha1ReportResultsMetadataSchema.describe(
    "The metadata for the report's results (display name, columns, row count, and date range). If you view this before the operation finishes, you may see incomplete data.",
  ),
}).describe('Response message for CloudChannelReportsService.RunReportJob.')

export type GoogleCloudChannelV1alpha1RunReportJobResponse =
  typeof GoogleCloudChannelV1alpha1RunReportJobResponseSchema.infer

export const GoogleCloudChannelV1alpha1SubscriberEventSchema = type({
  'channelPartnerEvent?': GoogleCloudChannelV1alpha1ChannelPartnerEventSchema.describe(
    'Channel Partner event sent as part of Pub/Sub event to partners.',
  ),
  'customerEvent?': GoogleCloudChannelV1alpha1CustomerEventSchema.describe(
    'Customer event sent as part of Pub/Sub event to partners.',
  ),
  'entitlementEvent?': GoogleCloudChannelV1alpha1EntitlementEventSchema.describe(
    'Entitlement event sent as part of Pub/Sub event to partners.',
  ),
}).describe('Represents information which resellers will get as part of notification from Pub/Sub.')

export type GoogleCloudChannelV1alpha1SubscriberEvent =
  typeof GoogleCloudChannelV1alpha1SubscriberEventSchema.infer

export const GoogleCloudChannelV1alpha1TransferEntitlementsResponseSchema = type({
  'entitlements?': type(GoogleCloudChannelV1alpha1EntitlementSchema)
    .array()
    .describe('The transferred entitlements.'),
}).describe(
  'Response message for CloudChannelService.TransferEntitlements. This is put in the response field of google.longrunning.Operation.',
)

export type GoogleCloudChannelV1alpha1TransferEntitlementsResponse =
  typeof GoogleCloudChannelV1alpha1TransferEntitlementsResponseSchema.infer

export const GoogleLongrunningCancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type GoogleLongrunningCancelOperationRequest =
  typeof GoogleLongrunningCancelOperationRequestSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'account?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1ListProductsResponseSchema['~standard'] },
})

export const getV1AccountListSubscribersHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1ListSubscribersResponseSchema['~standard'] },
})

export const postV1AccountRegisterHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1RegisterSubscriberRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudChannelV1RegisterSubscriberResponseSchema['~standard'] },
})

export const postV1AccountUnregisterHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1UnregisterSubscriberRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudChannelV1UnregisterSubscriberResponseSchema['~standard'] },
})

export const getV1CustomerListPurchasableOffersHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'changeOfferPurchase.entitlement?': 'string',
      'changeOfferPurchase.newSku?': 'string',
      'createEntitlementPurchase.sku?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1ListPurchasableOffersResponseSchema['~standard'] },
})

export const getV1CustomerListPurchasableSkusHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'changeOfferPurchase.changeType?': "'CHANGE_TYPE_UNSPECIFIED' | 'UPGRADE' | 'DOWNGRADE'",
      'changeOfferPurchase.entitlement?': 'string',
      'createEntitlementPurchase.product?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1ListPurchasableSkusResponseSchema['~standard'] },
})

export const postV1CustomerProvisionCloudIdentityHandler = defineHandler({
  param: { '~standard': type({ customer: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1ProvisionCloudIdentityRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1EntitlementLookupOfferHandler = defineHandler({
  param: { '~standard': type({ entitlement: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1OfferSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': "'UNSPECIFIED' | 'BASIC' | 'FULL'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const patchV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1CustomerRepricingConfigSchema['~standard'] },
  response: { '~standard': GoogleCloudChannelV1CustomerRepricingConfigSchema['~standard'] },
})

export const postV1NameActivateHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1ActivateEntitlementRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleLongrunningCancelOperationRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1NameChangeOfferHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1ChangeOfferRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1NameChangeParametersHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1ChangeParametersRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1NameChangeRenewalSettingsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1ChangeRenewalSettingsRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1NameRunHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1RunReportJobRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1NameStartPaidServiceHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1StartPaidServiceRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1NameSuspendHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1SuspendEntitlementRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentChannelPartnerLinksHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'view?': "'UNSPECIFIED' | 'BASIC' | 'FULL'",
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1ListChannelPartnerLinksResponseSchema['~standard'] },
})

export const postV1ParentChannelPartnerLinksHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1ChannelPartnerLinkSchema['~standard'] },
  response: { '~standard': GoogleCloudChannelV1ChannelPartnerLinkSchema['~standard'] },
})

export const getV1ParentChannelPartnerRepricingConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudChannelV1ListChannelPartnerRepricingConfigsResponseSchema['~standard'],
  },
})

export const postV1ParentChannelPartnerRepricingConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema['~standard'] },
  response: { '~standard': GoogleCloudChannelV1ChannelPartnerRepricingConfigSchema['~standard'] },
})

export const getV1ParentCustomerRepricingConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': GoogleCloudChannelV1ListCustomerRepricingConfigsResponseSchema['~standard'],
  },
})

export const postV1ParentCustomerRepricingConfigsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1CustomerRepricingConfigSchema['~standard'] },
  response: { '~standard': GoogleCloudChannelV1CustomerRepricingConfigSchema['~standard'] },
})

export const getV1ParentCustomersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1ListCustomersResponseSchema['~standard'] },
})

export const postV1ParentCustomersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1CustomerSchema['~standard'] },
  response: { '~standard': GoogleCloudChannelV1CustomerSchema['~standard'] },
})

export const postV1ParentCustomersImportHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1ImportCustomerRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudChannelV1CustomerSchema['~standard'] },
})

export const getV1ParentEntitlementsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1ListEntitlementsResponseSchema['~standard'] },
})

export const postV1ParentEntitlementsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1CreateEntitlementRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const getV1ParentOffersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'showFutureOffers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1ListOffersResponseSchema['~standard'] },
})

export const getV1ParentReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1ListReportsResponseSchema['~standard'] },
})

export const getV1ParentSkusHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'account?': 'string',
      'languageCode?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1ListSkusResponseSchema['~standard'] },
})

export const postV1ParentCheckCloudIdentityAccountsExistHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': GoogleCloudChannelV1CheckCloudIdentityAccountsExistRequestSchema['~standard'],
  },
  response: {
    '~standard': GoogleCloudChannelV1CheckCloudIdentityAccountsExistResponseSchema['~standard'],
  },
})

export const getV1ParentListEntitlementChangesHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudChannelV1ListEntitlementChangesResponseSchema['~standard'] },
})

export const postV1ParentListTransferableOffersHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1ListTransferableOffersRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudChannelV1ListTransferableOffersResponseSchema['~standard'] },
})

export const postV1ParentListTransferableSkusHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1ListTransferableSkusRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudChannelV1ListTransferableSkusResponseSchema['~standard'] },
})

export const postV1ParentTransferEntitlementsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1TransferEntitlementsRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1ParentTransferEntitlementsToGoogleHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1TransferEntitlementsToGoogleRequestSchema['~standard'] },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const postV1ReportJobFetchReportResultsHandler = defineHandler({
  param: { '~standard': type({ reportJob: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudChannelV1FetchReportResultsRequestSchema['~standard'] },
  response: { '~standard': GoogleCloudChannelV1FetchReportResultsResponseSchema['~standard'] },
})
