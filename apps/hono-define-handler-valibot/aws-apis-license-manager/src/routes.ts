import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws(-(cn|us-gov|iso-b|iso-c|iso-d))?:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
  ),
  v.maxCodePoints(2048),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const GrantStatusSchema = v.picklist([
  'PENDING_WORKFLOW',
  'PENDING_ACCEPT',
  'REJECTED',
  'ACTIVE',
  'FAILED_WORKFLOW',
  'DELETED',
  'PENDING_DELETE',
  'DISABLED',
  'WORKFLOW_COMPLETED',
])

export type GrantStatus = v.InferOutput<typeof GrantStatusSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const AcceptGrantResponseSchema = v.partial(
  v.object({
    GrantArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('Grant ARN.'))]),
    Status: v.intersect([GrantStatusSchema, v.pipe(v.any(), v.description('Grant status.'))]),
    Version: v.intersect([StringSchema, v.pipe(v.any(), v.description('Grant version.'))]),
  }),
)

export type AcceptGrantResponse = v.InferOutput<typeof AcceptGrantResponseSchema>

export const AcceptGrantRequestSchema = v.object({
  GrantArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the grant.')),
  ]),
})

export type AcceptGrantRequest = v.InferOutput<typeof AcceptGrantRequestSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InvalidParameterValueExceptionSchema = v.any()

export type InvalidParameterValueException = v.InferOutput<
  typeof InvalidParameterValueExceptionSchema
>

export const AuthorizationExceptionSchema = v.any()

export type AuthorizationException = v.InferOutput<typeof AuthorizationExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const RateLimitExceededExceptionSchema = v.any()

export type RateLimitExceededException = v.InferOutput<typeof RateLimitExceededExceptionSchema>

export const ResourceLimitExceededExceptionSchema = v.any()

export type ResourceLimitExceededException = v.InferOutput<
  typeof ResourceLimitExceededExceptionSchema
>

export const ServerInternalExceptionSchema = v.any()

export type ServerInternalException = v.InferOutput<typeof ServerInternalExceptionSchema>

export const CheckInLicenseResponseSchema = v.partial(v.object({}))

export type CheckInLicenseResponse = v.InferOutput<typeof CheckInLicenseResponseSchema>

export const CheckInLicenseRequestSchema = v.object({
  LicenseConsumptionToken: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('License consumption token.')),
  ]),
  Beneficiary: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('License beneficiary.'))]),
  ),
})

export type CheckInLicenseRequest = v.InferOutput<typeof CheckInLicenseRequestSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const EntitlementDataUnitSchema = v.picklist([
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
])

export type EntitlementDataUnit = v.InferOutput<typeof EntitlementDataUnitSchema>

export const EntitlementDataSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Entitlement data name.'))]),
    Value: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Entitlement data value.'))]),
    ),
    Unit: v.intersect([
      EntitlementDataUnitSchema,
      v.pipe(v.any(), v.description('Entitlement data unit.')),
    ]),
  }),
  v.description('Data associated with an entitlement resource.'),
)

export type EntitlementData = v.InferOutput<typeof EntitlementDataSchema>

export const EntitlementDataListSchema = v.array(EntitlementDataSchema)

export type EntitlementDataList = v.InferOutput<typeof EntitlementDataListSchema>

export const SignedTokenSchema = v.pipe(v.string(), v.minCodePoints(4096))

export type SignedToken = v.InferOutput<typeof SignedTokenSchema>

export const ISO8601DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[0-1]|0[1-9]|[1-2][0-9])T(2[0-3]|[0-1][0-9]):([0-5][0-9]):([0-5][0-9])(\.[0-9]+)?(Z|[+-](?:2[ 0-3]|[0-1][0-9]):[0-5][0-9])+$/,
  ),
  v.maxCodePoints(50),
)

export type ISO8601DateTime = v.InferOutput<typeof ISO8601DateTimeSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('The key name.'))]),
      Value: v.intersect([StringSchema, v.pipe(v.any(), v.description('The value.'))]),
    }),
  ),
  v.description('Describes key/value pairs.'),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const MetadataListSchema = v.array(MetadataSchema)

export type MetadataList = v.InferOutput<typeof MetadataListSchema>

export const CheckoutBorrowLicenseResponseSchema = v.partial(
  v.object({
    LicenseArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license.')),
    ]),
    LicenseConsumptionToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('License consumption token.')),
    ]),
    EntitlementsAllowed: v.intersect([
      EntitlementDataListSchema,
      v.pipe(v.any(), v.description('Allowed license entitlements.')),
    ]),
    NodeId: v.intersect([StringSchema, v.pipe(v.any(), v.description('Node ID.'))]),
    SignedToken: v.intersect([SignedTokenSchema, v.pipe(v.any(), v.description('Signed token.'))]),
    IssuedAt: v.intersect([
      ISO8601DateTimeSchema,
      v.pipe(v.any(), v.description('Date and time at which the license checkout is issued.')),
    ]),
    Expiration: v.intersect([
      ISO8601DateTimeSchema,
      v.pipe(v.any(), v.description('Date and time at which the license checkout expires.')),
    ]),
    CheckoutMetadata: v.intersect([
      MetadataListSchema,
      v.pipe(v.any(), v.description('Information about constraints.')),
    ]),
  }),
)

export type CheckoutBorrowLicenseResponse = v.InferOutput<
  typeof CheckoutBorrowLicenseResponseSchema
>

export const DigitalSignatureMethodSchema = v.literal('JWT_PS384')

export type DigitalSignatureMethod = v.InferOutput<typeof DigitalSignatureMethodSchema>

export const ClientTokenSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(2048))

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const CheckoutBorrowLicenseRequestSchema = v.object({
  LicenseArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'Amazon Resource Name (ARN) of the license. The license must use the borrow consumption configuration.',
      ),
    ),
  ]),
  Entitlements: v.intersect([
    EntitlementDataListSchema,
    v.pipe(v.any(), v.description('License entitlements. Partial checkouts are not supported.')),
  ]),
  DigitalSignatureMethod: v.intersect([
    DigitalSignatureMethodSchema,
    v.pipe(
      v.any(),
      v.description(
        'Digital signature method. The possible value is JSON Web Signature (JWS) algorithm PS384. For more information, see <a href="https://tools.ietf.org/html/rfc7518#section-3.5">RFC 7518 Digital Signature with RSASSA-PSS</a>.',
      ),
    ),
  ]),
  NodeId: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('Node ID.'))])),
  CheckoutMetadata: v.optional(
    v.intersect([
      MetadataListSchema,
      v.pipe(v.any(), v.description('Information about constraints.')),
    ]),
  ),
  ClientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
})

export type CheckoutBorrowLicenseRequest = v.InferOutput<typeof CheckoutBorrowLicenseRequestSchema>

export const NoEntitlementsAllowedExceptionSchema = v.any()

export type NoEntitlementsAllowedException = v.InferOutput<
  typeof NoEntitlementsAllowedExceptionSchema
>

export const EntitlementNotAllowedExceptionSchema = v.any()

export type EntitlementNotAllowedException = v.InferOutput<
  typeof EntitlementNotAllowedExceptionSchema
>

export const UnsupportedDigitalSignatureMethodExceptionSchema = v.any()

export type UnsupportedDigitalSignatureMethodException = v.InferOutput<
  typeof UnsupportedDigitalSignatureMethodExceptionSchema
>

export const RedirectExceptionSchema = v.any()

export type RedirectException = v.InferOutput<typeof RedirectExceptionSchema>

export const CheckoutTypeSchema = v.picklist(['PROVISIONAL', 'PERPETUAL'])

export type CheckoutType = v.InferOutput<typeof CheckoutTypeSchema>

export const CheckoutLicenseResponseSchema = v.partial(
  v.object({
    CheckoutType: v.intersect([
      CheckoutTypeSchema,
      v.pipe(v.any(), v.description('Checkout type.')),
    ]),
    LicenseConsumptionToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('License consumption token.')),
    ]),
    EntitlementsAllowed: v.intersect([
      EntitlementDataListSchema,
      v.pipe(v.any(), v.description('Allowed license entitlements.')),
    ]),
    SignedToken: v.intersect([SignedTokenSchema, v.pipe(v.any(), v.description('Signed token.'))]),
    NodeId: v.intersect([StringSchema, v.pipe(v.any(), v.description('Node ID.'))]),
    IssuedAt: v.intersect([
      ISO8601DateTimeSchema,
      v.pipe(v.any(), v.description('Date and time at which the license checkout is issued.')),
    ]),
    Expiration: v.intersect([
      ISO8601DateTimeSchema,
      v.pipe(v.any(), v.description('Date and time at which the license checkout expires.')),
    ]),
    LicenseArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the checkout license.')),
    ]),
  }),
)

export type CheckoutLicenseResponse = v.InferOutput<typeof CheckoutLicenseResponseSchema>

export const CheckoutLicenseRequestSchema = v.object({
  ProductSKU: v.intersect([StringSchema, v.pipe(v.any(), v.description('Product SKU.'))]),
  CheckoutType: v.intersect([CheckoutTypeSchema, v.pipe(v.any(), v.description('Checkout type.'))]),
  KeyFingerprint: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Key fingerprint identifying the license.')),
  ]),
  Entitlements: v.intersect([
    EntitlementDataListSchema,
    v.pipe(v.any(), v.description('License entitlements.')),
  ]),
  ClientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
  Beneficiary: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('License beneficiary.'))]),
  ),
  NodeId: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('Node ID.'))])),
})

export type CheckoutLicenseRequest = v.InferOutput<typeof CheckoutLicenseRequestSchema>

export const CreateGrantResponseSchema = v.partial(
  v.object({
    GrantArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('Grant ARN.'))]),
    Status: v.intersect([GrantStatusSchema, v.pipe(v.any(), v.description('Grant status.'))]),
    Version: v.intersect([StringSchema, v.pipe(v.any(), v.description('Grant version.'))]),
  }),
)

export type CreateGrantResponse = v.InferOutput<typeof CreateGrantResponseSchema>

export const PrincipalArnListSchema = v.pipe(v.array(ArnSchema), v.length(1))

export type PrincipalArnList = v.InferOutput<typeof PrincipalArnListSchema>

export const AllowedOperationSchema = v.picklist([
  'CreateGrant',
  'CheckoutLicense',
  'CheckoutBorrowLicense',
  'CheckInLicense',
  'ExtendConsumptionLicense',
  'ListPurchasedLicenses',
  'CreateToken',
])

export type AllowedOperation = v.InferOutput<typeof AllowedOperationSchema>

export const AllowedOperationListSchema = v.pipe(
  v.array(AllowedOperationSchema),
  v.minLength(1),
  v.maxLength(7),
)

export type AllowedOperationList = v.InferOutput<typeof AllowedOperationListSchema>

export const CreateGrantRequestSchema = v.object({
  ClientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
  GrantName: v.intersect([StringSchema, v.pipe(v.any(), v.description('Grant name.'))]),
  LicenseArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license.')),
  ]),
  Principals: v.intersect([
    PrincipalArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The grant principals. You can specify one of the following as an Amazon Resource Name (ARN):</p> <ul> <li> <p>An Amazon Web Services account, which includes only the account specified.</p> </li> </ul> <ul> <li> <p>An organizational unit (OU), which includes all accounts in the OU.</p> </li> </ul> <ul> <li> <p>An organization, which will include all accounts across your organization.</p> </li> </ul>',
      ),
    ),
  ]),
  HomeRegion: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Home Region of the grant.')),
  ]),
  AllowedOperations: v.intersect([
    AllowedOperationListSchema,
    v.pipe(v.any(), v.description('Allowed operations for the grant.')),
  ]),
})

export type CreateGrantRequest = v.InferOutput<typeof CreateGrantRequestSchema>

export const CreateGrantVersionResponseSchema = v.partial(
  v.object({
    GrantArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('Grant ARN.'))]),
    Status: v.intersect([GrantStatusSchema, v.pipe(v.any(), v.description('Grant status.'))]),
    Version: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('New version of the grant.')),
    ]),
  }),
)

export type CreateGrantVersionResponse = v.InferOutput<typeof CreateGrantVersionResponseSchema>

export const StatusReasonMessageSchema = v.pipe(
  v.string(),
  v.regex(/[\s\S]+/),
  v.maxCodePoints(400),
)

export type StatusReasonMessage = v.InferOutput<typeof StatusReasonMessageSchema>

export const ActivationOverrideBehaviorSchema = v.picklist([
  'DISTRIBUTED_GRANTS_ONLY',
  'ALL_GRANTS_PERMITTED_BY_ISSUER',
])

export type ActivationOverrideBehavior = v.InferOutput<typeof ActivationOverrideBehaviorSchema>

export const OptionsSchema = v.pipe(
  v.partial(
    v.object({
      ActivationOverrideBehavior: v.intersect([
        ActivationOverrideBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An activation option for your grant that determines the behavior of activating a grant. Activation options can only be used with granted licenses sourced from the Amazon Web Services Marketplace. Additionally, the operation must specify the value of <code>ACTIVE</code> for the <code>Status</code> parameter.</p> <ul> <li> <p>As a license administrator, you can optionally specify an <code>ActivationOverrideBehavior</code> when activating a grant.</p> </li> <li> <p>As a grantor, you can optionally specify an <code>ActivationOverrideBehavior</code> when you activate a grant for a grantee account in your organization.</p> </li> <li> <p>As a grantee, if the grantor creating the distributed grant doesn’t specify an <code>ActivationOverrideBehavior</code>, you can optionally specify one when you are activating the grant.</p> </li> </ul> <dl> <dt>DISTRIBUTED_GRANTS_ONLY</dt> <dd> <p>Use this value to activate a grant without replacing any member account’s active grants for the same product.</p> </dd> <dt>ALL_GRANTS_PERMITTED_BY_ISSUER</dt> <dd> <p>Use this value to activate a grant and disable other active grants in any member accounts for the same product. This action will also replace their previously activated grants with this activated grant.</p> </dd> </dl>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The options you can specify when you create a new version of a grant, such as activation override behavior. For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager</a> in the <i>License Manager User Guide</i>.',
  ),
)

export type Options = v.InferOutput<typeof OptionsSchema>

export const CreateGrantVersionRequestSchema = v.object({
  ClientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
  GrantArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the grant.')),
  ]),
  GrantName: v.optional(v.intersect([StringSchema, v.pipe(v.any(), v.description('Grant name.'))])),
  AllowedOperations: v.optional(
    v.intersect([
      AllowedOperationListSchema,
      v.pipe(v.any(), v.description('Allowed operations for the grant.')),
    ]),
  ),
  Status: v.optional(
    v.intersect([GrantStatusSchema, v.pipe(v.any(), v.description('Grant status.'))]),
  ),
  StatusReason: v.optional(
    v.intersect([
      StatusReasonMessageSchema,
      v.pipe(v.any(), v.description('Grant status reason.')),
    ]),
  ),
  SourceVersion: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Current version of the grant.'))]),
  ),
  Options: v.optional(
    v.intersect([
      OptionsSchema,
      v.pipe(v.any(), v.description('The options specified for the grant.')),
    ]),
  ),
})

export type CreateGrantVersionRequest = v.InferOutput<typeof CreateGrantVersionRequestSchema>

export const LicenseStatusSchema = v.picklist([
  'AVAILABLE',
  'PENDING_AVAILABLE',
  'DEACTIVATED',
  'SUSPENDED',
  'EXPIRED',
  'PENDING_DELETE',
  'DELETED',
])

export type LicenseStatus = v.InferOutput<typeof LicenseStatusSchema>

export const CreateLicenseResponseSchema = v.partial(
  v.object({
    LicenseArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license.')),
    ]),
    Status: v.intersect([LicenseStatusSchema, v.pipe(v.any(), v.description('License status.'))]),
    Version: v.intersect([StringSchema, v.pipe(v.any(), v.description('License version.'))]),
  }),
)

export type CreateLicenseResponse = v.InferOutput<typeof CreateLicenseResponseSchema>

export const IssuerSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Issuer name.'))]),
    SignKey: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Asymmetric KMS key from Key Management Service. The KMS key must have a key usage of sign and verify, and support the RSASSA-PSS SHA-256 signing algorithm.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Details about the issuer of a license.'),
)

export type Issuer = v.InferOutput<typeof IssuerSchema>

export const DatetimeRangeSchema = v.pipe(
  v.object({
    Begin: v.intersect([
      ISO8601DateTimeSchema,
      v.pipe(v.any(), v.description('Start of the time range.')),
    ]),
    End: v.optional(
      v.intersect([
        ISO8601DateTimeSchema,
        v.pipe(v.any(), v.description('End of the time range.')),
      ]),
    ),
  }),
  v.description('Describes a time range, in ISO8601-UTC format.'),
)

export type DatetimeRange = v.InferOutput<typeof DatetimeRangeSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const BoxBooleanSchema = v.boolean()

export type BoxBoolean = v.InferOutput<typeof BoxBooleanSchema>

export const EntitlementUnitSchema = v.picklist([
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
])

export type EntitlementUnit = v.InferOutput<typeof EntitlementUnitSchema>

export const EntitlementSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Entitlement name.'))]),
    Value: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Entitlement resource. Use only if the unit is None.')),
      ]),
    ),
    MaxCount: v.optional(
      v.intersect([
        LongSchema,
        v.pipe(v.any(), v.description('Maximum entitlement count. Use if the unit is not None.')),
      ]),
    ),
    Overage: v.optional(
      v.intersect([
        BoxBooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether overages are allowed.')),
      ]),
    ),
    Unit: v.intersect([EntitlementUnitSchema, v.pipe(v.any(), v.description('Entitlement unit.'))]),
    AllowCheckIn: v.optional(
      v.intersect([
        BoxBooleanSchema,
        v.pipe(v.any(), v.description('Indicates whether check-ins are allowed.')),
      ]),
    ),
  }),
  v.description('Describes a resource entitled for use with a license.'),
)

export type Entitlement = v.InferOutput<typeof EntitlementSchema>

export const EntitlementListSchema = v.array(EntitlementSchema)

export type EntitlementList = v.InferOutput<typeof EntitlementListSchema>

export const RenewTypeSchema = v.picklist(['None', 'Weekly', 'Monthly'])

export type RenewType = v.InferOutput<typeof RenewTypeSchema>

export const BoxIntegerSchema = v.pipe(v.number(), v.integer())

export type BoxInteger = v.InferOutput<typeof BoxIntegerSchema>

export const ProvisionalConfigurationSchema = v.pipe(
  v.object({
    MaxTimeToLiveInMinutes: v.intersect([
      BoxIntegerSchema,
      v.pipe(v.any(), v.description('Maximum time for the provisional configuration, in minutes.')),
    ]),
  }),
  v.description('Details about a provisional configuration.'),
)

export type ProvisionalConfiguration = v.InferOutput<typeof ProvisionalConfigurationSchema>

export const BorrowConfigurationSchema = v.pipe(
  v.object({
    AllowEarlyCheckIn: v.intersect([
      BoxBooleanSchema,
      v.pipe(v.any(), v.description('Indicates whether early check-ins are allowed.')),
    ]),
    MaxTimeToLiveInMinutes: v.intersect([
      BoxIntegerSchema,
      v.pipe(v.any(), v.description('Maximum time for the borrow configuration, in minutes.')),
    ]),
  }),
  v.description('Details about a borrow configuration.'),
)

export type BorrowConfiguration = v.InferOutput<typeof BorrowConfigurationSchema>

export const ConsumptionConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      RenewType: v.intersect([
        RenewTypeSchema,
        v.pipe(v.any(), v.description('Renewal frequency.')),
      ]),
      ProvisionalConfiguration: v.intersect([
        ProvisionalConfigurationSchema,
        v.pipe(v.any(), v.description('Details about a provisional configuration.')),
      ]),
      BorrowConfiguration: v.intersect([
        BorrowConfigurationSchema,
        v.pipe(v.any(), v.description('Details about a borrow configuration.')),
      ]),
    }),
  ),
  v.description('Details about a consumption configuration.'),
)

export type ConsumptionConfiguration = v.InferOutput<typeof ConsumptionConfigurationSchema>

export const CreateLicenseRequestSchema = v.object({
  LicenseName: v.intersect([StringSchema, v.pipe(v.any(), v.description('License name.'))]),
  ProductName: v.intersect([StringSchema, v.pipe(v.any(), v.description('Product name.'))]),
  ProductSKU: v.intersect([StringSchema, v.pipe(v.any(), v.description('Product SKU.'))]),
  Issuer: v.intersect([IssuerSchema, v.pipe(v.any(), v.description('License issuer.'))]),
  HomeRegion: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Home Region for the license.')),
  ]),
  Validity: v.intersect([
    DatetimeRangeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Date and time range during which the license is valid, in ISO8601-UTC format.',
      ),
    ),
  ]),
  Entitlements: v.intersect([
    EntitlementListSchema,
    v.pipe(v.any(), v.description('License entitlements.')),
  ]),
  Beneficiary: v.intersect([StringSchema, v.pipe(v.any(), v.description('License beneficiary.'))]),
  ConsumptionConfiguration: v.intersect([
    ConsumptionConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Configuration for consumption of the license. Choose a provisional configuration for workloads running with continuous connectivity. Choose a borrow configuration for workloads with offline usage.',
      ),
    ),
  ]),
  LicenseMetadata: v.optional(
    v.intersect([
      MetadataListSchema,
      v.pipe(v.any(), v.description('Information about the license.')),
    ]),
  ),
  ClientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
})

export type CreateLicenseRequest = v.InferOutput<typeof CreateLicenseRequestSchema>

export const CreateLicenseConfigurationResponseSchema = v.partial(
  v.object({
    LicenseConfigurationArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license configuration.')),
    ]),
  }),
)

export type CreateLicenseConfigurationResponse = v.InferOutput<
  typeof CreateLicenseConfigurationResponseSchema
>

export const LicenseCountingTypeSchema = v.picklist(['vCPU', 'Instance', 'Core', 'Socket'])

export type LicenseCountingType = v.InferOutput<typeof LicenseCountingTypeSchema>

export const BoxLongSchema = v.pipe(v.number(), v.integer())

export type BoxLong = v.InferOutput<typeof BoxLongSchema>

export const StringListSchema = v.array(StringSchema)

export type StringList = v.InferOutput<typeof StringListSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([StringSchema, v.pipe(v.any(), v.description('Tag key.'))]),
      Value: v.intersect([StringSchema, v.pipe(v.any(), v.description('Tag value.'))]),
    }),
  ),
  v.description('Details about a tag for a license configuration.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ProductInformationFilterSchema = v.pipe(
  v.object({
    ProductInformationFilterName: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Filter name.')),
    ]),
    ProductInformationFilterValue: v.optional(
      v.intersect([StringListSchema, v.pipe(v.any(), v.description('Filter value.'))]),
    ),
    ProductInformationFilterComparator: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Logical operator.')),
    ]),
  }),
  v.description('Describes product information filters.'),
)

export type ProductInformationFilter = v.InferOutput<typeof ProductInformationFilterSchema>

export const ProductInformationFilterListSchema = v.array(ProductInformationFilterSchema)

export type ProductInformationFilterList = v.InferOutput<typeof ProductInformationFilterListSchema>

export const ProductInformationSchema = v.pipe(
  v.object({
    ResourceType: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Resource type. The possible values are <code>SSM_MANAGED</code> | <code>RDS</code>.',
        ),
      ),
    ]),
    ProductInformationFilterList: v.intersect([
      ProductInformationFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A Product information filter consists of a <code>ProductInformationFilterComparator</code> which is a logical operator, a <code>ProductInformationFilterName</code> which specifies the type of filter being declared, and a <code>ProductInformationFilterValue</code> that specifies the value to filter on. </p> <p>Accepted values for <code>ProductInformationFilterName</code> are listed here along with descriptions and valid options for <code>ProductInformationFilterComparator</code>. </p> <p>The following filters and are supported when the resource type is <code>SSM_MANAGED</code>:</p> <ul> <li> <p> <code>Application Name</code> - The name of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Application Publisher</code> - The publisher of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Application Version</code> - The version of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Platform Name</code> - The name of the platform. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Platform Type</code> - The platform type. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Tag:key</code> - The key of a tag attached to an Amazon Web Services resource you wish to exclude from automated discovery. Logical operator is <code>NOT_EQUALS</code>. The key for your tag must be appended to <code>Tag:</code> following the example: <code>Tag:name-of-your-key</code>. <code>ProductInformationFilterValue</code> is optional if you are not using values for the key. </p> </li> <li> <p> <code>AccountId</code> - The 12-digit ID of an Amazon Web Services account you wish to exclude from automated discovery. Logical operator is <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>License Included</code> - The type of license included. Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>. Possible values are: <code>sql-server-enterprise</code> | <code>sql-server-standard</code> | <code>sql-server-web</code> | <code>windows-server-datacenter</code>.</p> </li> </ul> <p>The following filters and logical operators are supported when the resource type is <code>RDS</code>:</p> <ul> <li> <p> <code>Engine Edition</code> - The edition of the database engine. Logical operator is <code>EQUALS</code>. Possible values are: <code>oracle-ee</code> | <code>oracle-se</code> | <code>oracle-se1</code> | <code>oracle-se2</code>.</p> </li> <li> <p> <code>License Pack</code> - The license pack. Logical operator is <code>EQUALS</code>. Possible values are: <code>data guard</code> | <code>diagnostic pack sqlt</code> | <code>tuning pack sqlt</code> | <code>ols</code> | <code>olap</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description('Describes product information for a license configuration.'),
)

export type ProductInformation = v.InferOutput<typeof ProductInformationSchema>

export const ProductInformationListSchema = v.array(ProductInformationSchema)

export type ProductInformationList = v.InferOutput<typeof ProductInformationListSchema>

export const CreateLicenseConfigurationRequestSchema = v.object({
  Name: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Name of the license configuration.')),
  ]),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Description of the license configuration.')),
    ]),
  ),
  LicenseCountingType: v.intersect([
    LicenseCountingTypeSchema,
    v.pipe(v.any(), v.description('Dimension used to track the license inventory.')),
  ]),
  LicenseCount: v.optional(
    v.intersect([
      BoxLongSchema,
      v.pipe(v.any(), v.description('Number of licenses managed by the license configuration.')),
    ]),
  ),
  LicenseCountHardLimit: v.optional(
    v.intersect([
      BoxBooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether hard or soft license enforcement is used. Exceeding a hard limit blocks the launch of new instances.',
        ),
      ),
    ]),
  ),
  LicenseRules: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>License rules. The syntax is #name=value (for example, #allowedTenancy=EC2-DedicatedHost). The available rules vary by dimension, as follows.</p> <ul> <li> <p> <code>Cores</code> dimension: <code>allowedTenancy</code> | <code>licenseAffinityToHost</code> | <code>maximumCores</code> | <code>minimumCores</code> </p> </li> <li> <p> <code>Instances</code> dimension: <code>allowedTenancy</code> | <code>maximumCores</code> | <code>minimumCores</code> | <code>maximumSockets</code> | <code>minimumSockets</code> | <code>maximumVcpus</code> | <code>minimumVcpus</code> </p> </li> <li> <p> <code>Sockets</code> dimension: <code>allowedTenancy</code> | <code>licenseAffinityToHost</code> | <code>maximumSockets</code> | <code>minimumSockets</code> </p> </li> <li> <p> <code>vCPUs</code> dimension: <code>allowedTenancy</code> | <code>honorVcpuOptimization</code> | <code>maximumVcpus</code> | <code>minimumVcpus</code> </p> </li> </ul> <p>The unit for <code>licenseAffinityToHost</code> is days and the range is 1 to 180. The possible values for <code>allowedTenancy</code> are <code>EC2-Default</code>, <code>EC2-DedicatedHost</code>, and <code>EC2-DedicatedInstance</code>. The possible values for <code>honorVcpuOptimization</code> are <code>True</code> and <code>False</code>.</p>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Tags to add to the license configuration.')),
    ]),
  ),
  DisassociateWhenNotFound: v.optional(
    v.intersect([
      BoxBooleanSchema,
      v.pipe(
        v.any(),
        v.description('When true, disassociates a resource when software is uninstalled.'),
      ),
    ]),
  ),
  ProductInformationList: v.optional(
    v.intersect([
      ProductInformationListSchema,
      v.pipe(v.any(), v.description('Product information.')),
    ]),
  ),
})

export type CreateLicenseConfigurationRequest = v.InferOutput<
  typeof CreateLicenseConfigurationRequestSchema
>

export const LicenseConversionTaskIdSchema = v.pipe(
  v.string(),
  v.regex(/^lct-[a-zA-Z0-9]*/),
  v.maxCodePoints(50),
)

export type LicenseConversionTaskId = v.InferOutput<typeof LicenseConversionTaskIdSchema>

export const CreateLicenseConversionTaskForResourceResponseSchema = v.partial(
  v.object({
    LicenseConversionTaskId: v.intersect([
      LicenseConversionTaskIdSchema,
      v.pipe(v.any(), v.description('The ID of the created license type conversion task.')),
    ]),
  }),
)

export type CreateLicenseConversionTaskForResourceResponse = v.InferOutput<
  typeof CreateLicenseConversionTaskForResourceResponseSchema
>

export const UsageOperationSchema = v.pipe(v.string(), v.maxCodePoints(50))

export type UsageOperation = v.InferOutput<typeof UsageOperationSchema>

export const LicenseConversionContextSchema = v.pipe(
  v.partial(
    v.object({
      UsageOperation: v.intersect([
        UsageOperationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Usage operation value that corresponds to the license type you are converting your resource from. For more information about which platforms correspond to which usage operation values see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-info-fields.html#billing-info">Sample data: usage operation by platform </a> ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a license type conversion task.'),
)

export type LicenseConversionContext = v.InferOutput<typeof LicenseConversionContextSchema>

export const CreateLicenseConversionTaskForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'Amazon Resource Name (ARN) of the resource you are converting the license type for.',
      ),
    ),
  ]),
  SourceLicenseContext: v.intersect([
    LicenseConversionContextSchema,
    v.pipe(
      v.any(),
      v.description(
        'Information that identifies the license type you are converting from. For the structure of the source license, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/conversion-procedures.html#conversion-cli">Convert a license type using the CLI </a> in the <i>License Manager User Guide</i>.',
      ),
    ),
  ]),
  DestinationLicenseContext: v.intersect([
    LicenseConversionContextSchema,
    v.pipe(
      v.any(),
      v.description(
        'Information that identifies the license type you are converting to. For the structure of the destination license, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/conversion-procedures.html#conversion-cli">Convert a license type using the CLI </a> in the <i>License Manager User Guide</i>.',
      ),
    ),
  ]),
})

export type CreateLicenseConversionTaskForResourceRequest = v.InferOutput<
  typeof CreateLicenseConversionTaskForResourceRequestSchema
>

export const CreateLicenseManagerReportGeneratorResponseSchema = v.partial(
  v.object({
    LicenseManagerReportGeneratorArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the new report generator.')),
    ]),
  }),
)

export type CreateLicenseManagerReportGeneratorResponse = v.InferOutput<
  typeof CreateLicenseManagerReportGeneratorResponseSchema
>

export const ReportGeneratorNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(100),
)

export type ReportGeneratorName = v.InferOutput<typeof ReportGeneratorNameSchema>

export const ReportTypeSchema = v.picklist([
  'LicenseConfigurationSummaryReport',
  'LicenseConfigurationUsageReport',
])

export type ReportType = v.InferOutput<typeof ReportTypeSchema>

export const ReportTypeListSchema = v.array(ReportTypeSchema)

export type ReportTypeList = v.InferOutput<typeof ReportTypeListSchema>

export const ArnListSchema = v.array(ArnSchema)

export type ArnList = v.InferOutput<typeof ArnListSchema>

export const ReportContextSchema = v.pipe(
  v.object({
    licenseConfigurationArns: v.intersect([
      ArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon Resource Name (ARN) of the license configuration that this generator reports on.',
        ),
      ),
    ]),
  }),
  v.description('Details of the license configuration that this generator reports on.'),
)

export type ReportContext = v.InferOutput<typeof ReportContextSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const ReportFrequencyTypeSchema = v.picklist(['DAY', 'WEEK', 'MONTH'])

export type ReportFrequencyType = v.InferOutput<typeof ReportFrequencyTypeSchema>

export const ReportFrequencySchema = v.pipe(
  v.partial(
    v.object({
      value: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Number of times within the frequency period that a report is generated. The only supported value is <code>1</code>.',
          ),
        ),
      ]),
      period: v.intersect([
        ReportFrequencyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time period between each report. The period can be daily, weekly, or monthly.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Details about how frequently reports are generated.'),
)

export type ReportFrequency = v.InferOutput<typeof ReportFrequencySchema>

export const ClientRequestTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36))

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const CreateLicenseManagerReportGeneratorRequestSchema = v.object({
  ReportGeneratorName: v.intersect([
    ReportGeneratorNameSchema,
    v.pipe(v.any(), v.description('Name of the report generator.')),
  ]),
  Type: v.intersect([
    ReportTypeListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Type of reports to generate. The following report types an be generated:</p> <ul> <li> <p>License configuration report - Reports the number and details of consumed licenses for a license configuration.</p> </li> <li> <p>Resource report - Reports the tracked licenses and resource consumption for a license configuration.</p> </li> </ul>',
      ),
    ),
  ]),
  ReportContext: v.intersect([
    ReportContextSchema,
    v.pipe(
      v.any(),
      v.description('Defines the type of license configuration the report generator tracks.'),
    ),
  ]),
  ReportFrequency: v.intersect([
    ReportFrequencySchema,
    v.pipe(
      v.any(),
      v.description(
        'Frequency by which reports are generated. Reports can be generated daily, monthly, or weekly.',
      ),
    ),
  ]),
  ClientToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Description of the report generator.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Tags to add to the report generator.')),
    ]),
  ),
})

export type CreateLicenseManagerReportGeneratorRequest = v.InferOutput<
  typeof CreateLicenseManagerReportGeneratorRequestSchema
>

export const CreateLicenseVersionResponseSchema = v.partial(
  v.object({
    LicenseArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('License ARN.'))]),
    Version: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('New version of the license.')),
    ]),
    Status: v.intersect([LicenseStatusSchema, v.pipe(v.any(), v.description('License status.'))]),
  }),
)

export type CreateLicenseVersionResponse = v.InferOutput<typeof CreateLicenseVersionResponseSchema>

export const CreateLicenseVersionRequestSchema = v.object({
  LicenseArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license.')),
  ]),
  LicenseName: v.intersect([StringSchema, v.pipe(v.any(), v.description('License name.'))]),
  ProductName: v.intersect([StringSchema, v.pipe(v.any(), v.description('Product name.'))]),
  Issuer: v.intersect([IssuerSchema, v.pipe(v.any(), v.description('License issuer.'))]),
  HomeRegion: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Home Region of the license.')),
  ]),
  Validity: v.intersect([
    DatetimeRangeSchema,
    v.pipe(
      v.any(),
      v.description(
        'Date and time range during which the license is valid, in ISO8601-UTC format.',
      ),
    ),
  ]),
  LicenseMetadata: v.optional(
    v.intersect([
      MetadataListSchema,
      v.pipe(v.any(), v.description('Information about the license.')),
    ]),
  ),
  Entitlements: v.intersect([
    EntitlementListSchema,
    v.pipe(v.any(), v.description('License entitlements.')),
  ]),
  ConsumptionConfiguration: v.intersect([
    ConsumptionConfigurationSchema,
    v.pipe(
      v.any(),
      v.description(
        'Configuration for consumption of the license. Choose a provisional configuration for workloads running with continuous connectivity. Choose a borrow configuration for workloads with offline usage.',
      ),
    ),
  ]),
  Status: v.intersect([LicenseStatusSchema, v.pipe(v.any(), v.description('License status.'))]),
  ClientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
  SourceVersion: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Current version of the license.'))]),
  ),
})

export type CreateLicenseVersionRequest = v.InferOutput<typeof CreateLicenseVersionRequestSchema>

export const TokenTypeSchema = v.literal('REFRESH_TOKEN')

export type TokenType = v.InferOutput<typeof TokenTypeSchema>

export const TokenStringSchema = v.pipe(v.string(), v.regex(/\S+/), v.maxCodePoints(4096))

export type TokenString = v.InferOutput<typeof TokenStringSchema>

export const CreateTokenResponseSchema = v.partial(
  v.object({
    TokenId: v.intersect([StringSchema, v.pipe(v.any(), v.description('Token ID.'))]),
    TokenType: v.intersect([TokenTypeSchema, v.pipe(v.any(), v.description('Token type.'))]),
    Token: v.intersect([
      TokenStringSchema,
      v.pipe(v.any(), v.description('Refresh token, encoded as a JWT token.')),
    ]),
  }),
)

export type CreateTokenResponse = v.InferOutput<typeof CreateTokenResponseSchema>

export const MaxSize3StringListSchema = v.pipe(v.array(StringSchema), v.maxLength(3))

export type MaxSize3StringList = v.InferOutput<typeof MaxSize3StringListSchema>

export const CreateTokenRequestSchema = v.object({
  LicenseArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'Amazon Resource Name (ARN) of the license. The ARN is mapped to the aud claim of the JWT token.',
      ),
    ),
  ]),
  RoleArns: v.optional(
    v.intersect([
      ArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon Resource Name (ARN) of the IAM roles to embed in the token. License Manager does not check whether the roles are in use.',
        ),
      ),
    ]),
  ),
  ExpirationInDays: v.optional(
    v.intersect([
      IntegerSchema,
      v.pipe(
        v.any(),
        v.description(
          'Token expiration, in days, counted from token creation. The default is 365 days.',
        ),
      ),
    ]),
  ),
  TokenProperties: v.optional(
    v.intersect([
      MaxSize3StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Data specified by the caller to be included in the JWT token. The data is mapped to the amr claim of the JWT token.',
        ),
      ),
    ]),
  ),
  ClientToken: v.intersect([
    ClientTokenSchema,
    v.pipe(v.any(), v.description('Idempotency token, valid for 10 minutes.')),
  ]),
})

export type CreateTokenRequest = v.InferOutput<typeof CreateTokenRequestSchema>

export const DeleteGrantResponseSchema = v.partial(
  v.object({
    GrantArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('Grant ARN.'))]),
    Status: v.intersect([GrantStatusSchema, v.pipe(v.any(), v.description('Grant status.'))]),
    Version: v.intersect([StringSchema, v.pipe(v.any(), v.description('Grant version.'))]),
  }),
)

export type DeleteGrantResponse = v.InferOutput<typeof DeleteGrantResponseSchema>

export const DeleteGrantRequestSchema = v.object({
  GrantArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the grant.')),
  ]),
  StatusReason: v.optional(
    v.intersect([
      StatusReasonMessageSchema,
      v.pipe(v.any(), v.description('The Status reason for the delete request.')),
    ]),
  ),
  Version: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Current version of the grant.')),
  ]),
})

export type DeleteGrantRequest = v.InferOutput<typeof DeleteGrantRequestSchema>

export const LicenseDeletionStatusSchema = v.picklist(['PENDING_DELETE', 'DELETED'])

export type LicenseDeletionStatus = v.InferOutput<typeof LicenseDeletionStatusSchema>

export const DeleteLicenseResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      LicenseDeletionStatusSchema,
      v.pipe(v.any(), v.description('License status.')),
    ]),
    DeletionDate: v.intersect([
      ISO8601DateTimeSchema,
      v.pipe(v.any(), v.description('Date when the license is deleted.')),
    ]),
  }),
)

export type DeleteLicenseResponse = v.InferOutput<typeof DeleteLicenseResponseSchema>

export const DeleteLicenseRequestSchema = v.object({
  LicenseArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license.')),
  ]),
  SourceVersion: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Current version of the license.')),
  ]),
})

export type DeleteLicenseRequest = v.InferOutput<typeof DeleteLicenseRequestSchema>

export const DeleteLicenseConfigurationResponseSchema = v.partial(v.object({}))

export type DeleteLicenseConfigurationResponse = v.InferOutput<
  typeof DeleteLicenseConfigurationResponseSchema
>

export const DeleteLicenseConfigurationRequestSchema = v.object({
  LicenseConfigurationArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('ID of the license configuration.')),
  ]),
})

export type DeleteLicenseConfigurationRequest = v.InferOutput<
  typeof DeleteLicenseConfigurationRequestSchema
>

export const DeleteLicenseManagerReportGeneratorResponseSchema = v.partial(v.object({}))

export type DeleteLicenseManagerReportGeneratorResponse = v.InferOutput<
  typeof DeleteLicenseManagerReportGeneratorResponseSchema
>

export const DeleteLicenseManagerReportGeneratorRequestSchema = v.object({
  LicenseManagerReportGeneratorArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('Amazon Resource Name (ARN) of the report generator to be deleted.'),
    ),
  ]),
})

export type DeleteLicenseManagerReportGeneratorRequest = v.InferOutput<
  typeof DeleteLicenseManagerReportGeneratorRequestSchema
>

export const DeleteTokenResponseSchema = v.partial(v.object({}))

export type DeleteTokenResponse = v.InferOutput<typeof DeleteTokenResponseSchema>

export const DeleteTokenRequestSchema = v.object({
  TokenId: v.intersect([StringSchema, v.pipe(v.any(), v.description('Token ID.'))]),
})

export type DeleteTokenRequest = v.InferOutput<typeof DeleteTokenRequestSchema>

export const ExtendLicenseConsumptionResponseSchema = v.partial(
  v.object({
    LicenseConsumptionToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('License consumption token.')),
    ]),
    Expiration: v.intersect([
      ISO8601DateTimeSchema,
      v.pipe(v.any(), v.description('Date and time at which the license consumption expires.')),
    ]),
  }),
)

export type ExtendLicenseConsumptionResponse = v.InferOutput<
  typeof ExtendLicenseConsumptionResponseSchema
>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ExtendLicenseConsumptionRequestSchema = v.object({
  LicenseConsumptionToken: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('License consumption token.')),
  ]),
  DryRun: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'Checks whether you have the required permissions for the action, without actually making the request. Provides an error response if you do not have the required permissions.',
        ),
      ),
    ]),
  ),
})

export type ExtendLicenseConsumptionRequest = v.InferOutput<
  typeof ExtendLicenseConsumptionRequestSchema
>

export const GetAccessTokenResponseSchema = v.partial(
  v.object({
    AccessToken: v.intersect([
      TokenStringSchema,
      v.pipe(v.any(), v.description('Temporary access token.')),
    ]),
  }),
)

export type GetAccessTokenResponse = v.InferOutput<typeof GetAccessTokenResponseSchema>

export const GetAccessTokenRequestSchema = v.object({
  Token: v.intersect([
    TokenStringSchema,
    v.pipe(v.any(), v.description('Refresh token, encoded as a JWT token.')),
  ]),
  TokenProperties: v.optional(
    v.intersect([
      MaxSize3StringListSchema,
      v.pipe(
        v.any(),
        v.description('Token properties to validate against those present in the JWT token.'),
      ),
    ]),
  ),
})

export type GetAccessTokenRequest = v.InferOutput<typeof GetAccessTokenRequestSchema>

export const GrantSchema = v.pipe(
  v.object({
    GrantArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the grant.')),
    ]),
    GrantName: v.intersect([StringSchema, v.pipe(v.any(), v.description('Grant name.'))]),
    ParentArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('Parent ARN.'))]),
    LicenseArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('License ARN.'))]),
    GranteePrincipalArn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The grantee principal ARN.')),
    ]),
    HomeRegion: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Home Region of the grant.')),
    ]),
    GrantStatus: v.intersect([GrantStatusSchema, v.pipe(v.any(), v.description('Grant status.'))]),
    StatusReason: v.optional(
      v.intersect([
        StatusReasonMessageSchema,
        v.pipe(v.any(), v.description('Grant status reason.')),
      ]),
    ),
    Version: v.intersect([StringSchema, v.pipe(v.any(), v.description('Grant version.'))]),
    GrantedOperations: v.intersect([
      AllowedOperationListSchema,
      v.pipe(v.any(), v.description('Granted operations.')),
    ]),
    Options: v.optional(
      v.intersect([
        OptionsSchema,
        v.pipe(v.any(), v.description('The options specified for the grant.')),
      ]),
    ),
  }),
  v.description('Describes a grant.'),
)

export type Grant = v.InferOutput<typeof GrantSchema>

export const GetGrantResponseSchema = v.partial(
  v.object({ Grant: v.intersect([GrantSchema, v.pipe(v.any(), v.description('Grant details.'))]) }),
)

export type GetGrantResponse = v.InferOutput<typeof GetGrantResponseSchema>

export const GetGrantRequestSchema = v.object({
  GrantArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the grant.')),
  ]),
  Version: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('Grant version.'))]),
  ),
})

export type GetGrantRequest = v.InferOutput<typeof GetGrantRequestSchema>

export const IssuerDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Issuer name.'))]),
      SignKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Asymmetric KMS key from Key Management Service. The KMS key must have a key usage of sign and verify, and support the RSASSA-PSS SHA-256 signing algorithm.',
          ),
        ),
      ]),
      KeyFingerprint: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Issuer key fingerprint.')),
      ]),
    }),
  ),
  v.description('Details associated with the issuer of a license.'),
)

export type IssuerDetails = v.InferOutput<typeof IssuerDetailsSchema>

export const LicenseSchema = v.pipe(
  v.partial(
    v.object({
      LicenseArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license.')),
      ]),
      LicenseName: v.intersect([StringSchema, v.pipe(v.any(), v.description('License name.'))]),
      ProductName: v.intersect([StringSchema, v.pipe(v.any(), v.description('Product name.'))]),
      ProductSKU: v.intersect([StringSchema, v.pipe(v.any(), v.description('Product SKU.'))]),
      Issuer: v.intersect([IssuerDetailsSchema, v.pipe(v.any(), v.description('License issuer.'))]),
      HomeRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Home Region of the license.')),
      ]),
      Status: v.intersect([LicenseStatusSchema, v.pipe(v.any(), v.description('License status.'))]),
      Validity: v.intersect([
        DatetimeRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Date and time range during which the license is valid, in ISO8601-UTC format.',
          ),
        ),
      ]),
      Beneficiary: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('License beneficiary.')),
      ]),
      Entitlements: v.intersect([
        EntitlementListSchema,
        v.pipe(v.any(), v.description('License entitlements.')),
      ]),
      ConsumptionConfiguration: v.intersect([
        ConsumptionConfigurationSchema,
        v.pipe(v.any(), v.description('Configuration for consumption of the license.')),
      ]),
      LicenseMetadata: v.intersect([
        MetadataListSchema,
        v.pipe(v.any(), v.description('License metadata.')),
      ]),
      CreateTime: v.intersect([
        ISO8601DateTimeSchema,
        v.pipe(v.any(), v.description('License creation time.')),
      ]),
      Version: v.intersect([StringSchema, v.pipe(v.any(), v.description('License version.'))]),
    }),
  ),
  v.description('Software license that is managed in License Manager.'),
)

export type License = v.InferOutput<typeof LicenseSchema>

export const GetLicenseResponseSchema = v.partial(
  v.object({
    License: v.intersect([LicenseSchema, v.pipe(v.any(), v.description('License details.'))]),
  }),
)

export type GetLicenseResponse = v.InferOutput<typeof GetLicenseResponseSchema>

export const GetLicenseRequestSchema = v.object({
  LicenseArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license.')),
  ]),
  Version: v.optional(
    v.intersect([StringSchema, v.pipe(v.any(), v.description('License version.'))]),
  ),
})

export type GetLicenseRequest = v.InferOutput<typeof GetLicenseRequestSchema>

export const ResourceTypeSchema = v.picklist([
  'EC2_INSTANCE',
  'EC2_HOST',
  'EC2_AMI',
  'RDS',
  'SYSTEMS_MANAGER_MANAGED_INSTANCE',
])

export type ResourceType = v.InferOutput<typeof ResourceTypeSchema>

export const ConsumedLicenseSummarySchema = v.pipe(
  v.partial(
    v.object({
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('Resource type of the resource consuming a license.')),
      ]),
      ConsumedLicenses: v.intersect([
        BoxLongSchema,
        v.pipe(v.any(), v.description('Number of licenses consumed by the resource.')),
      ]),
    }),
  ),
  v.description('Details about license consumption.'),
)

export type ConsumedLicenseSummary = v.InferOutput<typeof ConsumedLicenseSummarySchema>

export const ConsumedLicenseSummaryListSchema = v.array(ConsumedLicenseSummarySchema)

export type ConsumedLicenseSummaryList = v.InferOutput<typeof ConsumedLicenseSummaryListSchema>

export const ManagedResourceSummarySchema = v.pipe(
  v.partial(
    v.object({
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('Type of resource associated with a license.')),
      ]),
      AssociationCount: v.intersect([
        BoxLongSchema,
        v.pipe(v.any(), v.description('Number of resources associated with licenses.')),
      ]),
    }),
  ),
  v.description('Summary information about a managed resource.'),
)

export type ManagedResourceSummary = v.InferOutput<typeof ManagedResourceSummarySchema>

export const ManagedResourceSummaryListSchema = v.array(ManagedResourceSummarySchema)

export type ManagedResourceSummaryList = v.InferOutput<typeof ManagedResourceSummaryListSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const AutomatedDiscoveryInformationSchema = v.pipe(
  v.partial(
    v.object({
      LastRunTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('Time that automated discovery last ran.')),
      ]),
    }),
  ),
  v.description('Describes automated discovery.'),
)

export type AutomatedDiscoveryInformation = v.InferOutput<
  typeof AutomatedDiscoveryInformationSchema
>

export const GetLicenseConfigurationResponseSchema = v.partial(
  v.object({
    LicenseConfigurationId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Unique ID for the license configuration.')),
    ]),
    LicenseConfigurationArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license configuration.')),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Name of the license configuration.')),
    ]),
    Description: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Description of the license configuration.')),
    ]),
    LicenseCountingType: v.intersect([
      LicenseCountingTypeSchema,
      v.pipe(v.any(), v.description('Dimension for which the licenses are counted.')),
    ]),
    LicenseRules: v.intersect([StringListSchema, v.pipe(v.any(), v.description('License rules.'))]),
    LicenseCount: v.intersect([
      BoxLongSchema,
      v.pipe(v.any(), v.description('Number of available licenses.')),
    ]),
    LicenseCountHardLimit: v.intersect([
      BoxBooleanSchema,
      v.pipe(v.any(), v.description('Sets the number of available licenses as a hard limit.')),
    ]),
    ConsumedLicenses: v.intersect([
      BoxLongSchema,
      v.pipe(v.any(), v.description('Number of licenses assigned to resources.')),
    ]),
    Status: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('License configuration status.')),
    ]),
    OwnerAccountId: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Account ID of the owner of the license configuration.')),
    ]),
    ConsumedLicenseSummaryList: v.intersect([
      ConsumedLicenseSummaryListSchema,
      v.pipe(v.any(), v.description('Summaries of the licenses consumed by resources.')),
    ]),
    ManagedResourceSummaryList: v.intersect([
      ManagedResourceSummaryListSchema,
      v.pipe(v.any(), v.description('Summaries of the managed resources.')),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Tags for the license configuration.')),
    ]),
    ProductInformationList: v.intersect([
      ProductInformationListSchema,
      v.pipe(v.any(), v.description('Product information.')),
    ]),
    AutomatedDiscoveryInformation: v.intersect([
      AutomatedDiscoveryInformationSchema,
      v.pipe(v.any(), v.description('Automated discovery information.')),
    ]),
    DisassociateWhenNotFound: v.intersect([
      BoxBooleanSchema,
      v.pipe(
        v.any(),
        v.description('When true, disassociates a resource when software is uninstalled.'),
      ),
    ]),
  }),
)

export type GetLicenseConfigurationResponse = v.InferOutput<
  typeof GetLicenseConfigurationResponseSchema
>

export const GetLicenseConfigurationRequestSchema = v.object({
  LicenseConfigurationArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license configuration.')),
  ]),
})

export type GetLicenseConfigurationRequest = v.InferOutput<
  typeof GetLicenseConfigurationRequestSchema
>

export const LicenseConversionTaskStatusSchema = v.picklist(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'])

export type LicenseConversionTaskStatus = v.InferOutput<typeof LicenseConversionTaskStatusSchema>

export const GetLicenseConversionTaskResponseSchema = v.partial(
  v.object({
    LicenseConversionTaskId: v.intersect([
      LicenseConversionTaskIdSchema,
      v.pipe(v.any(), v.description('ID of the license type conversion task.')),
    ]),
    ResourceArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon Resource Names (ARN) of the resources the license conversion task is associated with.',
        ),
      ),
    ]),
    SourceLicenseContext: v.intersect([
      LicenseConversionContextSchema,
      v.pipe(v.any(), v.description('Information about the license type converted from.')),
    ]),
    DestinationLicenseContext: v.intersect([
      LicenseConversionContextSchema,
      v.pipe(v.any(), v.description('Information about the license type converted to.')),
    ]),
    StatusMessage: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('The status message for the conversion task.')),
    ]),
    Status: v.intersect([
      LicenseConversionTaskStatusSchema,
      v.pipe(v.any(), v.description('Status of the license type conversion task.')),
    ]),
    StartTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description('Time at which the license type conversion task was started .'),
      ),
    ]),
    LicenseConversionTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('Amount of time to complete the license type conversion.')),
    ]),
    EndTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description('Time at which the license type conversion task was completed.'),
      ),
    ]),
  }),
)

export type GetLicenseConversionTaskResponse = v.InferOutput<
  typeof GetLicenseConversionTaskResponseSchema
>

export const GetLicenseConversionTaskRequestSchema = v.object({
  LicenseConversionTaskId: v.intersect([
    LicenseConversionTaskIdSchema,
    v.pipe(
      v.any(),
      v.description('ID of the license type conversion task to retrieve information on.'),
    ),
  ]),
})

export type GetLicenseConversionTaskRequest = v.InferOutput<
  typeof GetLicenseConversionTaskRequestSchema
>

export const S3LocationSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Name of the S3 bucket reports are published to.')),
      ]),
      keyPrefix: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Prefix of the S3 bucket reports are published to.')),
      ]),
    }),
  ),
  v.description('Details of the S3 bucket that report generator reports are published to.'),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const ReportGeneratorSchema = v.pipe(
  v.partial(
    v.object({
      ReportGeneratorName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Name of the report generator.')),
      ]),
      ReportType: v.intersect([
        ReportTypeListSchema,
        v.pipe(v.any(), v.description('Type of reports that are generated.')),
      ]),
      ReportContext: v.intersect([
        ReportContextSchema,
        v.pipe(v.any(), v.description('License configuration type for this generator.')),
      ]),
      ReportFrequency: v.intersect([
        ReportFrequencySchema,
        v.pipe(v.any(), v.description('Details about how frequently reports are generated.')),
      ]),
      LicenseManagerReportGeneratorArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the report generator.')),
      ]),
      LastRunStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Status of the last report generation attempt.')),
      ]),
      LastRunFailureReason: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Failure message for the last report generation attempt.')),
      ]),
      LastReportGenerationTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Time the last report was generated at.')),
      ]),
      ReportCreatorAccount: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Web Services account ID used to create the report generator.'),
        ),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Description of the report generator.')),
      ]),
      S3Location: v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description('Details of the S3 bucket that report generator reports are published to.'),
        ),
      ]),
      CreateTime: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Time the report was created.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('Tags associated with the report generator.')),
      ]),
    }),
  ),
  v.description('Describe the details of a report generator.'),
)

export type ReportGenerator = v.InferOutput<typeof ReportGeneratorSchema>

export const GetLicenseManagerReportGeneratorResponseSchema = v.partial(
  v.object({
    ReportGenerator: v.intersect([
      ReportGeneratorSchema,
      v.pipe(
        v.any(),
        v.description(
          'A report generator that creates periodic reports about your license configurations.',
        ),
      ),
    ]),
  }),
)

export type GetLicenseManagerReportGeneratorResponse = v.InferOutput<
  typeof GetLicenseManagerReportGeneratorResponseSchema
>

export const GetLicenseManagerReportGeneratorRequestSchema = v.object({
  LicenseManagerReportGeneratorArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the report generator.')),
  ]),
})

export type GetLicenseManagerReportGeneratorRequest = v.InferOutput<
  typeof GetLicenseManagerReportGeneratorRequestSchema
>

export const EntitlementUsageSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Entitlement usage name.'))]),
    ConsumedValue: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Resource usage consumed.')),
    ]),
    MaxCount: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Maximum entitlement usage count.')),
      ]),
    ),
    Unit: v.intersect([
      EntitlementDataUnitSchema,
      v.pipe(v.any(), v.description('Entitlement usage unit.')),
    ]),
  }),
  v.description('Usage associated with an entitlement resource.'),
)

export type EntitlementUsage = v.InferOutput<typeof EntitlementUsageSchema>

export const EntitlementUsageListSchema = v.array(EntitlementUsageSchema)

export type EntitlementUsageList = v.InferOutput<typeof EntitlementUsageListSchema>

export const LicenseUsageSchema = v.pipe(
  v.partial(
    v.object({
      EntitlementUsages: v.intersect([
        EntitlementUsageListSchema,
        v.pipe(v.any(), v.description('License entitlement usages.')),
      ]),
    }),
  ),
  v.description('Describes the entitlement usage associated with a license.'),
)

export type LicenseUsage = v.InferOutput<typeof LicenseUsageSchema>

export const GetLicenseUsageResponseSchema = v.partial(
  v.object({
    LicenseUsage: v.intersect([
      LicenseUsageSchema,
      v.pipe(v.any(), v.description('License usage details.')),
    ]),
  }),
)

export type GetLicenseUsageResponse = v.InferOutput<typeof GetLicenseUsageResponseSchema>

export const GetLicenseUsageRequestSchema = v.object({
  LicenseArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license.')),
  ]),
})

export type GetLicenseUsageRequest = v.InferOutput<typeof GetLicenseUsageRequestSchema>

export const OrganizationConfigurationSchema = v.pipe(
  v.object({
    EnableIntegration: v.intersect([
      BooleanSchema,
      v.pipe(v.any(), v.description('Enables Organizations integration.')),
    ]),
  }),
  v.description('Configuration information for Organizations.'),
)

export type OrganizationConfiguration = v.InferOutput<typeof OrganizationConfigurationSchema>

export const GetServiceSettingsResponseSchema = v.partial(
  v.object({
    S3BucketArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Regional S3 bucket path for storing reports, license trail event data, discovery data, and so on.',
        ),
      ),
    ]),
    SnsTopicArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description('SNS topic configured to receive notifications from License Manager.'),
      ),
    ]),
    OrganizationConfiguration: v.intersect([
      OrganizationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether Organizations is integrated with License Manager for cross-account discovery.',
        ),
      ),
    ]),
    EnableCrossAccountsDiscovery: v.intersect([
      BoxBooleanSchema,
      v.pipe(v.any(), v.description('Indicates whether cross-account discovery is enabled.')),
    ]),
    LicenseManagerResourceShareArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon Resource Name (ARN) of the resource share. The License Manager management account provides member accounts with access to this share.',
        ),
      ),
    ]),
  }),
)

export type GetServiceSettingsResponse = v.InferOutput<typeof GetServiceSettingsResponseSchema>

export const GetServiceSettingsRequestSchema = v.partial(v.object({}))

export type GetServiceSettingsRequest = v.InferOutput<typeof GetServiceSettingsRequestSchema>

export const LicenseConfigurationAssociationSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the resource.')),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('Type of server resource.')),
      ]),
      ResourceOwnerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'ID of the Amazon Web Services account that owns the resource consuming licenses.',
          ),
        ),
      ]),
      AssociationTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('Time when the license configuration was associated with the resource.'),
        ),
      ]),
      AmiAssociationScope: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Scope of AMI associations. The possible value is <code>cross-account</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes an association with a license configuration.'),
)

export type LicenseConfigurationAssociation = v.InferOutput<
  typeof LicenseConfigurationAssociationSchema
>

export const LicenseConfigurationAssociationsSchema = v.array(LicenseConfigurationAssociationSchema)

export type LicenseConfigurationAssociations = v.InferOutput<
  typeof LicenseConfigurationAssociationsSchema
>

export const ListAssociationsForLicenseConfigurationResponseSchema = v.partial(
  v.object({
    LicenseConfigurationAssociations: v.intersect([
      LicenseConfigurationAssociationsSchema,
      v.pipe(
        v.any(),
        v.description('Information about the associations for the license configuration.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListAssociationsForLicenseConfigurationResponse = v.InferOutput<
  typeof ListAssociationsForLicenseConfigurationResponseSchema
>

export const ListAssociationsForLicenseConfigurationRequestSchema = v.object({
  LicenseConfigurationArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of a license configuration.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      BoxIntegerSchema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  ),
})

export type ListAssociationsForLicenseConfigurationRequest = v.InferOutput<
  typeof ListAssociationsForLicenseConfigurationRequestSchema
>

export const FilterLimitExceededExceptionSchema = v.any()

export type FilterLimitExceededException = v.InferOutput<typeof FilterLimitExceededExceptionSchema>

export const GrantListSchema = v.array(GrantSchema)

export type GrantList = v.InferOutput<typeof GrantListSchema>

export const ListDistributedGrantsResponseSchema = v.partial(
  v.object({
    Grants: v.intersect([
      GrantListSchema,
      v.pipe(v.any(), v.description('Distributed grant details.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListDistributedGrantsResponse = v.InferOutput<
  typeof ListDistributedGrantsResponseSchema
>

export const FilterNameSchema = v.string()

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const FilterValueSchema = v.string()

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterValuesSchema = v.array(FilterValueSchema)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        FilterNameSchema,
        v.pipe(v.any(), v.description('Name of the filter. Filter names are case-sensitive.')),
      ]),
      Values: v.intersect([
        FilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the filter, which is case-sensitive. You can only specify one value for the filter.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A filter name and value pair that is used to return more specific results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
  ),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterListSchema = v.array(FilterSchema)

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const MaxSize100Schema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxSize100 = v.InferOutput<typeof MaxSize100Schema>

export const ListDistributedGrantsRequestSchema = v.partial(
  v.object({
    GrantArns: v.intersect([
      ArnListSchema,
      v.pipe(v.any(), v.description('Amazon Resource Names (ARNs) of the grants.')),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>LicenseArn</code> </p> </li> <li> <p> <code>GrantStatus</code> </p> </li> <li> <p> <code>GranteePrincipalARN</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>LicenseIssuerName</code> </p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
    MaxResults: v.intersect([
      MaxSize100Schema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  }),
)

export type ListDistributedGrantsRequest = v.InferOutput<typeof ListDistributedGrantsRequestSchema>

export const LicenseOperationFailureSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the resource.')),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('Resource type.')),
      ]),
      ErrorMessage: v.intersect([StringSchema, v.pipe(v.any(), v.description('Error message.'))]),
      FailureTime: v.intersect([DateTimeSchema, v.pipe(v.any(), v.description('Failure time.'))]),
      OperationName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Name of the operation.')),
      ]),
      ResourceOwnerId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('ID of the Amazon Web Services account that owns the resource.'),
        ),
      ]),
      OperationRequestedBy: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The requester is "License Manager Automated Discovery".')),
      ]),
      MetadataList: v.intersect([MetadataListSchema, v.pipe(v.any(), v.description('Reserved.'))]),
    }),
  ),
  v.description('Describes the failure of a license operation.'),
)

export type LicenseOperationFailure = v.InferOutput<typeof LicenseOperationFailureSchema>

export const LicenseOperationFailureListSchema = v.array(LicenseOperationFailureSchema)

export type LicenseOperationFailureList = v.InferOutput<typeof LicenseOperationFailureListSchema>

export const ListFailuresForLicenseConfigurationOperationsResponseSchema = v.partial(
  v.object({
    LicenseOperationFailureList: v.intersect([
      LicenseOperationFailureListSchema,
      v.pipe(v.any(), v.description('License configuration operations that failed.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListFailuresForLicenseConfigurationOperationsResponse = v.InferOutput<
  typeof ListFailuresForLicenseConfigurationOperationsResponseSchema
>

export const ListFailuresForLicenseConfigurationOperationsRequestSchema = v.object({
  LicenseConfigurationArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name of the license configuration.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      BoxIntegerSchema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  ),
})

export type ListFailuresForLicenseConfigurationOperationsRequest = v.InferOutput<
  typeof ListFailuresForLicenseConfigurationOperationsRequestSchema
>

export const LicenseConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      LicenseConfigurationId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Unique ID of the license configuration.')),
      ]),
      LicenseConfigurationArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license configuration.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Name of the license configuration.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Description of the license configuration.')),
      ]),
      LicenseCountingType: v.intersect([
        LicenseCountingTypeSchema,
        v.pipe(v.any(), v.description('Dimension to use to track the license inventory.')),
      ]),
      LicenseRules: v.intersect([
        StringListSchema,
        v.pipe(v.any(), v.description('License rules.')),
      ]),
      LicenseCount: v.intersect([
        BoxLongSchema,
        v.pipe(v.any(), v.description('Number of licenses managed by the license configuration.')),
      ]),
      LicenseCountHardLimit: v.intersect([
        BoxBooleanSchema,
        v.pipe(v.any(), v.description('Number of available licenses as a hard limit.')),
      ]),
      DisassociateWhenNotFound: v.intersect([
        BoxBooleanSchema,
        v.pipe(
          v.any(),
          v.description('When true, disassociates a resource when software is uninstalled.'),
        ),
      ]),
      ConsumedLicenses: v.intersect([
        BoxLongSchema,
        v.pipe(v.any(), v.description('Number of licenses consumed. ')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Status of the license configuration.')),
      ]),
      OwnerAccountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("Account ID of the license configuration's owner.")),
      ]),
      ConsumedLicenseSummaryList: v.intersect([
        ConsumedLicenseSummaryListSchema,
        v.pipe(v.any(), v.description('Summaries for licenses consumed by various resources.')),
      ]),
      ManagedResourceSummaryList: v.intersect([
        ManagedResourceSummaryListSchema,
        v.pipe(v.any(), v.description('Summaries for managed resources.')),
      ]),
      ProductInformationList: v.intersect([
        ProductInformationListSchema,
        v.pipe(v.any(), v.description('Product information.')),
      ]),
      AutomatedDiscoveryInformation: v.intersect([
        AutomatedDiscoveryInformationSchema,
        v.pipe(v.any(), v.description('Automated discovery information.')),
      ]),
    }),
  ),
  v.description(
    'A license configuration is an abstraction of a customer license agreement that can be consumed and enforced by License Manager. Components include specifications for the license type (licensing by instance, socket, CPU, or vCPU), allowed tenancy (shared tenancy, Dedicated Instance, Dedicated Host, or all of these), host affinity (how long a VM must be associated with a host), and the number of licenses purchased and used.',
  ),
)

export type LicenseConfiguration = v.InferOutput<typeof LicenseConfigurationSchema>

export const LicenseConfigurationsSchema = v.array(LicenseConfigurationSchema)

export type LicenseConfigurations = v.InferOutput<typeof LicenseConfigurationsSchema>

export const ListLicenseConfigurationsResponseSchema = v.partial(
  v.object({
    LicenseConfigurations: v.intersect([
      LicenseConfigurationsSchema,
      v.pipe(v.any(), v.description('Information about the license configurations.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListLicenseConfigurationsResponse = v.InferOutput<
  typeof ListLicenseConfigurationsResponseSchema
>

export const FiltersSchema = v.array(FilterSchema)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const ListLicenseConfigurationsRequestSchema = v.partial(
  v.object({
    LicenseConfigurationArns: v.intersect([
      StringListSchema,
      v.pipe(v.any(), v.description('Amazon Resource Names (ARN) of the license configurations.')),
    ]),
    MaxResults: v.intersect([
      BoxIntegerSchema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>licenseCountingType</code> - The dimension for which licenses are counted. Possible values are <code>vCPU</code> | <code>Instance</code> | <code>Core</code> | <code>Socket</code>. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>enforceLicenseCount</code> - A Boolean value that indicates whether hard license enforcement is used. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>usagelimitExceeded</code> - A Boolean value that indicates whether the available licenses have been exceeded. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type ListLicenseConfigurationsRequest = v.InferOutput<
  typeof ListLicenseConfigurationsRequestSchema
>

export const LicenseConversionTaskSchema = v.pipe(
  v.partial(
    v.object({
      LicenseConversionTaskId: v.intersect([
        LicenseConversionTaskIdSchema,
        v.pipe(v.any(), v.description('The ID of the license type conversion task.')),
      ]),
      ResourceArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource associated with the license type conversion task.',
          ),
        ),
      ]),
      SourceLicenseContext: v.intersect([
        LicenseConversionContextSchema,
        v.pipe(
          v.any(),
          v.description('Information about the license type this conversion task converted from.'),
        ),
      ]),
      DestinationLicenseContext: v.intersect([
        LicenseConversionContextSchema,
        v.pipe(
          v.any(),
          v.description('Information about the license type this conversion task converted to.'),
        ),
      ]),
      Status: v.intersect([
        LicenseConversionTaskStatusSchema,
        v.pipe(v.any(), v.description('The status of the conversion task.')),
      ]),
      StatusMessage: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status message for the conversion task.')),
      ]),
      StartTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the conversion task was started at.')),
      ]),
      LicenseConversionTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description('The time the usage operation value of the resource was changed.'),
        ),
      ]),
      EndTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time the conversion task was completed.')),
      ]),
    }),
  ),
  v.description('Information about a license type conversion task.'),
)

export type LicenseConversionTask = v.InferOutput<typeof LicenseConversionTaskSchema>

export const LicenseConversionTasksSchema = v.array(LicenseConversionTaskSchema)

export type LicenseConversionTasks = v.InferOutput<typeof LicenseConversionTasksSchema>

export const ListLicenseConversionTasksResponseSchema = v.partial(
  v.object({
    LicenseConversionTasks: v.intersect([
      LicenseConversionTasksSchema,
      v.pipe(
        v.any(),
        v.description('Information about the license configuration tasks for your account.'),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListLicenseConversionTasksResponse = v.InferOutput<
  typeof ListLicenseConversionTasksResponseSchema
>

export const ListLicenseConversionTasksRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
    MaxResults: v.intersect([
      BoxIntegerSchema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
    Filters: v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Filters to scope the results. Valid filters are <code>ResourceArns</code> and <code>Status</code>. ',
        ),
      ),
    ]),
  }),
)

export type ListLicenseConversionTasksRequest = v.InferOutput<
  typeof ListLicenseConversionTasksRequestSchema
>

export const ReportGeneratorListSchema = v.array(ReportGeneratorSchema)

export type ReportGeneratorList = v.InferOutput<typeof ReportGeneratorListSchema>

export const ListLicenseManagerReportGeneratorsResponseSchema = v.partial(
  v.object({
    ReportGenerators: v.intersect([
      ReportGeneratorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A report generator that creates periodic reports about your license configurations.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListLicenseManagerReportGeneratorsResponse = v.InferOutput<
  typeof ListLicenseManagerReportGeneratorsResponseSchema
>

export const ListLicenseManagerReportGeneratorsRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters to scope the results. The following filters are supported: </p> <ul> <li> <p> <code>LicenseConfigurationArn</code> </p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
    MaxResults: v.intersect([
      MaxSize100Schema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  }),
)

export type ListLicenseManagerReportGeneratorsRequest = v.InferOutput<
  typeof ListLicenseManagerReportGeneratorsRequestSchema
>

export const LicenseSpecificationSchema = v.pipe(
  v.object({
    LicenseConfigurationArn: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license configuration.')),
    ]),
    AmiAssociationScope: v.optional(
      v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Scope of AMI associations. The possible value is <code>cross-account</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Details for associating a license configuration with a resource.'),
)

export type LicenseSpecification = v.InferOutput<typeof LicenseSpecificationSchema>

export const LicenseSpecificationsSchema = v.array(LicenseSpecificationSchema)

export type LicenseSpecifications = v.InferOutput<typeof LicenseSpecificationsSchema>

export const ListLicenseSpecificationsForResourceResponseSchema = v.partial(
  v.object({
    LicenseSpecifications: v.intersect([
      LicenseSpecificationsSchema,
      v.pipe(v.any(), v.description('License configurations associated with a resource.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListLicenseSpecificationsForResourceResponse = v.InferOutput<
  typeof ListLicenseSpecificationsForResourceResponseSchema
>

export const ListLicenseSpecificationsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'Amazon Resource Name (ARN) of a resource that has an associated license configuration.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      BoxIntegerSchema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  ),
})

export type ListLicenseSpecificationsForResourceRequest = v.InferOutput<
  typeof ListLicenseSpecificationsForResourceRequestSchema
>

export const LicenseListSchema = v.array(LicenseSchema)

export type LicenseList = v.InferOutput<typeof LicenseListSchema>

export const ListLicenseVersionsResponseSchema = v.partial(
  v.object({
    Licenses: v.intersect([LicenseListSchema, v.pipe(v.any(), v.description('License details.'))]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListLicenseVersionsResponse = v.InferOutput<typeof ListLicenseVersionsResponseSchema>

export const ListLicenseVersionsRequestSchema = v.object({
  LicenseArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxSize100Schema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  ),
})

export type ListLicenseVersionsRequest = v.InferOutput<typeof ListLicenseVersionsRequestSchema>

export const ListLicensesResponseSchema = v.partial(
  v.object({
    Licenses: v.intersect([LicenseListSchema, v.pipe(v.any(), v.description('License details.'))]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListLicensesResponse = v.InferOutput<typeof ListLicensesResponseSchema>

export const ListLicensesRequestSchema = v.partial(
  v.object({
    LicenseArns: v.intersect([
      ArnListSchema,
      v.pipe(v.any(), v.description('Amazon Resource Names (ARNs) of the licenses.')),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>Beneficiary</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>Fingerprint</code> </p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
    MaxResults: v.intersect([
      MaxSize100Schema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  }),
)

export type ListLicensesRequest = v.InferOutput<typeof ListLicensesRequestSchema>

export const ListReceivedGrantsResponseSchema = v.partial(
  v.object({
    Grants: v.intersect([
      GrantListSchema,
      v.pipe(v.any(), v.description('Received grant details.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListReceivedGrantsResponse = v.InferOutput<typeof ListReceivedGrantsResponseSchema>

export const ListReceivedGrantsRequestSchema = v.partial(
  v.object({
    GrantArns: v.intersect([
      ArnListSchema,
      v.pipe(v.any(), v.description('Amazon Resource Names (ARNs) of the grants.')),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>LicenseIssuerName</code> </p> </li> <li> <p> <code>LicenseArn</code> </p> </li> <li> <p> <code>GrantStatus</code> </p> </li> <li> <p> <code>GranterAccountId</code> </p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
    MaxResults: v.intersect([
      MaxSize100Schema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  }),
)

export type ListReceivedGrantsRequest = v.InferOutput<typeof ListReceivedGrantsRequestSchema>

export const ListReceivedGrantsForOrganizationResponseSchema = v.partial(
  v.object({
    Grants: v.intersect([
      GrantListSchema,
      v.pipe(v.any(), v.description('Lists the grants the organization has received.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListReceivedGrantsForOrganizationResponse = v.InferOutput<
  typeof ListReceivedGrantsForOrganizationResponseSchema
>

export const ListReceivedGrantsForOrganizationRequestSchema = v.object({
  LicenseArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the received license.')),
  ]),
  Filters: v.optional(
    v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ParentArn</code> </p> </li> <li> <p> <code>GranteePrincipalArn</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxSize100Schema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  ),
})

export type ListReceivedGrantsForOrganizationRequest = v.InferOutput<
  typeof ListReceivedGrantsForOrganizationRequestSchema
>

export const ReceivedStatusSchema = v.picklist([
  'PENDING_WORKFLOW',
  'PENDING_ACCEPT',
  'REJECTED',
  'ACTIVE',
  'FAILED_WORKFLOW',
  'DELETED',
  'DISABLED',
  'WORKFLOW_COMPLETED',
])

export type ReceivedStatus = v.InferOutput<typeof ReceivedStatusSchema>

export const ReceivedMetadataSchema = v.pipe(
  v.partial(
    v.object({
      ReceivedStatus: v.intersect([
        ReceivedStatusSchema,
        v.pipe(v.any(), v.description('Received status.')),
      ]),
      ReceivedStatusReason: v.intersect([
        StatusReasonMessageSchema,
        v.pipe(v.any(), v.description('Received status reason.')),
      ]),
      AllowedOperations: v.intersect([
        AllowedOperationListSchema,
        v.pipe(v.any(), v.description('Allowed operations.')),
      ]),
    }),
  ),
  v.description('Metadata associated with received licenses and grants.'),
)

export type ReceivedMetadata = v.InferOutput<typeof ReceivedMetadataSchema>

export const GrantedLicenseSchema = v.pipe(
  v.partial(
    v.object({
      LicenseArn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license.')),
      ]),
      LicenseName: v.intersect([StringSchema, v.pipe(v.any(), v.description('License name.'))]),
      ProductName: v.intersect([StringSchema, v.pipe(v.any(), v.description('Product name.'))]),
      ProductSKU: v.intersect([StringSchema, v.pipe(v.any(), v.description('Product SKU.'))]),
      Issuer: v.intersect([
        IssuerDetailsSchema,
        v.pipe(v.any(), v.description('Granted license issuer.')),
      ]),
      HomeRegion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Home Region of the granted license.')),
      ]),
      Status: v.intersect([
        LicenseStatusSchema,
        v.pipe(v.any(), v.description('Granted license status.')),
      ]),
      Validity: v.intersect([
        DatetimeRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Date and time range during which the granted license is valid, in ISO8601-UTC format.',
          ),
        ),
      ]),
      Beneficiary: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Granted license beneficiary.')),
      ]),
      Entitlements: v.intersect([
        EntitlementListSchema,
        v.pipe(v.any(), v.description('License entitlements.')),
      ]),
      ConsumptionConfiguration: v.intersect([
        ConsumptionConfigurationSchema,
        v.pipe(v.any(), v.description('Configuration for consumption of the license.')),
      ]),
      LicenseMetadata: v.intersect([
        MetadataListSchema,
        v.pipe(v.any(), v.description('Granted license metadata.')),
      ]),
      CreateTime: v.intersect([
        ISO8601DateTimeSchema,
        v.pipe(v.any(), v.description('Creation time of the granted license.')),
      ]),
      Version: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Version of the granted license.')),
      ]),
      ReceivedMetadata: v.intersect([
        ReceivedMetadataSchema,
        v.pipe(v.any(), v.description('Granted license received metadata.')),
      ]),
    }),
  ),
  v.description('Describes a license that is granted to a grantee.'),
)

export type GrantedLicense = v.InferOutput<typeof GrantedLicenseSchema>

export const GrantedLicenseListSchema = v.array(GrantedLicenseSchema)

export type GrantedLicenseList = v.InferOutput<typeof GrantedLicenseListSchema>

export const ListReceivedLicensesResponseSchema = v.partial(
  v.object({
    Licenses: v.intersect([
      GrantedLicenseListSchema,
      v.pipe(v.any(), v.description('Received license details.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListReceivedLicensesResponse = v.InferOutput<typeof ListReceivedLicensesResponseSchema>

export const ListReceivedLicensesRequestSchema = v.partial(
  v.object({
    LicenseArns: v.intersect([
      ArnListSchema,
      v.pipe(v.any(), v.description('Amazon Resource Names (ARNs) of the licenses.')),
    ]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Fingerprint</code> </p> </li> <li> <p> <code>IssuerName</code> </p> </li> <li> <p> <code>Beneficiary</code> </p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
    MaxResults: v.intersect([
      MaxSize100Schema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  }),
)

export type ListReceivedLicensesRequest = v.InferOutput<typeof ListReceivedLicensesRequestSchema>

export const ListReceivedLicensesForOrganizationResponseSchema = v.partial(
  v.object({
    Licenses: v.intersect([
      GrantedLicenseListSchema,
      v.pipe(v.any(), v.description('Lists the licenses the organization has received.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListReceivedLicensesForOrganizationResponse = v.InferOutput<
  typeof ListReceivedLicensesForOrganizationResponseSchema
>

export const ListReceivedLicensesForOrganizationRequestSchema = v.partial(
  v.object({
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>Beneficiary</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
    MaxResults: v.intersect([
      MaxSize100Schema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  }),
)

export type ListReceivedLicensesForOrganizationRequest = v.InferOutput<
  typeof ListReceivedLicensesForOrganizationRequestSchema
>

export const ResourceInventorySchema = v.pipe(
  v.partial(
    v.object({
      ResourceId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('ID of the resource.')),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('Type of resource.')),
      ]),
      ResourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the resource.')),
      ]),
      Platform: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Platform of the resource.')),
      ]),
      PlatformVersion: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Platform version of the resource in the inventory.')),
      ]),
      ResourceOwningAccountId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('ID of the account that owns the resource.')),
      ]),
    }),
  ),
  v.description('Details about a resource.'),
)

export type ResourceInventory = v.InferOutput<typeof ResourceInventorySchema>

export const ResourceInventoryListSchema = v.array(ResourceInventorySchema)

export type ResourceInventoryList = v.InferOutput<typeof ResourceInventoryListSchema>

export const ListResourceInventoryResponseSchema = v.partial(
  v.object({
    ResourceInventoryList: v.intersect([
      ResourceInventoryListSchema,
      v.pipe(v.any(), v.description('Information about the resources.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListResourceInventoryResponse = v.InferOutput<
  typeof ListResourceInventoryResponseSchema
>

export const InventoryFilterConditionSchema = v.picklist([
  'EQUALS',
  'NOT_EQUALS',
  'BEGINS_WITH',
  'CONTAINS',
])

export type InventoryFilterCondition = v.InferOutput<typeof InventoryFilterConditionSchema>

export const InventoryFilterSchema = v.pipe(
  v.object({
    Name: v.intersect([StringSchema, v.pipe(v.any(), v.description('Name of the filter.'))]),
    Condition: v.intersect([
      InventoryFilterConditionSchema,
      v.pipe(v.any(), v.description('Condition of the filter.')),
    ]),
    Value: v.optional(
      v.intersect([StringSchema, v.pipe(v.any(), v.description('Value of the filter.'))]),
    ),
  }),
  v.description('An inventory filter.'),
)

export type InventoryFilter = v.InferOutput<typeof InventoryFilterSchema>

export const InventoryFilterListSchema = v.array(InventoryFilterSchema)

export type InventoryFilterList = v.InferOutput<typeof InventoryFilterListSchema>

export const ListResourceInventoryRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      BoxIntegerSchema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
    Filters: v.intersect([
      InventoryFilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>account_id</code> - The ID of the Amazon Web Services account that owns the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>application_name</code> - The name of the application. Logical operators are <code>EQUALS</code> | <code>BEGINS_WITH</code>.</p> </li> <li> <p> <code>license_included</code> - The type of license included. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>. Possible values are <code>sql-server-enterprise</code> | <code>sql-server-standard</code> | <code>sql-server-web</code> | <code>windows-server-datacenter</code>.</p> </li> <li> <p> <code>platform</code> - The platform of the resource. Logical operators are <code>EQUALS</code> | <code>BEGINS_WITH</code>.</p> </li> <li> <p> <code>resource_id</code> - The ID of the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - The key/value combination of a tag assigned to the resource. Logical operators are <code>EQUALS</code> (single account) or <code>EQUALS</code> | <code>NOT_EQUALS</code> (cross account).</p> </li> </ul>',
        ),
      ),
    ]),
  }),
)

export type ListResourceInventoryRequest = v.InferOutput<typeof ListResourceInventoryRequestSchema>

export const FailedDependencyExceptionSchema = v.any()

export type FailedDependencyException = v.InferOutput<typeof FailedDependencyExceptionSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Information about the tags.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license configuration.')),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TokenDataSchema = v.pipe(
  v.partial(
    v.object({
      TokenId: v.intersect([StringSchema, v.pipe(v.any(), v.description('Token ID.'))]),
      TokenType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Type of token generated. The supported value is <code>REFRESH_TOKEN</code>.',
          ),
        ),
      ]),
      LicenseArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license.')),
      ]),
      ExpirationTime: v.intersect([
        ISO8601DateTimeSchema,
        v.pipe(v.any(), v.description('Token expiration time, in ISO8601-UTC format.')),
      ]),
      TokenProperties: v.intersect([
        MaxSize3StringListSchema,
        v.pipe(v.any(), v.description('Data specified by the caller.')),
      ]),
      RoleArns: v.intersect([
        ArnListSchema,
        v.pipe(
          v.any(),
          v.description('Amazon Resource Names (ARN) of the roles included in the token.'),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Token status. The possible values are <code>AVAILABLE</code> and <code>DELETED</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes a token.'),
)

export type TokenData = v.InferOutput<typeof TokenDataSchema>

export const TokenListSchema = v.array(TokenDataSchema)

export type TokenList = v.InferOutput<typeof TokenListSchema>

export const ListTokensResponseSchema = v.partial(
  v.object({
    Tokens: v.intersect([
      TokenListSchema,
      v.pipe(v.any(), v.description('Received token details.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListTokensResponse = v.InferOutput<typeof ListTokensResponseSchema>

export const ListTokensRequestSchema = v.partial(
  v.object({
    TokenIds: v.intersect([StringListSchema, v.pipe(v.any(), v.description('Token IDs.'))]),
    Filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters to scope the results. The following filter is supported:</p> <ul> <li> <p> <code>LicenseArns</code> </p> </li> </ul>',
        ),
      ),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
    MaxResults: v.intersect([
      MaxSize100Schema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  }),
)

export type ListTokensRequest = v.InferOutput<typeof ListTokensRequestSchema>

export const LicenseConfigurationUsageSchema = v.pipe(
  v.partial(
    v.object({
      ResourceArn: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the resource.')),
      ]),
      ResourceType: v.intersect([
        ResourceTypeSchema,
        v.pipe(v.any(), v.description('Type of resource.')),
      ]),
      ResourceStatus: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Status of the resource.')),
      ]),
      ResourceOwnerId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('ID of the account that owns the resource.')),
      ]),
      AssociationTime: v.intersect([
        DateTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Time when the license configuration was initially associated with the resource.',
          ),
        ),
      ]),
      ConsumedLicenses: v.intersect([
        BoxLongSchema,
        v.pipe(v.any(), v.description('Number of licenses consumed by the resource.')),
      ]),
    }),
  ),
  v.description('Details about the usage of a resource associated with a license configuration.'),
)

export type LicenseConfigurationUsage = v.InferOutput<typeof LicenseConfigurationUsageSchema>

export const LicenseConfigurationUsageListSchema = v.array(LicenseConfigurationUsageSchema)

export type LicenseConfigurationUsageList = v.InferOutput<
  typeof LicenseConfigurationUsageListSchema
>

export const ListUsageForLicenseConfigurationResponseSchema = v.partial(
  v.object({
    LicenseConfigurationUsageList: v.intersect([
      LicenseConfigurationUsageListSchema,
      v.pipe(v.any(), v.description('Information about the license configurations.')),
    ]),
    NextToken: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  }),
)

export type ListUsageForLicenseConfigurationResponse = v.InferOutput<
  typeof ListUsageForLicenseConfigurationResponseSchema
>

export const ListUsageForLicenseConfigurationRequestSchema = v.object({
  LicenseConfigurationArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license configuration.')),
  ]),
  MaxResults: v.optional(
    v.intersect([
      BoxIntegerSchema,
      v.pipe(v.any(), v.description('Maximum number of results to return in a single call.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Token for the next set of results.')),
    ]),
  ),
  Filters: v.optional(
    v.intersect([
      FiltersSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>resourceArn</code> - The ARN of the license configuration resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>resourceType</code> - The resource type (<code>EC2_INSTANCE</code> | <code>EC2_HOST</code> | <code>EC2_AMI</code> | <code>SYSTEMS_MANAGER_MANAGED_INSTANCE</code>). Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>resourceAccount</code> - The ID of the account that owns the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
})

export type ListUsageForLicenseConfigurationRequest = v.InferOutput<
  typeof ListUsageForLicenseConfigurationRequestSchema
>

export const RejectGrantResponseSchema = v.partial(
  v.object({
    GrantArn: v.intersect([ArnSchema, v.pipe(v.any(), v.description('Grant ARN.'))]),
    Status: v.intersect([GrantStatusSchema, v.pipe(v.any(), v.description('Grant status.'))]),
    Version: v.intersect([StringSchema, v.pipe(v.any(), v.description('Grant version.'))]),
  }),
)

export type RejectGrantResponse = v.InferOutput<typeof RejectGrantResponseSchema>

export const RejectGrantRequestSchema = v.object({
  GrantArn: v.intersect([
    ArnSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the grant.')),
  ]),
})

export type RejectGrantRequest = v.InferOutput<typeof RejectGrantRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license configuration.')),
  ]),
  Tags: v.intersect([TagListSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.array(StringSchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license configuration.')),
  ]),
  TagKeys: v.intersect([
    TagKeyListSchema,
    v.pipe(v.any(), v.description('Keys identifying the tags to remove.')),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateLicenseConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateLicenseConfigurationResponse = v.InferOutput<
  typeof UpdateLicenseConfigurationResponseSchema
>

export const LicenseConfigurationStatusSchema = v.picklist(['AVAILABLE', 'DISABLED'])

export type LicenseConfigurationStatus = v.InferOutput<typeof LicenseConfigurationStatusSchema>

export const UpdateLicenseConfigurationRequestSchema = v.object({
  LicenseConfigurationArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the license configuration.')),
  ]),
  LicenseConfigurationStatus: v.optional(
    v.intersect([
      LicenseConfigurationStatusSchema,
      v.pipe(v.any(), v.description('New status of the license configuration.')),
    ]),
  ),
  LicenseRules: v.optional(
    v.intersect([
      StringListSchema,
      v.pipe(
        v.any(),
        v.description(
          'New license rule. The only rule that you can add after you create a license configuration is licenseAffinityToHost.',
        ),
      ),
    ]),
  ),
  LicenseCount: v.optional(
    v.intersect([
      BoxLongSchema,
      v.pipe(
        v.any(),
        v.description('New number of licenses managed by the license configuration.'),
      ),
    ]),
  ),
  LicenseCountHardLimit: v.optional(
    v.intersect([
      BoxBooleanSchema,
      v.pipe(v.any(), v.description('New hard limit of the number of available licenses.')),
    ]),
  ),
  Name: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('New name of the license configuration.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('New description of the license configuration.')),
    ]),
  ),
  ProductInformationList: v.optional(
    v.intersect([
      ProductInformationListSchema,
      v.pipe(v.any(), v.description('New product information.')),
    ]),
  ),
  DisassociateWhenNotFound: v.optional(
    v.intersect([
      BoxBooleanSchema,
      v.pipe(
        v.any(),
        v.description('When true, disassociates a resource when software is uninstalled.'),
      ),
    ]),
  ),
})

export type UpdateLicenseConfigurationRequest = v.InferOutput<
  typeof UpdateLicenseConfigurationRequestSchema
>

export const UpdateLicenseManagerReportGeneratorResponseSchema = v.partial(v.object({}))

export type UpdateLicenseManagerReportGeneratorResponse = v.InferOutput<
  typeof UpdateLicenseManagerReportGeneratorResponseSchema
>

export const UpdateLicenseManagerReportGeneratorRequestSchema = v.object({
  LicenseManagerReportGeneratorArn: v.intersect([
    StringSchema,
    v.pipe(v.any(), v.description('Amazon Resource Name (ARN) of the report generator to update.')),
  ]),
  ReportGeneratorName: v.intersect([
    ReportGeneratorNameSchema,
    v.pipe(v.any(), v.description('Name of the report generator.')),
  ]),
  Type: v.intersect([
    ReportTypeListSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Type of reports to generate. The following report types are supported:</p> <ul> <li> <p>License configuration report - Reports the number and details of consumed licenses for a license configuration.</p> </li> <li> <p>Resource report - Reports the tracked licenses and resource consumption for a license configuration.</p> </li> </ul>',
      ),
    ),
  ]),
  ReportContext: v.intersect([
    ReportContextSchema,
    v.pipe(v.any(), v.description('The report context.')),
  ]),
  ReportFrequency: v.intersect([
    ReportFrequencySchema,
    v.pipe(v.any(), v.description('Frequency by which reports are generated.')),
  ]),
  ClientToken: v.intersect([
    ClientRequestTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('Description of the report generator.')),
    ]),
  ),
})

export type UpdateLicenseManagerReportGeneratorRequest = v.InferOutput<
  typeof UpdateLicenseManagerReportGeneratorRequestSchema
>

export const UpdateLicenseSpecificationsForResourceResponseSchema = v.partial(v.object({}))

export type UpdateLicenseSpecificationsForResourceResponse = v.InferOutput<
  typeof UpdateLicenseSpecificationsForResourceResponseSchema
>

export const UpdateLicenseSpecificationsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description('Amazon Resource Name (ARN) of the Amazon Web Services resource.'),
    ),
  ]),
  AddLicenseSpecifications: v.optional(
    v.intersect([
      LicenseSpecificationsSchema,
      v.pipe(v.any(), v.description('ARNs of the license configurations to add.')),
    ]),
  ),
  RemoveLicenseSpecifications: v.optional(
    v.intersect([
      LicenseSpecificationsSchema,
      v.pipe(v.any(), v.description('ARNs of the license configurations to remove.')),
    ]),
  ),
})

export type UpdateLicenseSpecificationsForResourceRequest = v.InferOutput<
  typeof UpdateLicenseSpecificationsForResourceRequestSchema
>

export const InvalidResourceStateExceptionSchema = v.any()

export type InvalidResourceStateException = v.InferOutput<
  typeof InvalidResourceStateExceptionSchema
>

export const LicenseUsageExceptionSchema = v.any()

export type LicenseUsageException = v.InferOutput<typeof LicenseUsageExceptionSchema>

export const UpdateServiceSettingsResponseSchema = v.partial(v.object({}))

export type UpdateServiceSettingsResponse = v.InferOutput<
  typeof UpdateServiceSettingsResponseSchema
>

export const UpdateServiceSettingsRequestSchema = v.partial(
  v.object({
    S3BucketArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon Resource Name (ARN) of the Amazon S3 bucket where the License Manager information is stored.',
        ),
      ),
    ]),
    SnsTopicArn: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'Amazon Resource Name (ARN) of the Amazon SNS topic used for License Manager alerts.',
        ),
      ),
    ]),
    OrganizationConfiguration: v.intersect([
      OrganizationConfigurationSchema,
      v.pipe(
        v.any(),
        v.description('Enables integration with Organizations for cross-account discovery.'),
      ),
    ]),
    EnableCrossAccountsDiscovery: v.intersect([
      BoxBooleanSchema,
      v.pipe(v.any(), v.description('Activates cross-account discovery.')),
    ]),
  }),
)

export type UpdateServiceSettingsRequest = v.InferOutput<typeof UpdateServiceSettingsRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSLicenseManagerAcceptGrantHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.AcceptGrant'),
  }),
  json: AcceptGrantRequestSchema,
  response: AcceptGrantResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerCheckInLicenseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.CheckInLicense'),
  }),
  json: CheckInLicenseRequestSchema,
  response: CheckInLicenseResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerCheckoutBorrowLicenseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.CheckoutBorrowLicense'),
  }),
  json: CheckoutBorrowLicenseRequestSchema,
  response: CheckoutBorrowLicenseResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerCheckoutLicenseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.CheckoutLicense'),
  }),
  json: CheckoutLicenseRequestSchema,
  response: CheckoutLicenseResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerCreateGrantHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.CreateGrant'),
  }),
  json: CreateGrantRequestSchema,
  response: CreateGrantResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerCreateGrantVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.CreateGrantVersion'),
  }),
  json: CreateGrantVersionRequestSchema,
  response: CreateGrantVersionResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerCreateLicenseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.CreateLicense'),
  }),
  json: CreateLicenseRequestSchema,
  response: CreateLicenseResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerCreateLicenseConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.CreateLicenseConfiguration'),
  }),
  json: CreateLicenseConfigurationRequestSchema,
  response: CreateLicenseConfigurationResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerCreateLicenseConversionTaskForResourceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.CreateLicenseConversionTaskForResource'),
    }),
    json: CreateLicenseConversionTaskForResourceRequestSchema,
    response: CreateLicenseConversionTaskForResourceResponseSchema,
  })

export const postXAmzTargetAWSLicenseManagerCreateLicenseManagerReportGeneratorHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.CreateLicenseManagerReportGenerator'),
    }),
    json: CreateLicenseManagerReportGeneratorRequestSchema,
    response: CreateLicenseManagerReportGeneratorResponseSchema,
  })

export const postXAmzTargetAWSLicenseManagerCreateLicenseVersionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.CreateLicenseVersion'),
  }),
  json: CreateLicenseVersionRequestSchema,
  response: CreateLicenseVersionResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerCreateTokenHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.CreateToken'),
  }),
  json: CreateTokenRequestSchema,
  response: CreateTokenResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerDeleteGrantHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.DeleteGrant'),
  }),
  json: DeleteGrantRequestSchema,
  response: DeleteGrantResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerDeleteLicenseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.DeleteLicense'),
  }),
  json: DeleteLicenseRequestSchema,
  response: DeleteLicenseResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerDeleteLicenseConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.DeleteLicenseConfiguration'),
  }),
  json: DeleteLicenseConfigurationRequestSchema,
  response: DeleteLicenseConfigurationResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerDeleteLicenseManagerReportGeneratorHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.DeleteLicenseManagerReportGenerator'),
    }),
    json: DeleteLicenseManagerReportGeneratorRequestSchema,
    response: DeleteLicenseManagerReportGeneratorResponseSchema,
  })

export const postXAmzTargetAWSLicenseManagerDeleteTokenHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.DeleteToken'),
  }),
  json: DeleteTokenRequestSchema,
  response: DeleteTokenResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerExtendLicenseConsumptionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.ExtendLicenseConsumption'),
  }),
  json: ExtendLicenseConsumptionRequestSchema,
  response: ExtendLicenseConsumptionResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerGetAccessTokenHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.GetAccessToken'),
  }),
  json: GetAccessTokenRequestSchema,
  response: GetAccessTokenResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerGetGrantHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.GetGrant'),
  }),
  json: GetGrantRequestSchema,
  response: GetGrantResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerGetLicenseHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.GetLicense'),
  }),
  json: GetLicenseRequestSchema,
  response: GetLicenseResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerGetLicenseConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.GetLicenseConfiguration'),
  }),
  json: GetLicenseConfigurationRequestSchema,
  response: GetLicenseConfigurationResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerGetLicenseConversionTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.GetLicenseConversionTask'),
  }),
  json: GetLicenseConversionTaskRequestSchema,
  response: GetLicenseConversionTaskResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerGetLicenseManagerReportGeneratorHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.GetLicenseManagerReportGenerator'),
    }),
    json: GetLicenseManagerReportGeneratorRequestSchema,
    response: GetLicenseManagerReportGeneratorResponseSchema,
  },
)

export const postXAmzTargetAWSLicenseManagerGetLicenseUsageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.GetLicenseUsage'),
  }),
  json: GetLicenseUsageRequestSchema,
  response: GetLicenseUsageResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerGetServiceSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.GetServiceSettings'),
  }),
  json: GetServiceSettingsRequestSchema,
  response: GetServiceSettingsResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerListAssociationsForLicenseConfigurationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.ListAssociationsForLicenseConfiguration'),
    }),
    json: ListAssociationsForLicenseConfigurationRequestSchema,
    response: ListAssociationsForLicenseConfigurationResponseSchema,
  })

export const postXAmzTargetAWSLicenseManagerListDistributedGrantsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.ListDistributedGrants'),
  }),
  json: ListDistributedGrantsRequestSchema,
  response: ListDistributedGrantsResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerListFailuresForLicenseConfigurationOperationsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.ListFailuresForLicenseConfigurationOperations'),
    }),
    json: ListFailuresForLicenseConfigurationOperationsRequestSchema,
    response: ListFailuresForLicenseConfigurationOperationsResponseSchema,
  })

export const postXAmzTargetAWSLicenseManagerListLicenseConfigurationsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.ListLicenseConfigurations'),
  }),
  json: ListLicenseConfigurationsRequestSchema,
  response: ListLicenseConfigurationsResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerListLicenseConversionTasksHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.ListLicenseConversionTasks'),
  }),
  json: ListLicenseConversionTasksRequestSchema,
  response: ListLicenseConversionTasksResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerListLicenseManagerReportGeneratorsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.ListLicenseManagerReportGenerators'),
    }),
    json: ListLicenseManagerReportGeneratorsRequestSchema,
    response: ListLicenseManagerReportGeneratorsResponseSchema,
  })

export const postXAmzTargetAWSLicenseManagerListLicenseSpecificationsForResourceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.ListLicenseSpecificationsForResource'),
    }),
    json: ListLicenseSpecificationsForResourceRequestSchema,
    response: ListLicenseSpecificationsForResourceResponseSchema,
  })

export const postXAmzTargetAWSLicenseManagerListLicenseVersionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.ListLicenseVersions'),
  }),
  json: ListLicenseVersionsRequestSchema,
  response: ListLicenseVersionsResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerListLicensesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.ListLicenses'),
  }),
  json: ListLicensesRequestSchema,
  response: ListLicensesResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerListReceivedGrantsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.ListReceivedGrants'),
  }),
  json: ListReceivedGrantsRequestSchema,
  response: ListReceivedGrantsResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerListReceivedGrantsForOrganizationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.ListReceivedGrantsForOrganization'),
    }),
    json: ListReceivedGrantsForOrganizationRequestSchema,
    response: ListReceivedGrantsForOrganizationResponseSchema,
  })

export const postXAmzTargetAWSLicenseManagerListReceivedLicensesHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.ListReceivedLicenses'),
  }),
  json: ListReceivedLicensesRequestSchema,
  response: ListReceivedLicensesResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerListReceivedLicensesForOrganizationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.ListReceivedLicensesForOrganization'),
    }),
    json: ListReceivedLicensesForOrganizationRequestSchema,
    response: ListReceivedLicensesForOrganizationResponseSchema,
  })

export const postXAmzTargetAWSLicenseManagerListResourceInventoryHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.ListResourceInventory'),
  }),
  json: ListResourceInventoryRequestSchema,
  response: ListResourceInventoryResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerListTokensHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.ListTokens'),
  }),
  json: ListTokensRequestSchema,
  response: ListTokensResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerListUsageForLicenseConfigurationHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.ListUsageForLicenseConfiguration'),
    }),
    json: ListUsageForLicenseConfigurationRequestSchema,
    response: ListUsageForLicenseConfigurationResponseSchema,
  },
)

export const postXAmzTargetAWSLicenseManagerRejectGrantHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.RejectGrant'),
  }),
  json: RejectGrantRequestSchema,
  response: RejectGrantResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerUpdateLicenseConfigurationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.UpdateLicenseConfiguration'),
  }),
  json: UpdateLicenseConfigurationRequestSchema,
  response: UpdateLicenseConfigurationResponseSchema,
})

export const postXAmzTargetAWSLicenseManagerUpdateLicenseManagerReportGeneratorHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.UpdateLicenseManagerReportGenerator'),
    }),
    json: UpdateLicenseManagerReportGeneratorRequestSchema,
    response: UpdateLicenseManagerReportGeneratorResponseSchema,
  })

export const postXAmzTargetAWSLicenseManagerUpdateLicenseSpecificationsForResourceHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSLicenseManager.UpdateLicenseSpecificationsForResource'),
    }),
    json: UpdateLicenseSpecificationsForResourceRequestSchema,
    response: UpdateLicenseSpecificationsForResourceResponseSchema,
  })

export const postXAmzTargetAWSLicenseManagerUpdateServiceSettingsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('AWSLicenseManager.UpdateServiceSettings'),
  }),
  json: UpdateServiceSettingsRequestSchema,
  response: UpdateServiceSettingsResponseSchema,
})
