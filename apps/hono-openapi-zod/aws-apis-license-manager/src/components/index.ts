import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ArnSchema = z
  .string()
  .regex(
    /^arn:aws(-(cn|us-gov|iso-b|iso-c|iso-d))?:[A-Za-z0-9][A-Za-z0-9_\/.-]{0,62}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9_\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\/+=,@.-]{0,1023}$/,
  )
  .max(2048)
  .meta({ ref: 'Arn' })

export type Arn = z.infer<typeof ArnSchema>

export const GrantStatusSchema = z
  .enum([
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
  .meta({ ref: 'GrantStatus' })

export type GrantStatus = z.infer<typeof GrantStatusSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const AcceptGrantResponseSchema = z
  .object({
    GrantArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'Grant ARN.' }))
      .exactOptional(),
    Status: z
      .intersection(GrantStatusSchema, z.any().meta({ description: 'Grant status.' }))
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'Grant version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'AcceptGrantResponse' })

export type AcceptGrantResponse = z.infer<typeof AcceptGrantResponseSchema>

export const AcceptGrantRequestSchema = z
  .object({
    GrantArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ),
  })
  .meta({ ref: 'AcceptGrantRequest' })

export type AcceptGrantRequest = z.infer<typeof AcceptGrantRequestSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InvalidParameterValueExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidParameterValueException' })

export type InvalidParameterValueException = z.infer<typeof InvalidParameterValueExceptionSchema>

export const AuthorizationExceptionSchema = z.any().meta({ ref: 'AuthorizationException' })

export type AuthorizationException = z.infer<typeof AuthorizationExceptionSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const RateLimitExceededExceptionSchema = z.any().meta({ ref: 'RateLimitExceededException' })

export type RateLimitExceededException = z.infer<typeof RateLimitExceededExceptionSchema>

export const ResourceLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceLimitExceededException' })

export type ResourceLimitExceededException = z.infer<typeof ResourceLimitExceededExceptionSchema>

export const ServerInternalExceptionSchema = z.any().meta({ ref: 'ServerInternalException' })

export type ServerInternalException = z.infer<typeof ServerInternalExceptionSchema>

export const CheckInLicenseResponseSchema = z.object({}).meta({ ref: 'CheckInLicenseResponse' })

export type CheckInLicenseResponse = z.infer<typeof CheckInLicenseResponseSchema>

export const CheckInLicenseRequestSchema = z
  .object({
    LicenseConsumptionToken: z.intersection(
      StringSchema,
      z.any().meta({ description: 'License consumption token.' }),
    ),
    Beneficiary: z
      .intersection(StringSchema, z.any().meta({ description: 'License beneficiary.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CheckInLicenseRequest' })

export type CheckInLicenseRequest = z.infer<typeof CheckInLicenseRequestSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const EntitlementDataUnitSchema = z
  .enum([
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
  .meta({ ref: 'EntitlementDataUnit' })

export type EntitlementDataUnit = z.infer<typeof EntitlementDataUnitSchema>

export const EntitlementDataSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'Entitlement data name.' })),
    Value: z
      .intersection(StringSchema, z.any().meta({ description: 'Entitlement data value.' }))
      .exactOptional(),
    Unit: z.intersection(
      EntitlementDataUnitSchema,
      z.any().meta({ description: 'Entitlement data unit.' }),
    ),
  })
  .meta({ description: 'Data associated with an entitlement resource.' })
  .meta({ ref: 'EntitlementData' })

export type EntitlementData = z.infer<typeof EntitlementDataSchema>

export const EntitlementDataListSchema = z
  .array(EntitlementDataSchema)
  .meta({ ref: 'EntitlementDataList' })

export type EntitlementDataList = z.infer<typeof EntitlementDataListSchema>

export const SignedTokenSchema = z.string().min(4096).meta({ ref: 'SignedToken' })

export type SignedToken = z.infer<typeof SignedTokenSchema>

export const ISO8601DateTimeSchema = z
  .string()
  .regex(
    /^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[0-1]|0[1-9]|[1-2][0-9])T(2[0-3]|[0-1][0-9]):([0-5][0-9]):([0-5][0-9])(\.[0-9]+)?(Z|[+-](?:2[ 0-3]|[0-1][0-9]):[0-5][0-9])+$/,
  )
  .max(50)
  .meta({ ref: 'ISO8601DateTime' })

export type ISO8601DateTime = z.infer<typeof ISO8601DateTimeSchema>

export const MetadataSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'The key name.' }))
      .exactOptional(),
    Value: z
      .intersection(StringSchema, z.any().meta({ description: 'The value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes key/value pairs.' })
  .meta({ ref: 'Metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const MetadataListSchema = z.array(MetadataSchema).meta({ ref: 'MetadataList' })

export type MetadataList = z.infer<typeof MetadataListSchema>

export const CheckoutBorrowLicenseResponseSchema = z
  .object({
    LicenseArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the license.' }),
      )
      .exactOptional(),
    LicenseConsumptionToken: z
      .intersection(StringSchema, z.any().meta({ description: 'License consumption token.' }))
      .exactOptional(),
    EntitlementsAllowed: z
      .intersection(
        EntitlementDataListSchema,
        z.any().meta({ description: 'Allowed license entitlements.' }),
      )
      .exactOptional(),
    NodeId: z.intersection(StringSchema, z.any().meta({ description: 'Node ID.' })).exactOptional(),
    SignedToken: z
      .intersection(SignedTokenSchema, z.any().meta({ description: 'Signed token.' }))
      .exactOptional(),
    IssuedAt: z
      .intersection(
        ISO8601DateTimeSchema,
        z.any().meta({ description: 'Date and time at which the license checkout is issued.' }),
      )
      .exactOptional(),
    Expiration: z
      .intersection(
        ISO8601DateTimeSchema,
        z.any().meta({ description: 'Date and time at which the license checkout expires.' }),
      )
      .exactOptional(),
    CheckoutMetadata: z
      .intersection(
        MetadataListSchema,
        z.any().meta({ description: 'Information about constraints.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutBorrowLicenseResponse' })

export type CheckoutBorrowLicenseResponse = z.infer<typeof CheckoutBorrowLicenseResponseSchema>

export const DigitalSignatureMethodSchema = z
  .literal('JWT_PS384')
  .meta({ ref: 'DigitalSignatureMethod' })

export type DigitalSignatureMethod = z.infer<typeof DigitalSignatureMethodSchema>

export const ClientTokenSchema = z.string().regex(/\S+/).max(2048).meta({ ref: 'ClientToken' })

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const CheckoutBorrowLicenseRequestSchema = z
  .object({
    LicenseArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) of the license. The license must use the borrow consumption configuration.',
        }),
    ),
    Entitlements: z.intersection(
      EntitlementDataListSchema,
      z.any().meta({ description: 'License entitlements. Partial checkouts are not supported.' }),
    ),
    DigitalSignatureMethod: z.intersection(
      DigitalSignatureMethodSchema,
      z
        .any()
        .meta({
          description:
            'Digital signature method. The possible value is JSON Web Signature (JWS) algorithm PS384. For more information, see <a href="https://tools.ietf.org/html/rfc7518#section-3.5">RFC 7518 Digital Signature with RSASSA-PSS</a>.',
        }),
    ),
    NodeId: z.intersection(StringSchema, z.any().meta({ description: 'Node ID.' })).exactOptional(),
    CheckoutMetadata: z
      .intersection(
        MetadataListSchema,
        z.any().meta({ description: 'Information about constraints.' }),
      )
      .exactOptional(),
    ClientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
  })
  .meta({ ref: 'CheckoutBorrowLicenseRequest' })

export type CheckoutBorrowLicenseRequest = z.infer<typeof CheckoutBorrowLicenseRequestSchema>

export const NoEntitlementsAllowedExceptionSchema = z
  .any()
  .meta({ ref: 'NoEntitlementsAllowedException' })

export type NoEntitlementsAllowedException = z.infer<typeof NoEntitlementsAllowedExceptionSchema>

export const EntitlementNotAllowedExceptionSchema = z
  .any()
  .meta({ ref: 'EntitlementNotAllowedException' })

export type EntitlementNotAllowedException = z.infer<typeof EntitlementNotAllowedExceptionSchema>

export const UnsupportedDigitalSignatureMethodExceptionSchema = z
  .any()
  .meta({ ref: 'UnsupportedDigitalSignatureMethodException' })

export type UnsupportedDigitalSignatureMethodException = z.infer<
  typeof UnsupportedDigitalSignatureMethodExceptionSchema
>

export const RedirectExceptionSchema = z.any().meta({ ref: 'RedirectException' })

export type RedirectException = z.infer<typeof RedirectExceptionSchema>

export const CheckoutTypeSchema = z.enum(['PROVISIONAL', 'PERPETUAL']).meta({ ref: 'CheckoutType' })

export type CheckoutType = z.infer<typeof CheckoutTypeSchema>

export const CheckoutLicenseResponseSchema = z
  .object({
    CheckoutType: z
      .intersection(CheckoutTypeSchema, z.any().meta({ description: 'Checkout type.' }))
      .exactOptional(),
    LicenseConsumptionToken: z
      .intersection(StringSchema, z.any().meta({ description: 'License consumption token.' }))
      .exactOptional(),
    EntitlementsAllowed: z
      .intersection(
        EntitlementDataListSchema,
        z.any().meta({ description: 'Allowed license entitlements.' }),
      )
      .exactOptional(),
    SignedToken: z
      .intersection(SignedTokenSchema, z.any().meta({ description: 'Signed token.' }))
      .exactOptional(),
    NodeId: z.intersection(StringSchema, z.any().meta({ description: 'Node ID.' })).exactOptional(),
    IssuedAt: z
      .intersection(
        ISO8601DateTimeSchema,
        z.any().meta({ description: 'Date and time at which the license checkout is issued.' }),
      )
      .exactOptional(),
    Expiration: z
      .intersection(
        ISO8601DateTimeSchema,
        z.any().meta({ description: 'Date and time at which the license checkout expires.' }),
      )
      .exactOptional(),
    LicenseArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the checkout license.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CheckoutLicenseResponse' })

export type CheckoutLicenseResponse = z.infer<typeof CheckoutLicenseResponseSchema>

export const CheckoutLicenseRequestSchema = z
  .object({
    ProductSKU: z.intersection(StringSchema, z.any().meta({ description: 'Product SKU.' })),
    CheckoutType: z.intersection(
      CheckoutTypeSchema,
      z.any().meta({ description: 'Checkout type.' }),
    ),
    KeyFingerprint: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Key fingerprint identifying the license.' }),
    ),
    Entitlements: z.intersection(
      EntitlementDataListSchema,
      z.any().meta({ description: 'License entitlements.' }),
    ),
    ClientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
    Beneficiary: z
      .intersection(StringSchema, z.any().meta({ description: 'License beneficiary.' }))
      .exactOptional(),
    NodeId: z.intersection(StringSchema, z.any().meta({ description: 'Node ID.' })).exactOptional(),
  })
  .meta({ ref: 'CheckoutLicenseRequest' })

export type CheckoutLicenseRequest = z.infer<typeof CheckoutLicenseRequestSchema>

export const CreateGrantResponseSchema = z
  .object({
    GrantArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'Grant ARN.' }))
      .exactOptional(),
    Status: z
      .intersection(GrantStatusSchema, z.any().meta({ description: 'Grant status.' }))
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'Grant version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateGrantResponse' })

export type CreateGrantResponse = z.infer<typeof CreateGrantResponseSchema>

export const PrincipalArnListSchema = z.array(ArnSchema).length(1).meta({ ref: 'PrincipalArnList' })

export type PrincipalArnList = z.infer<typeof PrincipalArnListSchema>

export const AllowedOperationSchema = z
  .enum([
    'CreateGrant',
    'CheckoutLicense',
    'CheckoutBorrowLicense',
    'CheckInLicense',
    'ExtendConsumptionLicense',
    'ListPurchasedLicenses',
    'CreateToken',
  ])
  .meta({ ref: 'AllowedOperation' })

export type AllowedOperation = z.infer<typeof AllowedOperationSchema>

export const AllowedOperationListSchema = z
  .array(AllowedOperationSchema)
  .min(1)
  .max(7)
  .meta({ ref: 'AllowedOperationList' })

export type AllowedOperationList = z.infer<typeof AllowedOperationListSchema>

export const CreateGrantRequestSchema = z
  .object({
    ClientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
    GrantName: z.intersection(StringSchema, z.any().meta({ description: 'Grant name.' })),
    LicenseArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ),
    Principals: z.intersection(
      PrincipalArnListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The grant principals. You can specify one of the following as an Amazon Resource Name (ARN):</p> <ul> <li> <p>An Amazon Web Services account, which includes only the account specified.</p> </li> </ul> <ul> <li> <p>An organizational unit (OU), which includes all accounts in the OU.</p> </li> </ul> <ul> <li> <p>An organization, which will include all accounts across your organization.</p> </li> </ul>',
        }),
    ),
    HomeRegion: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Home Region of the grant.' }),
    ),
    AllowedOperations: z.intersection(
      AllowedOperationListSchema,
      z.any().meta({ description: 'Allowed operations for the grant.' }),
    ),
  })
  .meta({ ref: 'CreateGrantRequest' })

export type CreateGrantRequest = z.infer<typeof CreateGrantRequestSchema>

export const CreateGrantVersionResponseSchema = z
  .object({
    GrantArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'Grant ARN.' }))
      .exactOptional(),
    Status: z
      .intersection(GrantStatusSchema, z.any().meta({ description: 'Grant status.' }))
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'New version of the grant.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateGrantVersionResponse' })

export type CreateGrantVersionResponse = z.infer<typeof CreateGrantVersionResponseSchema>

export const StatusReasonMessageSchema = z
  .string()
  .regex(/[\s\S]+/)
  .max(400)
  .meta({ ref: 'StatusReasonMessage' })

export type StatusReasonMessage = z.infer<typeof StatusReasonMessageSchema>

export const ActivationOverrideBehaviorSchema = z
  .enum(['DISTRIBUTED_GRANTS_ONLY', 'ALL_GRANTS_PERMITTED_BY_ISSUER'])
  .meta({ ref: 'ActivationOverrideBehavior' })

export type ActivationOverrideBehavior = z.infer<typeof ActivationOverrideBehaviorSchema>

export const OptionsSchema = z
  .object({
    ActivationOverrideBehavior: z
      .intersection(
        ActivationOverrideBehaviorSchema,
        z
          .any()
          .meta({
            description:
              '<p>An activation option for your grant that determines the behavior of activating a grant. Activation options can only be used with granted licenses sourced from the Amazon Web Services Marketplace. Additionally, the operation must specify the value of <code>ACTIVE</code> for the <code>Status</code> parameter.</p> <ul> <li> <p>As a license administrator, you can optionally specify an <code>ActivationOverrideBehavior</code> when activating a grant.</p> </li> <li> <p>As a grantor, you can optionally specify an <code>ActivationOverrideBehavior</code> when you activate a grant for a grantee account in your organization.</p> </li> <li> <p>As a grantee, if the grantor creating the distributed grant doesn’t specify an <code>ActivationOverrideBehavior</code>, you can optionally specify one when you are activating the grant.</p> </li> </ul> <dl> <dt>DISTRIBUTED_GRANTS_ONLY</dt> <dd> <p>Use this value to activate a grant without replacing any member account’s active grants for the same product.</p> </dd> <dt>ALL_GRANTS_PERMITTED_BY_ISSUER</dt> <dd> <p>Use this value to activate a grant and disable other active grants in any member accounts for the same product. This action will also replace their previously activated grants with this activated grant.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The options you can specify when you create a new version of a grant, such as activation override behavior. For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager</a> in the <i>License Manager User Guide</i>.',
  })
  .meta({ ref: 'Options' })

export type Options = z.infer<typeof OptionsSchema>

export const CreateGrantVersionRequestSchema = z
  .object({
    ClientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
    GrantArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ),
    GrantName: z
      .intersection(StringSchema, z.any().meta({ description: 'Grant name.' }))
      .exactOptional(),
    AllowedOperations: z
      .intersection(
        AllowedOperationListSchema,
        z.any().meta({ description: 'Allowed operations for the grant.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(GrantStatusSchema, z.any().meta({ description: 'Grant status.' }))
      .exactOptional(),
    StatusReason: z
      .intersection(
        StatusReasonMessageSchema,
        z.any().meta({ description: 'Grant status reason.' }),
      )
      .exactOptional(),
    SourceVersion: z
      .intersection(StringSchema, z.any().meta({ description: 'Current version of the grant.' }))
      .exactOptional(),
    Options: z
      .intersection(
        OptionsSchema,
        z.any().meta({ description: 'The options specified for the grant.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateGrantVersionRequest' })

export type CreateGrantVersionRequest = z.infer<typeof CreateGrantVersionRequestSchema>

export const LicenseStatusSchema = z
  .enum([
    'AVAILABLE',
    'PENDING_AVAILABLE',
    'DEACTIVATED',
    'SUSPENDED',
    'EXPIRED',
    'PENDING_DELETE',
    'DELETED',
  ])
  .meta({ ref: 'LicenseStatus' })

export type LicenseStatus = z.infer<typeof LicenseStatusSchema>

export const CreateLicenseResponseSchema = z
  .object({
    LicenseArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the license.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(LicenseStatusSchema, z.any().meta({ description: 'License status.' }))
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'License version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateLicenseResponse' })

export type CreateLicenseResponse = z.infer<typeof CreateLicenseResponseSchema>

export const IssuerSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'Issuer name.' })),
    SignKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Asymmetric KMS key from Key Management Service. The KMS key must have a key usage of sign and verify, and support the RSASSA-PSS SHA-256 signing algorithm.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about the issuer of a license.' })
  .meta({ ref: 'Issuer' })

export type Issuer = z.infer<typeof IssuerSchema>

export const DatetimeRangeSchema = z
  .object({
    Begin: z.intersection(
      ISO8601DateTimeSchema,
      z.any().meta({ description: 'Start of the time range.' }),
    ),
    End: z
      .intersection(ISO8601DateTimeSchema, z.any().meta({ description: 'End of the time range.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes a time range, in ISO8601-UTC format.' })
  .meta({ ref: 'DatetimeRange' })

export type DatetimeRange = z.infer<typeof DatetimeRangeSchema>

export const LongSchema = z.int().meta({ ref: 'Long' })

export type Long = z.infer<typeof LongSchema>

export const BoxBooleanSchema = z.boolean().meta({ ref: 'BoxBoolean' })

export type BoxBoolean = z.infer<typeof BoxBooleanSchema>

export const EntitlementUnitSchema = z
  .enum([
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
  .meta({ ref: 'EntitlementUnit' })

export type EntitlementUnit = z.infer<typeof EntitlementUnitSchema>

export const EntitlementSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'Entitlement name.' })),
    Value: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Entitlement resource. Use only if the unit is None.' }),
      )
      .exactOptional(),
    MaxCount: z
      .intersection(
        LongSchema,
        z.any().meta({ description: 'Maximum entitlement count. Use if the unit is not None.' }),
      )
      .exactOptional(),
    Overage: z
      .intersection(
        BoxBooleanSchema,
        z.any().meta({ description: 'Indicates whether overages are allowed.' }),
      )
      .exactOptional(),
    Unit: z.intersection(EntitlementUnitSchema, z.any().meta({ description: 'Entitlement unit.' })),
    AllowCheckIn: z
      .intersection(
        BoxBooleanSchema,
        z.any().meta({ description: 'Indicates whether check-ins are allowed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a resource entitled for use with a license.' })
  .meta({ ref: 'Entitlement' })

export type Entitlement = z.infer<typeof EntitlementSchema>

export const EntitlementListSchema = z.array(EntitlementSchema).meta({ ref: 'EntitlementList' })

export type EntitlementList = z.infer<typeof EntitlementListSchema>

export const RenewTypeSchema = z.enum(['None', 'Weekly', 'Monthly']).meta({ ref: 'RenewType' })

export type RenewType = z.infer<typeof RenewTypeSchema>

export const BoxIntegerSchema = z.int().meta({ ref: 'BoxInteger' })

export type BoxInteger = z.infer<typeof BoxIntegerSchema>

export const ProvisionalConfigurationSchema = z
  .object({
    MaxTimeToLiveInMinutes: z.intersection(
      BoxIntegerSchema,
      z.any().meta({ description: 'Maximum time for the provisional configuration, in minutes.' }),
    ),
  })
  .meta({ description: 'Details about a provisional configuration.' })
  .meta({ ref: 'ProvisionalConfiguration' })

export type ProvisionalConfiguration = z.infer<typeof ProvisionalConfigurationSchema>

export const BorrowConfigurationSchema = z
  .object({
    AllowEarlyCheckIn: z.intersection(
      BoxBooleanSchema,
      z.any().meta({ description: 'Indicates whether early check-ins are allowed.' }),
    ),
    MaxTimeToLiveInMinutes: z.intersection(
      BoxIntegerSchema,
      z.any().meta({ description: 'Maximum time for the borrow configuration, in minutes.' }),
    ),
  })
  .meta({ description: 'Details about a borrow configuration.' })
  .meta({ ref: 'BorrowConfiguration' })

export type BorrowConfiguration = z.infer<typeof BorrowConfigurationSchema>

export const ConsumptionConfigurationSchema = z
  .object({
    RenewType: z
      .intersection(RenewTypeSchema, z.any().meta({ description: 'Renewal frequency.' }))
      .exactOptional(),
    ProvisionalConfiguration: z
      .intersection(
        ProvisionalConfigurationSchema,
        z.any().meta({ description: 'Details about a provisional configuration.' }),
      )
      .exactOptional(),
    BorrowConfiguration: z
      .intersection(
        BorrowConfigurationSchema,
        z.any().meta({ description: 'Details about a borrow configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a consumption configuration.' })
  .meta({ ref: 'ConsumptionConfiguration' })

export type ConsumptionConfiguration = z.infer<typeof ConsumptionConfigurationSchema>

export const CreateLicenseRequestSchema = z
  .object({
    LicenseName: z.intersection(StringSchema, z.any().meta({ description: 'License name.' })),
    ProductName: z.intersection(StringSchema, z.any().meta({ description: 'Product name.' })),
    ProductSKU: z.intersection(StringSchema, z.any().meta({ description: 'Product SKU.' })),
    Issuer: z.intersection(IssuerSchema, z.any().meta({ description: 'License issuer.' })),
    HomeRegion: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Home Region for the license.' }),
    ),
    Validity: z.intersection(
      DatetimeRangeSchema,
      z
        .any()
        .meta({
          description:
            'Date and time range during which the license is valid, in ISO8601-UTC format.',
        }),
    ),
    Entitlements: z.intersection(
      EntitlementListSchema,
      z.any().meta({ description: 'License entitlements.' }),
    ),
    Beneficiary: z.intersection(
      StringSchema,
      z.any().meta({ description: 'License beneficiary.' }),
    ),
    ConsumptionConfiguration: z.intersection(
      ConsumptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration for consumption of the license. Choose a provisional configuration for workloads running with continuous connectivity. Choose a borrow configuration for workloads with offline usage.',
        }),
    ),
    LicenseMetadata: z
      .intersection(
        MetadataListSchema,
        z.any().meta({ description: 'Information about the license.' }),
      )
      .exactOptional(),
    ClientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
  })
  .meta({ ref: 'CreateLicenseRequest' })

export type CreateLicenseRequest = z.infer<typeof CreateLicenseRequestSchema>

export const CreateLicenseConfigurationResponseSchema = z
  .object({
    LicenseConfigurationArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLicenseConfigurationResponse' })

export type CreateLicenseConfigurationResponse = z.infer<
  typeof CreateLicenseConfigurationResponseSchema
>

export const LicenseCountingTypeSchema = z
  .enum(['vCPU', 'Instance', 'Core', 'Socket'])
  .meta({ ref: 'LicenseCountingType' })

export type LicenseCountingType = z.infer<typeof LicenseCountingTypeSchema>

export const BoxLongSchema = z.int().meta({ ref: 'BoxLong' })

export type BoxLong = z.infer<typeof BoxLongSchema>

export const StringListSchema = z.array(StringSchema).meta({ ref: 'StringList' })

export type StringList = z.infer<typeof StringListSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(StringSchema, z.any().meta({ description: 'Tag key.' })).exactOptional(),
    Value: z
      .intersection(StringSchema, z.any().meta({ description: 'Tag value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Details about a tag for a license configuration.' })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema).meta({ ref: 'TagList' })

export type TagList = z.infer<typeof TagListSchema>

export const ProductInformationFilterSchema = z
  .object({
    ProductInformationFilterName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Filter name.' }),
    ),
    ProductInformationFilterValue: z
      .intersection(StringListSchema, z.any().meta({ description: 'Filter value.' }))
      .exactOptional(),
    ProductInformationFilterComparator: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Logical operator.' }),
    ),
  })
  .meta({ description: 'Describes product information filters.' })
  .meta({ ref: 'ProductInformationFilter' })

export type ProductInformationFilter = z.infer<typeof ProductInformationFilterSchema>

export const ProductInformationFilterListSchema = z
  .array(ProductInformationFilterSchema)
  .meta({ ref: 'ProductInformationFilterList' })

export type ProductInformationFilterList = z.infer<typeof ProductInformationFilterListSchema>

export const ProductInformationSchema = z
  .object({
    ResourceType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Resource type. The possible values are <code>SSM_MANAGED</code> | <code>RDS</code>.',
        }),
    ),
    ProductInformationFilterList: z.intersection(
      ProductInformationFilterListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A Product information filter consists of a <code>ProductInformationFilterComparator</code> which is a logical operator, a <code>ProductInformationFilterName</code> which specifies the type of filter being declared, and a <code>ProductInformationFilterValue</code> that specifies the value to filter on. </p> <p>Accepted values for <code>ProductInformationFilterName</code> are listed here along with descriptions and valid options for <code>ProductInformationFilterComparator</code>. </p> <p>The following filters and are supported when the resource type is <code>SSM_MANAGED</code>:</p> <ul> <li> <p> <code>Application Name</code> - The name of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Application Publisher</code> - The publisher of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Application Version</code> - The version of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Platform Name</code> - The name of the platform. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Platform Type</code> - The platform type. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Tag:key</code> - The key of a tag attached to an Amazon Web Services resource you wish to exclude from automated discovery. Logical operator is <code>NOT_EQUALS</code>. The key for your tag must be appended to <code>Tag:</code> following the example: <code>Tag:name-of-your-key</code>. <code>ProductInformationFilterValue</code> is optional if you are not using values for the key. </p> </li> <li> <p> <code>AccountId</code> - The 12-digit ID of an Amazon Web Services account you wish to exclude from automated discovery. Logical operator is <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>License Included</code> - The type of license included. Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>. Possible values are: <code>sql-server-enterprise</code> | <code>sql-server-standard</code> | <code>sql-server-web</code> | <code>windows-server-datacenter</code>.</p> </li> </ul> <p>The following filters and logical operators are supported when the resource type is <code>RDS</code>:</p> <ul> <li> <p> <code>Engine Edition</code> - The edition of the database engine. Logical operator is <code>EQUALS</code>. Possible values are: <code>oracle-ee</code> | <code>oracle-se</code> | <code>oracle-se1</code> | <code>oracle-se2</code>.</p> </li> <li> <p> <code>License Pack</code> - The license pack. Logical operator is <code>EQUALS</code>. Possible values are: <code>data guard</code> | <code>diagnostic pack sqlt</code> | <code>tuning pack sqlt</code> | <code>ols</code> | <code>olap</code>.</p> </li> </ul>',
        }),
    ),
  })
  .meta({ description: 'Describes product information for a license configuration.' })
  .meta({ ref: 'ProductInformation' })

export type ProductInformation = z.infer<typeof ProductInformationSchema>

export const ProductInformationListSchema = z
  .array(ProductInformationSchema)
  .meta({ ref: 'ProductInformationList' })

export type ProductInformationList = z.infer<typeof ProductInformationListSchema>

export const CreateLicenseConfigurationRequestSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Name of the license configuration.' }),
    ),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Description of the license configuration.' }),
      )
      .exactOptional(),
    LicenseCountingType: z.intersection(
      LicenseCountingTypeSchema,
      z.any().meta({ description: 'Dimension used to track the license inventory.' }),
    ),
    LicenseCount: z
      .intersection(
        BoxLongSchema,
        z.any().meta({ description: 'Number of licenses managed by the license configuration.' }),
      )
      .exactOptional(),
    LicenseCountHardLimit: z
      .intersection(
        BoxBooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether hard or soft license enforcement is used. Exceeding a hard limit blocks the launch of new instances.',
          }),
      )
      .exactOptional(),
    LicenseRules: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              '<p>License rules. The syntax is #name=value (for example, #allowedTenancy=EC2-DedicatedHost). The available rules vary by dimension, as follows.</p> <ul> <li> <p> <code>Cores</code> dimension: <code>allowedTenancy</code> | <code>licenseAffinityToHost</code> | <code>maximumCores</code> | <code>minimumCores</code> </p> </li> <li> <p> <code>Instances</code> dimension: <code>allowedTenancy</code> | <code>maximumCores</code> | <code>minimumCores</code> | <code>maximumSockets</code> | <code>minimumSockets</code> | <code>maximumVcpus</code> | <code>minimumVcpus</code> </p> </li> <li> <p> <code>Sockets</code> dimension: <code>allowedTenancy</code> | <code>licenseAffinityToHost</code> | <code>maximumSockets</code> | <code>minimumSockets</code> </p> </li> <li> <p> <code>vCPUs</code> dimension: <code>allowedTenancy</code> | <code>honorVcpuOptimization</code> | <code>maximumVcpus</code> | <code>minimumVcpus</code> </p> </li> </ul> <p>The unit for <code>licenseAffinityToHost</code> is days and the range is 1 to 180. The possible values for <code>allowedTenancy</code> are <code>EC2-Default</code>, <code>EC2-DedicatedHost</code>, and <code>EC2-DedicatedInstance</code>. The possible values for <code>honorVcpuOptimization</code> are <code>True</code> and <code>False</code>.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags to add to the license configuration.' }),
      )
      .exactOptional(),
    DisassociateWhenNotFound: z
      .intersection(
        BoxBooleanSchema,
        z
          .any()
          .meta({
            description: 'When true, disassociates a resource when software is uninstalled.',
          }),
      )
      .exactOptional(),
    ProductInformationList: z
      .intersection(
        ProductInformationListSchema,
        z.any().meta({ description: 'Product information.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLicenseConfigurationRequest' })

export type CreateLicenseConfigurationRequest = z.infer<
  typeof CreateLicenseConfigurationRequestSchema
>

export const LicenseConversionTaskIdSchema = z
  .string()
  .regex(/^lct-[a-zA-Z0-9]*/)
  .max(50)
  .meta({ ref: 'LicenseConversionTaskId' })

export type LicenseConversionTaskId = z.infer<typeof LicenseConversionTaskIdSchema>

export const CreateLicenseConversionTaskForResourceResponseSchema = z
  .object({
    LicenseConversionTaskId: z
      .intersection(
        LicenseConversionTaskIdSchema,
        z.any().meta({ description: 'The ID of the created license type conversion task.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLicenseConversionTaskForResourceResponse' })

export type CreateLicenseConversionTaskForResourceResponse = z.infer<
  typeof CreateLicenseConversionTaskForResourceResponseSchema
>

export const UsageOperationSchema = z.string().max(50).meta({ ref: 'UsageOperation' })

export type UsageOperation = z.infer<typeof UsageOperationSchema>

export const LicenseConversionContextSchema = z
  .object({
    UsageOperation: z
      .intersection(
        UsageOperationSchema,
        z
          .any()
          .meta({
            description:
              'The Usage operation value that corresponds to the license type you are converting your resource from. For more information about which platforms correspond to which usage operation values see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-info-fields.html#billing-info">Sample data: usage operation by platform </a> ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a license type conversion task.' })
  .meta({ ref: 'LicenseConversionContext' })

export type LicenseConversionContext = z.infer<typeof LicenseConversionContextSchema>

export const CreateLicenseConversionTaskForResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) of the resource you are converting the license type for.',
        }),
    ),
    SourceLicenseContext: z.intersection(
      LicenseConversionContextSchema,
      z
        .any()
        .meta({
          description:
            'Information that identifies the license type you are converting from. For the structure of the source license, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/conversion-procedures.html#conversion-cli">Convert a license type using the CLI </a> in the <i>License Manager User Guide</i>.',
        }),
    ),
    DestinationLicenseContext: z.intersection(
      LicenseConversionContextSchema,
      z
        .any()
        .meta({
          description:
            'Information that identifies the license type you are converting to. For the structure of the destination license, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/conversion-procedures.html#conversion-cli">Convert a license type using the CLI </a> in the <i>License Manager User Guide</i>.',
        }),
    ),
  })
  .meta({ ref: 'CreateLicenseConversionTaskForResourceRequest' })

export type CreateLicenseConversionTaskForResourceRequest = z.infer<
  typeof CreateLicenseConversionTaskForResourceRequestSchema
>

export const CreateLicenseManagerReportGeneratorResponseSchema = z
  .object({
    LicenseManagerReportGeneratorArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the new report generator.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLicenseManagerReportGeneratorResponse' })

export type CreateLicenseManagerReportGeneratorResponse = z.infer<
  typeof CreateLicenseManagerReportGeneratorResponseSchema
>

export const ReportGeneratorNameSchema = z
  .string()
  .min(1)
  .max(100)
  .meta({ ref: 'ReportGeneratorName' })

export type ReportGeneratorName = z.infer<typeof ReportGeneratorNameSchema>

export const ReportTypeSchema = z
  .enum(['LicenseConfigurationSummaryReport', 'LicenseConfigurationUsageReport'])
  .meta({ ref: 'ReportType' })

export type ReportType = z.infer<typeof ReportTypeSchema>

export const ReportTypeListSchema = z.array(ReportTypeSchema).meta({ ref: 'ReportTypeList' })

export type ReportTypeList = z.infer<typeof ReportTypeListSchema>

export const ArnListSchema = z.array(ArnSchema).meta({ ref: 'ArnList' })

export type ArnList = z.infer<typeof ArnListSchema>

export const ReportContextSchema = z
  .object({
    licenseConfigurationArns: z.intersection(
      ArnListSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) of the license configuration that this generator reports on.',
        }),
    ),
  })
  .meta({ description: 'Details of the license configuration that this generator reports on.' })
  .meta({ ref: 'ReportContext' })

export type ReportContext = z.infer<typeof ReportContextSchema>

export const IntegerSchema = z.int().meta({ ref: 'Integer' })

export type Integer = z.infer<typeof IntegerSchema>

export const ReportFrequencyTypeSchema = z
  .enum(['DAY', 'WEEK', 'MONTH'])
  .meta({ ref: 'ReportFrequencyType' })

export type ReportFrequencyType = z.infer<typeof ReportFrequencyTypeSchema>

export const ReportFrequencySchema = z
  .object({
    value: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Number of times within the frequency period that a report is generated. The only supported value is <code>1</code>.',
          }),
      )
      .exactOptional(),
    period: z
      .intersection(
        ReportFrequencyTypeSchema,
        z
          .any()
          .meta({
            description:
              'Time period between each report. The period can be daily, weekly, or monthly.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about how frequently reports are generated.' })
  .meta({ ref: 'ReportFrequency' })

export type ReportFrequency = z.infer<typeof ReportFrequencySchema>

export const ClientRequestTokenSchema = z
  .string()
  .min(1)
  .max(36)
  .meta({ ref: 'ClientRequestToken' })

export type ClientRequestToken = z.infer<typeof ClientRequestTokenSchema>

export const CreateLicenseManagerReportGeneratorRequestSchema = z
  .object({
    ReportGeneratorName: z.intersection(
      ReportGeneratorNameSchema,
      z.any().meta({ description: 'Name of the report generator.' }),
    ),
    Type: z.intersection(
      ReportTypeListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Type of reports to generate. The following report types an be generated:</p> <ul> <li> <p>License configuration report - Reports the number and details of consumed licenses for a license configuration.</p> </li> <li> <p>Resource report - Reports the tracked licenses and resource consumption for a license configuration.</p> </li> </ul>',
        }),
    ),
    ReportContext: z.intersection(
      ReportContextSchema,
      z
        .any()
        .meta({
          description: 'Defines the type of license configuration the report generator tracks.',
        }),
    ),
    ReportFrequency: z.intersection(
      ReportFrequencySchema,
      z
        .any()
        .meta({
          description:
            'Frequency by which reports are generated. Reports can be generated daily, monthly, or weekly.',
        }),
    ),
    ClientToken: z.intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Description of the report generator.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags to add to the report generator.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateLicenseManagerReportGeneratorRequest' })

export type CreateLicenseManagerReportGeneratorRequest = z.infer<
  typeof CreateLicenseManagerReportGeneratorRequestSchema
>

export const CreateLicenseVersionResponseSchema = z
  .object({
    LicenseArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'License ARN.' }))
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'New version of the license.' }))
      .exactOptional(),
    Status: z
      .intersection(LicenseStatusSchema, z.any().meta({ description: 'License status.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateLicenseVersionResponse' })

export type CreateLicenseVersionResponse = z.infer<typeof CreateLicenseVersionResponseSchema>

export const CreateLicenseVersionRequestSchema = z
  .object({
    LicenseArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ),
    LicenseName: z.intersection(StringSchema, z.any().meta({ description: 'License name.' })),
    ProductName: z.intersection(StringSchema, z.any().meta({ description: 'Product name.' })),
    Issuer: z.intersection(IssuerSchema, z.any().meta({ description: 'License issuer.' })),
    HomeRegion: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Home Region of the license.' }),
    ),
    Validity: z.intersection(
      DatetimeRangeSchema,
      z
        .any()
        .meta({
          description:
            'Date and time range during which the license is valid, in ISO8601-UTC format.',
        }),
    ),
    LicenseMetadata: z
      .intersection(
        MetadataListSchema,
        z.any().meta({ description: 'Information about the license.' }),
      )
      .exactOptional(),
    Entitlements: z.intersection(
      EntitlementListSchema,
      z.any().meta({ description: 'License entitlements.' }),
    ),
    ConsumptionConfiguration: z.intersection(
      ConsumptionConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration for consumption of the license. Choose a provisional configuration for workloads running with continuous connectivity. Choose a borrow configuration for workloads with offline usage.',
        }),
    ),
    Status: z.intersection(LicenseStatusSchema, z.any().meta({ description: 'License status.' })),
    ClientToken: z.intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
    SourceVersion: z
      .intersection(StringSchema, z.any().meta({ description: 'Current version of the license.' }))
      .exactOptional(),
  })
  .meta({ ref: 'CreateLicenseVersionRequest' })

export type CreateLicenseVersionRequest = z.infer<typeof CreateLicenseVersionRequestSchema>

export const TokenTypeSchema = z.literal('REFRESH_TOKEN').meta({ ref: 'TokenType' })

export type TokenType = z.infer<typeof TokenTypeSchema>

export const TokenStringSchema = z.string().regex(/\S+/).max(4096).meta({ ref: 'TokenString' })

export type TokenString = z.infer<typeof TokenStringSchema>

export const CreateTokenResponseSchema = z
  .object({
    TokenId: z
      .intersection(StringSchema, z.any().meta({ description: 'Token ID.' }))
      .exactOptional(),
    TokenType: z
      .intersection(TokenTypeSchema, z.any().meta({ description: 'Token type.' }))
      .exactOptional(),
    Token: z
      .intersection(
        TokenStringSchema,
        z.any().meta({ description: 'Refresh token, encoded as a JWT token.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateTokenResponse' })

export type CreateTokenResponse = z.infer<typeof CreateTokenResponseSchema>

export const MaxSize3StringListSchema = z
  .array(StringSchema)
  .max(3)
  .meta({ ref: 'MaxSize3StringList' })

export type MaxSize3StringList = z.infer<typeof MaxSize3StringListSchema>

export const CreateTokenRequestSchema = z
  .object({
    LicenseArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) of the license. The ARN is mapped to the aud claim of the JWT token.',
        }),
    ),
    RoleArns: z
      .intersection(
        ArnListSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the IAM roles to embed in the token. License Manager does not check whether the roles are in use.',
          }),
      )
      .exactOptional(),
    ExpirationInDays: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              'Token expiration, in days, counted from token creation. The default is 365 days.',
          }),
      )
      .exactOptional(),
    TokenProperties: z
      .intersection(
        MaxSize3StringListSchema,
        z
          .any()
          .meta({
            description:
              'Data specified by the caller to be included in the JWT token. The data is mapped to the amr claim of the JWT token.',
          }),
      )
      .exactOptional(),
    ClientToken: z.intersection(
      ClientTokenSchema,
      z.any().meta({ description: 'Idempotency token, valid for 10 minutes.' }),
    ),
  })
  .meta({ ref: 'CreateTokenRequest' })

export type CreateTokenRequest = z.infer<typeof CreateTokenRequestSchema>

export const DeleteGrantResponseSchema = z
  .object({
    GrantArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'Grant ARN.' }))
      .exactOptional(),
    Status: z
      .intersection(GrantStatusSchema, z.any().meta({ description: 'Grant status.' }))
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'Grant version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'DeleteGrantResponse' })

export type DeleteGrantResponse = z.infer<typeof DeleteGrantResponseSchema>

export const DeleteGrantRequestSchema = z
  .object({
    GrantArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ),
    StatusReason: z
      .intersection(
        StatusReasonMessageSchema,
        z.any().meta({ description: 'The Status reason for the delete request.' }),
      )
      .exactOptional(),
    Version: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Current version of the grant.' }),
    ),
  })
  .meta({ ref: 'DeleteGrantRequest' })

export type DeleteGrantRequest = z.infer<typeof DeleteGrantRequestSchema>

export const LicenseDeletionStatusSchema = z
  .enum(['PENDING_DELETE', 'DELETED'])
  .meta({ ref: 'LicenseDeletionStatus' })

export type LicenseDeletionStatus = z.infer<typeof LicenseDeletionStatusSchema>

export const DeleteLicenseResponseSchema = z
  .object({
    Status: z
      .intersection(LicenseDeletionStatusSchema, z.any().meta({ description: 'License status.' }))
      .exactOptional(),
    DeletionDate: z
      .intersection(
        ISO8601DateTimeSchema,
        z.any().meta({ description: 'Date when the license is deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DeleteLicenseResponse' })

export type DeleteLicenseResponse = z.infer<typeof DeleteLicenseResponseSchema>

export const DeleteLicenseRequestSchema = z
  .object({
    LicenseArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ),
    SourceVersion: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Current version of the license.' }),
    ),
  })
  .meta({ ref: 'DeleteLicenseRequest' })

export type DeleteLicenseRequest = z.infer<typeof DeleteLicenseRequestSchema>

export const DeleteLicenseConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteLicenseConfigurationResponse' })

export type DeleteLicenseConfigurationResponse = z.infer<
  typeof DeleteLicenseConfigurationResponseSchema
>

export const DeleteLicenseConfigurationRequestSchema = z
  .object({
    LicenseConfigurationArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'ID of the license configuration.' }),
    ),
  })
  .meta({ ref: 'DeleteLicenseConfigurationRequest' })

export type DeleteLicenseConfigurationRequest = z.infer<
  typeof DeleteLicenseConfigurationRequestSchema
>

export const DeleteLicenseManagerReportGeneratorResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteLicenseManagerReportGeneratorResponse' })

export type DeleteLicenseManagerReportGeneratorResponse = z.infer<
  typeof DeleteLicenseManagerReportGeneratorResponseSchema
>

export const DeleteLicenseManagerReportGeneratorRequestSchema = z
  .object({
    LicenseManagerReportGeneratorArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Amazon Resource Name (ARN) of the report generator to be deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteLicenseManagerReportGeneratorRequest' })

export type DeleteLicenseManagerReportGeneratorRequest = z.infer<
  typeof DeleteLicenseManagerReportGeneratorRequestSchema
>

export const DeleteTokenResponseSchema = z.object({}).meta({ ref: 'DeleteTokenResponse' })

export type DeleteTokenResponse = z.infer<typeof DeleteTokenResponseSchema>

export const DeleteTokenRequestSchema = z
  .object({ TokenId: z.intersection(StringSchema, z.any().meta({ description: 'Token ID.' })) })
  .meta({ ref: 'DeleteTokenRequest' })

export type DeleteTokenRequest = z.infer<typeof DeleteTokenRequestSchema>

export const ExtendLicenseConsumptionResponseSchema = z
  .object({
    LicenseConsumptionToken: z
      .intersection(StringSchema, z.any().meta({ description: 'License consumption token.' }))
      .exactOptional(),
    Expiration: z
      .intersection(
        ISO8601DateTimeSchema,
        z.any().meta({ description: 'Date and time at which the license consumption expires.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ExtendLicenseConsumptionResponse' })

export type ExtendLicenseConsumptionResponse = z.infer<
  typeof ExtendLicenseConsumptionResponseSchema
>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const ExtendLicenseConsumptionRequestSchema = z
  .object({
    LicenseConsumptionToken: z.intersection(
      StringSchema,
      z.any().meta({ description: 'License consumption token.' }),
    ),
    DryRun: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Checks whether you have the required permissions for the action, without actually making the request. Provides an error response if you do not have the required permissions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ExtendLicenseConsumptionRequest' })

export type ExtendLicenseConsumptionRequest = z.infer<typeof ExtendLicenseConsumptionRequestSchema>

export const GetAccessTokenResponseSchema = z
  .object({
    AccessToken: z
      .intersection(TokenStringSchema, z.any().meta({ description: 'Temporary access token.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetAccessTokenResponse' })

export type GetAccessTokenResponse = z.infer<typeof GetAccessTokenResponseSchema>

export const GetAccessTokenRequestSchema = z
  .object({
    Token: z.intersection(
      TokenStringSchema,
      z.any().meta({ description: 'Refresh token, encoded as a JWT token.' }),
    ),
    TokenProperties: z
      .intersection(
        MaxSize3StringListSchema,
        z
          .any()
          .meta({
            description: 'Token properties to validate against those present in the JWT token.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetAccessTokenRequest' })

export type GetAccessTokenRequest = z.infer<typeof GetAccessTokenRequestSchema>

export const GrantSchema = z
  .object({
    GrantArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ),
    GrantName: z.intersection(StringSchema, z.any().meta({ description: 'Grant name.' })),
    ParentArn: z.intersection(ArnSchema, z.any().meta({ description: 'Parent ARN.' })),
    LicenseArn: z.intersection(ArnSchema, z.any().meta({ description: 'License ARN.' })),
    GranteePrincipalArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The grantee principal ARN.' }),
    ),
    HomeRegion: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Home Region of the grant.' }),
    ),
    GrantStatus: z.intersection(GrantStatusSchema, z.any().meta({ description: 'Grant status.' })),
    StatusReason: z
      .intersection(
        StatusReasonMessageSchema,
        z.any().meta({ description: 'Grant status reason.' }),
      )
      .exactOptional(),
    Version: z.intersection(StringSchema, z.any().meta({ description: 'Grant version.' })),
    GrantedOperations: z.intersection(
      AllowedOperationListSchema,
      z.any().meta({ description: 'Granted operations.' }),
    ),
    Options: z
      .intersection(
        OptionsSchema,
        z.any().meta({ description: 'The options specified for the grant.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a grant.' })
  .meta({ ref: 'Grant' })

export type Grant = z.infer<typeof GrantSchema>

export const GetGrantResponseSchema = z
  .object({
    Grant: z
      .intersection(GrantSchema, z.any().meta({ description: 'Grant details.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetGrantResponse' })

export type GetGrantResponse = z.infer<typeof GetGrantResponseSchema>

export const GetGrantRequestSchema = z
  .object({
    GrantArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'Grant version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetGrantRequest' })

export type GetGrantRequest = z.infer<typeof GetGrantRequestSchema>

export const IssuerDetailsSchema = z
  .object({
    Name: z
      .intersection(StringSchema, z.any().meta({ description: 'Issuer name.' }))
      .exactOptional(),
    SignKey: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Asymmetric KMS key from Key Management Service. The KMS key must have a key usage of sign and verify, and support the RSASSA-PSS SHA-256 signing algorithm.',
          }),
      )
      .exactOptional(),
    KeyFingerprint: z
      .intersection(StringSchema, z.any().meta({ description: 'Issuer key fingerprint.' }))
      .exactOptional(),
  })
  .meta({ description: 'Details associated with the issuer of a license.' })
  .meta({ ref: 'IssuerDetails' })

export type IssuerDetails = z.infer<typeof IssuerDetailsSchema>

export const LicenseSchema = z
  .object({
    LicenseArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the license.' }),
      )
      .exactOptional(),
    LicenseName: z
      .intersection(StringSchema, z.any().meta({ description: 'License name.' }))
      .exactOptional(),
    ProductName: z
      .intersection(StringSchema, z.any().meta({ description: 'Product name.' }))
      .exactOptional(),
    ProductSKU: z
      .intersection(StringSchema, z.any().meta({ description: 'Product SKU.' }))
      .exactOptional(),
    Issuer: z
      .intersection(IssuerDetailsSchema, z.any().meta({ description: 'License issuer.' }))
      .exactOptional(),
    HomeRegion: z
      .intersection(StringSchema, z.any().meta({ description: 'Home Region of the license.' }))
      .exactOptional(),
    Status: z
      .intersection(LicenseStatusSchema, z.any().meta({ description: 'License status.' }))
      .exactOptional(),
    Validity: z
      .intersection(
        DatetimeRangeSchema,
        z
          .any()
          .meta({
            description:
              'Date and time range during which the license is valid, in ISO8601-UTC format.',
          }),
      )
      .exactOptional(),
    Beneficiary: z
      .intersection(StringSchema, z.any().meta({ description: 'License beneficiary.' }))
      .exactOptional(),
    Entitlements: z
      .intersection(EntitlementListSchema, z.any().meta({ description: 'License entitlements.' }))
      .exactOptional(),
    ConsumptionConfiguration: z
      .intersection(
        ConsumptionConfigurationSchema,
        z.any().meta({ description: 'Configuration for consumption of the license.' }),
      )
      .exactOptional(),
    LicenseMetadata: z
      .intersection(MetadataListSchema, z.any().meta({ description: 'License metadata.' }))
      .exactOptional(),
    CreateTime: z
      .intersection(ISO8601DateTimeSchema, z.any().meta({ description: 'License creation time.' }))
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'License version.' }))
      .exactOptional(),
  })
  .meta({ description: 'Software license that is managed in License Manager.' })
  .meta({ ref: 'License' })

export type License = z.infer<typeof LicenseSchema>

export const GetLicenseResponseSchema = z
  .object({
    License: z
      .intersection(LicenseSchema, z.any().meta({ description: 'License details.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetLicenseResponse' })

export type GetLicenseResponse = z.infer<typeof GetLicenseResponseSchema>

export const GetLicenseRequestSchema = z
  .object({
    LicenseArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'License version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetLicenseRequest' })

export type GetLicenseRequest = z.infer<typeof GetLicenseRequestSchema>

export const ResourceTypeSchema = z
  .enum(['EC2_INSTANCE', 'EC2_HOST', 'EC2_AMI', 'RDS', 'SYSTEMS_MANAGER_MANAGED_INSTANCE'])
  .meta({ ref: 'ResourceType' })

export type ResourceType = z.infer<typeof ResourceTypeSchema>

export const ConsumedLicenseSummarySchema = z
  .object({
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'Resource type of the resource consuming a license.' }),
      )
      .exactOptional(),
    ConsumedLicenses: z
      .intersection(
        BoxLongSchema,
        z.any().meta({ description: 'Number of licenses consumed by the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about license consumption.' })
  .meta({ ref: 'ConsumedLicenseSummary' })

export type ConsumedLicenseSummary = z.infer<typeof ConsumedLicenseSummarySchema>

export const ConsumedLicenseSummaryListSchema = z
  .array(ConsumedLicenseSummarySchema)
  .meta({ ref: 'ConsumedLicenseSummaryList' })

export type ConsumedLicenseSummaryList = z.infer<typeof ConsumedLicenseSummaryListSchema>

export const ManagedResourceSummarySchema = z
  .object({
    ResourceType: z
      .intersection(
        ResourceTypeSchema,
        z.any().meta({ description: 'Type of resource associated with a license.' }),
      )
      .exactOptional(),
    AssociationCount: z
      .intersection(
        BoxLongSchema,
        z.any().meta({ description: 'Number of resources associated with licenses.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a managed resource.' })
  .meta({ ref: 'ManagedResourceSummary' })

export type ManagedResourceSummary = z.infer<typeof ManagedResourceSummarySchema>

export const ManagedResourceSummaryListSchema = z
  .array(ManagedResourceSummarySchema)
  .meta({ ref: 'ManagedResourceSummaryList' })

export type ManagedResourceSummaryList = z.infer<typeof ManagedResourceSummaryListSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'DateTime' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const AutomatedDiscoveryInformationSchema = z
  .object({
    LastRunTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Time that automated discovery last ran.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes automated discovery.' })
  .meta({ ref: 'AutomatedDiscoveryInformation' })

export type AutomatedDiscoveryInformation = z.infer<typeof AutomatedDiscoveryInformationSchema>

export const GetLicenseConfigurationResponseSchema = z
  .object({
    LicenseConfigurationId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Unique ID for the license configuration.' }),
      )
      .exactOptional(),
    LicenseConfigurationArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Name of the license configuration.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Description of the license configuration.' }),
      )
      .exactOptional(),
    LicenseCountingType: z
      .intersection(
        LicenseCountingTypeSchema,
        z.any().meta({ description: 'Dimension for which the licenses are counted.' }),
      )
      .exactOptional(),
    LicenseRules: z
      .intersection(StringListSchema, z.any().meta({ description: 'License rules.' }))
      .exactOptional(),
    LicenseCount: z
      .intersection(BoxLongSchema, z.any().meta({ description: 'Number of available licenses.' }))
      .exactOptional(),
    LicenseCountHardLimit: z
      .intersection(
        BoxBooleanSchema,
        z.any().meta({ description: 'Sets the number of available licenses as a hard limit.' }),
      )
      .exactOptional(),
    ConsumedLicenses: z
      .intersection(
        BoxLongSchema,
        z.any().meta({ description: 'Number of licenses assigned to resources.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(StringSchema, z.any().meta({ description: 'License configuration status.' }))
      .exactOptional(),
    OwnerAccountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Account ID of the owner of the license configuration.' }),
      )
      .exactOptional(),
    ConsumedLicenseSummaryList: z
      .intersection(
        ConsumedLicenseSummaryListSchema,
        z.any().meta({ description: 'Summaries of the licenses consumed by resources.' }),
      )
      .exactOptional(),
    ManagedResourceSummaryList: z
      .intersection(
        ManagedResourceSummaryListSchema,
        z.any().meta({ description: 'Summaries of the managed resources.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags for the license configuration.' }),
      )
      .exactOptional(),
    ProductInformationList: z
      .intersection(
        ProductInformationListSchema,
        z.any().meta({ description: 'Product information.' }),
      )
      .exactOptional(),
    AutomatedDiscoveryInformation: z
      .intersection(
        AutomatedDiscoveryInformationSchema,
        z.any().meta({ description: 'Automated discovery information.' }),
      )
      .exactOptional(),
    DisassociateWhenNotFound: z
      .intersection(
        BoxBooleanSchema,
        z
          .any()
          .meta({
            description: 'When true, disassociates a resource when software is uninstalled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetLicenseConfigurationResponse' })

export type GetLicenseConfigurationResponse = z.infer<typeof GetLicenseConfigurationResponseSchema>

export const GetLicenseConfigurationRequestSchema = z
  .object({
    LicenseConfigurationArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ),
  })
  .meta({ ref: 'GetLicenseConfigurationRequest' })

export type GetLicenseConfigurationRequest = z.infer<typeof GetLicenseConfigurationRequestSchema>

export const LicenseConversionTaskStatusSchema = z
  .enum(['IN_PROGRESS', 'SUCCEEDED', 'FAILED'])
  .meta({ ref: 'LicenseConversionTaskStatus' })

export type LicenseConversionTaskStatus = z.infer<typeof LicenseConversionTaskStatusSchema>

export const GetLicenseConversionTaskResponseSchema = z
  .object({
    LicenseConversionTaskId: z
      .intersection(
        LicenseConversionTaskIdSchema,
        z.any().meta({ description: 'ID of the license type conversion task.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Names (ARN) of the resources the license conversion task is associated with.',
          }),
      )
      .exactOptional(),
    SourceLicenseContext: z
      .intersection(
        LicenseConversionContextSchema,
        z.any().meta({ description: 'Information about the license type converted from.' }),
      )
      .exactOptional(),
    DestinationLicenseContext: z
      .intersection(
        LicenseConversionContextSchema,
        z.any().meta({ description: 'Information about the license type converted to.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status message for the conversion task.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        LicenseConversionTaskStatusSchema,
        z.any().meta({ description: 'Status of the license type conversion task.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'Time at which the license type conversion task was started .' }),
      )
      .exactOptional(),
    LicenseConversionTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'Amount of time to complete the license type conversion.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'Time at which the license type conversion task was completed.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetLicenseConversionTaskResponse' })

export type GetLicenseConversionTaskResponse = z.infer<
  typeof GetLicenseConversionTaskResponseSchema
>

export const GetLicenseConversionTaskRequestSchema = z
  .object({
    LicenseConversionTaskId: z.intersection(
      LicenseConversionTaskIdSchema,
      z
        .any()
        .meta({
          description: 'ID of the license type conversion task to retrieve information on.',
        }),
    ),
  })
  .meta({ ref: 'GetLicenseConversionTaskRequest' })

export type GetLicenseConversionTaskRequest = z.infer<typeof GetLicenseConversionTaskRequestSchema>

export const S3LocationSchema = z
  .object({
    bucket: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Name of the S3 bucket reports are published to.' }),
      )
      .exactOptional(),
    keyPrefix: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Prefix of the S3 bucket reports are published to.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details of the S3 bucket that report generator reports are published to.' })
  .meta({ ref: 'S3Location' })

export type S3Location = z.infer<typeof S3LocationSchema>

export const ReportGeneratorSchema = z
  .object({
    ReportGeneratorName: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of the report generator.' }))
      .exactOptional(),
    ReportType: z
      .intersection(
        ReportTypeListSchema,
        z.any().meta({ description: 'Type of reports that are generated.' }),
      )
      .exactOptional(),
    ReportContext: z
      .intersection(
        ReportContextSchema,
        z.any().meta({ description: 'License configuration type for this generator.' }),
      )
      .exactOptional(),
    ReportFrequency: z
      .intersection(
        ReportFrequencySchema,
        z.any().meta({ description: 'Details about how frequently reports are generated.' }),
      )
      .exactOptional(),
    LicenseManagerReportGeneratorArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the report generator.' }),
      )
      .exactOptional(),
    LastRunStatus: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Status of the last report generation attempt.' }),
      )
      .exactOptional(),
    LastRunFailureReason: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Failure message for the last report generation attempt.' }),
      )
      .exactOptional(),
    LastReportGenerationTime: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Time the last report was generated at.' }),
      )
      .exactOptional(),
    ReportCreatorAccount: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services account ID used to create the report generator.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Description of the report generator.' }),
      )
      .exactOptional(),
    S3Location: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description: 'Details of the S3 bucket that report generator reports are published to.',
          }),
      )
      .exactOptional(),
    CreateTime: z
      .intersection(StringSchema, z.any().meta({ description: 'Time the report was created.' }))
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'Tags associated with the report generator.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describe the details of a report generator.' })
  .meta({ ref: 'ReportGenerator' })

export type ReportGenerator = z.infer<typeof ReportGeneratorSchema>

export const GetLicenseManagerReportGeneratorResponseSchema = z
  .object({
    ReportGenerator: z
      .intersection(
        ReportGeneratorSchema,
        z
          .any()
          .meta({
            description:
              'A report generator that creates periodic reports about your license configurations.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetLicenseManagerReportGeneratorResponse' })

export type GetLicenseManagerReportGeneratorResponse = z.infer<
  typeof GetLicenseManagerReportGeneratorResponseSchema
>

export const GetLicenseManagerReportGeneratorRequestSchema = z
  .object({
    LicenseManagerReportGeneratorArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the report generator.' }),
    ),
  })
  .meta({ ref: 'GetLicenseManagerReportGeneratorRequest' })

export type GetLicenseManagerReportGeneratorRequest = z.infer<
  typeof GetLicenseManagerReportGeneratorRequestSchema
>

export const EntitlementUsageSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'Entitlement usage name.' })),
    ConsumedValue: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Resource usage consumed.' }),
    ),
    MaxCount: z
      .intersection(StringSchema, z.any().meta({ description: 'Maximum entitlement usage count.' }))
      .exactOptional(),
    Unit: z.intersection(
      EntitlementDataUnitSchema,
      z.any().meta({ description: 'Entitlement usage unit.' }),
    ),
  })
  .meta({ description: 'Usage associated with an entitlement resource.' })
  .meta({ ref: 'EntitlementUsage' })

export type EntitlementUsage = z.infer<typeof EntitlementUsageSchema>

export const EntitlementUsageListSchema = z
  .array(EntitlementUsageSchema)
  .meta({ ref: 'EntitlementUsageList' })

export type EntitlementUsageList = z.infer<typeof EntitlementUsageListSchema>

export const LicenseUsageSchema = z
  .object({
    EntitlementUsages: z
      .intersection(
        EntitlementUsageListSchema,
        z.any().meta({ description: 'License entitlement usages.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the entitlement usage associated with a license.' })
  .meta({ ref: 'LicenseUsage' })

export type LicenseUsage = z.infer<typeof LicenseUsageSchema>

export const GetLicenseUsageResponseSchema = z
  .object({
    LicenseUsage: z
      .intersection(LicenseUsageSchema, z.any().meta({ description: 'License usage details.' }))
      .exactOptional(),
  })
  .meta({ ref: 'GetLicenseUsageResponse' })

export type GetLicenseUsageResponse = z.infer<typeof GetLicenseUsageResponseSchema>

export const GetLicenseUsageRequestSchema = z
  .object({
    LicenseArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ),
  })
  .meta({ ref: 'GetLicenseUsageRequest' })

export type GetLicenseUsageRequest = z.infer<typeof GetLicenseUsageRequestSchema>

export const OrganizationConfigurationSchema = z
  .object({
    EnableIntegration: z.intersection(
      BooleanSchema,
      z.any().meta({ description: 'Enables Organizations integration.' }),
    ),
  })
  .meta({ description: 'Configuration information for Organizations.' })
  .meta({ ref: 'OrganizationConfiguration' })

export type OrganizationConfiguration = z.infer<typeof OrganizationConfigurationSchema>

export const GetServiceSettingsResponseSchema = z
  .object({
    S3BucketArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Regional S3 bucket path for storing reports, license trail event data, discovery data, and so on.',
          }),
      )
      .exactOptional(),
    SnsTopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description: 'SNS topic configured to receive notifications from License Manager.',
          }),
      )
      .exactOptional(),
    OrganizationConfiguration: z
      .intersection(
        OrganizationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether Organizations is integrated with License Manager for cross-account discovery.',
          }),
      )
      .exactOptional(),
    EnableCrossAccountsDiscovery: z
      .intersection(
        BoxBooleanSchema,
        z.any().meta({ description: 'Indicates whether cross-account discovery is enabled.' }),
      )
      .exactOptional(),
    LicenseManagerResourceShareArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the resource share. The License Manager management account provides member accounts with access to this share.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'GetServiceSettingsResponse' })

export type GetServiceSettingsResponse = z.infer<typeof GetServiceSettingsResponseSchema>

export const GetServiceSettingsRequestSchema = z
  .object({})
  .meta({ ref: 'GetServiceSettingsRequest' })

export type GetServiceSettingsRequest = z.infer<typeof GetServiceSettingsRequestSchema>

export const LicenseConfigurationAssociationSchema = z
  .object({
    ResourceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'Type of server resource.' }))
      .exactOptional(),
    ResourceOwnerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'ID of the Amazon Web Services account that owns the resource consuming licenses.',
          }),
      )
      .exactOptional(),
    AssociationTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description: 'Time when the license configuration was associated with the resource.',
          }),
      )
      .exactOptional(),
    AmiAssociationScope: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Scope of AMI associations. The possible value is <code>cross-account</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes an association with a license configuration.' })
  .meta({ ref: 'LicenseConfigurationAssociation' })

export type LicenseConfigurationAssociation = z.infer<typeof LicenseConfigurationAssociationSchema>

export const LicenseConfigurationAssociationsSchema = z
  .array(LicenseConfigurationAssociationSchema)
  .meta({ ref: 'LicenseConfigurationAssociations' })

export type LicenseConfigurationAssociations = z.infer<
  typeof LicenseConfigurationAssociationsSchema
>

export const ListAssociationsForLicenseConfigurationResponseSchema = z
  .object({
    LicenseConfigurationAssociations: z
      .intersection(
        LicenseConfigurationAssociationsSchema,
        z
          .any()
          .meta({
            description: 'Information about the associations for the license configuration.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAssociationsForLicenseConfigurationResponse' })

export type ListAssociationsForLicenseConfigurationResponse = z.infer<
  typeof ListAssociationsForLicenseConfigurationResponseSchema
>

export const ListAssociationsForLicenseConfigurationRequestSchema = z
  .object({
    LicenseConfigurationArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of a license configuration.' }),
    ),
    MaxResults: z
      .intersection(
        BoxIntegerSchema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListAssociationsForLicenseConfigurationRequest' })

export type ListAssociationsForLicenseConfigurationRequest = z.infer<
  typeof ListAssociationsForLicenseConfigurationRequestSchema
>

export const FilterLimitExceededExceptionSchema = z
  .any()
  .meta({ ref: 'FilterLimitExceededException' })

export type FilterLimitExceededException = z.infer<typeof FilterLimitExceededExceptionSchema>

export const GrantListSchema = z.array(GrantSchema).meta({ ref: 'GrantList' })

export type GrantList = z.infer<typeof GrantListSchema>

export const ListDistributedGrantsResponseSchema = z
  .object({
    Grants: z
      .intersection(GrantListSchema, z.any().meta({ description: 'Distributed grant details.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDistributedGrantsResponse' })

export type ListDistributedGrantsResponse = z.infer<typeof ListDistributedGrantsResponseSchema>

export const FilterNameSchema = z.string().meta({ ref: 'FilterName' })

export type FilterName = z.infer<typeof FilterNameSchema>

export const FilterValueSchema = z.string().meta({ ref: 'FilterValue' })

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterValuesSchema = z.array(FilterValueSchema).meta({ ref: 'FilterValues' })

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const FilterSchema = z
  .object({
    Name: z
      .intersection(
        FilterNameSchema,
        z.any().meta({ description: 'Name of the filter. Filter names are case-sensitive.' }),
      )
      .exactOptional(),
    Values: z
      .intersection(
        FilterValuesSchema,
        z
          .any()
          .meta({
            description:
              'The value of the filter, which is case-sensitive. You can only specify one value for the filter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A filter name and value pair that is used to return more specific results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
  })
  .meta({ ref: 'Filter' })

export type Filter = z.infer<typeof FilterSchema>

export const FilterListSchema = z.array(FilterSchema).meta({ ref: 'FilterList' })

export type FilterList = z.infer<typeof FilterListSchema>

export const MaxSize100Schema = z.int().min(1).max(100).meta({ ref: 'MaxSize100' })

export type MaxSize100 = z.infer<typeof MaxSize100Schema>

export const ListDistributedGrantsRequestSchema = z
  .object({
    GrantArns: z
      .intersection(
        ArnListSchema,
        z.any().meta({ description: 'Amazon Resource Names (ARNs) of the grants.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>LicenseArn</code> </p> </li> <li> <p> <code>GrantStatus</code> </p> </li> <li> <p> <code>GranteePrincipalARN</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>LicenseIssuerName</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxSize100Schema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDistributedGrantsRequest' })

export type ListDistributedGrantsRequest = z.infer<typeof ListDistributedGrantsRequestSchema>

export const LicenseOperationFailureSchema = z
  .object({
    ResourceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'Resource type.' }))
      .exactOptional(),
    ErrorMessage: z
      .intersection(StringSchema, z.any().meta({ description: 'Error message.' }))
      .exactOptional(),
    FailureTime: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'Failure time.' }))
      .exactOptional(),
    OperationName: z
      .intersection(StringSchema, z.any().meta({ description: 'Name of the operation.' }))
      .exactOptional(),
    ResourceOwnerId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'ID of the Amazon Web Services account that owns the resource.' }),
      )
      .exactOptional(),
    OperationRequestedBy: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The requester is "License Manager Automated Discovery".' }),
      )
      .exactOptional(),
    MetadataList: z
      .intersection(MetadataListSchema, z.any().meta({ description: 'Reserved.' }))
      .exactOptional(),
  })
  .meta({ description: 'Describes the failure of a license operation.' })
  .meta({ ref: 'LicenseOperationFailure' })

export type LicenseOperationFailure = z.infer<typeof LicenseOperationFailureSchema>

export const LicenseOperationFailureListSchema = z
  .array(LicenseOperationFailureSchema)
  .meta({ ref: 'LicenseOperationFailureList' })

export type LicenseOperationFailureList = z.infer<typeof LicenseOperationFailureListSchema>

export const ListFailuresForLicenseConfigurationOperationsResponseSchema = z
  .object({
    LicenseOperationFailureList: z
      .intersection(
        LicenseOperationFailureListSchema,
        z.any().meta({ description: 'License configuration operations that failed.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListFailuresForLicenseConfigurationOperationsResponse' })

export type ListFailuresForLicenseConfigurationOperationsResponse = z.infer<
  typeof ListFailuresForLicenseConfigurationOperationsResponseSchema
>

export const ListFailuresForLicenseConfigurationOperationsRequestSchema = z
  .object({
    LicenseConfigurationArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Amazon Resource Name of the license configuration.' }),
    ),
    MaxResults: z
      .intersection(
        BoxIntegerSchema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListFailuresForLicenseConfigurationOperationsRequest' })

export type ListFailuresForLicenseConfigurationOperationsRequest = z.infer<
  typeof ListFailuresForLicenseConfigurationOperationsRequestSchema
>

export const LicenseConfigurationSchema = z
  .object({
    LicenseConfigurationId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Unique ID of the license configuration.' }),
      )
      .exactOptional(),
    LicenseConfigurationArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Name of the license configuration.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Description of the license configuration.' }),
      )
      .exactOptional(),
    LicenseCountingType: z
      .intersection(
        LicenseCountingTypeSchema,
        z.any().meta({ description: 'Dimension to use to track the license inventory.' }),
      )
      .exactOptional(),
    LicenseRules: z
      .intersection(StringListSchema, z.any().meta({ description: 'License rules.' }))
      .exactOptional(),
    LicenseCount: z
      .intersection(
        BoxLongSchema,
        z.any().meta({ description: 'Number of licenses managed by the license configuration.' }),
      )
      .exactOptional(),
    LicenseCountHardLimit: z
      .intersection(
        BoxBooleanSchema,
        z.any().meta({ description: 'Number of available licenses as a hard limit.' }),
      )
      .exactOptional(),
    DisassociateWhenNotFound: z
      .intersection(
        BoxBooleanSchema,
        z
          .any()
          .meta({
            description: 'When true, disassociates a resource when software is uninstalled.',
          }),
      )
      .exactOptional(),
    ConsumedLicenses: z
      .intersection(BoxLongSchema, z.any().meta({ description: 'Number of licenses consumed. ' }))
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Status of the license configuration.' }),
      )
      .exactOptional(),
    OwnerAccountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: "Account ID of the license configuration's owner." }),
      )
      .exactOptional(),
    ConsumedLicenseSummaryList: z
      .intersection(
        ConsumedLicenseSummaryListSchema,
        z.any().meta({ description: 'Summaries for licenses consumed by various resources.' }),
      )
      .exactOptional(),
    ManagedResourceSummaryList: z
      .intersection(
        ManagedResourceSummaryListSchema,
        z.any().meta({ description: 'Summaries for managed resources.' }),
      )
      .exactOptional(),
    ProductInformationList: z
      .intersection(
        ProductInformationListSchema,
        z.any().meta({ description: 'Product information.' }),
      )
      .exactOptional(),
    AutomatedDiscoveryInformation: z
      .intersection(
        AutomatedDiscoveryInformationSchema,
        z.any().meta({ description: 'Automated discovery information.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A license configuration is an abstraction of a customer license agreement that can be consumed and enforced by License Manager. Components include specifications for the license type (licensing by instance, socket, CPU, or vCPU), allowed tenancy (shared tenancy, Dedicated Instance, Dedicated Host, or all of these), host affinity (how long a VM must be associated with a host), and the number of licenses purchased and used.',
  })
  .meta({ ref: 'LicenseConfiguration' })

export type LicenseConfiguration = z.infer<typeof LicenseConfigurationSchema>

export const LicenseConfigurationsSchema = z
  .array(LicenseConfigurationSchema)
  .meta({ ref: 'LicenseConfigurations' })

export type LicenseConfigurations = z.infer<typeof LicenseConfigurationsSchema>

export const ListLicenseConfigurationsResponseSchema = z
  .object({
    LicenseConfigurations: z
      .intersection(
        LicenseConfigurationsSchema,
        z.any().meta({ description: 'Information about the license configurations.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicenseConfigurationsResponse' })

export type ListLicenseConfigurationsResponse = z.infer<
  typeof ListLicenseConfigurationsResponseSchema
>

export const FiltersSchema = z.array(FilterSchema).meta({ ref: 'Filters' })

export type Filters = z.infer<typeof FiltersSchema>

export const ListLicenseConfigurationsRequestSchema = z
  .object({
    LicenseConfigurationArns: z
      .intersection(
        StringListSchema,
        z.any().meta({ description: 'Amazon Resource Names (ARN) of the license configurations.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        BoxIntegerSchema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>licenseCountingType</code> - The dimension for which licenses are counted. Possible values are <code>vCPU</code> | <code>Instance</code> | <code>Core</code> | <code>Socket</code>. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>enforceLicenseCount</code> - A Boolean value that indicates whether hard license enforcement is used. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>usagelimitExceeded</code> - A Boolean value that indicates whether the available licenses have been exceeded. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicenseConfigurationsRequest' })

export type ListLicenseConfigurationsRequest = z.infer<
  typeof ListLicenseConfigurationsRequestSchema
>

export const LicenseConversionTaskSchema = z
  .object({
    LicenseConversionTaskId: z
      .intersection(
        LicenseConversionTaskIdSchema,
        z.any().meta({ description: 'The ID of the license type conversion task.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource associated with the license type conversion task.',
          }),
      )
      .exactOptional(),
    SourceLicenseContext: z
      .intersection(
        LicenseConversionContextSchema,
        z
          .any()
          .meta({
            description: 'Information about the license type this conversion task converted from.',
          }),
      )
      .exactOptional(),
    DestinationLicenseContext: z
      .intersection(
        LicenseConversionContextSchema,
        z
          .any()
          .meta({
            description: 'Information about the license type this conversion task converted to.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        LicenseConversionTaskStatusSchema,
        z.any().meta({ description: 'The status of the conversion task.' }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status message for the conversion task.' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the conversion task was started at.' }),
      )
      .exactOptional(),
    LicenseConversionTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The time the usage operation value of the resource was changed.' }),
      )
      .exactOptional(),
    EndTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time the conversion task was completed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a license type conversion task.' })
  .meta({ ref: 'LicenseConversionTask' })

export type LicenseConversionTask = z.infer<typeof LicenseConversionTaskSchema>

export const LicenseConversionTasksSchema = z
  .array(LicenseConversionTaskSchema)
  .meta({ ref: 'LicenseConversionTasks' })

export type LicenseConversionTasks = z.infer<typeof LicenseConversionTasksSchema>

export const ListLicenseConversionTasksResponseSchema = z
  .object({
    LicenseConversionTasks: z
      .intersection(
        LicenseConversionTasksSchema,
        z
          .any()
          .meta({
            description: 'Information about the license configuration tasks for your account.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicenseConversionTasksResponse' })

export type ListLicenseConversionTasksResponse = z.infer<
  typeof ListLicenseConversionTasksResponseSchema
>

export const ListLicenseConversionTasksRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        BoxIntegerSchema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FiltersSchema,
        z
          .any()
          .meta({
            description:
              ' Filters to scope the results. Valid filters are <code>ResourceArns</code> and <code>Status</code>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicenseConversionTasksRequest' })

export type ListLicenseConversionTasksRequest = z.infer<
  typeof ListLicenseConversionTasksRequestSchema
>

export const ReportGeneratorListSchema = z
  .array(ReportGeneratorSchema)
  .meta({ ref: 'ReportGeneratorList' })

export type ReportGeneratorList = z.infer<typeof ReportGeneratorListSchema>

export const ListLicenseManagerReportGeneratorsResponseSchema = z
  .object({
    ReportGenerators: z
      .intersection(
        ReportGeneratorListSchema,
        z
          .any()
          .meta({
            description:
              'A report generator that creates periodic reports about your license configurations.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicenseManagerReportGeneratorsResponse' })

export type ListLicenseManagerReportGeneratorsResponse = z.infer<
  typeof ListLicenseManagerReportGeneratorsResponseSchema
>

export const ListLicenseManagerReportGeneratorsRequestSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters to scope the results. The following filters are supported: </p> <ul> <li> <p> <code>LicenseConfigurationArn</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxSize100Schema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicenseManagerReportGeneratorsRequest' })

export type ListLicenseManagerReportGeneratorsRequest = z.infer<
  typeof ListLicenseManagerReportGeneratorsRequestSchema
>

export const LicenseSpecificationSchema = z
  .object({
    LicenseConfigurationArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ),
    AmiAssociationScope: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Scope of AMI associations. The possible value is <code>cross-account</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details for associating a license configuration with a resource.' })
  .meta({ ref: 'LicenseSpecification' })

export type LicenseSpecification = z.infer<typeof LicenseSpecificationSchema>

export const LicenseSpecificationsSchema = z
  .array(LicenseSpecificationSchema)
  .meta({ ref: 'LicenseSpecifications' })

export type LicenseSpecifications = z.infer<typeof LicenseSpecificationsSchema>

export const ListLicenseSpecificationsForResourceResponseSchema = z
  .object({
    LicenseSpecifications: z
      .intersection(
        LicenseSpecificationsSchema,
        z.any().meta({ description: 'License configurations associated with a resource.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicenseSpecificationsForResourceResponse' })

export type ListLicenseSpecificationsForResourceResponse = z.infer<
  typeof ListLicenseSpecificationsForResourceResponseSchema
>

export const ListLicenseSpecificationsForResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) of a resource that has an associated license configuration.',
        }),
    ),
    MaxResults: z
      .intersection(
        BoxIntegerSchema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicenseSpecificationsForResourceRequest' })

export type ListLicenseSpecificationsForResourceRequest = z.infer<
  typeof ListLicenseSpecificationsForResourceRequestSchema
>

export const LicenseListSchema = z.array(LicenseSchema).meta({ ref: 'LicenseList' })

export type LicenseList = z.infer<typeof LicenseListSchema>

export const ListLicenseVersionsResponseSchema = z
  .object({
    Licenses: z
      .intersection(LicenseListSchema, z.any().meta({ description: 'License details.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicenseVersionsResponse' })

export type ListLicenseVersionsResponse = z.infer<typeof ListLicenseVersionsResponseSchema>

export const ListLicenseVersionsRequestSchema = z
  .object({
    LicenseArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxSize100Schema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicenseVersionsRequest' })

export type ListLicenseVersionsRequest = z.infer<typeof ListLicenseVersionsRequestSchema>

export const ListLicensesResponseSchema = z
  .object({
    Licenses: z
      .intersection(LicenseListSchema, z.any().meta({ description: 'License details.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicensesResponse' })

export type ListLicensesResponse = z.infer<typeof ListLicensesResponseSchema>

export const ListLicensesRequestSchema = z
  .object({
    LicenseArns: z
      .intersection(
        ArnListSchema,
        z.any().meta({ description: 'Amazon Resource Names (ARNs) of the licenses.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>Beneficiary</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>Fingerprint</code> </p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxSize100Schema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListLicensesRequest' })

export type ListLicensesRequest = z.infer<typeof ListLicensesRequestSchema>

export const ListReceivedGrantsResponseSchema = z
  .object({
    Grants: z
      .intersection(GrantListSchema, z.any().meta({ description: 'Received grant details.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListReceivedGrantsResponse' })

export type ListReceivedGrantsResponse = z.infer<typeof ListReceivedGrantsResponseSchema>

export const ListReceivedGrantsRequestSchema = z
  .object({
    GrantArns: z
      .intersection(
        ArnListSchema,
        z.any().meta({ description: 'Amazon Resource Names (ARNs) of the grants.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>LicenseIssuerName</code> </p> </li> <li> <p> <code>LicenseArn</code> </p> </li> <li> <p> <code>GrantStatus</code> </p> </li> <li> <p> <code>GranterAccountId</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxSize100Schema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListReceivedGrantsRequest' })

export type ListReceivedGrantsRequest = z.infer<typeof ListReceivedGrantsRequestSchema>

export const ListReceivedGrantsForOrganizationResponseSchema = z
  .object({
    Grants: z
      .intersection(
        GrantListSchema,
        z.any().meta({ description: 'Lists the grants the organization has received.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListReceivedGrantsForOrganizationResponse' })

export type ListReceivedGrantsForOrganizationResponse = z.infer<
  typeof ListReceivedGrantsForOrganizationResponseSchema
>

export const ListReceivedGrantsForOrganizationRequestSchema = z
  .object({
    LicenseArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the received license.' }),
    ),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ParentArn</code> </p> </li> <li> <p> <code>GranteePrincipalArn</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxSize100Schema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListReceivedGrantsForOrganizationRequest' })

export type ListReceivedGrantsForOrganizationRequest = z.infer<
  typeof ListReceivedGrantsForOrganizationRequestSchema
>

export const ReceivedStatusSchema = z
  .enum([
    'PENDING_WORKFLOW',
    'PENDING_ACCEPT',
    'REJECTED',
    'ACTIVE',
    'FAILED_WORKFLOW',
    'DELETED',
    'DISABLED',
    'WORKFLOW_COMPLETED',
  ])
  .meta({ ref: 'ReceivedStatus' })

export type ReceivedStatus = z.infer<typeof ReceivedStatusSchema>

export const ReceivedMetadataSchema = z
  .object({
    ReceivedStatus: z
      .intersection(ReceivedStatusSchema, z.any().meta({ description: 'Received status.' }))
      .exactOptional(),
    ReceivedStatusReason: z
      .intersection(
        StatusReasonMessageSchema,
        z.any().meta({ description: 'Received status reason.' }),
      )
      .exactOptional(),
    AllowedOperations: z
      .intersection(
        AllowedOperationListSchema,
        z.any().meta({ description: 'Allowed operations.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata associated with received licenses and grants.' })
  .meta({ ref: 'ReceivedMetadata' })

export type ReceivedMetadata = z.infer<typeof ReceivedMetadataSchema>

export const GrantedLicenseSchema = z
  .object({
    LicenseArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the license.' }),
      )
      .exactOptional(),
    LicenseName: z
      .intersection(StringSchema, z.any().meta({ description: 'License name.' }))
      .exactOptional(),
    ProductName: z
      .intersection(StringSchema, z.any().meta({ description: 'Product name.' }))
      .exactOptional(),
    ProductSKU: z
      .intersection(StringSchema, z.any().meta({ description: 'Product SKU.' }))
      .exactOptional(),
    Issuer: z
      .intersection(IssuerDetailsSchema, z.any().meta({ description: 'Granted license issuer.' }))
      .exactOptional(),
    HomeRegion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Home Region of the granted license.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(LicenseStatusSchema, z.any().meta({ description: 'Granted license status.' }))
      .exactOptional(),
    Validity: z
      .intersection(
        DatetimeRangeSchema,
        z
          .any()
          .meta({
            description:
              'Date and time range during which the granted license is valid, in ISO8601-UTC format.',
          }),
      )
      .exactOptional(),
    Beneficiary: z
      .intersection(StringSchema, z.any().meta({ description: 'Granted license beneficiary.' }))
      .exactOptional(),
    Entitlements: z
      .intersection(EntitlementListSchema, z.any().meta({ description: 'License entitlements.' }))
      .exactOptional(),
    ConsumptionConfiguration: z
      .intersection(
        ConsumptionConfigurationSchema,
        z.any().meta({ description: 'Configuration for consumption of the license.' }),
      )
      .exactOptional(),
    LicenseMetadata: z
      .intersection(MetadataListSchema, z.any().meta({ description: 'Granted license metadata.' }))
      .exactOptional(),
    CreateTime: z
      .intersection(
        ISO8601DateTimeSchema,
        z.any().meta({ description: 'Creation time of the granted license.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'Version of the granted license.' }))
      .exactOptional(),
    ReceivedMetadata: z
      .intersection(
        ReceivedMetadataSchema,
        z.any().meta({ description: 'Granted license received metadata.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a license that is granted to a grantee.' })
  .meta({ ref: 'GrantedLicense' })

export type GrantedLicense = z.infer<typeof GrantedLicenseSchema>

export const GrantedLicenseListSchema = z
  .array(GrantedLicenseSchema)
  .meta({ ref: 'GrantedLicenseList' })

export type GrantedLicenseList = z.infer<typeof GrantedLicenseListSchema>

export const ListReceivedLicensesResponseSchema = z
  .object({
    Licenses: z
      .intersection(
        GrantedLicenseListSchema,
        z.any().meta({ description: 'Received license details.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListReceivedLicensesResponse' })

export type ListReceivedLicensesResponse = z.infer<typeof ListReceivedLicensesResponseSchema>

export const ListReceivedLicensesRequestSchema = z
  .object({
    LicenseArns: z
      .intersection(
        ArnListSchema,
        z.any().meta({ description: 'Amazon Resource Names (ARNs) of the licenses.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Fingerprint</code> </p> </li> <li> <p> <code>IssuerName</code> </p> </li> <li> <p> <code>Beneficiary</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxSize100Schema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListReceivedLicensesRequest' })

export type ListReceivedLicensesRequest = z.infer<typeof ListReceivedLicensesRequestSchema>

export const ListReceivedLicensesForOrganizationResponseSchema = z
  .object({
    Licenses: z
      .intersection(
        GrantedLicenseListSchema,
        z.any().meta({ description: 'Lists the licenses the organization has received.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListReceivedLicensesForOrganizationResponse' })

export type ListReceivedLicensesForOrganizationResponse = z.infer<
  typeof ListReceivedLicensesForOrganizationResponseSchema
>

export const ListReceivedLicensesForOrganizationRequestSchema = z
  .object({
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>Beneficiary</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxSize100Schema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListReceivedLicensesForOrganizationRequest' })

export type ListReceivedLicensesForOrganizationRequest = z.infer<
  typeof ListReceivedLicensesForOrganizationRequestSchema
>

export const ResourceInventorySchema = z
  .object({
    ResourceId: z
      .intersection(StringSchema, z.any().meta({ description: 'ID of the resource.' }))
      .exactOptional(),
    ResourceType: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'Type of resource.' }))
      .exactOptional(),
    ResourceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    Platform: z
      .intersection(StringSchema, z.any().meta({ description: 'Platform of the resource.' }))
      .exactOptional(),
    PlatformVersion: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Platform version of the resource in the inventory.' }),
      )
      .exactOptional(),
    ResourceOwningAccountId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'ID of the account that owns the resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Details about a resource.' })
  .meta({ ref: 'ResourceInventory' })

export type ResourceInventory = z.infer<typeof ResourceInventorySchema>

export const ResourceInventoryListSchema = z
  .array(ResourceInventorySchema)
  .meta({ ref: 'ResourceInventoryList' })

export type ResourceInventoryList = z.infer<typeof ResourceInventoryListSchema>

export const ListResourceInventoryResponseSchema = z
  .object({
    ResourceInventoryList: z
      .intersection(
        ResourceInventoryListSchema,
        z.any().meta({ description: 'Information about the resources.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourceInventoryResponse' })

export type ListResourceInventoryResponse = z.infer<typeof ListResourceInventoryResponseSchema>

export const InventoryFilterConditionSchema = z
  .enum(['EQUALS', 'NOT_EQUALS', 'BEGINS_WITH', 'CONTAINS'])
  .meta({ ref: 'InventoryFilterCondition' })

export type InventoryFilterCondition = z.infer<typeof InventoryFilterConditionSchema>

export const InventoryFilterSchema = z
  .object({
    Name: z.intersection(StringSchema, z.any().meta({ description: 'Name of the filter.' })),
    Condition: z.intersection(
      InventoryFilterConditionSchema,
      z.any().meta({ description: 'Condition of the filter.' }),
    ),
    Value: z
      .intersection(StringSchema, z.any().meta({ description: 'Value of the filter.' }))
      .exactOptional(),
  })
  .meta({ description: 'An inventory filter.' })
  .meta({ ref: 'InventoryFilter' })

export type InventoryFilter = z.infer<typeof InventoryFilterSchema>

export const InventoryFilterListSchema = z
  .array(InventoryFilterSchema)
  .meta({ ref: 'InventoryFilterList' })

export type InventoryFilterList = z.infer<typeof InventoryFilterListSchema>

export const ListResourceInventoryRequestSchema = z
  .object({
    MaxResults: z
      .intersection(
        BoxIntegerSchema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        InventoryFilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>account_id</code> - The ID of the Amazon Web Services account that owns the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>application_name</code> - The name of the application. Logical operators are <code>EQUALS</code> | <code>BEGINS_WITH</code>.</p> </li> <li> <p> <code>license_included</code> - The type of license included. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>. Possible values are <code>sql-server-enterprise</code> | <code>sql-server-standard</code> | <code>sql-server-web</code> | <code>windows-server-datacenter</code>.</p> </li> <li> <p> <code>platform</code> - The platform of the resource. Logical operators are <code>EQUALS</code> | <code>BEGINS_WITH</code>.</p> </li> <li> <p> <code>resource_id</code> - The ID of the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - The key/value combination of a tag assigned to the resource. Logical operators are <code>EQUALS</code> (single account) or <code>EQUALS</code> | <code>NOT_EQUALS</code> (cross account).</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListResourceInventoryRequest' })

export type ListResourceInventoryRequest = z.infer<typeof ListResourceInventoryRequestSchema>

export const FailedDependencyExceptionSchema = z.any().meta({ ref: 'FailedDependencyException' })

export type FailedDependencyException = z.infer<typeof FailedDependencyExceptionSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(TagListSchema, z.any().meta({ description: 'Information about the tags.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TokenDataSchema = z
  .object({
    TokenId: z
      .intersection(StringSchema, z.any().meta({ description: 'Token ID.' }))
      .exactOptional(),
    TokenType: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Type of token generated. The supported value is <code>REFRESH_TOKEN</code>.',
          }),
      )
      .exactOptional(),
    LicenseArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the license.' }),
      )
      .exactOptional(),
    ExpirationTime: z
      .intersection(
        ISO8601DateTimeSchema,
        z.any().meta({ description: 'Token expiration time, in ISO8601-UTC format.' }),
      )
      .exactOptional(),
    TokenProperties: z
      .intersection(
        MaxSize3StringListSchema,
        z.any().meta({ description: 'Data specified by the caller.' }),
      )
      .exactOptional(),
    RoleArns: z
      .intersection(
        ArnListSchema,
        z
          .any()
          .meta({ description: 'Amazon Resource Names (ARN) of the roles included in the token.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Token status. The possible values are <code>AVAILABLE</code> and <code>DELETED</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a token.' })
  .meta({ ref: 'TokenData' })

export type TokenData = z.infer<typeof TokenDataSchema>

export const TokenListSchema = z.array(TokenDataSchema).meta({ ref: 'TokenList' })

export type TokenList = z.infer<typeof TokenListSchema>

export const ListTokensResponseSchema = z
  .object({
    Tokens: z
      .intersection(TokenListSchema, z.any().meta({ description: 'Received token details.' }))
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTokensResponse' })

export type ListTokensResponse = z.infer<typeof ListTokensResponseSchema>

export const ListTokensRequestSchema = z
  .object({
    TokenIds: z
      .intersection(StringListSchema, z.any().meta({ description: 'Token IDs.' }))
      .exactOptional(),
    Filters: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters to scope the results. The following filter is supported:</p> <ul> <li> <p> <code>LicenseArns</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxSize100Schema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTokensRequest' })

export type ListTokensRequest = z.infer<typeof ListTokensRequestSchema>

export const LicenseConfigurationUsageSchema = z
  .object({
    ResourceArn: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Amazon Resource Name (ARN) of the resource.' }),
      )
      .exactOptional(),
    ResourceType: z
      .intersection(ResourceTypeSchema, z.any().meta({ description: 'Type of resource.' }))
      .exactOptional(),
    ResourceStatus: z
      .intersection(StringSchema, z.any().meta({ description: 'Status of the resource.' }))
      .exactOptional(),
    ResourceOwnerId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'ID of the account that owns the resource.' }),
      )
      .exactOptional(),
    AssociationTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({
            description:
              'Time when the license configuration was initially associated with the resource.',
          }),
      )
      .exactOptional(),
    ConsumedLicenses: z
      .intersection(
        BoxLongSchema,
        z.any().meta({ description: 'Number of licenses consumed by the resource.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Details about the usage of a resource associated with a license configuration.',
  })
  .meta({ ref: 'LicenseConfigurationUsage' })

export type LicenseConfigurationUsage = z.infer<typeof LicenseConfigurationUsageSchema>

export const LicenseConfigurationUsageListSchema = z
  .array(LicenseConfigurationUsageSchema)
  .meta({ ref: 'LicenseConfigurationUsageList' })

export type LicenseConfigurationUsageList = z.infer<typeof LicenseConfigurationUsageListSchema>

export const ListUsageForLicenseConfigurationResponseSchema = z
  .object({
    LicenseConfigurationUsageList: z
      .intersection(
        LicenseConfigurationUsageListSchema,
        z.any().meta({ description: 'Information about the license configurations.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListUsageForLicenseConfigurationResponse' })

export type ListUsageForLicenseConfigurationResponse = z.infer<
  typeof ListUsageForLicenseConfigurationResponseSchema
>

export const ListUsageForLicenseConfigurationRequestSchema = z
  .object({
    LicenseConfigurationArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ),
    MaxResults: z
      .intersection(
        BoxIntegerSchema,
        z.any().meta({ description: 'Maximum number of results to return in a single call.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Token for the next set of results.' }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        FiltersSchema,
        z
          .any()
          .meta({
            description:
              '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>resourceArn</code> - The ARN of the license configuration resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>resourceType</code> - The resource type (<code>EC2_INSTANCE</code> | <code>EC2_HOST</code> | <code>EC2_AMI</code> | <code>SYSTEMS_MANAGER_MANAGED_INSTANCE</code>). Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>resourceAccount</code> - The ID of the account that owns the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListUsageForLicenseConfigurationRequest' })

export type ListUsageForLicenseConfigurationRequest = z.infer<
  typeof ListUsageForLicenseConfigurationRequestSchema
>

export const RejectGrantResponseSchema = z
  .object({
    GrantArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'Grant ARN.' }))
      .exactOptional(),
    Status: z
      .intersection(GrantStatusSchema, z.any().meta({ description: 'Grant status.' }))
      .exactOptional(),
    Version: z
      .intersection(StringSchema, z.any().meta({ description: 'Grant version.' }))
      .exactOptional(),
  })
  .meta({ ref: 'RejectGrantResponse' })

export type RejectGrantResponse = z.infer<typeof RejectGrantResponseSchema>

export const RejectGrantRequestSchema = z
  .object({
    GrantArn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ),
  })
  .meta({ ref: 'RejectGrantRequest' })

export type RejectGrantRequest = z.infer<typeof RejectGrantRequestSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ),
    Tags: z.intersection(TagListSchema, z.any().meta({ description: 'One or more tags.' })),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(StringSchema).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ),
    TagKeys: z.intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'Keys identifying the tags to remove.' }),
    ),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateLicenseConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateLicenseConfigurationResponse' })

export type UpdateLicenseConfigurationResponse = z.infer<
  typeof UpdateLicenseConfigurationResponseSchema
>

export const LicenseConfigurationStatusSchema = z
  .enum(['AVAILABLE', 'DISABLED'])
  .meta({ ref: 'LicenseConfigurationStatus' })

export type LicenseConfigurationStatus = z.infer<typeof LicenseConfigurationStatusSchema>

export const UpdateLicenseConfigurationRequestSchema = z
  .object({
    LicenseConfigurationArn: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ),
    LicenseConfigurationStatus: z
      .intersection(
        LicenseConfigurationStatusSchema,
        z.any().meta({ description: 'New status of the license configuration.' }),
      )
      .exactOptional(),
    LicenseRules: z
      .intersection(
        StringListSchema,
        z
          .any()
          .meta({
            description:
              'New license rule. The only rule that you can add after you create a license configuration is licenseAffinityToHost.',
          }),
      )
      .exactOptional(),
    LicenseCount: z
      .intersection(
        BoxLongSchema,
        z
          .any()
          .meta({ description: 'New number of licenses managed by the license configuration.' }),
      )
      .exactOptional(),
    LicenseCountHardLimit: z
      .intersection(
        BoxBooleanSchema,
        z.any().meta({ description: 'New hard limit of the number of available licenses.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'New name of the license configuration.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'New description of the license configuration.' }),
      )
      .exactOptional(),
    ProductInformationList: z
      .intersection(
        ProductInformationListSchema,
        z.any().meta({ description: 'New product information.' }),
      )
      .exactOptional(),
    DisassociateWhenNotFound: z
      .intersection(
        BoxBooleanSchema,
        z
          .any()
          .meta({
            description: 'When true, disassociates a resource when software is uninstalled.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLicenseConfigurationRequest' })

export type UpdateLicenseConfigurationRequest = z.infer<
  typeof UpdateLicenseConfigurationRequestSchema
>

export const UpdateLicenseManagerReportGeneratorResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateLicenseManagerReportGeneratorResponse' })

export type UpdateLicenseManagerReportGeneratorResponse = z.infer<
  typeof UpdateLicenseManagerReportGeneratorResponseSchema
>

export const UpdateLicenseManagerReportGeneratorRequestSchema = z
  .object({
    LicenseManagerReportGeneratorArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Amazon Resource Name (ARN) of the report generator to update.' }),
    ),
    ReportGeneratorName: z.intersection(
      ReportGeneratorNameSchema,
      z.any().meta({ description: 'Name of the report generator.' }),
    ),
    Type: z.intersection(
      ReportTypeListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Type of reports to generate. The following report types are supported:</p> <ul> <li> <p>License configuration report - Reports the number and details of consumed licenses for a license configuration.</p> </li> <li> <p>Resource report - Reports the tracked licenses and resource consumption for a license configuration.</p> </li> </ul>',
        }),
    ),
    ReportContext: z.intersection(
      ReportContextSchema,
      z.any().meta({ description: 'The report context.' }),
    ),
    ReportFrequency: z.intersection(
      ReportFrequencySchema,
      z.any().meta({ description: 'Frequency by which reports are generated.' }),
    ),
    ClientToken: z.intersection(
      ClientRequestTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    ),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'Description of the report generator.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLicenseManagerReportGeneratorRequest' })

export type UpdateLicenseManagerReportGeneratorRequest = z.infer<
  typeof UpdateLicenseManagerReportGeneratorRequestSchema
>

export const UpdateLicenseSpecificationsForResourceResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateLicenseSpecificationsForResourceResponse' })

export type UpdateLicenseSpecificationsForResourceResponse = z.infer<
  typeof UpdateLicenseSpecificationsForResourceResponseSchema
>

export const UpdateLicenseSpecificationsForResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: 'Amazon Resource Name (ARN) of the Amazon Web Services resource.' }),
    ),
    AddLicenseSpecifications: z
      .intersection(
        LicenseSpecificationsSchema,
        z.any().meta({ description: 'ARNs of the license configurations to add.' }),
      )
      .exactOptional(),
    RemoveLicenseSpecifications: z
      .intersection(
        LicenseSpecificationsSchema,
        z.any().meta({ description: 'ARNs of the license configurations to remove.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateLicenseSpecificationsForResourceRequest' })

export type UpdateLicenseSpecificationsForResourceRequest = z.infer<
  typeof UpdateLicenseSpecificationsForResourceRequestSchema
>

export const InvalidResourceStateExceptionSchema = z
  .any()
  .meta({ ref: 'InvalidResourceStateException' })

export type InvalidResourceStateException = z.infer<typeof InvalidResourceStateExceptionSchema>

export const LicenseUsageExceptionSchema = z.any().meta({ ref: 'LicenseUsageException' })

export type LicenseUsageException = z.infer<typeof LicenseUsageExceptionSchema>

export const UpdateServiceSettingsResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateServiceSettingsResponse' })

export type UpdateServiceSettingsResponse = z.infer<typeof UpdateServiceSettingsResponseSchema>

export const UpdateServiceSettingsRequestSchema = z
  .object({
    S3BucketArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the Amazon S3 bucket where the License Manager information is stored.',
          }),
      )
      .exactOptional(),
    SnsTopicArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Amazon Resource Name (ARN) of the Amazon SNS topic used for License Manager alerts.',
          }),
      )
      .exactOptional(),
    OrganizationConfiguration: z
      .intersection(
        OrganizationConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Enables integration with Organizations for cross-account discovery.',
          }),
      )
      .exactOptional(),
    EnableCrossAccountsDiscovery: z
      .intersection(
        BoxBooleanSchema,
        z.any().meta({ description: 'Activates cross-account discovery.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateServiceSettingsRequest' })

export type UpdateServiceSettingsRequest = z.infer<typeof UpdateServiceSettingsRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
