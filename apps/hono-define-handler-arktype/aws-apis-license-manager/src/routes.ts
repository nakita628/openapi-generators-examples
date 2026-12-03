import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ArnSchema = type('string')
  .and(
    /^arn:aws(-(cn|us-gov|iso-b|iso-c|iso-d))?:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
  )
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Arn = typeof ArnSchema.infer

export const GrantStatusSchema = type(
  "'PENDING_WORKFLOW' | 'PENDING_ACCEPT' | 'REJECTED' | 'ACTIVE' | 'FAILED_WORKFLOW' | 'DELETED' | 'PENDING_DELETE' | 'DISABLED' | 'WORKFLOW_COMPLETED'",
)

export type GrantStatus = typeof GrantStatusSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const AcceptGrantResponseSchema = type({
  'GrantArn?': type(ArnSchema).and(type('unknown').describe('Grant ARN.')),
  'Status?': type(GrantStatusSchema).and(type('unknown').describe('Grant status.')),
  'Version?': type(StringSchema).and(type('unknown').describe('Grant version.')),
})

export type AcceptGrantResponse = typeof AcceptGrantResponseSchema.infer

export const AcceptGrantRequestSchema = type({
  GrantArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the grant.'),
  ),
})

export type AcceptGrantRequest = typeof AcceptGrantRequestSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InvalidParameterValueExceptionSchema = type('unknown')

export type InvalidParameterValueException = typeof InvalidParameterValueExceptionSchema.infer

export const AuthorizationExceptionSchema = type('unknown')

export type AuthorizationException = typeof AuthorizationExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const RateLimitExceededExceptionSchema = type('unknown')

export type RateLimitExceededException = typeof RateLimitExceededExceptionSchema.infer

export const ResourceLimitExceededExceptionSchema = type('unknown')

export type ResourceLimitExceededException = typeof ResourceLimitExceededExceptionSchema.infer

export const ServerInternalExceptionSchema = type('unknown')

export type ServerInternalException = typeof ServerInternalExceptionSchema.infer

export const CheckInLicenseResponseSchema = type({})

export type CheckInLicenseResponse = typeof CheckInLicenseResponseSchema.infer

export const CheckInLicenseRequestSchema = type({
  LicenseConsumptionToken: type(StringSchema).and(
    type('unknown').describe('License consumption token.'),
  ),
  'Beneficiary?': type(StringSchema).and(type('unknown').describe('License beneficiary.')),
})

export type CheckInLicenseRequest = typeof CheckInLicenseRequestSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const EntitlementDataUnitSchema = type.enumerated(
  'Count',
  'None',
  'Seconds',
  'Microseconds',
  'Milliseconds',
  'Bytes',
  'Kilobytes',
  'Megabytes',
  'Gigabytes',
  'Terabytes',
  'Bits',
  'Kilobits',
  'Megabits',
  'Gigabits',
  'Terabits',
  'Percent',
  'Bytes/Second',
  'Kilobytes/Second',
  'Megabytes/Second',
  'Gigabytes/Second',
  'Terabytes/Second',
  'Bits/Second',
  'Kilobits/Second',
  'Megabits/Second',
  'Gigabits/Second',
  'Terabits/Second',
  'Count/Second',
)

export type EntitlementDataUnit = typeof EntitlementDataUnitSchema.infer

export const EntitlementDataSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('Entitlement data name.')),
  'Value?': type(StringSchema).and(type('unknown').describe('Entitlement data value.')),
  Unit: type(EntitlementDataUnitSchema).and(type('unknown').describe('Entitlement data unit.')),
}).describe('Data associated with an entitlement resource.')

export type EntitlementData = typeof EntitlementDataSchema.infer

export const EntitlementDataListSchema = type(EntitlementDataSchema).array()

export type EntitlementDataList = typeof EntitlementDataListSchema.infer

export const SignedTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 4096 || ctx.mustBe('at least 4096 characters'),
)

export type SignedToken = typeof SignedTokenSchema.infer

export const ISO8601DateTimeSchema = type('string')
  .and(
    /^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[0-1]|0[1-9]|[1-2][0-9])T(2[0-3]|[0-1][0-9]):([0-5][0-9]):([0-5][0-9])(\.[0-9]+)?(Z|[+-](?:2[ 0-3]|[0-1][0-9]):[0-5][0-9])+$/,
  )
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ISO8601DateTime = typeof ISO8601DateTimeSchema.infer

export const MetadataSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('The key name.')),
  'Value?': type(StringSchema).and(type('unknown').describe('The value.')),
}).describe('Describes key/value pairs.')

export type Metadata = typeof MetadataSchema.infer

export const MetadataListSchema = type(MetadataSchema).array()

export type MetadataList = typeof MetadataListSchema.infer

export const CheckoutBorrowLicenseResponseSchema = type({
  'LicenseArn?': type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license.'),
  ),
  'LicenseConsumptionToken?': type(StringSchema).and(
    type('unknown').describe('License consumption token.'),
  ),
  'EntitlementsAllowed?': type(EntitlementDataListSchema).and(
    type('unknown').describe('Allowed license entitlements.'),
  ),
  'NodeId?': type(StringSchema).and(type('unknown').describe('Node ID.')),
  'SignedToken?': type(SignedTokenSchema).and(type('unknown').describe('Signed token.')),
  'IssuedAt?': type(ISO8601DateTimeSchema).and(
    type('unknown').describe('Date and time at which the license checkout is issued.'),
  ),
  'Expiration?': type(ISO8601DateTimeSchema).and(
    type('unknown').describe('Date and time at which the license checkout expires.'),
  ),
  'CheckoutMetadata?': type(MetadataListSchema).and(
    type('unknown').describe('Information about constraints.'),
  ),
})

export type CheckoutBorrowLicenseResponse = typeof CheckoutBorrowLicenseResponseSchema.infer

export const DigitalSignatureMethodSchema = type("'JWT_PS384'")

export type DigitalSignatureMethod = typeof DigitalSignatureMethodSchema.infer

export const ClientTokenSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ClientToken = typeof ClientTokenSchema.infer

export const CheckoutBorrowLicenseRequestSchema = type({
  LicenseArn: type(ArnSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the license. The license must use the borrow consumption configuration.',
    ),
  ),
  Entitlements: type(EntitlementDataListSchema).and(
    type('unknown').describe('License entitlements. Partial checkouts are not supported.'),
  ),
  DigitalSignatureMethod: type(DigitalSignatureMethodSchema).and(
    type('unknown').describe(
      'Digital signature method. The possible value is JSON Web Signature (JWS) algorithm PS384. For more information, see <a href="https://tools.ietf.org/html/rfc7518#section-3.5">RFC 7518 Digital Signature with RSASSA-PSS</a>.',
    ),
  ),
  'NodeId?': type(StringSchema).and(type('unknown').describe('Node ID.')),
  'CheckoutMetadata?': type(MetadataListSchema).and(
    type('unknown').describe('Information about constraints.'),
  ),
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
})

export type CheckoutBorrowLicenseRequest = typeof CheckoutBorrowLicenseRequestSchema.infer

export const NoEntitlementsAllowedExceptionSchema = type('unknown')

export type NoEntitlementsAllowedException = typeof NoEntitlementsAllowedExceptionSchema.infer

export const EntitlementNotAllowedExceptionSchema = type('unknown')

export type EntitlementNotAllowedException = typeof EntitlementNotAllowedExceptionSchema.infer

export const UnsupportedDigitalSignatureMethodExceptionSchema = type('unknown')

export type UnsupportedDigitalSignatureMethodException =
  typeof UnsupportedDigitalSignatureMethodExceptionSchema.infer

export const RedirectExceptionSchema = type('unknown')

export type RedirectException = typeof RedirectExceptionSchema.infer

export const CheckoutTypeSchema = type("'PROVISIONAL' | 'PERPETUAL'")

export type CheckoutType = typeof CheckoutTypeSchema.infer

export const CheckoutLicenseResponseSchema = type({
  'CheckoutType?': type(CheckoutTypeSchema).and(type('unknown').describe('Checkout type.')),
  'LicenseConsumptionToken?': type(StringSchema).and(
    type('unknown').describe('License consumption token.'),
  ),
  'EntitlementsAllowed?': type(EntitlementDataListSchema).and(
    type('unknown').describe('Allowed license entitlements.'),
  ),
  'SignedToken?': type(SignedTokenSchema).and(type('unknown').describe('Signed token.')),
  'NodeId?': type(StringSchema).and(type('unknown').describe('Node ID.')),
  'IssuedAt?': type(ISO8601DateTimeSchema).and(
    type('unknown').describe('Date and time at which the license checkout is issued.'),
  ),
  'Expiration?': type(ISO8601DateTimeSchema).and(
    type('unknown').describe('Date and time at which the license checkout expires.'),
  ),
  'LicenseArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the checkout license.'),
  ),
})

export type CheckoutLicenseResponse = typeof CheckoutLicenseResponseSchema.infer

export const CheckoutLicenseRequestSchema = type({
  ProductSKU: type(StringSchema).and(type('unknown').describe('Product SKU.')),
  CheckoutType: type(CheckoutTypeSchema).and(type('unknown').describe('Checkout type.')),
  KeyFingerprint: type(StringSchema).and(
    type('unknown').describe('Key fingerprint identifying the license.'),
  ),
  Entitlements: type(EntitlementDataListSchema).and(
    type('unknown').describe('License entitlements.'),
  ),
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'Beneficiary?': type(StringSchema).and(type('unknown').describe('License beneficiary.')),
  'NodeId?': type(StringSchema).and(type('unknown').describe('Node ID.')),
})

export type CheckoutLicenseRequest = typeof CheckoutLicenseRequestSchema.infer

export const CreateGrantResponseSchema = type({
  'GrantArn?': type(ArnSchema).and(type('unknown').describe('Grant ARN.')),
  'Status?': type(GrantStatusSchema).and(type('unknown').describe('Grant status.')),
  'Version?': type(StringSchema).and(type('unknown').describe('Grant version.')),
})

export type CreateGrantResponse = typeof CreateGrantResponseSchema.infer

export const PrincipalArnListSchema = type(type(ArnSchema).array()).and(type('unknown[] == 1'))

export type PrincipalArnList = typeof PrincipalArnListSchema.infer

export const AllowedOperationSchema = type(
  "'CreateGrant' | 'CheckoutLicense' | 'CheckoutBorrowLicense' | 'CheckInLicense' | 'ExtendConsumptionLicense' | 'ListPurchasedLicenses' | 'CreateToken'",
)

export type AllowedOperation = typeof AllowedOperationSchema.infer

export const AllowedOperationListSchema = type(type(AllowedOperationSchema).array()).and(
  type('1 <= unknown[] <= 7'),
)

export type AllowedOperationList = typeof AllowedOperationListSchema.infer

export const CreateGrantRequestSchema = type({
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  GrantName: type(StringSchema).and(type('unknown').describe('Grant name.')),
  LicenseArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license.'),
  ),
  Principals: type(PrincipalArnListSchema).and(
    type('unknown').describe(
      '<p>The grant principals. You can specify one of the following as an Amazon Resource Name (ARN):</p> <ul> <li> <p>An Amazon Web Services account, which includes only the account specified.</p> </li> </ul> <ul> <li> <p>An organizational unit (OU), which includes all accounts in the OU.</p> </li> </ul> <ul> <li> <p>An organization, which will include all accounts across your organization.</p> </li> </ul>',
    ),
  ),
  HomeRegion: type(StringSchema).and(type('unknown').describe('Home Region of the grant.')),
  AllowedOperations: type(AllowedOperationListSchema).and(
    type('unknown').describe('Allowed operations for the grant.'),
  ),
})

export type CreateGrantRequest = typeof CreateGrantRequestSchema.infer

export const CreateGrantVersionResponseSchema = type({
  'GrantArn?': type(ArnSchema).and(type('unknown').describe('Grant ARN.')),
  'Status?': type(GrantStatusSchema).and(type('unknown').describe('Grant status.')),
  'Version?': type(StringSchema).and(type('unknown').describe('New version of the grant.')),
})

export type CreateGrantVersionResponse = typeof CreateGrantVersionResponseSchema.infer

export const StatusReasonMessageSchema = type('string')
  .and(/[\s\S]+/)
  .narrow((data, ctx) => [...data].length <= 400 || ctx.mustBe('at most 400 characters'))

export type StatusReasonMessage = typeof StatusReasonMessageSchema.infer

export const ActivationOverrideBehaviorSchema = type(
  "'DISTRIBUTED_GRANTS_ONLY' | 'ALL_GRANTS_PERMITTED_BY_ISSUER'",
)

export type ActivationOverrideBehavior = typeof ActivationOverrideBehaviorSchema.infer

export const OptionsSchema = type({
  'ActivationOverrideBehavior?': type(ActivationOverrideBehaviorSchema).and(
    type('unknown').describe(
      '<p>An activation option for your grant that determines the behavior of activating a grant. Activation options can only be used with granted licenses sourced from the Amazon Web Services Marketplace. Additionally, the operation must specify the value of <code>ACTIVE</code> for the <code>Status</code> parameter.</p> <ul> <li> <p>As a license administrator, you can optionally specify an <code>ActivationOverrideBehavior</code> when activating a grant.</p> </li> <li> <p>As a grantor, you can optionally specify an <code>ActivationOverrideBehavior</code> when you activate a grant for a grantee account in your organization.</p> </li> <li> <p>As a grantee, if the grantor creating the distributed grant doesn’t specify an <code>ActivationOverrideBehavior</code>, you can optionally specify one when you are activating the grant.</p> </li> </ul> <dl> <dt>DISTRIBUTED_GRANTS_ONLY</dt> <dd> <p>Use this value to activate a grant without replacing any member account’s active grants for the same product.</p> </dd> <dt>ALL_GRANTS_PERMITTED_BY_ISSUER</dt> <dd> <p>Use this value to activate a grant and disable other active grants in any member accounts for the same product. This action will also replace their previously activated grants with this activated grant.</p> </dd> </dl>',
    ),
  ),
}).describe(
  'The options you can specify when you create a new version of a grant, such as activation override behavior. For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager</a> in the <i>License Manager User Guide</i>.',
)

export type Options = typeof OptionsSchema.infer

export const CreateGrantVersionRequestSchema = type({
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  GrantArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the grant.'),
  ),
  'GrantName?': type(StringSchema).and(type('unknown').describe('Grant name.')),
  'AllowedOperations?': type(AllowedOperationListSchema).and(
    type('unknown').describe('Allowed operations for the grant.'),
  ),
  'Status?': type(GrantStatusSchema).and(type('unknown').describe('Grant status.')),
  'StatusReason?': type(StatusReasonMessageSchema).and(
    type('unknown').describe('Grant status reason.'),
  ),
  'SourceVersion?': type(StringSchema).and(
    type('unknown').describe('Current version of the grant.'),
  ),
  'Options?': type(OptionsSchema).and(
    type('unknown').describe('The options specified for the grant.'),
  ),
})

export type CreateGrantVersionRequest = typeof CreateGrantVersionRequestSchema.infer

export const LicenseStatusSchema = type(
  "'AVAILABLE' | 'PENDING_AVAILABLE' | 'DEACTIVATED' | 'SUSPENDED' | 'EXPIRED' | 'PENDING_DELETE' | 'DELETED'",
)

export type LicenseStatus = typeof LicenseStatusSchema.infer

export const CreateLicenseResponseSchema = type({
  'LicenseArn?': type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license.'),
  ),
  'Status?': type(LicenseStatusSchema).and(type('unknown').describe('License status.')),
  'Version?': type(StringSchema).and(type('unknown').describe('License version.')),
})

export type CreateLicenseResponse = typeof CreateLicenseResponseSchema.infer

export const IssuerSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('Issuer name.')),
  'SignKey?': type(StringSchema).and(
    type('unknown').describe(
      'Asymmetric KMS key from Key Management Service. The KMS key must have a key usage of sign and verify, and support the RSASSA-PSS SHA-256 signing algorithm.',
    ),
  ),
}).describe('Details about the issuer of a license.')

export type Issuer = typeof IssuerSchema.infer

export const DatetimeRangeSchema = type({
  Begin: type(ISO8601DateTimeSchema).and(type('unknown').describe('Start of the time range.')),
  'End?': type(ISO8601DateTimeSchema).and(type('unknown').describe('End of the time range.')),
}).describe('Describes a time range, in ISO8601-UTC format.')

export type DatetimeRange = typeof DatetimeRangeSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const BoxBooleanSchema = type('boolean')

export type BoxBoolean = typeof BoxBooleanSchema.infer

export const EntitlementUnitSchema = type.enumerated(
  'Count',
  'None',
  'Seconds',
  'Microseconds',
  'Milliseconds',
  'Bytes',
  'Kilobytes',
  'Megabytes',
  'Gigabytes',
  'Terabytes',
  'Bits',
  'Kilobits',
  'Megabits',
  'Gigabits',
  'Terabits',
  'Percent',
  'Bytes/Second',
  'Kilobytes/Second',
  'Megabytes/Second',
  'Gigabytes/Second',
  'Terabytes/Second',
  'Bits/Second',
  'Kilobits/Second',
  'Megabits/Second',
  'Gigabits/Second',
  'Terabits/Second',
  'Count/Second',
)

export type EntitlementUnit = typeof EntitlementUnitSchema.infer

export const EntitlementSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('Entitlement name.')),
  'Value?': type(StringSchema).and(
    type('unknown').describe('Entitlement resource. Use only if the unit is None.'),
  ),
  'MaxCount?': type(LongSchema).and(
    type('unknown').describe('Maximum entitlement count. Use if the unit is not None.'),
  ),
  'Overage?': type(BoxBooleanSchema).and(
    type('unknown').describe('Indicates whether overages are allowed.'),
  ),
  Unit: type(EntitlementUnitSchema).and(type('unknown').describe('Entitlement unit.')),
  'AllowCheckIn?': type(BoxBooleanSchema).and(
    type('unknown').describe('Indicates whether check-ins are allowed.'),
  ),
}).describe('Describes a resource entitled for use with a license.')

export type Entitlement = typeof EntitlementSchema.infer

export const EntitlementListSchema = type(EntitlementSchema).array()

export type EntitlementList = typeof EntitlementListSchema.infer

export const RenewTypeSchema = type("'None' | 'Weekly' | 'Monthly'")

export type RenewType = typeof RenewTypeSchema.infer

export const BoxIntegerSchema = type('number.integer')

export type BoxInteger = typeof BoxIntegerSchema.infer

export const ProvisionalConfigurationSchema = type({
  MaxTimeToLiveInMinutes: type(BoxIntegerSchema).and(
    type('unknown').describe('Maximum time for the provisional configuration, in minutes.'),
  ),
}).describe('Details about a provisional configuration.')

export type ProvisionalConfiguration = typeof ProvisionalConfigurationSchema.infer

export const BorrowConfigurationSchema = type({
  AllowEarlyCheckIn: type(BoxBooleanSchema).and(
    type('unknown').describe('Indicates whether early check-ins are allowed.'),
  ),
  MaxTimeToLiveInMinutes: type(BoxIntegerSchema).and(
    type('unknown').describe('Maximum time for the borrow configuration, in minutes.'),
  ),
}).describe('Details about a borrow configuration.')

export type BorrowConfiguration = typeof BorrowConfigurationSchema.infer

export const ConsumptionConfigurationSchema = type({
  'RenewType?': type(RenewTypeSchema).and(type('unknown').describe('Renewal frequency.')),
  'ProvisionalConfiguration?': type(ProvisionalConfigurationSchema).and(
    type('unknown').describe('Details about a provisional configuration.'),
  ),
  'BorrowConfiguration?': type(BorrowConfigurationSchema).and(
    type('unknown').describe('Details about a borrow configuration.'),
  ),
}).describe('Details about a consumption configuration.')

export type ConsumptionConfiguration = typeof ConsumptionConfigurationSchema.infer

export const CreateLicenseRequestSchema = type({
  LicenseName: type(StringSchema).and(type('unknown').describe('License name.')),
  ProductName: type(StringSchema).and(type('unknown').describe('Product name.')),
  ProductSKU: type(StringSchema).and(type('unknown').describe('Product SKU.')),
  Issuer: type(IssuerSchema).and(type('unknown').describe('License issuer.')),
  HomeRegion: type(StringSchema).and(type('unknown').describe('Home Region for the license.')),
  Validity: type(DatetimeRangeSchema).and(
    type('unknown').describe(
      'Date and time range during which the license is valid, in ISO8601-UTC format.',
    ),
  ),
  Entitlements: type(EntitlementListSchema).and(type('unknown').describe('License entitlements.')),
  Beneficiary: type(StringSchema).and(type('unknown').describe('License beneficiary.')),
  ConsumptionConfiguration: type(ConsumptionConfigurationSchema).and(
    type('unknown').describe(
      'Configuration for consumption of the license. Choose a provisional configuration for workloads running with continuous connectivity. Choose a borrow configuration for workloads with offline usage.',
    ),
  ),
  'LicenseMetadata?': type(MetadataListSchema).and(
    type('unknown').describe('Information about the license.'),
  ),
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
})

export type CreateLicenseRequest = typeof CreateLicenseRequestSchema.infer

export const CreateLicenseConfigurationResponseSchema = type({
  'LicenseConfigurationArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license configuration.'),
  ),
})

export type CreateLicenseConfigurationResponse =
  typeof CreateLicenseConfigurationResponseSchema.infer

export const LicenseCountingTypeSchema = type("'vCPU' | 'Instance' | 'Core' | 'Socket'")

export type LicenseCountingType = typeof LicenseCountingTypeSchema.infer

export const BoxLongSchema = type('number.integer')

export type BoxLong = typeof BoxLongSchema.infer

export const StringListSchema = type(StringSchema).array()

export type StringList = typeof StringListSchema.infer

export const TagSchema = type({
  'Key?': type(StringSchema).and(type('unknown').describe('Tag key.')),
  'Value?': type(StringSchema).and(type('unknown').describe('Tag value.')),
}).describe('Details about a tag for a license configuration.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const ProductInformationFilterSchema = type({
  ProductInformationFilterName: type(StringSchema).and(type('unknown').describe('Filter name.')),
  'ProductInformationFilterValue?': type(StringListSchema).and(
    type('unknown').describe('Filter value.'),
  ),
  ProductInformationFilterComparator: type(StringSchema).and(
    type('unknown').describe('Logical operator.'),
  ),
}).describe('Describes product information filters.')

export type ProductInformationFilter = typeof ProductInformationFilterSchema.infer

export const ProductInformationFilterListSchema = type(ProductInformationFilterSchema).array()

export type ProductInformationFilterList = typeof ProductInformationFilterListSchema.infer

export const ProductInformationSchema = type({
  ResourceType: type(StringSchema).and(
    type('unknown').describe(
      'Resource type. The possible values are <code>SSM_MANAGED</code> | <code>RDS</code>.',
    ),
  ),
  ProductInformationFilterList: type(ProductInformationFilterListSchema).and(
    type('unknown').describe(
      '<p>A Product information filter consists of a <code>ProductInformationFilterComparator</code> which is a logical operator, a <code>ProductInformationFilterName</code> which specifies the type of filter being declared, and a <code>ProductInformationFilterValue</code> that specifies the value to filter on. </p> <p>Accepted values for <code>ProductInformationFilterName</code> are listed here along with descriptions and valid options for <code>ProductInformationFilterComparator</code>. </p> <p>The following filters and are supported when the resource type is <code>SSM_MANAGED</code>:</p> <ul> <li> <p> <code>Application Name</code> - The name of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Application Publisher</code> - The publisher of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Application Version</code> - The version of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Platform Name</code> - The name of the platform. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Platform Type</code> - The platform type. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Tag:key</code> - The key of a tag attached to an Amazon Web Services resource you wish to exclude from automated discovery. Logical operator is <code>NOT_EQUALS</code>. The key for your tag must be appended to <code>Tag:</code> following the example: <code>Tag:name-of-your-key</code>. <code>ProductInformationFilterValue</code> is optional if you are not using values for the key. </p> </li> <li> <p> <code>AccountId</code> - The 12-digit ID of an Amazon Web Services account you wish to exclude from automated discovery. Logical operator is <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>License Included</code> - The type of license included. Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>. Possible values are: <code>sql-server-enterprise</code> | <code>sql-server-standard</code> | <code>sql-server-web</code> | <code>windows-server-datacenter</code>.</p> </li> </ul> <p>The following filters and logical operators are supported when the resource type is <code>RDS</code>:</p> <ul> <li> <p> <code>Engine Edition</code> - The edition of the database engine. Logical operator is <code>EQUALS</code>. Possible values are: <code>oracle-ee</code> | <code>oracle-se</code> | <code>oracle-se1</code> | <code>oracle-se2</code>.</p> </li> <li> <p> <code>License Pack</code> - The license pack. Logical operator is <code>EQUALS</code>. Possible values are: <code>data guard</code> | <code>diagnostic pack sqlt</code> | <code>tuning pack sqlt</code> | <code>ols</code> | <code>olap</code>.</p> </li> </ul>',
    ),
  ),
}).describe('Describes product information for a license configuration.')

export type ProductInformation = typeof ProductInformationSchema.infer

export const ProductInformationListSchema = type(ProductInformationSchema).array()

export type ProductInformationList = typeof ProductInformationListSchema.infer

export const CreateLicenseConfigurationRequestSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('Name of the license configuration.')),
  'Description?': type(StringSchema).and(
    type('unknown').describe('Description of the license configuration.'),
  ),
  LicenseCountingType: type(LicenseCountingTypeSchema).and(
    type('unknown').describe('Dimension used to track the license inventory.'),
  ),
  'LicenseCount?': type(BoxLongSchema).and(
    type('unknown').describe('Number of licenses managed by the license configuration.'),
  ),
  'LicenseCountHardLimit?': type(BoxBooleanSchema).and(
    type('unknown').describe(
      'Indicates whether hard or soft license enforcement is used. Exceeding a hard limit blocks the launch of new instances.',
    ),
  ),
  'LicenseRules?': type(StringListSchema).and(
    type('unknown').describe(
      '<p>License rules. The syntax is #name=value (for example, #allowedTenancy=EC2-DedicatedHost). The available rules vary by dimension, as follows.</p> <ul> <li> <p> <code>Cores</code> dimension: <code>allowedTenancy</code> | <code>licenseAffinityToHost</code> | <code>maximumCores</code> | <code>minimumCores</code> </p> </li> <li> <p> <code>Instances</code> dimension: <code>allowedTenancy</code> | <code>maximumCores</code> | <code>minimumCores</code> | <code>maximumSockets</code> | <code>minimumSockets</code> | <code>maximumVcpus</code> | <code>minimumVcpus</code> </p> </li> <li> <p> <code>Sockets</code> dimension: <code>allowedTenancy</code> | <code>licenseAffinityToHost</code> | <code>maximumSockets</code> | <code>minimumSockets</code> </p> </li> <li> <p> <code>vCPUs</code> dimension: <code>allowedTenancy</code> | <code>honorVcpuOptimization</code> | <code>maximumVcpus</code> | <code>minimumVcpus</code> </p> </li> </ul> <p>The unit for <code>licenseAffinityToHost</code> is days and the range is 1 to 180. The possible values for <code>allowedTenancy</code> are <code>EC2-Default</code>, <code>EC2-DedicatedHost</code>, and <code>EC2-DedicatedInstance</code>. The possible values for <code>honorVcpuOptimization</code> are <code>True</code> and <code>False</code>.</p>',
    ),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('Tags to add to the license configuration.'),
  ),
  'DisassociateWhenNotFound?': type(BoxBooleanSchema).and(
    type('unknown').describe('When true, disassociates a resource when software is uninstalled.'),
  ),
  'ProductInformationList?': type(ProductInformationListSchema).and(
    type('unknown').describe('Product information.'),
  ),
})

export type CreateLicenseConfigurationRequest = typeof CreateLicenseConfigurationRequestSchema.infer

export const LicenseConversionTaskIdSchema = type('string')
  .and(/^lct-[a-zA-Z0-9]*/)
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type LicenseConversionTaskId = typeof LicenseConversionTaskIdSchema.infer

export const CreateLicenseConversionTaskForResourceResponseSchema = type({
  'LicenseConversionTaskId?': type(LicenseConversionTaskIdSchema).and(
    type('unknown').describe('The ID of the created license type conversion task.'),
  ),
})

export type CreateLicenseConversionTaskForResourceResponse =
  typeof CreateLicenseConversionTaskForResourceResponseSchema.infer

export const UsageOperationSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
)

export type UsageOperation = typeof UsageOperationSchema.infer

export const LicenseConversionContextSchema = type({
  'UsageOperation?': type(UsageOperationSchema).and(
    type('unknown').describe(
      'The Usage operation value that corresponds to the license type you are converting your resource from. For more information about which platforms correspond to which usage operation values see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-info-fields.html#billing-info">Sample data: usage operation by platform </a> ',
    ),
  ),
}).describe('Information about a license type conversion task.')

export type LicenseConversionContext = typeof LicenseConversionContextSchema.infer

export const CreateLicenseConversionTaskForResourceRequestSchema = type({
  ResourceArn: type(ArnSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the resource you are converting the license type for.',
    ),
  ),
  SourceLicenseContext: type(LicenseConversionContextSchema).and(
    type('unknown').describe(
      'Information that identifies the license type you are converting from. For the structure of the source license, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/conversion-procedures.html#conversion-cli">Convert a license type using the CLI </a> in the <i>License Manager User Guide</i>.',
    ),
  ),
  DestinationLicenseContext: type(LicenseConversionContextSchema).and(
    type('unknown').describe(
      'Information that identifies the license type you are converting to. For the structure of the destination license, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/conversion-procedures.html#conversion-cli">Convert a license type using the CLI </a> in the <i>License Manager User Guide</i>.',
    ),
  ),
})

export type CreateLicenseConversionTaskForResourceRequest =
  typeof CreateLicenseConversionTaskForResourceRequestSchema.infer

export const CreateLicenseManagerReportGeneratorResponseSchema = type({
  'LicenseManagerReportGeneratorArn?': type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the new report generator.'),
  ),
})

export type CreateLicenseManagerReportGeneratorResponse =
  typeof CreateLicenseManagerReportGeneratorResponseSchema.infer

export const ReportGeneratorNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type ReportGeneratorName = typeof ReportGeneratorNameSchema.infer

export const ReportTypeSchema = type(
  "'LicenseConfigurationSummaryReport' | 'LicenseConfigurationUsageReport'",
)

export type ReportType = typeof ReportTypeSchema.infer

export const ReportTypeListSchema = type(ReportTypeSchema).array()

export type ReportTypeList = typeof ReportTypeListSchema.infer

export const ArnListSchema = type(ArnSchema).array()

export type ArnList = typeof ArnListSchema.infer

export const ReportContextSchema = type({
  licenseConfigurationArns: type(ArnListSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the license configuration that this generator reports on.',
    ),
  ),
}).describe('Details of the license configuration that this generator reports on.')

export type ReportContext = typeof ReportContextSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const ReportFrequencyTypeSchema = type("'DAY' | 'WEEK' | 'MONTH'")

export type ReportFrequencyType = typeof ReportFrequencyTypeSchema.infer

export const ReportFrequencySchema = type({
  'value?': type(IntegerSchema).and(
    type('unknown').describe(
      'Number of times within the frequency period that a report is generated. The only supported value is <code>1</code>.',
    ),
  ),
  'period?': type(ReportFrequencyTypeSchema).and(
    type('unknown').describe(
      'Time period between each report. The period can be daily, weekly, or monthly.',
    ),
  ),
}).describe('Details about how frequently reports are generated.')

export type ReportFrequency = typeof ReportFrequencySchema.infer

export const ClientRequestTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const CreateLicenseManagerReportGeneratorRequestSchema = type({
  ReportGeneratorName: type(ReportGeneratorNameSchema).and(
    type('unknown').describe('Name of the report generator.'),
  ),
  Type: type(ReportTypeListSchema).and(
    type('unknown').describe(
      '<p>Type of reports to generate. The following report types an be generated:</p> <ul> <li> <p>License configuration report - Reports the number and details of consumed licenses for a license configuration.</p> </li> <li> <p>Resource report - Reports the tracked licenses and resource consumption for a license configuration.</p> </li> </ul>',
    ),
  ),
  ReportContext: type(ReportContextSchema).and(
    type('unknown').describe(
      'Defines the type of license configuration the report generator tracks.',
    ),
  ),
  ReportFrequency: type(ReportFrequencySchema).and(
    type('unknown').describe(
      'Frequency by which reports are generated. Reports can be generated daily, monthly, or weekly.',
    ),
  ),
  ClientToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('Description of the report generator.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('Tags to add to the report generator.'),
  ),
})

export type CreateLicenseManagerReportGeneratorRequest =
  typeof CreateLicenseManagerReportGeneratorRequestSchema.infer

export const CreateLicenseVersionResponseSchema = type({
  'LicenseArn?': type(ArnSchema).and(type('unknown').describe('License ARN.')),
  'Version?': type(StringSchema).and(type('unknown').describe('New version of the license.')),
  'Status?': type(LicenseStatusSchema).and(type('unknown').describe('License status.')),
})

export type CreateLicenseVersionResponse = typeof CreateLicenseVersionResponseSchema.infer

export const CreateLicenseVersionRequestSchema = type({
  LicenseArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license.'),
  ),
  LicenseName: type(StringSchema).and(type('unknown').describe('License name.')),
  ProductName: type(StringSchema).and(type('unknown').describe('Product name.')),
  Issuer: type(IssuerSchema).and(type('unknown').describe('License issuer.')),
  HomeRegion: type(StringSchema).and(type('unknown').describe('Home Region of the license.')),
  Validity: type(DatetimeRangeSchema).and(
    type('unknown').describe(
      'Date and time range during which the license is valid, in ISO8601-UTC format.',
    ),
  ),
  'LicenseMetadata?': type(MetadataListSchema).and(
    type('unknown').describe('Information about the license.'),
  ),
  Entitlements: type(EntitlementListSchema).and(type('unknown').describe('License entitlements.')),
  ConsumptionConfiguration: type(ConsumptionConfigurationSchema).and(
    type('unknown').describe(
      'Configuration for consumption of the license. Choose a provisional configuration for workloads running with continuous connectivity. Choose a borrow configuration for workloads with offline usage.',
    ),
  ),
  Status: type(LicenseStatusSchema).and(type('unknown').describe('License status.')),
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'SourceVersion?': type(StringSchema).and(
    type('unknown').describe('Current version of the license.'),
  ),
})

export type CreateLicenseVersionRequest = typeof CreateLicenseVersionRequestSchema.infer

export const TokenTypeSchema = type("'REFRESH_TOKEN'")

export type TokenType = typeof TokenTypeSchema.infer

export const TokenStringSchema = type('string')
  .and(/\S+/)
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type TokenString = typeof TokenStringSchema.infer

export const CreateTokenResponseSchema = type({
  'TokenId?': type(StringSchema).and(type('unknown').describe('Token ID.')),
  'TokenType?': type(TokenTypeSchema).and(type('unknown').describe('Token type.')),
  'Token?': type(TokenStringSchema).and(
    type('unknown').describe('Refresh token, encoded as a JWT token.'),
  ),
})

export type CreateTokenResponse = typeof CreateTokenResponseSchema.infer

export const MaxSize3StringListSchema = type(type(StringSchema).array()).and(type('unknown[] <= 3'))

export type MaxSize3StringList = typeof MaxSize3StringListSchema.infer

export const CreateTokenRequestSchema = type({
  LicenseArn: type(ArnSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the license. The ARN is mapped to the aud claim of the JWT token.',
    ),
  ),
  'RoleArns?': type(ArnListSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the IAM roles to embed in the token. License Manager does not check whether the roles are in use.',
    ),
  ),
  'ExpirationInDays?': type(IntegerSchema).and(
    type('unknown').describe(
      'Token expiration, in days, counted from token creation. The default is 365 days.',
    ),
  ),
  'TokenProperties?': type(MaxSize3StringListSchema).and(
    type('unknown').describe(
      'Data specified by the caller to be included in the JWT token. The data is mapped to the amr claim of the JWT token.',
    ),
  ),
  ClientToken: type(ClientTokenSchema).and(
    type('unknown').describe('Idempotency token, valid for 10 minutes.'),
  ),
})

export type CreateTokenRequest = typeof CreateTokenRequestSchema.infer

export const DeleteGrantResponseSchema = type({
  'GrantArn?': type(ArnSchema).and(type('unknown').describe('Grant ARN.')),
  'Status?': type(GrantStatusSchema).and(type('unknown').describe('Grant status.')),
  'Version?': type(StringSchema).and(type('unknown').describe('Grant version.')),
})

export type DeleteGrantResponse = typeof DeleteGrantResponseSchema.infer

export const DeleteGrantRequestSchema = type({
  GrantArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the grant.'),
  ),
  'StatusReason?': type(StatusReasonMessageSchema).and(
    type('unknown').describe('The Status reason for the delete request.'),
  ),
  Version: type(StringSchema).and(type('unknown').describe('Current version of the grant.')),
})

export type DeleteGrantRequest = typeof DeleteGrantRequestSchema.infer

export const LicenseDeletionStatusSchema = type("'PENDING_DELETE' | 'DELETED'")

export type LicenseDeletionStatus = typeof LicenseDeletionStatusSchema.infer

export const DeleteLicenseResponseSchema = type({
  'Status?': type(LicenseDeletionStatusSchema).and(type('unknown').describe('License status.')),
  'DeletionDate?': type(ISO8601DateTimeSchema).and(
    type('unknown').describe('Date when the license is deleted.'),
  ),
})

export type DeleteLicenseResponse = typeof DeleteLicenseResponseSchema.infer

export const DeleteLicenseRequestSchema = type({
  LicenseArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license.'),
  ),
  SourceVersion: type(StringSchema).and(
    type('unknown').describe('Current version of the license.'),
  ),
})

export type DeleteLicenseRequest = typeof DeleteLicenseRequestSchema.infer

export const DeleteLicenseConfigurationResponseSchema = type({})

export type DeleteLicenseConfigurationResponse =
  typeof DeleteLicenseConfigurationResponseSchema.infer

export const DeleteLicenseConfigurationRequestSchema = type({
  LicenseConfigurationArn: type(StringSchema).and(
    type('unknown').describe('ID of the license configuration.'),
  ),
})

export type DeleteLicenseConfigurationRequest = typeof DeleteLicenseConfigurationRequestSchema.infer

export const DeleteLicenseManagerReportGeneratorResponseSchema = type({})

export type DeleteLicenseManagerReportGeneratorResponse =
  typeof DeleteLicenseManagerReportGeneratorResponseSchema.infer

export const DeleteLicenseManagerReportGeneratorRequestSchema = type({
  LicenseManagerReportGeneratorArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the report generator to be deleted.'),
  ),
})

export type DeleteLicenseManagerReportGeneratorRequest =
  typeof DeleteLicenseManagerReportGeneratorRequestSchema.infer

export const DeleteTokenResponseSchema = type({})

export type DeleteTokenResponse = typeof DeleteTokenResponseSchema.infer

export const DeleteTokenRequestSchema = type({
  TokenId: type(StringSchema).and(type('unknown').describe('Token ID.')),
})

export type DeleteTokenRequest = typeof DeleteTokenRequestSchema.infer

export const ExtendLicenseConsumptionResponseSchema = type({
  'LicenseConsumptionToken?': type(StringSchema).and(
    type('unknown').describe('License consumption token.'),
  ),
  'Expiration?': type(ISO8601DateTimeSchema).and(
    type('unknown').describe('Date and time at which the license consumption expires.'),
  ),
})

export type ExtendLicenseConsumptionResponse = typeof ExtendLicenseConsumptionResponseSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ExtendLicenseConsumptionRequestSchema = type({
  LicenseConsumptionToken: type(StringSchema).and(
    type('unknown').describe('License consumption token.'),
  ),
  'DryRun?': type(BooleanSchema).and(
    type('unknown').describe(
      'Checks whether you have the required permissions for the action, without actually making the request. Provides an error response if you do not have the required permissions.',
    ),
  ),
})

export type ExtendLicenseConsumptionRequest = typeof ExtendLicenseConsumptionRequestSchema.infer

export const GetAccessTokenResponseSchema = type({
  'AccessToken?': type(TokenStringSchema).and(type('unknown').describe('Temporary access token.')),
})

export type GetAccessTokenResponse = typeof GetAccessTokenResponseSchema.infer

export const GetAccessTokenRequestSchema = type({
  Token: type(TokenStringSchema).and(
    type('unknown').describe('Refresh token, encoded as a JWT token.'),
  ),
  'TokenProperties?': type(MaxSize3StringListSchema).and(
    type('unknown').describe(
      'Token properties to validate against those present in the JWT token.',
    ),
  ),
})

export type GetAccessTokenRequest = typeof GetAccessTokenRequestSchema.infer

export const GrantSchema = type({
  GrantArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the grant.'),
  ),
  GrantName: type(StringSchema).and(type('unknown').describe('Grant name.')),
  ParentArn: type(ArnSchema).and(type('unknown').describe('Parent ARN.')),
  LicenseArn: type(ArnSchema).and(type('unknown').describe('License ARN.')),
  GranteePrincipalArn: type(ArnSchema).and(type('unknown').describe('The grantee principal ARN.')),
  HomeRegion: type(StringSchema).and(type('unknown').describe('Home Region of the grant.')),
  GrantStatus: type(GrantStatusSchema).and(type('unknown').describe('Grant status.')),
  'StatusReason?': type(StatusReasonMessageSchema).and(
    type('unknown').describe('Grant status reason.'),
  ),
  Version: type(StringSchema).and(type('unknown').describe('Grant version.')),
  GrantedOperations: type(AllowedOperationListSchema).and(
    type('unknown').describe('Granted operations.'),
  ),
  'Options?': type(OptionsSchema).and(
    type('unknown').describe('The options specified for the grant.'),
  ),
}).describe('Describes a grant.')

export type Grant = typeof GrantSchema.infer

export const GetGrantResponseSchema = type({
  'Grant?': type(GrantSchema).and(type('unknown').describe('Grant details.')),
})

export type GetGrantResponse = typeof GetGrantResponseSchema.infer

export const GetGrantRequestSchema = type({
  GrantArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the grant.'),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('Grant version.')),
})

export type GetGrantRequest = typeof GetGrantRequestSchema.infer

export const IssuerDetailsSchema = type({
  'Name?': type(StringSchema).and(type('unknown').describe('Issuer name.')),
  'SignKey?': type(StringSchema).and(
    type('unknown').describe(
      'Asymmetric KMS key from Key Management Service. The KMS key must have a key usage of sign and verify, and support the RSASSA-PSS SHA-256 signing algorithm.',
    ),
  ),
  'KeyFingerprint?': type(StringSchema).and(type('unknown').describe('Issuer key fingerprint.')),
}).describe('Details associated with the issuer of a license.')

export type IssuerDetails = typeof IssuerDetailsSchema.infer

export const LicenseSchema = type({
  'LicenseArn?': type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license.'),
  ),
  'LicenseName?': type(StringSchema).and(type('unknown').describe('License name.')),
  'ProductName?': type(StringSchema).and(type('unknown').describe('Product name.')),
  'ProductSKU?': type(StringSchema).and(type('unknown').describe('Product SKU.')),
  'Issuer?': type(IssuerDetailsSchema).and(type('unknown').describe('License issuer.')),
  'HomeRegion?': type(StringSchema).and(type('unknown').describe('Home Region of the license.')),
  'Status?': type(LicenseStatusSchema).and(type('unknown').describe('License status.')),
  'Validity?': type(DatetimeRangeSchema).and(
    type('unknown').describe(
      'Date and time range during which the license is valid, in ISO8601-UTC format.',
    ),
  ),
  'Beneficiary?': type(StringSchema).and(type('unknown').describe('License beneficiary.')),
  'Entitlements?': type(EntitlementListSchema).and(
    type('unknown').describe('License entitlements.'),
  ),
  'ConsumptionConfiguration?': type(ConsumptionConfigurationSchema).and(
    type('unknown').describe('Configuration for consumption of the license.'),
  ),
  'LicenseMetadata?': type(MetadataListSchema).and(type('unknown').describe('License metadata.')),
  'CreateTime?': type(ISO8601DateTimeSchema).and(
    type('unknown').describe('License creation time.'),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('License version.')),
}).describe('Software license that is managed in License Manager.')

export type License = typeof LicenseSchema.infer

export const GetLicenseResponseSchema = type({
  'License?': type(LicenseSchema).and(type('unknown').describe('License details.')),
})

export type GetLicenseResponse = typeof GetLicenseResponseSchema.infer

export const GetLicenseRequestSchema = type({
  LicenseArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license.'),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('License version.')),
})

export type GetLicenseRequest = typeof GetLicenseRequestSchema.infer

export const ResourceTypeSchema = type(
  "'EC2_INSTANCE' | 'EC2_HOST' | 'EC2_AMI' | 'RDS' | 'SYSTEMS_MANAGER_MANAGED_INSTANCE'",
)

export type ResourceType = typeof ResourceTypeSchema.infer

export const ConsumedLicenseSummarySchema = type({
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('Resource type of the resource consuming a license.'),
  ),
  'ConsumedLicenses?': type(BoxLongSchema).and(
    type('unknown').describe('Number of licenses consumed by the resource.'),
  ),
}).describe('Details about license consumption.')

export type ConsumedLicenseSummary = typeof ConsumedLicenseSummarySchema.infer

export const ConsumedLicenseSummaryListSchema = type(ConsumedLicenseSummarySchema).array()

export type ConsumedLicenseSummaryList = typeof ConsumedLicenseSummaryListSchema.infer

export const ManagedResourceSummarySchema = type({
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('Type of resource associated with a license.'),
  ),
  'AssociationCount?': type(BoxLongSchema).and(
    type('unknown').describe('Number of resources associated with licenses.'),
  ),
}).describe('Summary information about a managed resource.')

export type ManagedResourceSummary = typeof ManagedResourceSummarySchema.infer

export const ManagedResourceSummaryListSchema = type(ManagedResourceSummarySchema).array()

export type ManagedResourceSummaryList = typeof ManagedResourceSummaryListSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTime = typeof DateTimeSchema.infer

export const AutomatedDiscoveryInformationSchema = type({
  'LastRunTime?': type(DateTimeSchema).and(
    type('unknown').describe('Time that automated discovery last ran.'),
  ),
}).describe('Describes automated discovery.')

export type AutomatedDiscoveryInformation = typeof AutomatedDiscoveryInformationSchema.infer

export const GetLicenseConfigurationResponseSchema = type({
  'LicenseConfigurationId?': type(StringSchema).and(
    type('unknown').describe('Unique ID for the license configuration.'),
  ),
  'LicenseConfigurationArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license configuration.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('Name of the license configuration.')),
  'Description?': type(StringSchema).and(
    type('unknown').describe('Description of the license configuration.'),
  ),
  'LicenseCountingType?': type(LicenseCountingTypeSchema).and(
    type('unknown').describe('Dimension for which the licenses are counted.'),
  ),
  'LicenseRules?': type(StringListSchema).and(type('unknown').describe('License rules.')),
  'LicenseCount?': type(BoxLongSchema).and(
    type('unknown').describe('Number of available licenses.'),
  ),
  'LicenseCountHardLimit?': type(BoxBooleanSchema).and(
    type('unknown').describe('Sets the number of available licenses as a hard limit.'),
  ),
  'ConsumedLicenses?': type(BoxLongSchema).and(
    type('unknown').describe('Number of licenses assigned to resources.'),
  ),
  'Status?': type(StringSchema).and(type('unknown').describe('License configuration status.')),
  'OwnerAccountId?': type(StringSchema).and(
    type('unknown').describe('Account ID of the owner of the license configuration.'),
  ),
  'ConsumedLicenseSummaryList?': type(ConsumedLicenseSummaryListSchema).and(
    type('unknown').describe('Summaries of the licenses consumed by resources.'),
  ),
  'ManagedResourceSummaryList?': type(ManagedResourceSummaryListSchema).and(
    type('unknown').describe('Summaries of the managed resources.'),
  ),
  'Tags?': type(TagListSchema).and(type('unknown').describe('Tags for the license configuration.')),
  'ProductInformationList?': type(ProductInformationListSchema).and(
    type('unknown').describe('Product information.'),
  ),
  'AutomatedDiscoveryInformation?': type(AutomatedDiscoveryInformationSchema).and(
    type('unknown').describe('Automated discovery information.'),
  ),
  'DisassociateWhenNotFound?': type(BoxBooleanSchema).and(
    type('unknown').describe('When true, disassociates a resource when software is uninstalled.'),
  ),
})

export type GetLicenseConfigurationResponse = typeof GetLicenseConfigurationResponseSchema.infer

export const GetLicenseConfigurationRequestSchema = type({
  LicenseConfigurationArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license configuration.'),
  ),
})

export type GetLicenseConfigurationRequest = typeof GetLicenseConfigurationRequestSchema.infer

export const LicenseConversionTaskStatusSchema = type("'IN_PROGRESS' | 'SUCCEEDED' | 'FAILED'")

export type LicenseConversionTaskStatus = typeof LicenseConversionTaskStatusSchema.infer

export const GetLicenseConversionTaskResponseSchema = type({
  'LicenseConversionTaskId?': type(LicenseConversionTaskIdSchema).and(
    type('unknown').describe('ID of the license type conversion task.'),
  ),
  'ResourceArn?': type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Names (ARN) of the resources the license conversion task is associated with.',
    ),
  ),
  'SourceLicenseContext?': type(LicenseConversionContextSchema).and(
    type('unknown').describe('Information about the license type converted from.'),
  ),
  'DestinationLicenseContext?': type(LicenseConversionContextSchema).and(
    type('unknown').describe('Information about the license type converted to.'),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe('The status message for the conversion task.'),
  ),
  'Status?': type(LicenseConversionTaskStatusSchema).and(
    type('unknown').describe('Status of the license type conversion task.'),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('Time at which the license type conversion task was started .'),
  ),
  'LicenseConversionTime?': type(DateTimeSchema).and(
    type('unknown').describe('Amount of time to complete the license type conversion.'),
  ),
  'EndTime?': type(DateTimeSchema).and(
    type('unknown').describe('Time at which the license type conversion task was completed.'),
  ),
})

export type GetLicenseConversionTaskResponse = typeof GetLicenseConversionTaskResponseSchema.infer

export const GetLicenseConversionTaskRequestSchema = type({
  LicenseConversionTaskId: type(LicenseConversionTaskIdSchema).and(
    type('unknown').describe('ID of the license type conversion task to retrieve information on.'),
  ),
})

export type GetLicenseConversionTaskRequest = typeof GetLicenseConversionTaskRequestSchema.infer

export const S3LocationSchema = type({
  'bucket?': type(StringSchema).and(
    type('unknown').describe('Name of the S3 bucket reports are published to.'),
  ),
  'keyPrefix?': type(StringSchema).and(
    type('unknown').describe('Prefix of the S3 bucket reports are published to.'),
  ),
}).describe('Details of the S3 bucket that report generator reports are published to.')

export type S3Location = typeof S3LocationSchema.infer

export const ReportGeneratorSchema = type({
  'ReportGeneratorName?': type(StringSchema).and(
    type('unknown').describe('Name of the report generator.'),
  ),
  'ReportType?': type(ReportTypeListSchema).and(
    type('unknown').describe('Type of reports that are generated.'),
  ),
  'ReportContext?': type(ReportContextSchema).and(
    type('unknown').describe('License configuration type for this generator.'),
  ),
  'ReportFrequency?': type(ReportFrequencySchema).and(
    type('unknown').describe('Details about how frequently reports are generated.'),
  ),
  'LicenseManagerReportGeneratorArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the report generator.'),
  ),
  'LastRunStatus?': type(StringSchema).and(
    type('unknown').describe('Status of the last report generation attempt.'),
  ),
  'LastRunFailureReason?': type(StringSchema).and(
    type('unknown').describe('Failure message for the last report generation attempt.'),
  ),
  'LastReportGenerationTime?': type(StringSchema).and(
    type('unknown').describe('Time the last report was generated at.'),
  ),
  'ReportCreatorAccount?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Web Services account ID used to create the report generator.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('Description of the report generator.'),
  ),
  'S3Location?': type(S3LocationSchema).and(
    type('unknown').describe(
      'Details of the S3 bucket that report generator reports are published to.',
    ),
  ),
  'CreateTime?': type(StringSchema).and(type('unknown').describe('Time the report was created.')),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('Tags associated with the report generator.'),
  ),
}).describe('Describe the details of a report generator.')

export type ReportGenerator = typeof ReportGeneratorSchema.infer

export const GetLicenseManagerReportGeneratorResponseSchema = type({
  'ReportGenerator?': type(ReportGeneratorSchema).and(
    type('unknown').describe(
      'A report generator that creates periodic reports about your license configurations.',
    ),
  ),
})

export type GetLicenseManagerReportGeneratorResponse =
  typeof GetLicenseManagerReportGeneratorResponseSchema.infer

export const GetLicenseManagerReportGeneratorRequestSchema = type({
  LicenseManagerReportGeneratorArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the report generator.'),
  ),
})

export type GetLicenseManagerReportGeneratorRequest =
  typeof GetLicenseManagerReportGeneratorRequestSchema.infer

export const EntitlementUsageSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('Entitlement usage name.')),
  ConsumedValue: type(StringSchema).and(type('unknown').describe('Resource usage consumed.')),
  'MaxCount?': type(StringSchema).and(type('unknown').describe('Maximum entitlement usage count.')),
  Unit: type(EntitlementDataUnitSchema).and(type('unknown').describe('Entitlement usage unit.')),
}).describe('Usage associated with an entitlement resource.')

export type EntitlementUsage = typeof EntitlementUsageSchema.infer

export const EntitlementUsageListSchema = type(EntitlementUsageSchema).array()

export type EntitlementUsageList = typeof EntitlementUsageListSchema.infer

export const LicenseUsageSchema = type({
  'EntitlementUsages?': type(EntitlementUsageListSchema).and(
    type('unknown').describe('License entitlement usages.'),
  ),
}).describe('Describes the entitlement usage associated with a license.')

export type LicenseUsage = typeof LicenseUsageSchema.infer

export const GetLicenseUsageResponseSchema = type({
  'LicenseUsage?': type(LicenseUsageSchema).and(type('unknown').describe('License usage details.')),
})

export type GetLicenseUsageResponse = typeof GetLicenseUsageResponseSchema.infer

export const GetLicenseUsageRequestSchema = type({
  LicenseArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license.'),
  ),
})

export type GetLicenseUsageRequest = typeof GetLicenseUsageRequestSchema.infer

export const OrganizationConfigurationSchema = type({
  EnableIntegration: type(BooleanSchema).and(
    type('unknown').describe('Enables Organizations integration.'),
  ),
}).describe('Configuration information for Organizations.')

export type OrganizationConfiguration = typeof OrganizationConfigurationSchema.infer

export const GetServiceSettingsResponseSchema = type({
  'S3BucketArn?': type(StringSchema).and(
    type('unknown').describe(
      'Regional S3 bucket path for storing reports, license trail event data, discovery data, and so on.',
    ),
  ),
  'SnsTopicArn?': type(StringSchema).and(
    type('unknown').describe('SNS topic configured to receive notifications from License Manager.'),
  ),
  'OrganizationConfiguration?': type(OrganizationConfigurationSchema).and(
    type('unknown').describe(
      'Indicates whether Organizations is integrated with License Manager for cross-account discovery.',
    ),
  ),
  'EnableCrossAccountsDiscovery?': type(BoxBooleanSchema).and(
    type('unknown').describe('Indicates whether cross-account discovery is enabled.'),
  ),
  'LicenseManagerResourceShareArn?': type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the resource share. The License Manager management account provides member accounts with access to this share.',
    ),
  ),
})

export type GetServiceSettingsResponse = typeof GetServiceSettingsResponseSchema.infer

export const GetServiceSettingsRequestSchema = type({})

export type GetServiceSettingsRequest = typeof GetServiceSettingsRequestSchema.infer

export const LicenseConfigurationAssociationSchema = type({
  'ResourceArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the resource.'),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(
    type('unknown').describe('Type of server resource.'),
  ),
  'ResourceOwnerId?': type(StringSchema).and(
    type('unknown').describe(
      'ID of the Amazon Web Services account that owns the resource consuming licenses.',
    ),
  ),
  'AssociationTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'Time when the license configuration was associated with the resource.',
    ),
  ),
  'AmiAssociationScope?': type(StringSchema).and(
    type('unknown').describe(
      'Scope of AMI associations. The possible value is <code>cross-account</code>.',
    ),
  ),
}).describe('Describes an association with a license configuration.')

export type LicenseConfigurationAssociation = typeof LicenseConfigurationAssociationSchema.infer

export const LicenseConfigurationAssociationsSchema = type(
  LicenseConfigurationAssociationSchema,
).array()

export type LicenseConfigurationAssociations = typeof LicenseConfigurationAssociationsSchema.infer

export const ListAssociationsForLicenseConfigurationResponseSchema = type({
  'LicenseConfigurationAssociations?': type(LicenseConfigurationAssociationsSchema).and(
    type('unknown').describe('Information about the associations for the license configuration.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListAssociationsForLicenseConfigurationResponse =
  typeof ListAssociationsForLicenseConfigurationResponseSchema.infer

export const ListAssociationsForLicenseConfigurationRequestSchema = type({
  LicenseConfigurationArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of a license configuration.'),
  ),
  'MaxResults?': type(BoxIntegerSchema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListAssociationsForLicenseConfigurationRequest =
  typeof ListAssociationsForLicenseConfigurationRequestSchema.infer

export const FilterLimitExceededExceptionSchema = type('unknown')

export type FilterLimitExceededException = typeof FilterLimitExceededExceptionSchema.infer

export const GrantListSchema = type(GrantSchema).array()

export type GrantList = typeof GrantListSchema.infer

export const ListDistributedGrantsResponseSchema = type({
  'Grants?': type(GrantListSchema).and(type('unknown').describe('Distributed grant details.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListDistributedGrantsResponse = typeof ListDistributedGrantsResponseSchema.infer

export const FilterNameSchema = type('string')

export type FilterName = typeof FilterNameSchema.infer

export const FilterValueSchema = type('string')

export type FilterValue = typeof FilterValueSchema.infer

export const FilterValuesSchema = type(FilterValueSchema).array()

export type FilterValues = typeof FilterValuesSchema.infer

export const FilterSchema = type({
  'Name?': type(FilterNameSchema).and(
    type('unknown').describe('Name of the filter. Filter names are case-sensitive.'),
  ),
  'Values?': type(FilterValuesSchema).and(
    type('unknown').describe(
      'The value of the filter, which is case-sensitive. You can only specify one value for the filter.',
    ),
  ),
}).describe(
  'A filter name and value pair that is used to return more specific results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
)

export type Filter = typeof FilterSchema.infer

export const FilterListSchema = type(FilterSchema).array()

export type FilterList = typeof FilterListSchema.infer

export const MaxSize100Schema = type('number.integer >= 1 & number.integer <= 100')

export type MaxSize100 = typeof MaxSize100Schema.infer

export const ListDistributedGrantsRequestSchema = type({
  'GrantArns?': type(ArnListSchema).and(
    type('unknown').describe('Amazon Resource Names (ARNs) of the grants.'),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>LicenseArn</code> </p> </li> <li> <p> <code>GrantStatus</code> </p> </li> <li> <p> <code>GranteePrincipalARN</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>LicenseIssuerName</code> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
})

export type ListDistributedGrantsRequest = typeof ListDistributedGrantsRequestSchema.infer

export const LicenseOperationFailureSchema = type({
  'ResourceArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the resource.'),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(type('unknown').describe('Resource type.')),
  'ErrorMessage?': type(StringSchema).and(type('unknown').describe('Error message.')),
  'FailureTime?': type(DateTimeSchema).and(type('unknown').describe('Failure time.')),
  'OperationName?': type(StringSchema).and(type('unknown').describe('Name of the operation.')),
  'ResourceOwnerId?': type(StringSchema).and(
    type('unknown').describe('ID of the Amazon Web Services account that owns the resource.'),
  ),
  'OperationRequestedBy?': type(StringSchema).and(
    type('unknown').describe('The requester is "License Manager Automated Discovery".'),
  ),
  'MetadataList?': type(MetadataListSchema).and(type('unknown').describe('Reserved.')),
}).describe('Describes the failure of a license operation.')

export type LicenseOperationFailure = typeof LicenseOperationFailureSchema.infer

export const LicenseOperationFailureListSchema = type(LicenseOperationFailureSchema).array()

export type LicenseOperationFailureList = typeof LicenseOperationFailureListSchema.infer

export const ListFailuresForLicenseConfigurationOperationsResponseSchema = type({
  'LicenseOperationFailureList?': type(LicenseOperationFailureListSchema).and(
    type('unknown').describe('License configuration operations that failed.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListFailuresForLicenseConfigurationOperationsResponse =
  typeof ListFailuresForLicenseConfigurationOperationsResponseSchema.infer

export const ListFailuresForLicenseConfigurationOperationsRequestSchema = type({
  LicenseConfigurationArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name of the license configuration.'),
  ),
  'MaxResults?': type(BoxIntegerSchema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListFailuresForLicenseConfigurationOperationsRequest =
  typeof ListFailuresForLicenseConfigurationOperationsRequestSchema.infer

export const LicenseConfigurationSchema = type({
  'LicenseConfigurationId?': type(StringSchema).and(
    type('unknown').describe('Unique ID of the license configuration.'),
  ),
  'LicenseConfigurationArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license configuration.'),
  ),
  'Name?': type(StringSchema).and(type('unknown').describe('Name of the license configuration.')),
  'Description?': type(StringSchema).and(
    type('unknown').describe('Description of the license configuration.'),
  ),
  'LicenseCountingType?': type(LicenseCountingTypeSchema).and(
    type('unknown').describe('Dimension to use to track the license inventory.'),
  ),
  'LicenseRules?': type(StringListSchema).and(type('unknown').describe('License rules.')),
  'LicenseCount?': type(BoxLongSchema).and(
    type('unknown').describe('Number of licenses managed by the license configuration.'),
  ),
  'LicenseCountHardLimit?': type(BoxBooleanSchema).and(
    type('unknown').describe('Number of available licenses as a hard limit.'),
  ),
  'DisassociateWhenNotFound?': type(BoxBooleanSchema).and(
    type('unknown').describe('When true, disassociates a resource when software is uninstalled.'),
  ),
  'ConsumedLicenses?': type(BoxLongSchema).and(
    type('unknown').describe('Number of licenses consumed. '),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('Status of the license configuration.'),
  ),
  'OwnerAccountId?': type(StringSchema).and(
    type('unknown').describe("Account ID of the license configuration's owner."),
  ),
  'ConsumedLicenseSummaryList?': type(ConsumedLicenseSummaryListSchema).and(
    type('unknown').describe('Summaries for licenses consumed by various resources.'),
  ),
  'ManagedResourceSummaryList?': type(ManagedResourceSummaryListSchema).and(
    type('unknown').describe('Summaries for managed resources.'),
  ),
  'ProductInformationList?': type(ProductInformationListSchema).and(
    type('unknown').describe('Product information.'),
  ),
  'AutomatedDiscoveryInformation?': type(AutomatedDiscoveryInformationSchema).and(
    type('unknown').describe('Automated discovery information.'),
  ),
}).describe(
  'A license configuration is an abstraction of a customer license agreement that can be consumed and enforced by License Manager. Components include specifications for the license type (licensing by instance, socket, CPU, or vCPU), allowed tenancy (shared tenancy, Dedicated Instance, Dedicated Host, or all of these), host affinity (how long a VM must be associated with a host), and the number of licenses purchased and used.',
)

export type LicenseConfiguration = typeof LicenseConfigurationSchema.infer

export const LicenseConfigurationsSchema = type(LicenseConfigurationSchema).array()

export type LicenseConfigurations = typeof LicenseConfigurationsSchema.infer

export const ListLicenseConfigurationsResponseSchema = type({
  'LicenseConfigurations?': type(LicenseConfigurationsSchema).and(
    type('unknown').describe('Information about the license configurations.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListLicenseConfigurationsResponse = typeof ListLicenseConfigurationsResponseSchema.infer

export const FiltersSchema = type(FilterSchema).array()

export type Filters = typeof FiltersSchema.infer

export const ListLicenseConfigurationsRequestSchema = type({
  'LicenseConfigurationArns?': type(StringListSchema).and(
    type('unknown').describe('Amazon Resource Names (ARN) of the license configurations.'),
  ),
  'MaxResults?': type(BoxIntegerSchema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>licenseCountingType</code> - The dimension for which licenses are counted. Possible values are <code>vCPU</code> | <code>Instance</code> | <code>Core</code> | <code>Socket</code>. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>enforceLicenseCount</code> - A Boolean value that indicates whether hard license enforcement is used. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>usagelimitExceeded</code> - A Boolean value that indicates whether the available licenses have been exceeded. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> </ul>',
    ),
  ),
})

export type ListLicenseConfigurationsRequest = typeof ListLicenseConfigurationsRequestSchema.infer

export const LicenseConversionTaskSchema = type({
  'LicenseConversionTaskId?': type(LicenseConversionTaskIdSchema).and(
    type('unknown').describe('The ID of the license type conversion task.'),
  ),
  'ResourceArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource associated with the license type conversion task.',
    ),
  ),
  'SourceLicenseContext?': type(LicenseConversionContextSchema).and(
    type('unknown').describe(
      'Information about the license type this conversion task converted from.',
    ),
  ),
  'DestinationLicenseContext?': type(LicenseConversionContextSchema).and(
    type('unknown').describe(
      'Information about the license type this conversion task converted to.',
    ),
  ),
  'Status?': type(LicenseConversionTaskStatusSchema).and(
    type('unknown').describe('The status of the conversion task.'),
  ),
  'StatusMessage?': type(StringSchema).and(
    type('unknown').describe('The status message for the conversion task.'),
  ),
  'StartTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the conversion task was started at.'),
  ),
  'LicenseConversionTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the usage operation value of the resource was changed.'),
  ),
  'EndTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time the conversion task was completed.'),
  ),
}).describe('Information about a license type conversion task.')

export type LicenseConversionTask = typeof LicenseConversionTaskSchema.infer

export const LicenseConversionTasksSchema = type(LicenseConversionTaskSchema).array()

export type LicenseConversionTasks = typeof LicenseConversionTasksSchema.infer

export const ListLicenseConversionTasksResponseSchema = type({
  'LicenseConversionTasks?': type(LicenseConversionTasksSchema).and(
    type('unknown').describe('Information about the license configuration tasks for your account.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListLicenseConversionTasksResponse =
  typeof ListLicenseConversionTasksResponseSchema.infer

export const ListLicenseConversionTasksRequestSchema = type({
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'MaxResults?': type(BoxIntegerSchema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      ' Filters to scope the results. Valid filters are <code>ResourceArns</code> and <code>Status</code>. ',
    ),
  ),
})

export type ListLicenseConversionTasksRequest = typeof ListLicenseConversionTasksRequestSchema.infer

export const ReportGeneratorListSchema = type(ReportGeneratorSchema).array()

export type ReportGeneratorList = typeof ReportGeneratorListSchema.infer

export const ListLicenseManagerReportGeneratorsResponseSchema = type({
  'ReportGenerators?': type(ReportGeneratorListSchema).and(
    type('unknown').describe(
      'A report generator that creates periodic reports about your license configurations.',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListLicenseManagerReportGeneratorsResponse =
  typeof ListLicenseManagerReportGeneratorsResponseSchema.infer

export const ListLicenseManagerReportGeneratorsRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters to scope the results. The following filters are supported: </p> <ul> <li> <p> <code>LicenseConfigurationArn</code> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
})

export type ListLicenseManagerReportGeneratorsRequest =
  typeof ListLicenseManagerReportGeneratorsRequestSchema.infer

export const LicenseSpecificationSchema = type({
  LicenseConfigurationArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license configuration.'),
  ),
  'AmiAssociationScope?': type(StringSchema).and(
    type('unknown').describe(
      'Scope of AMI associations. The possible value is <code>cross-account</code>.',
    ),
  ),
}).describe('Details for associating a license configuration with a resource.')

export type LicenseSpecification = typeof LicenseSpecificationSchema.infer

export const LicenseSpecificationsSchema = type(LicenseSpecificationSchema).array()

export type LicenseSpecifications = typeof LicenseSpecificationsSchema.infer

export const ListLicenseSpecificationsForResourceResponseSchema = type({
  'LicenseSpecifications?': type(LicenseSpecificationsSchema).and(
    type('unknown').describe('License configurations associated with a resource.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListLicenseSpecificationsForResourceResponse =
  typeof ListLicenseSpecificationsForResourceResponseSchema.infer

export const ListLicenseSpecificationsForResourceRequestSchema = type({
  ResourceArn: type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of a resource that has an associated license configuration.',
    ),
  ),
  'MaxResults?': type(BoxIntegerSchema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListLicenseSpecificationsForResourceRequest =
  typeof ListLicenseSpecificationsForResourceRequestSchema.infer

export const LicenseListSchema = type(LicenseSchema).array()

export type LicenseList = typeof LicenseListSchema.infer

export const ListLicenseVersionsResponseSchema = type({
  'Licenses?': type(LicenseListSchema).and(type('unknown').describe('License details.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListLicenseVersionsResponse = typeof ListLicenseVersionsResponseSchema.infer

export const ListLicenseVersionsRequestSchema = type({
  LicenseArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
})

export type ListLicenseVersionsRequest = typeof ListLicenseVersionsRequestSchema.infer

export const ListLicensesResponseSchema = type({
  'Licenses?': type(LicenseListSchema).and(type('unknown').describe('License details.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListLicensesResponse = typeof ListLicensesResponseSchema.infer

export const ListLicensesRequestSchema = type({
  'LicenseArns?': type(ArnListSchema).and(
    type('unknown').describe('Amazon Resource Names (ARNs) of the licenses.'),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>Beneficiary</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>Fingerprint</code> </p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
})

export type ListLicensesRequest = typeof ListLicensesRequestSchema.infer

export const ListReceivedGrantsResponseSchema = type({
  'Grants?': type(GrantListSchema).and(type('unknown').describe('Received grant details.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListReceivedGrantsResponse = typeof ListReceivedGrantsResponseSchema.infer

export const ListReceivedGrantsRequestSchema = type({
  'GrantArns?': type(ArnListSchema).and(
    type('unknown').describe('Amazon Resource Names (ARNs) of the grants.'),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>LicenseIssuerName</code> </p> </li> <li> <p> <code>LicenseArn</code> </p> </li> <li> <p> <code>GrantStatus</code> </p> </li> <li> <p> <code>GranterAccountId</code> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
})

export type ListReceivedGrantsRequest = typeof ListReceivedGrantsRequestSchema.infer

export const ListReceivedGrantsForOrganizationResponseSchema = type({
  'Grants?': type(GrantListSchema).and(
    type('unknown').describe('Lists the grants the organization has received.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListReceivedGrantsForOrganizationResponse =
  typeof ListReceivedGrantsForOrganizationResponseSchema.infer

export const ListReceivedGrantsForOrganizationRequestSchema = type({
  LicenseArn: type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the received license.'),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ParentArn</code> </p> </li> <li> <p> <code>GranteePrincipalArn</code> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
})

export type ListReceivedGrantsForOrganizationRequest =
  typeof ListReceivedGrantsForOrganizationRequestSchema.infer

export const ReceivedStatusSchema = type(
  "'PENDING_WORKFLOW' | 'PENDING_ACCEPT' | 'REJECTED' | 'ACTIVE' | 'FAILED_WORKFLOW' | 'DELETED' | 'DISABLED' | 'WORKFLOW_COMPLETED'",
)

export type ReceivedStatus = typeof ReceivedStatusSchema.infer

export const ReceivedMetadataSchema = type({
  'ReceivedStatus?': type(ReceivedStatusSchema).and(type('unknown').describe('Received status.')),
  'ReceivedStatusReason?': type(StatusReasonMessageSchema).and(
    type('unknown').describe('Received status reason.'),
  ),
  'AllowedOperations?': type(AllowedOperationListSchema).and(
    type('unknown').describe('Allowed operations.'),
  ),
}).describe('Metadata associated with received licenses and grants.')

export type ReceivedMetadata = typeof ReceivedMetadataSchema.infer

export const GrantedLicenseSchema = type({
  'LicenseArn?': type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license.'),
  ),
  'LicenseName?': type(StringSchema).and(type('unknown').describe('License name.')),
  'ProductName?': type(StringSchema).and(type('unknown').describe('Product name.')),
  'ProductSKU?': type(StringSchema).and(type('unknown').describe('Product SKU.')),
  'Issuer?': type(IssuerDetailsSchema).and(type('unknown').describe('Granted license issuer.')),
  'HomeRegion?': type(StringSchema).and(
    type('unknown').describe('Home Region of the granted license.'),
  ),
  'Status?': type(LicenseStatusSchema).and(type('unknown').describe('Granted license status.')),
  'Validity?': type(DatetimeRangeSchema).and(
    type('unknown').describe(
      'Date and time range during which the granted license is valid, in ISO8601-UTC format.',
    ),
  ),
  'Beneficiary?': type(StringSchema).and(type('unknown').describe('Granted license beneficiary.')),
  'Entitlements?': type(EntitlementListSchema).and(
    type('unknown').describe('License entitlements.'),
  ),
  'ConsumptionConfiguration?': type(ConsumptionConfigurationSchema).and(
    type('unknown').describe('Configuration for consumption of the license.'),
  ),
  'LicenseMetadata?': type(MetadataListSchema).and(
    type('unknown').describe('Granted license metadata.'),
  ),
  'CreateTime?': type(ISO8601DateTimeSchema).and(
    type('unknown').describe('Creation time of the granted license.'),
  ),
  'Version?': type(StringSchema).and(type('unknown').describe('Version of the granted license.')),
  'ReceivedMetadata?': type(ReceivedMetadataSchema).and(
    type('unknown').describe('Granted license received metadata.'),
  ),
}).describe('Describes a license that is granted to a grantee.')

export type GrantedLicense = typeof GrantedLicenseSchema.infer

export const GrantedLicenseListSchema = type(GrantedLicenseSchema).array()

export type GrantedLicenseList = typeof GrantedLicenseListSchema.infer

export const ListReceivedLicensesResponseSchema = type({
  'Licenses?': type(GrantedLicenseListSchema).and(
    type('unknown').describe('Received license details.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListReceivedLicensesResponse = typeof ListReceivedLicensesResponseSchema.infer

export const ListReceivedLicensesRequestSchema = type({
  'LicenseArns?': type(ArnListSchema).and(
    type('unknown').describe('Amazon Resource Names (ARNs) of the licenses.'),
  ),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Fingerprint</code> </p> </li> <li> <p> <code>IssuerName</code> </p> </li> <li> <p> <code>Beneficiary</code> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
})

export type ListReceivedLicensesRequest = typeof ListReceivedLicensesRequestSchema.infer

export const ListReceivedLicensesForOrganizationResponseSchema = type({
  'Licenses?': type(GrantedLicenseListSchema).and(
    type('unknown').describe('Lists the licenses the organization has received.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListReceivedLicensesForOrganizationResponse =
  typeof ListReceivedLicensesForOrganizationResponseSchema.infer

export const ListReceivedLicensesForOrganizationRequestSchema = type({
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>Beneficiary</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
})

export type ListReceivedLicensesForOrganizationRequest =
  typeof ListReceivedLicensesForOrganizationRequestSchema.infer

export const ResourceInventorySchema = type({
  'ResourceId?': type(StringSchema).and(type('unknown').describe('ID of the resource.')),
  'ResourceType?': type(ResourceTypeSchema).and(type('unknown').describe('Type of resource.')),
  'ResourceArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the resource.'),
  ),
  'Platform?': type(StringSchema).and(type('unknown').describe('Platform of the resource.')),
  'PlatformVersion?': type(StringSchema).and(
    type('unknown').describe('Platform version of the resource in the inventory.'),
  ),
  'ResourceOwningAccountId?': type(StringSchema).and(
    type('unknown').describe('ID of the account that owns the resource.'),
  ),
}).describe('Details about a resource.')

export type ResourceInventory = typeof ResourceInventorySchema.infer

export const ResourceInventoryListSchema = type(ResourceInventorySchema).array()

export type ResourceInventoryList = typeof ResourceInventoryListSchema.infer

export const ListResourceInventoryResponseSchema = type({
  'ResourceInventoryList?': type(ResourceInventoryListSchema).and(
    type('unknown').describe('Information about the resources.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListResourceInventoryResponse = typeof ListResourceInventoryResponseSchema.infer

export const InventoryFilterConditionSchema = type(
  "'EQUALS' | 'NOT_EQUALS' | 'BEGINS_WITH' | 'CONTAINS'",
)

export type InventoryFilterCondition = typeof InventoryFilterConditionSchema.infer

export const InventoryFilterSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('Name of the filter.')),
  Condition: type(InventoryFilterConditionSchema).and(
    type('unknown').describe('Condition of the filter.'),
  ),
  'Value?': type(StringSchema).and(type('unknown').describe('Value of the filter.')),
}).describe('An inventory filter.')

export type InventoryFilter = typeof InventoryFilterSchema.infer

export const InventoryFilterListSchema = type(InventoryFilterSchema).array()

export type InventoryFilterList = typeof InventoryFilterListSchema.infer

export const ListResourceInventoryRequestSchema = type({
  'MaxResults?': type(BoxIntegerSchema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'Filters?': type(InventoryFilterListSchema).and(
    type('unknown').describe(
      '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>account_id</code> - The ID of the Amazon Web Services account that owns the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>application_name</code> - The name of the application. Logical operators are <code>EQUALS</code> | <code>BEGINS_WITH</code>.</p> </li> <li> <p> <code>license_included</code> - The type of license included. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>. Possible values are <code>sql-server-enterprise</code> | <code>sql-server-standard</code> | <code>sql-server-web</code> | <code>windows-server-datacenter</code>.</p> </li> <li> <p> <code>platform</code> - The platform of the resource. Logical operators are <code>EQUALS</code> | <code>BEGINS_WITH</code>.</p> </li> <li> <p> <code>resource_id</code> - The ID of the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - The key/value combination of a tag assigned to the resource. Logical operators are <code>EQUALS</code> (single account) or <code>EQUALS</code> | <code>NOT_EQUALS</code> (cross account).</p> </li> </ul>',
    ),
  ),
})

export type ListResourceInventoryRequest = typeof ListResourceInventoryRequestSchema.infer

export const FailedDependencyExceptionSchema = type('unknown')

export type FailedDependencyException = typeof FailedDependencyExceptionSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagListSchema).and(type('unknown').describe('Information about the tags.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license configuration.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TokenDataSchema = type({
  'TokenId?': type(StringSchema).and(type('unknown').describe('Token ID.')),
  'TokenType?': type(StringSchema).and(
    type('unknown').describe(
      'Type of token generated. The supported value is <code>REFRESH_TOKEN</code>.',
    ),
  ),
  'LicenseArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license.'),
  ),
  'ExpirationTime?': type(ISO8601DateTimeSchema).and(
    type('unknown').describe('Token expiration time, in ISO8601-UTC format.'),
  ),
  'TokenProperties?': type(MaxSize3StringListSchema).and(
    type('unknown').describe('Data specified by the caller.'),
  ),
  'RoleArns?': type(ArnListSchema).and(
    type('unknown').describe('Amazon Resource Names (ARN) of the roles included in the token.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe(
      'Token status. The possible values are <code>AVAILABLE</code> and <code>DELETED</code>.',
    ),
  ),
}).describe('Describes a token.')

export type TokenData = typeof TokenDataSchema.infer

export const TokenListSchema = type(TokenDataSchema).array()

export type TokenList = typeof TokenListSchema.infer

export const ListTokensResponseSchema = type({
  'Tokens?': type(TokenListSchema).and(type('unknown').describe('Received token details.')),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListTokensResponse = typeof ListTokensResponseSchema.infer

export const ListTokensRequestSchema = type({
  'TokenIds?': type(StringListSchema).and(type('unknown').describe('Token IDs.')),
  'Filters?': type(FilterListSchema).and(
    type('unknown').describe(
      '<p>Filters to scope the results. The following filter is supported:</p> <ul> <li> <p> <code>LicenseArns</code> </p> </li> </ul>',
    ),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'MaxResults?': type(MaxSize100Schema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
})

export type ListTokensRequest = typeof ListTokensRequestSchema.infer

export const LicenseConfigurationUsageSchema = type({
  'ResourceArn?': type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the resource.'),
  ),
  'ResourceType?': type(ResourceTypeSchema).and(type('unknown').describe('Type of resource.')),
  'ResourceStatus?': type(StringSchema).and(type('unknown').describe('Status of the resource.')),
  'ResourceOwnerId?': type(StringSchema).and(
    type('unknown').describe('ID of the account that owns the resource.'),
  ),
  'AssociationTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'Time when the license configuration was initially associated with the resource.',
    ),
  ),
  'ConsumedLicenses?': type(BoxLongSchema).and(
    type('unknown').describe('Number of licenses consumed by the resource.'),
  ),
}).describe('Details about the usage of a resource associated with a license configuration.')

export type LicenseConfigurationUsage = typeof LicenseConfigurationUsageSchema.infer

export const LicenseConfigurationUsageListSchema = type(LicenseConfigurationUsageSchema).array()

export type LicenseConfigurationUsageList = typeof LicenseConfigurationUsageListSchema.infer

export const ListUsageForLicenseConfigurationResponseSchema = type({
  'LicenseConfigurationUsageList?': type(LicenseConfigurationUsageListSchema).and(
    type('unknown').describe('Information about the license configurations.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
})

export type ListUsageForLicenseConfigurationResponse =
  typeof ListUsageForLicenseConfigurationResponseSchema.infer

export const ListUsageForLicenseConfigurationRequestSchema = type({
  LicenseConfigurationArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license configuration.'),
  ),
  'MaxResults?': type(BoxIntegerSchema).and(
    type('unknown').describe('Maximum number of results to return in a single call.'),
  ),
  'NextToken?': type(StringSchema).and(
    type('unknown').describe('Token for the next set of results.'),
  ),
  'Filters?': type(FiltersSchema).and(
    type('unknown').describe(
      '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>resourceArn</code> - The ARN of the license configuration resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>resourceType</code> - The resource type (<code>EC2_INSTANCE</code> | <code>EC2_HOST</code> | <code>EC2_AMI</code> | <code>SYSTEMS_MANAGER_MANAGED_INSTANCE</code>). Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>resourceAccount</code> - The ID of the account that owns the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> </ul>',
    ),
  ),
})

export type ListUsageForLicenseConfigurationRequest =
  typeof ListUsageForLicenseConfigurationRequestSchema.infer

export const RejectGrantResponseSchema = type({
  'GrantArn?': type(ArnSchema).and(type('unknown').describe('Grant ARN.')),
  'Status?': type(GrantStatusSchema).and(type('unknown').describe('Grant status.')),
  'Version?': type(StringSchema).and(type('unknown').describe('Grant version.')),
})

export type RejectGrantResponse = typeof RejectGrantResponseSchema.infer

export const RejectGrantRequestSchema = type({
  GrantArn: type(ArnSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the grant.'),
  ),
})

export type RejectGrantRequest = typeof RejectGrantRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license configuration.'),
  ),
  Tags: type(TagListSchema).and(type('unknown').describe('One or more tags.')),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(StringSchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license configuration.'),
  ),
  TagKeys: type(TagKeyListSchema).and(
    type('unknown').describe('Keys identifying the tags to remove.'),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateLicenseConfigurationResponseSchema = type({})

export type UpdateLicenseConfigurationResponse =
  typeof UpdateLicenseConfigurationResponseSchema.infer

export const LicenseConfigurationStatusSchema = type("'AVAILABLE' | 'DISABLED'")

export type LicenseConfigurationStatus = typeof LicenseConfigurationStatusSchema.infer

export const UpdateLicenseConfigurationRequestSchema = type({
  LicenseConfigurationArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the license configuration.'),
  ),
  'LicenseConfigurationStatus?': type(LicenseConfigurationStatusSchema).and(
    type('unknown').describe('New status of the license configuration.'),
  ),
  'LicenseRules?': type(StringListSchema).and(
    type('unknown').describe(
      'New license rule. The only rule that you can add after you create a license configuration is licenseAffinityToHost.',
    ),
  ),
  'LicenseCount?': type(BoxLongSchema).and(
    type('unknown').describe('New number of licenses managed by the license configuration.'),
  ),
  'LicenseCountHardLimit?': type(BoxBooleanSchema).and(
    type('unknown').describe('New hard limit of the number of available licenses.'),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('New name of the license configuration.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('New description of the license configuration.'),
  ),
  'ProductInformationList?': type(ProductInformationListSchema).and(
    type('unknown').describe('New product information.'),
  ),
  'DisassociateWhenNotFound?': type(BoxBooleanSchema).and(
    type('unknown').describe('When true, disassociates a resource when software is uninstalled.'),
  ),
})

export type UpdateLicenseConfigurationRequest = typeof UpdateLicenseConfigurationRequestSchema.infer

export const UpdateLicenseManagerReportGeneratorResponseSchema = type({})

export type UpdateLicenseManagerReportGeneratorResponse =
  typeof UpdateLicenseManagerReportGeneratorResponseSchema.infer

export const UpdateLicenseManagerReportGeneratorRequestSchema = type({
  LicenseManagerReportGeneratorArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the report generator to update.'),
  ),
  ReportGeneratorName: type(ReportGeneratorNameSchema).and(
    type('unknown').describe('Name of the report generator.'),
  ),
  Type: type(ReportTypeListSchema).and(
    type('unknown').describe(
      '<p>Type of reports to generate. The following report types are supported:</p> <ul> <li> <p>License configuration report - Reports the number and details of consumed licenses for a license configuration.</p> </li> <li> <p>Resource report - Reports the tracked licenses and resource consumption for a license configuration.</p> </li> </ul>',
    ),
  ),
  ReportContext: type(ReportContextSchema).and(type('unknown').describe('The report context.')),
  ReportFrequency: type(ReportFrequencySchema).and(
    type('unknown').describe('Frequency by which reports are generated.'),
  ),
  ClientToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('Description of the report generator.'),
  ),
})

export type UpdateLicenseManagerReportGeneratorRequest =
  typeof UpdateLicenseManagerReportGeneratorRequestSchema.infer

export const UpdateLicenseSpecificationsForResourceResponseSchema = type({})

export type UpdateLicenseSpecificationsForResourceResponse =
  typeof UpdateLicenseSpecificationsForResourceResponseSchema.infer

export const UpdateLicenseSpecificationsForResourceRequestSchema = type({
  ResourceArn: type(StringSchema).and(
    type('unknown').describe('Amazon Resource Name (ARN) of the Amazon Web Services resource.'),
  ),
  'AddLicenseSpecifications?': type(LicenseSpecificationsSchema).and(
    type('unknown').describe('ARNs of the license configurations to add.'),
  ),
  'RemoveLicenseSpecifications?': type(LicenseSpecificationsSchema).and(
    type('unknown').describe('ARNs of the license configurations to remove.'),
  ),
})

export type UpdateLicenseSpecificationsForResourceRequest =
  typeof UpdateLicenseSpecificationsForResourceRequestSchema.infer

export const InvalidResourceStateExceptionSchema = type('unknown')

export type InvalidResourceStateException = typeof InvalidResourceStateExceptionSchema.infer

export const LicenseUsageExceptionSchema = type('unknown')

export type LicenseUsageException = typeof LicenseUsageExceptionSchema.infer

export const UpdateServiceSettingsResponseSchema = type({})

export type UpdateServiceSettingsResponse = typeof UpdateServiceSettingsResponseSchema.infer

export const UpdateServiceSettingsRequestSchema = type({
  'S3BucketArn?': type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the Amazon S3 bucket where the License Manager information is stored.',
    ),
  ),
  'SnsTopicArn?': type(StringSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) of the Amazon SNS topic used for License Manager alerts.',
    ),
  ),
  'OrganizationConfiguration?': type(OrganizationConfigurationSchema).and(
    type('unknown').describe('Enables integration with Organizations for cross-account discovery.'),
  ),
  'EnableCrossAccountsDiscovery?': type(BoxBooleanSchema).and(
    type('unknown').describe('Activates cross-account discovery.'),
  ),
})

export type UpdateServiceSettingsRequest = typeof UpdateServiceSettingsRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSLicenseManagerAcceptGrantHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.AcceptGrant'",
    })['~standard'],
  },
  json: { '~standard': AcceptGrantRequestSchema['~standard'] },
  response: { '~standard': AcceptGrantResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerCheckInLicenseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.CheckInLicense'",
    })['~standard'],
  },
  json: { '~standard': CheckInLicenseRequestSchema['~standard'] },
  response: { '~standard': CheckInLicenseResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerCheckoutBorrowLicenseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.CheckoutBorrowLicense'",
    })['~standard'],
  },
  json: { '~standard': CheckoutBorrowLicenseRequestSchema['~standard'] },
  response: { '~standard': CheckoutBorrowLicenseResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerCheckoutLicenseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.CheckoutLicense'",
    })['~standard'],
  },
  json: { '~standard': CheckoutLicenseRequestSchema['~standard'] },
  response: { '~standard': CheckoutLicenseResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerCreateGrantHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.CreateGrant'",
    })['~standard'],
  },
  json: { '~standard': CreateGrantRequestSchema['~standard'] },
  response: { '~standard': CreateGrantResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerCreateGrantVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.CreateGrantVersion'",
    })['~standard'],
  },
  json: { '~standard': CreateGrantVersionRequestSchema['~standard'] },
  response: { '~standard': CreateGrantVersionResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerCreateLicenseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.CreateLicense'",
    })['~standard'],
  },
  json: { '~standard': CreateLicenseRequestSchema['~standard'] },
  response: { '~standard': CreateLicenseResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerCreateLicenseConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.CreateLicenseConfiguration'",
    })['~standard'],
  },
  json: { '~standard': CreateLicenseConfigurationRequestSchema['~standard'] },
  response: { '~standard': CreateLicenseConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.CreateLicenseConversionTaskForResource'",
      })['~standard'],
    },
    json: { '~standard': CreateLicenseConversionTaskForResourceRequestSchema['~standard'] },
    response: { '~standard': CreateLicenseConversionTaskForResourceResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.CreateLicenseManagerReportGenerator'",
      })['~standard'],
    },
    json: { '~standard': CreateLicenseManagerReportGeneratorRequestSchema['~standard'] },
    response: { '~standard': CreateLicenseManagerReportGeneratorResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLicenseManagerCreateLicenseVersionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.CreateLicenseVersion'",
    })['~standard'],
  },
  json: { '~standard': CreateLicenseVersionRequestSchema['~standard'] },
  response: { '~standard': CreateLicenseVersionResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerCreateTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.CreateToken'",
    })['~standard'],
  },
  json: { '~standard': CreateTokenRequestSchema['~standard'] },
  response: { '~standard': CreateTokenResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerDeleteGrantHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.DeleteGrant'",
    })['~standard'],
  },
  json: { '~standard': DeleteGrantRequestSchema['~standard'] },
  response: { '~standard': DeleteGrantResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerDeleteLicenseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.DeleteLicense'",
    })['~standard'],
  },
  json: { '~standard': DeleteLicenseRequestSchema['~standard'] },
  response: { '~standard': DeleteLicenseResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerDeleteLicenseConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.DeleteLicenseConfiguration'",
    })['~standard'],
  },
  json: { '~standard': DeleteLicenseConfigurationRequestSchema['~standard'] },
  response: { '~standard': DeleteLicenseConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.DeleteLicenseManagerReportGenerator'",
      })['~standard'],
    },
    json: { '~standard': DeleteLicenseManagerReportGeneratorRequestSchema['~standard'] },
    response: { '~standard': DeleteLicenseManagerReportGeneratorResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLicenseManagerDeleteTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.DeleteToken'",
    })['~standard'],
  },
  json: { '~standard': DeleteTokenRequestSchema['~standard'] },
  response: { '~standard': DeleteTokenResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerExtendLicenseConsumptionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ExtendLicenseConsumption'",
    })['~standard'],
  },
  json: { '~standard': ExtendLicenseConsumptionRequestSchema['~standard'] },
  response: { '~standard': ExtendLicenseConsumptionResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerGetAccessTokenHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.GetAccessToken'",
    })['~standard'],
  },
  json: { '~standard': GetAccessTokenRequestSchema['~standard'] },
  response: { '~standard': GetAccessTokenResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerGetGrantHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.GetGrant'",
    })['~standard'],
  },
  json: { '~standard': GetGrantRequestSchema['~standard'] },
  response: { '~standard': GetGrantResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerGetLicenseHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.GetLicense'",
    })['~standard'],
  },
  json: { '~standard': GetLicenseRequestSchema['~standard'] },
  response: { '~standard': GetLicenseResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerGetLicenseConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.GetLicenseConfiguration'",
    })['~standard'],
  },
  json: { '~standard': GetLicenseConfigurationRequestSchema['~standard'] },
  response: { '~standard': GetLicenseConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerGetLicenseConversionTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.GetLicenseConversionTask'",
    })['~standard'],
  },
  json: { '~standard': GetLicenseConversionTaskRequestSchema['~standard'] },
  response: { '~standard': GetLicenseConversionTaskResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.GetLicenseManagerReportGenerator'",
      })['~standard'],
    },
    json: { '~standard': GetLicenseManagerReportGeneratorRequestSchema['~standard'] },
    response: { '~standard': GetLicenseManagerReportGeneratorResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSLicenseManagerGetLicenseUsageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.GetLicenseUsage'",
    })['~standard'],
  },
  json: { '~standard': GetLicenseUsageRequestSchema['~standard'] },
  response: { '~standard': GetLicenseUsageResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerGetServiceSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.GetServiceSettings'",
    })['~standard'],
  },
  json: { '~standard': GetServiceSettingsRequestSchema['~standard'] },
  response: { '~standard': GetServiceSettingsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.ListAssociationsForLicenseConfiguration'",
      })['~standard'],
    },
    json: { '~standard': ListAssociationsForLicenseConfigurationRequestSchema['~standard'] },
    response: { '~standard': ListAssociationsForLicenseConfigurationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLicenseManagerListDistributedGrantsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ListDistributedGrants'",
    })['~standard'],
  },
  json: { '~standard': ListDistributedGrantsRequestSchema['~standard'] },
  response: { '~standard': ListDistributedGrantsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.ListFailuresForLicenseConfigurationOperations'",
      })['~standard'],
    },
    json: { '~standard': ListFailuresForLicenseConfigurationOperationsRequestSchema['~standard'] },
    response: {
      '~standard': ListFailuresForLicenseConfigurationOperationsResponseSchema['~standard'],
    },
  })

export const postXAmzTargetAWSLicenseManagerListLicenseConfigurationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ListLicenseConfigurations'",
    })['~standard'],
  },
  json: { '~standard': ListLicenseConfigurationsRequestSchema['~standard'] },
  response: { '~standard': ListLicenseConfigurationsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerListLicenseConversionTasksHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ListLicenseConversionTasks'",
    })['~standard'],
  },
  json: { '~standard': ListLicenseConversionTasksRequestSchema['~standard'] },
  response: { '~standard': ListLicenseConversionTasksResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.ListLicenseManagerReportGenerators'",
      })['~standard'],
    },
    json: { '~standard': ListLicenseManagerReportGeneratorsRequestSchema['~standard'] },
    response: { '~standard': ListLicenseManagerReportGeneratorsResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.ListLicenseSpecificationsForResource'",
      })['~standard'],
    },
    json: { '~standard': ListLicenseSpecificationsForResourceRequestSchema['~standard'] },
    response: { '~standard': ListLicenseSpecificationsForResourceResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLicenseManagerListLicenseVersionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ListLicenseVersions'",
    })['~standard'],
  },
  json: { '~standard': ListLicenseVersionsRequestSchema['~standard'] },
  response: { '~standard': ListLicenseVersionsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerListLicensesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ListLicenses'",
    })['~standard'],
  },
  json: { '~standard': ListLicensesRequestSchema['~standard'] },
  response: { '~standard': ListLicensesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerListReceivedGrantsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ListReceivedGrants'",
    })['~standard'],
  },
  json: { '~standard': ListReceivedGrantsRequestSchema['~standard'] },
  response: { '~standard': ListReceivedGrantsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.ListReceivedGrantsForOrganization'",
      })['~standard'],
    },
    json: { '~standard': ListReceivedGrantsForOrganizationRequestSchema['~standard'] },
    response: { '~standard': ListReceivedGrantsForOrganizationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLicenseManagerListReceivedLicensesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ListReceivedLicenses'",
    })['~standard'],
  },
  json: { '~standard': ListReceivedLicensesRequestSchema['~standard'] },
  response: { '~standard': ListReceivedLicensesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.ListReceivedLicensesForOrganization'",
      })['~standard'],
    },
    json: { '~standard': ListReceivedLicensesForOrganizationRequestSchema['~standard'] },
    response: { '~standard': ListReceivedLicensesForOrganizationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLicenseManagerListResourceInventoryHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ListResourceInventory'",
    })['~standard'],
  },
  json: { '~standard': ListResourceInventoryRequestSchema['~standard'] },
  response: { '~standard': ListResourceInventoryResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerListTokensHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ListTokens'",
    })['~standard'],
  },
  json: { '~standard': ListTokensRequestSchema['~standard'] },
  response: { '~standard': ListTokensResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.ListUsageForLicenseConfiguration'",
      })['~standard'],
    },
    json: { '~standard': ListUsageForLicenseConfigurationRequestSchema['~standard'] },
    response: { '~standard': ListUsageForLicenseConfigurationResponseSchema['~standard'] },
  },
)

export const postXAmzTargetAWSLicenseManagerRejectGrantHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.RejectGrant'",
    })['~standard'],
  },
  json: { '~standard': RejectGrantRequestSchema['~standard'] },
  response: { '~standard': RejectGrantResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerUpdateLicenseConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.UpdateLicenseConfiguration'",
    })['~standard'],
  },
  json: { '~standard': UpdateLicenseConfigurationRequestSchema['~standard'] },
  response: { '~standard': UpdateLicenseConfigurationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.UpdateLicenseManagerReportGenerator'",
      })['~standard'],
    },
    json: { '~standard': UpdateLicenseManagerReportGeneratorRequestSchema['~standard'] },
    response: { '~standard': UpdateLicenseManagerReportGeneratorResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSLicenseManager.UpdateLicenseSpecificationsForResource'",
      })['~standard'],
    },
    json: { '~standard': UpdateLicenseSpecificationsForResourceRequestSchema['~standard'] },
    response: { '~standard': UpdateLicenseSpecificationsForResourceResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSLicenseManagerUpdateServiceSettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.UpdateServiceSettings'",
    })['~standard'],
  },
  json: { '~standard': UpdateServiceSettingsRequestSchema['~standard'] },
  response: { '~standard': UpdateServiceSettingsResponseSchema['~standard'] },
})
