import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern:
    '^arn:aws(-(cn|us-gov|iso-b|iso-c|iso-d))?:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$',
  maxLength: 2048,
})

export type Arn = Static<typeof ArnSchema>

export const GrantStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_WORKFLOW'),
    Type.Literal('PENDING_ACCEPT'),
    Type.Literal('REJECTED'),
    Type.Literal('ACTIVE'),
    Type.Literal('FAILED_WORKFLOW'),
    Type.Literal('DELETED'),
    Type.Literal('PENDING_DELETE'),
    Type.Literal('DISABLED'),
    Type.Literal('WORKFLOW_COMPLETED'),
  ],
  { ref: 'GrantStatus' },
)

export type GrantStatus = Static<typeof GrantStatusSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AcceptGrantResponseSchema = Type.Object(
  {
    GrantArn: Type.Optional(Type.Intersect([ArnSchema, Type.Any({ description: 'Grant ARN.' })])),
    Status: Type.Optional(
      Type.Intersect([GrantStatusSchema, Type.Any({ description: 'Grant status.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Grant version.' })]),
    ),
  },
  { ref: 'AcceptGrantResponse' },
)

export type AcceptGrantResponse = Static<typeof AcceptGrantResponseSchema>

export const AcceptGrantRequestSchema = Type.Object(
  {
    GrantArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ]),
  },
  { ref: 'AcceptGrantRequest' },
)

export type AcceptGrantRequest = Static<typeof AcceptGrantRequestSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InvalidParameterValueExceptionSchema = Type.Any({
  ref: 'InvalidParameterValueException',
})

export type InvalidParameterValueException = Static<typeof InvalidParameterValueExceptionSchema>

export const AuthorizationExceptionSchema = Type.Any({ ref: 'AuthorizationException' })

export type AuthorizationException = Static<typeof AuthorizationExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const RateLimitExceededExceptionSchema = Type.Any({ ref: 'RateLimitExceededException' })

export type RateLimitExceededException = Static<typeof RateLimitExceededExceptionSchema>

export const ResourceLimitExceededExceptionSchema = Type.Any({
  ref: 'ResourceLimitExceededException',
})

export type ResourceLimitExceededException = Static<typeof ResourceLimitExceededExceptionSchema>

export const ServerInternalExceptionSchema = Type.Any({ ref: 'ServerInternalException' })

export type ServerInternalException = Static<typeof ServerInternalExceptionSchema>

export const CheckInLicenseResponseSchema = Type.Object({}, { ref: 'CheckInLicenseResponse' })

export type CheckInLicenseResponse = Static<typeof CheckInLicenseResponseSchema>

export const CheckInLicenseRequestSchema = Type.Object(
  {
    LicenseConsumptionToken: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'License consumption token.' }),
    ]),
    Beneficiary: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License beneficiary.' })]),
    ),
  },
  { ref: 'CheckInLicenseRequest' },
)

export type CheckInLicenseRequest = Static<typeof CheckInLicenseRequestSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const EntitlementDataUnitSchema = Type.Union(
  [
    Type.Literal('Count'),
    Type.Literal('None'),
    Type.Literal('Seconds'),
    Type.Literal('Microseconds'),
    Type.Literal('Milliseconds'),
    Type.Literal('Bytes'),
    Type.Literal('Kilobytes'),
    Type.Literal('Megabytes'),
    Type.Literal('Gigabytes'),
    Type.Literal('Terabytes'),
    Type.Literal('Bits'),
    Type.Literal('Kilobits'),
    Type.Literal('Megabits'),
    Type.Literal('Gigabits'),
    Type.Literal('Terabits'),
    Type.Literal('Percent'),
    Type.Literal('Bytes/Second'),
    Type.Literal('Kilobytes/Second'),
    Type.Literal('Megabytes/Second'),
    Type.Literal('Gigabytes/Second'),
    Type.Literal('Terabytes/Second'),
    Type.Literal('Bits/Second'),
    Type.Literal('Kilobits/Second'),
    Type.Literal('Megabits/Second'),
    Type.Literal('Gigabits/Second'),
    Type.Literal('Terabits/Second'),
    Type.Literal('Count/Second'),
  ],
  { ref: 'EntitlementDataUnit' },
)

export type EntitlementDataUnit = Static<typeof EntitlementDataUnitSchema>

export const EntitlementDataSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'Entitlement data name.' })]),
    Value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Entitlement data value.' })]),
    ),
    Unit: Type.Intersect([
      EntitlementDataUnitSchema,
      Type.Any({ description: 'Entitlement data unit.' }),
    ]),
  },
  { ref: 'EntitlementData', description: 'Data associated with an entitlement resource.' },
)

export type EntitlementData = Static<typeof EntitlementDataSchema>

export const EntitlementDataListSchema = Type.Array(EntitlementDataSchema, {
  ref: 'EntitlementDataList',
})

export type EntitlementDataList = Static<typeof EntitlementDataListSchema>

export const SignedTokenSchema = Type.String({ ref: 'SignedToken', minLength: 4096 })

export type SignedToken = Static<typeof SignedTokenSchema>

export const ISO8601DateTimeSchema = Type.String({
  ref: 'ISO8601DateTime',
  pattern:
    '^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[0-1]|0[1-9]|[1-2][0-9])T(2[0-3]|[0-1][0-9]):([0-5][0-9]):([0-5][0-9])(\\.[0-9]+)?(Z|[+-](?:2[ 0-3]|[0-1][0-9]):[0-5][0-9])+$',
  maxLength: 50,
})

export type ISO8601DateTime = Static<typeof ISO8601DateTimeSchema>

export const MetadataSchema = Type.Object(
  {
    Name: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The key name.' })])),
    Value: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The value.' })])),
  },
  { ref: 'Metadata', description: 'Describes key/value pairs.' },
)

export type Metadata = Static<typeof MetadataSchema>

export const MetadataListSchema = Type.Array(MetadataSchema, { ref: 'MetadataList' })

export type MetadataList = Static<typeof MetadataListSchema>

export const CheckoutBorrowLicenseResponseSchema = Type.Object(
  {
    LicenseArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the license.' }),
      ]),
    ),
    LicenseConsumptionToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License consumption token.' })]),
    ),
    EntitlementsAllowed: Type.Optional(
      Type.Intersect([
        EntitlementDataListSchema,
        Type.Any({ description: 'Allowed license entitlements.' }),
      ]),
    ),
    NodeId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'Node ID.' })])),
    SignedToken: Type.Optional(
      Type.Intersect([SignedTokenSchema, Type.Any({ description: 'Signed token.' })]),
    ),
    IssuedAt: Type.Optional(
      Type.Intersect([
        ISO8601DateTimeSchema,
        Type.Any({ description: 'Date and time at which the license checkout is issued.' }),
      ]),
    ),
    Expiration: Type.Optional(
      Type.Intersect([
        ISO8601DateTimeSchema,
        Type.Any({ description: 'Date and time at which the license checkout expires.' }),
      ]),
    ),
    CheckoutMetadata: Type.Optional(
      Type.Intersect([
        MetadataListSchema,
        Type.Any({ description: 'Information about constraints.' }),
      ]),
    ),
  },
  { ref: 'CheckoutBorrowLicenseResponse' },
)

export type CheckoutBorrowLicenseResponse = Static<typeof CheckoutBorrowLicenseResponseSchema>

export const DigitalSignatureMethodSchema = Type.Literal('JWT_PS384', {
  ref: 'DigitalSignatureMethod',
})

export type DigitalSignatureMethod = Static<typeof DigitalSignatureMethodSchema>

export const ClientTokenSchema = Type.String({
  ref: 'ClientToken',
  pattern: '\\S+',
  maxLength: 2048,
})

export type ClientToken = Static<typeof ClientTokenSchema>

export const CheckoutBorrowLicenseRequestSchema = Type.Object(
  {
    LicenseArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) of the license. The license must use the borrow consumption configuration.',
      }),
    ]),
    Entitlements: Type.Intersect([
      EntitlementDataListSchema,
      Type.Any({ description: 'License entitlements. Partial checkouts are not supported.' }),
    ]),
    DigitalSignatureMethod: Type.Intersect([
      DigitalSignatureMethodSchema,
      Type.Any({
        description:
          'Digital signature method. The possible value is JSON Web Signature (JWS) algorithm PS384. For more information, see <a href="https://tools.ietf.org/html/rfc7518#section-3.5">RFC 7518 Digital Signature with RSASSA-PSS</a>.',
      }),
    ]),
    NodeId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'Node ID.' })])),
    CheckoutMetadata: Type.Optional(
      Type.Intersect([
        MetadataListSchema,
        Type.Any({ description: 'Information about constraints.' }),
      ]),
    ),
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
  },
  { ref: 'CheckoutBorrowLicenseRequest' },
)

export type CheckoutBorrowLicenseRequest = Static<typeof CheckoutBorrowLicenseRequestSchema>

export const NoEntitlementsAllowedExceptionSchema = Type.Any({
  ref: 'NoEntitlementsAllowedException',
})

export type NoEntitlementsAllowedException = Static<typeof NoEntitlementsAllowedExceptionSchema>

export const EntitlementNotAllowedExceptionSchema = Type.Any({
  ref: 'EntitlementNotAllowedException',
})

export type EntitlementNotAllowedException = Static<typeof EntitlementNotAllowedExceptionSchema>

export const UnsupportedDigitalSignatureMethodExceptionSchema = Type.Any({
  ref: 'UnsupportedDigitalSignatureMethodException',
})

export type UnsupportedDigitalSignatureMethodException = Static<
  typeof UnsupportedDigitalSignatureMethodExceptionSchema
>

export const RedirectExceptionSchema = Type.Any({ ref: 'RedirectException' })

export type RedirectException = Static<typeof RedirectExceptionSchema>

export const CheckoutTypeSchema = Type.Union(
  [Type.Literal('PROVISIONAL'), Type.Literal('PERPETUAL')],
  { ref: 'CheckoutType' },
)

export type CheckoutType = Static<typeof CheckoutTypeSchema>

export const CheckoutLicenseResponseSchema = Type.Object(
  {
    CheckoutType: Type.Optional(
      Type.Intersect([CheckoutTypeSchema, Type.Any({ description: 'Checkout type.' })]),
    ),
    LicenseConsumptionToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License consumption token.' })]),
    ),
    EntitlementsAllowed: Type.Optional(
      Type.Intersect([
        EntitlementDataListSchema,
        Type.Any({ description: 'Allowed license entitlements.' }),
      ]),
    ),
    SignedToken: Type.Optional(
      Type.Intersect([SignedTokenSchema, Type.Any({ description: 'Signed token.' })]),
    ),
    NodeId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'Node ID.' })])),
    IssuedAt: Type.Optional(
      Type.Intersect([
        ISO8601DateTimeSchema,
        Type.Any({ description: 'Date and time at which the license checkout is issued.' }),
      ]),
    ),
    Expiration: Type.Optional(
      Type.Intersect([
        ISO8601DateTimeSchema,
        Type.Any({ description: 'Date and time at which the license checkout expires.' }),
      ]),
    ),
    LicenseArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the checkout license.' }),
      ]),
    ),
  },
  { ref: 'CheckoutLicenseResponse' },
)

export type CheckoutLicenseResponse = Static<typeof CheckoutLicenseResponseSchema>

export const CheckoutLicenseRequestSchema = Type.Object(
  {
    ProductSKU: Type.Intersect([StringSchema, Type.Any({ description: 'Product SKU.' })]),
    CheckoutType: Type.Intersect([CheckoutTypeSchema, Type.Any({ description: 'Checkout type.' })]),
    KeyFingerprint: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Key fingerprint identifying the license.' }),
    ]),
    Entitlements: Type.Intersect([
      EntitlementDataListSchema,
      Type.Any({ description: 'License entitlements.' }),
    ]),
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
    Beneficiary: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License beneficiary.' })]),
    ),
    NodeId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'Node ID.' })])),
  },
  { ref: 'CheckoutLicenseRequest' },
)

export type CheckoutLicenseRequest = Static<typeof CheckoutLicenseRequestSchema>

export const CreateGrantResponseSchema = Type.Object(
  {
    GrantArn: Type.Optional(Type.Intersect([ArnSchema, Type.Any({ description: 'Grant ARN.' })])),
    Status: Type.Optional(
      Type.Intersect([GrantStatusSchema, Type.Any({ description: 'Grant status.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Grant version.' })]),
    ),
  },
  { ref: 'CreateGrantResponse' },
)

export type CreateGrantResponse = Static<typeof CreateGrantResponseSchema>

export const PrincipalArnListSchema = Type.Array(ArnSchema, {
  ref: 'PrincipalArnList',
  minItems: 1,
  maxItems: 1,
})

export type PrincipalArnList = Static<typeof PrincipalArnListSchema>

export const AllowedOperationSchema = Type.Union(
  [
    Type.Literal('CreateGrant'),
    Type.Literal('CheckoutLicense'),
    Type.Literal('CheckoutBorrowLicense'),
    Type.Literal('CheckInLicense'),
    Type.Literal('ExtendConsumptionLicense'),
    Type.Literal('ListPurchasedLicenses'),
    Type.Literal('CreateToken'),
  ],
  { ref: 'AllowedOperation' },
)

export type AllowedOperation = Static<typeof AllowedOperationSchema>

export const AllowedOperationListSchema = Type.Array(AllowedOperationSchema, {
  ref: 'AllowedOperationList',
  minItems: 1,
  maxItems: 7,
})

export type AllowedOperationList = Static<typeof AllowedOperationListSchema>

export const CreateGrantRequestSchema = Type.Object(
  {
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
    GrantName: Type.Intersect([StringSchema, Type.Any({ description: 'Grant name.' })]),
    LicenseArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ]),
    Principals: Type.Intersect([
      PrincipalArnListSchema,
      Type.Any({
        description:
          '<p>The grant principals. You can specify one of the following as an Amazon Resource Name (ARN):</p> <ul> <li> <p>An Amazon Web Services account, which includes only the account specified.</p> </li> </ul> <ul> <li> <p>An organizational unit (OU), which includes all accounts in the OU.</p> </li> </ul> <ul> <li> <p>An organization, which will include all accounts across your organization.</p> </li> </ul>',
      }),
    ]),
    HomeRegion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Home Region of the grant.' }),
    ]),
    AllowedOperations: Type.Intersect([
      AllowedOperationListSchema,
      Type.Any({ description: 'Allowed operations for the grant.' }),
    ]),
  },
  { ref: 'CreateGrantRequest' },
)

export type CreateGrantRequest = Static<typeof CreateGrantRequestSchema>

export const CreateGrantVersionResponseSchema = Type.Object(
  {
    GrantArn: Type.Optional(Type.Intersect([ArnSchema, Type.Any({ description: 'Grant ARN.' })])),
    Status: Type.Optional(
      Type.Intersect([GrantStatusSchema, Type.Any({ description: 'Grant status.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'New version of the grant.' })]),
    ),
  },
  { ref: 'CreateGrantVersionResponse' },
)

export type CreateGrantVersionResponse = Static<typeof CreateGrantVersionResponseSchema>

export const StatusReasonMessageSchema = Type.String({
  ref: 'StatusReasonMessage',
  pattern: '[\\s\\S]+',
  maxLength: 400,
})

export type StatusReasonMessage = Static<typeof StatusReasonMessageSchema>

export const ActivationOverrideBehaviorSchema = Type.Union(
  [Type.Literal('DISTRIBUTED_GRANTS_ONLY'), Type.Literal('ALL_GRANTS_PERMITTED_BY_ISSUER')],
  { ref: 'ActivationOverrideBehavior' },
)

export type ActivationOverrideBehavior = Static<typeof ActivationOverrideBehaviorSchema>

export const OptionsSchema = Type.Object(
  {
    ActivationOverrideBehavior: Type.Optional(
      Type.Intersect([
        ActivationOverrideBehaviorSchema,
        Type.Any({
          description:
            '<p>An activation option for your grant that determines the behavior of activating a grant. Activation options can only be used with granted licenses sourced from the Amazon Web Services Marketplace. Additionally, the operation must specify the value of <code>ACTIVE</code> for the <code>Status</code> parameter.</p> <ul> <li> <p>As a license administrator, you can optionally specify an <code>ActivationOverrideBehavior</code> when activating a grant.</p> </li> <li> <p>As a grantor, you can optionally specify an <code>ActivationOverrideBehavior</code> when you activate a grant for a grantee account in your organization.</p> </li> <li> <p>As a grantee, if the grantor creating the distributed grant doesn’t specify an <code>ActivationOverrideBehavior</code>, you can optionally specify one when you are activating the grant.</p> </li> </ul> <dl> <dt>DISTRIBUTED_GRANTS_ONLY</dt> <dd> <p>Use this value to activate a grant without replacing any member account’s active grants for the same product.</p> </dd> <dt>ALL_GRANTS_PERMITTED_BY_ISSUER</dt> <dd> <p>Use this value to activate a grant and disable other active grants in any member accounts for the same product. This action will also replace their previously activated grants with this activated grant.</p> </dd> </dl>',
        }),
      ]),
    ),
  },
  {
    ref: 'Options',
    description:
      'The options you can specify when you create a new version of a grant, such as activation override behavior. For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager</a> in the <i>License Manager User Guide</i>.',
  },
)

export type Options = Static<typeof OptionsSchema>

export const CreateGrantVersionRequestSchema = Type.Object(
  {
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
    GrantArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ]),
    GrantName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Grant name.' })]),
    ),
    AllowedOperations: Type.Optional(
      Type.Intersect([
        AllowedOperationListSchema,
        Type.Any({ description: 'Allowed operations for the grant.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([GrantStatusSchema, Type.Any({ description: 'Grant status.' })]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        StatusReasonMessageSchema,
        Type.Any({ description: 'Grant status reason.' }),
      ]),
    ),
    SourceVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Current version of the grant.' })]),
    ),
    Options: Type.Optional(
      Type.Intersect([
        OptionsSchema,
        Type.Any({ description: 'The options specified for the grant.' }),
      ]),
    ),
  },
  { ref: 'CreateGrantVersionRequest' },
)

export type CreateGrantVersionRequest = Static<typeof CreateGrantVersionRequestSchema>

export const LicenseStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('PENDING_AVAILABLE'),
    Type.Literal('DEACTIVATED'),
    Type.Literal('SUSPENDED'),
    Type.Literal('EXPIRED'),
    Type.Literal('PENDING_DELETE'),
    Type.Literal('DELETED'),
  ],
  { ref: 'LicenseStatus' },
)

export type LicenseStatus = Static<typeof LicenseStatusSchema>

export const CreateLicenseResponseSchema = Type.Object(
  {
    LicenseArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the license.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([LicenseStatusSchema, Type.Any({ description: 'License status.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License version.' })]),
    ),
  },
  { ref: 'CreateLicenseResponse' },
)

export type CreateLicenseResponse = Static<typeof CreateLicenseResponseSchema>

export const IssuerSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'Issuer name.' })]),
    SignKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Asymmetric KMS key from Key Management Service. The KMS key must have a key usage of sign and verify, and support the RSASSA-PSS SHA-256 signing algorithm.',
        }),
      ]),
    ),
  },
  { ref: 'Issuer', description: 'Details about the issuer of a license.' },
)

export type Issuer = Static<typeof IssuerSchema>

export const DatetimeRangeSchema = Type.Object(
  {
    Begin: Type.Intersect([
      ISO8601DateTimeSchema,
      Type.Any({ description: 'Start of the time range.' }),
    ]),
    End: Type.Optional(
      Type.Intersect([ISO8601DateTimeSchema, Type.Any({ description: 'End of the time range.' })]),
    ),
  },
  { ref: 'DatetimeRange', description: 'Describes a time range, in ISO8601-UTC format.' },
)

export type DatetimeRange = Static<typeof DatetimeRangeSchema>

export const LongSchema = Type.Integer({ ref: 'Long' })

export type Long = Static<typeof LongSchema>

export const BoxBooleanSchema = Type.Boolean({ ref: 'BoxBoolean' })

export type BoxBoolean = Static<typeof BoxBooleanSchema>

export const EntitlementUnitSchema = Type.Union(
  [
    Type.Literal('Count'),
    Type.Literal('None'),
    Type.Literal('Seconds'),
    Type.Literal('Microseconds'),
    Type.Literal('Milliseconds'),
    Type.Literal('Bytes'),
    Type.Literal('Kilobytes'),
    Type.Literal('Megabytes'),
    Type.Literal('Gigabytes'),
    Type.Literal('Terabytes'),
    Type.Literal('Bits'),
    Type.Literal('Kilobits'),
    Type.Literal('Megabits'),
    Type.Literal('Gigabits'),
    Type.Literal('Terabits'),
    Type.Literal('Percent'),
    Type.Literal('Bytes/Second'),
    Type.Literal('Kilobytes/Second'),
    Type.Literal('Megabytes/Second'),
    Type.Literal('Gigabytes/Second'),
    Type.Literal('Terabytes/Second'),
    Type.Literal('Bits/Second'),
    Type.Literal('Kilobits/Second'),
    Type.Literal('Megabits/Second'),
    Type.Literal('Gigabits/Second'),
    Type.Literal('Terabits/Second'),
    Type.Literal('Count/Second'),
  ],
  { ref: 'EntitlementUnit' },
)

export type EntitlementUnit = Static<typeof EntitlementUnitSchema>

export const EntitlementSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'Entitlement name.' })]),
    Value: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Entitlement resource. Use only if the unit is None.' }),
      ]),
    ),
    MaxCount: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'Maximum entitlement count. Use if the unit is not None.' }),
      ]),
    ),
    Overage: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({ description: 'Indicates whether overages are allowed.' }),
      ]),
    ),
    Unit: Type.Intersect([EntitlementUnitSchema, Type.Any({ description: 'Entitlement unit.' })]),
    AllowCheckIn: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({ description: 'Indicates whether check-ins are allowed.' }),
      ]),
    ),
  },
  { ref: 'Entitlement', description: 'Describes a resource entitled for use with a license.' },
)

export type Entitlement = Static<typeof EntitlementSchema>

export const EntitlementListSchema = Type.Array(EntitlementSchema, { ref: 'EntitlementList' })

export type EntitlementList = Static<typeof EntitlementListSchema>

export const RenewTypeSchema = Type.Union(
  [Type.Literal('None'), Type.Literal('Weekly'), Type.Literal('Monthly')],
  { ref: 'RenewType' },
)

export type RenewType = Static<typeof RenewTypeSchema>

export const BoxIntegerSchema = Type.Integer({ ref: 'BoxInteger' })

export type BoxInteger = Static<typeof BoxIntegerSchema>

export const ProvisionalConfigurationSchema = Type.Object(
  {
    MaxTimeToLiveInMinutes: Type.Intersect([
      BoxIntegerSchema,
      Type.Any({ description: 'Maximum time for the provisional configuration, in minutes.' }),
    ]),
  },
  { ref: 'ProvisionalConfiguration', description: 'Details about a provisional configuration.' },
)

export type ProvisionalConfiguration = Static<typeof ProvisionalConfigurationSchema>

export const BorrowConfigurationSchema = Type.Object(
  {
    AllowEarlyCheckIn: Type.Intersect([
      BoxBooleanSchema,
      Type.Any({ description: 'Indicates whether early check-ins are allowed.' }),
    ]),
    MaxTimeToLiveInMinutes: Type.Intersect([
      BoxIntegerSchema,
      Type.Any({ description: 'Maximum time for the borrow configuration, in minutes.' }),
    ]),
  },
  { ref: 'BorrowConfiguration', description: 'Details about a borrow configuration.' },
)

export type BorrowConfiguration = Static<typeof BorrowConfigurationSchema>

export const ConsumptionConfigurationSchema = Type.Object(
  {
    RenewType: Type.Optional(
      Type.Intersect([RenewTypeSchema, Type.Any({ description: 'Renewal frequency.' })]),
    ),
    ProvisionalConfiguration: Type.Optional(
      Type.Intersect([
        ProvisionalConfigurationSchema,
        Type.Any({ description: 'Details about a provisional configuration.' }),
      ]),
    ),
    BorrowConfiguration: Type.Optional(
      Type.Intersect([
        BorrowConfigurationSchema,
        Type.Any({ description: 'Details about a borrow configuration.' }),
      ]),
    ),
  },
  { ref: 'ConsumptionConfiguration', description: 'Details about a consumption configuration.' },
)

export type ConsumptionConfiguration = Static<typeof ConsumptionConfigurationSchema>

export const CreateLicenseRequestSchema = Type.Object(
  {
    LicenseName: Type.Intersect([StringSchema, Type.Any({ description: 'License name.' })]),
    ProductName: Type.Intersect([StringSchema, Type.Any({ description: 'Product name.' })]),
    ProductSKU: Type.Intersect([StringSchema, Type.Any({ description: 'Product SKU.' })]),
    Issuer: Type.Intersect([IssuerSchema, Type.Any({ description: 'License issuer.' })]),
    HomeRegion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Home Region for the license.' }),
    ]),
    Validity: Type.Intersect([
      DatetimeRangeSchema,
      Type.Any({
        description:
          'Date and time range during which the license is valid, in ISO8601-UTC format.',
      }),
    ]),
    Entitlements: Type.Intersect([
      EntitlementListSchema,
      Type.Any({ description: 'License entitlements.' }),
    ]),
    Beneficiary: Type.Intersect([StringSchema, Type.Any({ description: 'License beneficiary.' })]),
    ConsumptionConfiguration: Type.Intersect([
      ConsumptionConfigurationSchema,
      Type.Any({
        description:
          'Configuration for consumption of the license. Choose a provisional configuration for workloads running with continuous connectivity. Choose a borrow configuration for workloads with offline usage.',
      }),
    ]),
    LicenseMetadata: Type.Optional(
      Type.Intersect([
        MetadataListSchema,
        Type.Any({ description: 'Information about the license.' }),
      ]),
    ),
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
  },
  { ref: 'CreateLicenseRequest' },
)

export type CreateLicenseRequest = Static<typeof CreateLicenseRequestSchema>

export const CreateLicenseConfigurationResponseSchema = Type.Object(
  {
    LicenseConfigurationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
      ]),
    ),
  },
  { ref: 'CreateLicenseConfigurationResponse' },
)

export type CreateLicenseConfigurationResponse = Static<
  typeof CreateLicenseConfigurationResponseSchema
>

export const LicenseCountingTypeSchema = Type.Union(
  [Type.Literal('vCPU'), Type.Literal('Instance'), Type.Literal('Core'), Type.Literal('Socket')],
  { ref: 'LicenseCountingType' },
)

export type LicenseCountingType = Static<typeof LicenseCountingTypeSchema>

export const BoxLongSchema = Type.Integer({ ref: 'BoxLong' })

export type BoxLong = Static<typeof BoxLongSchema>

export const StringListSchema = Type.Array(StringSchema, { ref: 'StringList' })

export type StringList = Static<typeof StringListSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'Tag key.' })])),
    Value: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'Tag value.' })])),
  },
  { ref: 'Tag', description: 'Details about a tag for a license configuration.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const ProductInformationFilterSchema = Type.Object(
  {
    ProductInformationFilterName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Filter name.' }),
    ]),
    ProductInformationFilterValue: Type.Optional(
      Type.Intersect([StringListSchema, Type.Any({ description: 'Filter value.' })]),
    ),
    ProductInformationFilterComparator: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Logical operator.' }),
    ]),
  },
  { ref: 'ProductInformationFilter', description: 'Describes product information filters.' },
)

export type ProductInformationFilter = Static<typeof ProductInformationFilterSchema>

export const ProductInformationFilterListSchema = Type.Array(ProductInformationFilterSchema, {
  ref: 'ProductInformationFilterList',
})

export type ProductInformationFilterList = Static<typeof ProductInformationFilterListSchema>

export const ProductInformationSchema = Type.Object(
  {
    ResourceType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Resource type. The possible values are <code>SSM_MANAGED</code> | <code>RDS</code>.',
      }),
    ]),
    ProductInformationFilterList: Type.Intersect([
      ProductInformationFilterListSchema,
      Type.Any({
        description:
          '<p>A Product information filter consists of a <code>ProductInformationFilterComparator</code> which is a logical operator, a <code>ProductInformationFilterName</code> which specifies the type of filter being declared, and a <code>ProductInformationFilterValue</code> that specifies the value to filter on. </p> <p>Accepted values for <code>ProductInformationFilterName</code> are listed here along with descriptions and valid options for <code>ProductInformationFilterComparator</code>. </p> <p>The following filters and are supported when the resource type is <code>SSM_MANAGED</code>:</p> <ul> <li> <p> <code>Application Name</code> - The name of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Application Publisher</code> - The publisher of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Application Version</code> - The version of the application. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Platform Name</code> - The name of the platform. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Platform Type</code> - The platform type. Logical operator is <code>EQUALS</code>.</p> </li> <li> <p> <code>Tag:key</code> - The key of a tag attached to an Amazon Web Services resource you wish to exclude from automated discovery. Logical operator is <code>NOT_EQUALS</code>. The key for your tag must be appended to <code>Tag:</code> following the example: <code>Tag:name-of-your-key</code>. <code>ProductInformationFilterValue</code> is optional if you are not using values for the key. </p> </li> <li> <p> <code>AccountId</code> - The 12-digit ID of an Amazon Web Services account you wish to exclude from automated discovery. Logical operator is <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>License Included</code> - The type of license included. Logical operators are <code>EQUALS</code> and <code>NOT_EQUALS</code>. Possible values are: <code>sql-server-enterprise</code> | <code>sql-server-standard</code> | <code>sql-server-web</code> | <code>windows-server-datacenter</code>.</p> </li> </ul> <p>The following filters and logical operators are supported when the resource type is <code>RDS</code>:</p> <ul> <li> <p> <code>Engine Edition</code> - The edition of the database engine. Logical operator is <code>EQUALS</code>. Possible values are: <code>oracle-ee</code> | <code>oracle-se</code> | <code>oracle-se1</code> | <code>oracle-se2</code>.</p> </li> <li> <p> <code>License Pack</code> - The license pack. Logical operator is <code>EQUALS</code>. Possible values are: <code>data guard</code> | <code>diagnostic pack sqlt</code> | <code>tuning pack sqlt</code> | <code>ols</code> | <code>olap</code>.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'ProductInformation',
    description: 'Describes product information for a license configuration.',
  },
)

export type ProductInformation = Static<typeof ProductInformationSchema>

export const ProductInformationListSchema = Type.Array(ProductInformationSchema, {
  ref: 'ProductInformationList',
})

export type ProductInformationList = Static<typeof ProductInformationListSchema>

export const CreateLicenseConfigurationRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Name of the license configuration.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Description of the license configuration.' }),
      ]),
    ),
    LicenseCountingType: Type.Intersect([
      LicenseCountingTypeSchema,
      Type.Any({ description: 'Dimension used to track the license inventory.' }),
    ]),
    LicenseCount: Type.Optional(
      Type.Intersect([
        BoxLongSchema,
        Type.Any({ description: 'Number of licenses managed by the license configuration.' }),
      ]),
    ),
    LicenseCountHardLimit: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({
          description:
            'Indicates whether hard or soft license enforcement is used. Exceeding a hard limit blocks the launch of new instances.',
        }),
      ]),
    ),
    LicenseRules: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            '<p>License rules. The syntax is #name=value (for example, #allowedTenancy=EC2-DedicatedHost). The available rules vary by dimension, as follows.</p> <ul> <li> <p> <code>Cores</code> dimension: <code>allowedTenancy</code> | <code>licenseAffinityToHost</code> | <code>maximumCores</code> | <code>minimumCores</code> </p> </li> <li> <p> <code>Instances</code> dimension: <code>allowedTenancy</code> | <code>maximumCores</code> | <code>minimumCores</code> | <code>maximumSockets</code> | <code>minimumSockets</code> | <code>maximumVcpus</code> | <code>minimumVcpus</code> </p> </li> <li> <p> <code>Sockets</code> dimension: <code>allowedTenancy</code> | <code>licenseAffinityToHost</code> | <code>maximumSockets</code> | <code>minimumSockets</code> </p> </li> <li> <p> <code>vCPUs</code> dimension: <code>allowedTenancy</code> | <code>honorVcpuOptimization</code> | <code>maximumVcpus</code> | <code>minimumVcpus</code> </p> </li> </ul> <p>The unit for <code>licenseAffinityToHost</code> is days and the range is 1 to 180. The possible values for <code>allowedTenancy</code> are <code>EC2-Default</code>, <code>EC2-DedicatedHost</code>, and <code>EC2-DedicatedInstance</code>. The possible values for <code>honorVcpuOptimization</code> are <code>True</code> and <code>False</code>.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Tags to add to the license configuration.' }),
      ]),
    ),
    DisassociateWhenNotFound: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({
          description: 'When true, disassociates a resource when software is uninstalled.',
        }),
      ]),
    ),
    ProductInformationList: Type.Optional(
      Type.Intersect([
        ProductInformationListSchema,
        Type.Any({ description: 'Product information.' }),
      ]),
    ),
  },
  { ref: 'CreateLicenseConfigurationRequest' },
)

export type CreateLicenseConfigurationRequest = Static<
  typeof CreateLicenseConfigurationRequestSchema
>

export const LicenseConversionTaskIdSchema = Type.String({
  ref: 'LicenseConversionTaskId',
  pattern: '^lct-[a-zA-Z0-9]*',
  maxLength: 50,
})

export type LicenseConversionTaskId = Static<typeof LicenseConversionTaskIdSchema>

export const CreateLicenseConversionTaskForResourceResponseSchema = Type.Object(
  {
    LicenseConversionTaskId: Type.Optional(
      Type.Intersect([
        LicenseConversionTaskIdSchema,
        Type.Any({ description: 'The ID of the created license type conversion task.' }),
      ]),
    ),
  },
  { ref: 'CreateLicenseConversionTaskForResourceResponse' },
)

export type CreateLicenseConversionTaskForResourceResponse = Static<
  typeof CreateLicenseConversionTaskForResourceResponseSchema
>

export const UsageOperationSchema = Type.String({ ref: 'UsageOperation', maxLength: 50 })

export type UsageOperation = Static<typeof UsageOperationSchema>

export const LicenseConversionContextSchema = Type.Object(
  {
    UsageOperation: Type.Optional(
      Type.Intersect([
        UsageOperationSchema,
        Type.Any({
          description:
            'The Usage operation value that corresponds to the license type you are converting your resource from. For more information about which platforms correspond to which usage operation values see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/billing-info-fields.html#billing-info">Sample data: usage operation by platform </a> ',
        }),
      ]),
    ),
  },
  {
    ref: 'LicenseConversionContext',
    description: 'Information about a license type conversion task.',
  },
)

export type LicenseConversionContext = Static<typeof LicenseConversionContextSchema>

export const CreateLicenseConversionTaskForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) of the resource you are converting the license type for.',
      }),
    ]),
    SourceLicenseContext: Type.Intersect([
      LicenseConversionContextSchema,
      Type.Any({
        description:
          'Information that identifies the license type you are converting from. For the structure of the source license, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/conversion-procedures.html#conversion-cli">Convert a license type using the CLI </a> in the <i>License Manager User Guide</i>.',
      }),
    ]),
    DestinationLicenseContext: Type.Intersect([
      LicenseConversionContextSchema,
      Type.Any({
        description:
          'Information that identifies the license type you are converting to. For the structure of the destination license, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/conversion-procedures.html#conversion-cli">Convert a license type using the CLI </a> in the <i>License Manager User Guide</i>.',
      }),
    ]),
  },
  { ref: 'CreateLicenseConversionTaskForResourceRequest' },
)

export type CreateLicenseConversionTaskForResourceRequest = Static<
  typeof CreateLicenseConversionTaskForResourceRequestSchema
>

export const CreateLicenseManagerReportGeneratorResponseSchema = Type.Object(
  {
    LicenseManagerReportGeneratorArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the new report generator.' }),
      ]),
    ),
  },
  { ref: 'CreateLicenseManagerReportGeneratorResponse' },
)

export type CreateLicenseManagerReportGeneratorResponse = Static<
  typeof CreateLicenseManagerReportGeneratorResponseSchema
>

export const ReportGeneratorNameSchema = Type.String({
  ref: 'ReportGeneratorName',
  minLength: 1,
  maxLength: 100,
})

export type ReportGeneratorName = Static<typeof ReportGeneratorNameSchema>

export const ReportTypeSchema = Type.Union(
  [
    Type.Literal('LicenseConfigurationSummaryReport'),
    Type.Literal('LicenseConfigurationUsageReport'),
  ],
  { ref: 'ReportType' },
)

export type ReportType = Static<typeof ReportTypeSchema>

export const ReportTypeListSchema = Type.Array(ReportTypeSchema, { ref: 'ReportTypeList' })

export type ReportTypeList = Static<typeof ReportTypeListSchema>

export const ArnListSchema = Type.Array(ArnSchema, { ref: 'ArnList' })

export type ArnList = Static<typeof ArnListSchema>

export const ReportContextSchema = Type.Object(
  {
    licenseConfigurationArns: Type.Intersect([
      ArnListSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) of the license configuration that this generator reports on.',
      }),
    ]),
  },
  {
    ref: 'ReportContext',
    description: 'Details of the license configuration that this generator reports on.',
  },
)

export type ReportContext = Static<typeof ReportContextSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const ReportFrequencyTypeSchema = Type.Union(
  [Type.Literal('DAY'), Type.Literal('WEEK'), Type.Literal('MONTH')],
  { ref: 'ReportFrequencyType' },
)

export type ReportFrequencyType = Static<typeof ReportFrequencyTypeSchema>

export const ReportFrequencySchema = Type.Object(
  {
    value: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Number of times within the frequency period that a report is generated. The only supported value is <code>1</code>.',
        }),
      ]),
    ),
    period: Type.Optional(
      Type.Intersect([
        ReportFrequencyTypeSchema,
        Type.Any({
          description:
            'Time period between each report. The period can be daily, weekly, or monthly.',
        }),
      ]),
    ),
  },
  { ref: 'ReportFrequency', description: 'Details about how frequently reports are generated.' },
)

export type ReportFrequency = Static<typeof ReportFrequencySchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  minLength: 1,
  maxLength: 36,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const CreateLicenseManagerReportGeneratorRequestSchema = Type.Object(
  {
    ReportGeneratorName: Type.Intersect([
      ReportGeneratorNameSchema,
      Type.Any({ description: 'Name of the report generator.' }),
    ]),
    Type: Type.Intersect([
      ReportTypeListSchema,
      Type.Any({
        description:
          '<p>Type of reports to generate. The following report types an be generated:</p> <ul> <li> <p>License configuration report - Reports the number and details of consumed licenses for a license configuration.</p> </li> <li> <p>Resource report - Reports the tracked licenses and resource consumption for a license configuration.</p> </li> </ul>',
      }),
    ]),
    ReportContext: Type.Intersect([
      ReportContextSchema,
      Type.Any({
        description: 'Defines the type of license configuration the report generator tracks.',
      }),
    ]),
    ReportFrequency: Type.Intersect([
      ReportFrequencySchema,
      Type.Any({
        description:
          'Frequency by which reports are generated. Reports can be generated daily, monthly, or weekly.',
      }),
    ]),
    ClientToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Description of the report generator.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Tags to add to the report generator.' }),
      ]),
    ),
  },
  { ref: 'CreateLicenseManagerReportGeneratorRequest' },
)

export type CreateLicenseManagerReportGeneratorRequest = Static<
  typeof CreateLicenseManagerReportGeneratorRequestSchema
>

export const CreateLicenseVersionResponseSchema = Type.Object(
  {
    LicenseArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'License ARN.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'New version of the license.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([LicenseStatusSchema, Type.Any({ description: 'License status.' })]),
    ),
  },
  { ref: 'CreateLicenseVersionResponse' },
)

export type CreateLicenseVersionResponse = Static<typeof CreateLicenseVersionResponseSchema>

export const CreateLicenseVersionRequestSchema = Type.Object(
  {
    LicenseArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ]),
    LicenseName: Type.Intersect([StringSchema, Type.Any({ description: 'License name.' })]),
    ProductName: Type.Intersect([StringSchema, Type.Any({ description: 'Product name.' })]),
    Issuer: Type.Intersect([IssuerSchema, Type.Any({ description: 'License issuer.' })]),
    HomeRegion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Home Region of the license.' }),
    ]),
    Validity: Type.Intersect([
      DatetimeRangeSchema,
      Type.Any({
        description:
          'Date and time range during which the license is valid, in ISO8601-UTC format.',
      }),
    ]),
    LicenseMetadata: Type.Optional(
      Type.Intersect([
        MetadataListSchema,
        Type.Any({ description: 'Information about the license.' }),
      ]),
    ),
    Entitlements: Type.Intersect([
      EntitlementListSchema,
      Type.Any({ description: 'License entitlements.' }),
    ]),
    ConsumptionConfiguration: Type.Intersect([
      ConsumptionConfigurationSchema,
      Type.Any({
        description:
          'Configuration for consumption of the license. Choose a provisional configuration for workloads running with continuous connectivity. Choose a borrow configuration for workloads with offline usage.',
      }),
    ]),
    Status: Type.Intersect([LicenseStatusSchema, Type.Any({ description: 'License status.' })]),
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
    SourceVersion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Current version of the license.' })]),
    ),
  },
  { ref: 'CreateLicenseVersionRequest' },
)

export type CreateLicenseVersionRequest = Static<typeof CreateLicenseVersionRequestSchema>

export const TokenTypeSchema = Type.Literal('REFRESH_TOKEN', { ref: 'TokenType' })

export type TokenType = Static<typeof TokenTypeSchema>

export const TokenStringSchema = Type.String({
  ref: 'TokenString',
  pattern: '\\S+',
  maxLength: 4096,
})

export type TokenString = Static<typeof TokenStringSchema>

export const CreateTokenResponseSchema = Type.Object(
  {
    TokenId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'Token ID.' })])),
    TokenType: Type.Optional(
      Type.Intersect([TokenTypeSchema, Type.Any({ description: 'Token type.' })]),
    ),
    Token: Type.Optional(
      Type.Intersect([
        TokenStringSchema,
        Type.Any({ description: 'Refresh token, encoded as a JWT token.' }),
      ]),
    ),
  },
  { ref: 'CreateTokenResponse' },
)

export type CreateTokenResponse = Static<typeof CreateTokenResponseSchema>

export const MaxSize3StringListSchema = Type.Array(StringSchema, {
  ref: 'MaxSize3StringList',
  maxItems: 3,
})

export type MaxSize3StringList = Static<typeof MaxSize3StringListSchema>

export const CreateTokenRequestSchema = Type.Object(
  {
    LicenseArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) of the license. The ARN is mapped to the aud claim of the JWT token.',
      }),
    ]),
    RoleArns: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the IAM roles to embed in the token. License Manager does not check whether the roles are in use.',
        }),
      ]),
    ),
    ExpirationInDays: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            'Token expiration, in days, counted from token creation. The default is 365 days.',
        }),
      ]),
    ),
    TokenProperties: Type.Optional(
      Type.Intersect([
        MaxSize3StringListSchema,
        Type.Any({
          description:
            'Data specified by the caller to be included in the JWT token. The data is mapped to the amr claim of the JWT token.',
        }),
      ]),
    ),
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({ description: 'Idempotency token, valid for 10 minutes.' }),
    ]),
  },
  { ref: 'CreateTokenRequest' },
)

export type CreateTokenRequest = Static<typeof CreateTokenRequestSchema>

export const DeleteGrantResponseSchema = Type.Object(
  {
    GrantArn: Type.Optional(Type.Intersect([ArnSchema, Type.Any({ description: 'Grant ARN.' })])),
    Status: Type.Optional(
      Type.Intersect([GrantStatusSchema, Type.Any({ description: 'Grant status.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Grant version.' })]),
    ),
  },
  { ref: 'DeleteGrantResponse' },
)

export type DeleteGrantResponse = Static<typeof DeleteGrantResponseSchema>

export const DeleteGrantRequestSchema = Type.Object(
  {
    GrantArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ]),
    StatusReason: Type.Optional(
      Type.Intersect([
        StatusReasonMessageSchema,
        Type.Any({ description: 'The Status reason for the delete request.' }),
      ]),
    ),
    Version: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Current version of the grant.' }),
    ]),
  },
  { ref: 'DeleteGrantRequest' },
)

export type DeleteGrantRequest = Static<typeof DeleteGrantRequestSchema>

export const LicenseDeletionStatusSchema = Type.Union(
  [Type.Literal('PENDING_DELETE'), Type.Literal('DELETED')],
  { ref: 'LicenseDeletionStatus' },
)

export type LicenseDeletionStatus = Static<typeof LicenseDeletionStatusSchema>

export const DeleteLicenseResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([LicenseDeletionStatusSchema, Type.Any({ description: 'License status.' })]),
    ),
    DeletionDate: Type.Optional(
      Type.Intersect([
        ISO8601DateTimeSchema,
        Type.Any({ description: 'Date when the license is deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteLicenseResponse' },
)

export type DeleteLicenseResponse = Static<typeof DeleteLicenseResponseSchema>

export const DeleteLicenseRequestSchema = Type.Object(
  {
    LicenseArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ]),
    SourceVersion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Current version of the license.' }),
    ]),
  },
  { ref: 'DeleteLicenseRequest' },
)

export type DeleteLicenseRequest = Static<typeof DeleteLicenseRequestSchema>

export const DeleteLicenseConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'DeleteLicenseConfigurationResponse' },
)

export type DeleteLicenseConfigurationResponse = Static<
  typeof DeleteLicenseConfigurationResponseSchema
>

export const DeleteLicenseConfigurationRequestSchema = Type.Object(
  {
    LicenseConfigurationArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'ID of the license configuration.' }),
    ]),
  },
  { ref: 'DeleteLicenseConfigurationRequest' },
)

export type DeleteLicenseConfigurationRequest = Static<
  typeof DeleteLicenseConfigurationRequestSchema
>

export const DeleteLicenseManagerReportGeneratorResponseSchema = Type.Object(
  {},
  { ref: 'DeleteLicenseManagerReportGeneratorResponse' },
)

export type DeleteLicenseManagerReportGeneratorResponse = Static<
  typeof DeleteLicenseManagerReportGeneratorResponseSchema
>

export const DeleteLicenseManagerReportGeneratorRequestSchema = Type.Object(
  {
    LicenseManagerReportGeneratorArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'Amazon Resource Name (ARN) of the report generator to be deleted.',
      }),
    ]),
  },
  { ref: 'DeleteLicenseManagerReportGeneratorRequest' },
)

export type DeleteLicenseManagerReportGeneratorRequest = Static<
  typeof DeleteLicenseManagerReportGeneratorRequestSchema
>

export const DeleteTokenResponseSchema = Type.Object({}, { ref: 'DeleteTokenResponse' })

export type DeleteTokenResponse = Static<typeof DeleteTokenResponseSchema>

export const DeleteTokenRequestSchema = Type.Object(
  { TokenId: Type.Intersect([StringSchema, Type.Any({ description: 'Token ID.' })]) },
  { ref: 'DeleteTokenRequest' },
)

export type DeleteTokenRequest = Static<typeof DeleteTokenRequestSchema>

export const ExtendLicenseConsumptionResponseSchema = Type.Object(
  {
    LicenseConsumptionToken: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License consumption token.' })]),
    ),
    Expiration: Type.Optional(
      Type.Intersect([
        ISO8601DateTimeSchema,
        Type.Any({ description: 'Date and time at which the license consumption expires.' }),
      ]),
    ),
  },
  { ref: 'ExtendLicenseConsumptionResponse' },
)

export type ExtendLicenseConsumptionResponse = Static<typeof ExtendLicenseConsumptionResponseSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ExtendLicenseConsumptionRequestSchema = Type.Object(
  {
    LicenseConsumptionToken: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'License consumption token.' }),
    ]),
    DryRun: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Checks whether you have the required permissions for the action, without actually making the request. Provides an error response if you do not have the required permissions.',
        }),
      ]),
    ),
  },
  { ref: 'ExtendLicenseConsumptionRequest' },
)

export type ExtendLicenseConsumptionRequest = Static<typeof ExtendLicenseConsumptionRequestSchema>

export const GetAccessTokenResponseSchema = Type.Object(
  {
    AccessToken: Type.Optional(
      Type.Intersect([TokenStringSchema, Type.Any({ description: 'Temporary access token.' })]),
    ),
  },
  { ref: 'GetAccessTokenResponse' },
)

export type GetAccessTokenResponse = Static<typeof GetAccessTokenResponseSchema>

export const GetAccessTokenRequestSchema = Type.Object(
  {
    Token: Type.Intersect([
      TokenStringSchema,
      Type.Any({ description: 'Refresh token, encoded as a JWT token.' }),
    ]),
    TokenProperties: Type.Optional(
      Type.Intersect([
        MaxSize3StringListSchema,
        Type.Any({
          description: 'Token properties to validate against those present in the JWT token.',
        }),
      ]),
    ),
  },
  { ref: 'GetAccessTokenRequest' },
)

export type GetAccessTokenRequest = Static<typeof GetAccessTokenRequestSchema>

export const GrantSchema = Type.Object(
  {
    GrantArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ]),
    GrantName: Type.Intersect([StringSchema, Type.Any({ description: 'Grant name.' })]),
    ParentArn: Type.Intersect([ArnSchema, Type.Any({ description: 'Parent ARN.' })]),
    LicenseArn: Type.Intersect([ArnSchema, Type.Any({ description: 'License ARN.' })]),
    GranteePrincipalArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The grantee principal ARN.' }),
    ]),
    HomeRegion: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Home Region of the grant.' }),
    ]),
    GrantStatus: Type.Intersect([GrantStatusSchema, Type.Any({ description: 'Grant status.' })]),
    StatusReason: Type.Optional(
      Type.Intersect([
        StatusReasonMessageSchema,
        Type.Any({ description: 'Grant status reason.' }),
      ]),
    ),
    Version: Type.Intersect([StringSchema, Type.Any({ description: 'Grant version.' })]),
    GrantedOperations: Type.Intersect([
      AllowedOperationListSchema,
      Type.Any({ description: 'Granted operations.' }),
    ]),
    Options: Type.Optional(
      Type.Intersect([
        OptionsSchema,
        Type.Any({ description: 'The options specified for the grant.' }),
      ]),
    ),
  },
  { ref: 'Grant', description: 'Describes a grant.' },
)

export type Grant = Static<typeof GrantSchema>

export const GetGrantResponseSchema = Type.Object(
  {
    Grant: Type.Optional(
      Type.Intersect([GrantSchema, Type.Any({ description: 'Grant details.' })]),
    ),
  },
  { ref: 'GetGrantResponse' },
)

export type GetGrantResponse = Static<typeof GetGrantResponseSchema>

export const GetGrantRequestSchema = Type.Object(
  {
    GrantArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ]),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Grant version.' })]),
    ),
  },
  { ref: 'GetGrantRequest' },
)

export type GetGrantRequest = Static<typeof GetGrantRequestSchema>

export const IssuerDetailsSchema = Type.Object(
  {
    Name: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'Issuer name.' })])),
    SignKey: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Asymmetric KMS key from Key Management Service. The KMS key must have a key usage of sign and verify, and support the RSASSA-PSS SHA-256 signing algorithm.',
        }),
      ]),
    ),
    KeyFingerprint: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Issuer key fingerprint.' })]),
    ),
  },
  { ref: 'IssuerDetails', description: 'Details associated with the issuer of a license.' },
)

export type IssuerDetails = Static<typeof IssuerDetailsSchema>

export const LicenseSchema = Type.Object(
  {
    LicenseArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the license.' }),
      ]),
    ),
    LicenseName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License name.' })]),
    ),
    ProductName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Product name.' })]),
    ),
    ProductSKU: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Product SKU.' })]),
    ),
    Issuer: Type.Optional(
      Type.Intersect([IssuerDetailsSchema, Type.Any({ description: 'License issuer.' })]),
    ),
    HomeRegion: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Home Region of the license.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([LicenseStatusSchema, Type.Any({ description: 'License status.' })]),
    ),
    Validity: Type.Optional(
      Type.Intersect([
        DatetimeRangeSchema,
        Type.Any({
          description:
            'Date and time range during which the license is valid, in ISO8601-UTC format.',
        }),
      ]),
    ),
    Beneficiary: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License beneficiary.' })]),
    ),
    Entitlements: Type.Optional(
      Type.Intersect([EntitlementListSchema, Type.Any({ description: 'License entitlements.' })]),
    ),
    ConsumptionConfiguration: Type.Optional(
      Type.Intersect([
        ConsumptionConfigurationSchema,
        Type.Any({ description: 'Configuration for consumption of the license.' }),
      ]),
    ),
    LicenseMetadata: Type.Optional(
      Type.Intersect([MetadataListSchema, Type.Any({ description: 'License metadata.' })]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([ISO8601DateTimeSchema, Type.Any({ description: 'License creation time.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License version.' })]),
    ),
  },
  { ref: 'License', description: 'Software license that is managed in License Manager.' },
)

export type License = Static<typeof LicenseSchema>

export const GetLicenseResponseSchema = Type.Object(
  {
    License: Type.Optional(
      Type.Intersect([LicenseSchema, Type.Any({ description: 'License details.' })]),
    ),
  },
  { ref: 'GetLicenseResponse' },
)

export type GetLicenseResponse = Static<typeof GetLicenseResponseSchema>

export const GetLicenseRequestSchema = Type.Object(
  {
    LicenseArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ]),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License version.' })]),
    ),
  },
  { ref: 'GetLicenseRequest' },
)

export type GetLicenseRequest = Static<typeof GetLicenseRequestSchema>

export const ResourceTypeSchema = Type.Union(
  [
    Type.Literal('EC2_INSTANCE'),
    Type.Literal('EC2_HOST'),
    Type.Literal('EC2_AMI'),
    Type.Literal('RDS'),
    Type.Literal('SYSTEMS_MANAGER_MANAGED_INSTANCE'),
  ],
  { ref: 'ResourceType' },
)

export type ResourceType = Static<typeof ResourceTypeSchema>

export const ConsumedLicenseSummarySchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'Resource type of the resource consuming a license.' }),
      ]),
    ),
    ConsumedLicenses: Type.Optional(
      Type.Intersect([
        BoxLongSchema,
        Type.Any({ description: 'Number of licenses consumed by the resource.' }),
      ]),
    ),
  },
  { ref: 'ConsumedLicenseSummary', description: 'Details about license consumption.' },
)

export type ConsumedLicenseSummary = Static<typeof ConsumedLicenseSummarySchema>

export const ConsumedLicenseSummaryListSchema = Type.Array(ConsumedLicenseSummarySchema, {
  ref: 'ConsumedLicenseSummaryList',
})

export type ConsumedLicenseSummaryList = Static<typeof ConsumedLicenseSummaryListSchema>

export const ManagedResourceSummarySchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        ResourceTypeSchema,
        Type.Any({ description: 'Type of resource associated with a license.' }),
      ]),
    ),
    AssociationCount: Type.Optional(
      Type.Intersect([
        BoxLongSchema,
        Type.Any({ description: 'Number of resources associated with licenses.' }),
      ]),
    ),
  },
  { ref: 'ManagedResourceSummary', description: 'Summary information about a managed resource.' },
)

export type ManagedResourceSummary = Static<typeof ManagedResourceSummarySchema>

export const ManagedResourceSummaryListSchema = Type.Array(ManagedResourceSummarySchema, {
  ref: 'ManagedResourceSummaryList',
})

export type ManagedResourceSummaryList = Static<typeof ManagedResourceSummaryListSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const AutomatedDiscoveryInformationSchema = Type.Object(
  {
    LastRunTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Time that automated discovery last ran.' }),
      ]),
    ),
  },
  { ref: 'AutomatedDiscoveryInformation', description: 'Describes automated discovery.' },
)

export type AutomatedDiscoveryInformation = Static<typeof AutomatedDiscoveryInformationSchema>

export const GetLicenseConfigurationResponseSchema = Type.Object(
  {
    LicenseConfigurationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Unique ID for the license configuration.' }),
      ]),
    ),
    LicenseConfigurationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Name of the license configuration.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Description of the license configuration.' }),
      ]),
    ),
    LicenseCountingType: Type.Optional(
      Type.Intersect([
        LicenseCountingTypeSchema,
        Type.Any({ description: 'Dimension for which the licenses are counted.' }),
      ]),
    ),
    LicenseRules: Type.Optional(
      Type.Intersect([StringListSchema, Type.Any({ description: 'License rules.' })]),
    ),
    LicenseCount: Type.Optional(
      Type.Intersect([BoxLongSchema, Type.Any({ description: 'Number of available licenses.' })]),
    ),
    LicenseCountHardLimit: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({ description: 'Sets the number of available licenses as a hard limit.' }),
      ]),
    ),
    ConsumedLicenses: Type.Optional(
      Type.Intersect([
        BoxLongSchema,
        Type.Any({ description: 'Number of licenses assigned to resources.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License configuration status.' })]),
    ),
    OwnerAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Account ID of the owner of the license configuration.' }),
      ]),
    ),
    ConsumedLicenseSummaryList: Type.Optional(
      Type.Intersect([
        ConsumedLicenseSummaryListSchema,
        Type.Any({ description: 'Summaries of the licenses consumed by resources.' }),
      ]),
    ),
    ManagedResourceSummaryList: Type.Optional(
      Type.Intersect([
        ManagedResourceSummaryListSchema,
        Type.Any({ description: 'Summaries of the managed resources.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Tags for the license configuration.' }),
      ]),
    ),
    ProductInformationList: Type.Optional(
      Type.Intersect([
        ProductInformationListSchema,
        Type.Any({ description: 'Product information.' }),
      ]),
    ),
    AutomatedDiscoveryInformation: Type.Optional(
      Type.Intersect([
        AutomatedDiscoveryInformationSchema,
        Type.Any({ description: 'Automated discovery information.' }),
      ]),
    ),
    DisassociateWhenNotFound: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({
          description: 'When true, disassociates a resource when software is uninstalled.',
        }),
      ]),
    ),
  },
  { ref: 'GetLicenseConfigurationResponse' },
)

export type GetLicenseConfigurationResponse = Static<typeof GetLicenseConfigurationResponseSchema>

export const GetLicenseConfigurationRequestSchema = Type.Object(
  {
    LicenseConfigurationArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ]),
  },
  { ref: 'GetLicenseConfigurationRequest' },
)

export type GetLicenseConfigurationRequest = Static<typeof GetLicenseConfigurationRequestSchema>

export const LicenseConversionTaskStatusSchema = Type.Union(
  [Type.Literal('IN_PROGRESS'), Type.Literal('SUCCEEDED'), Type.Literal('FAILED')],
  { ref: 'LicenseConversionTaskStatus' },
)

export type LicenseConversionTaskStatus = Static<typeof LicenseConversionTaskStatusSchema>

export const GetLicenseConversionTaskResponseSchema = Type.Object(
  {
    LicenseConversionTaskId: Type.Optional(
      Type.Intersect([
        LicenseConversionTaskIdSchema,
        Type.Any({ description: 'ID of the license type conversion task.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon Resource Names (ARN) of the resources the license conversion task is associated with.',
        }),
      ]),
    ),
    SourceLicenseContext: Type.Optional(
      Type.Intersect([
        LicenseConversionContextSchema,
        Type.Any({ description: 'Information about the license type converted from.' }),
      ]),
    ),
    DestinationLicenseContext: Type.Optional(
      Type.Intersect([
        LicenseConversionContextSchema,
        Type.Any({ description: 'Information about the license type converted to.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status message for the conversion task.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        LicenseConversionTaskStatusSchema,
        Type.Any({ description: 'Status of the license type conversion task.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Time at which the license type conversion task was started .' }),
      ]),
    ),
    LicenseConversionTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Amount of time to complete the license type conversion.' }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'Time at which the license type conversion task was completed.' }),
      ]),
    ),
  },
  { ref: 'GetLicenseConversionTaskResponse' },
)

export type GetLicenseConversionTaskResponse = Static<typeof GetLicenseConversionTaskResponseSchema>

export const GetLicenseConversionTaskRequestSchema = Type.Object(
  {
    LicenseConversionTaskId: Type.Intersect([
      LicenseConversionTaskIdSchema,
      Type.Any({
        description: 'ID of the license type conversion task to retrieve information on.',
      }),
    ]),
  },
  { ref: 'GetLicenseConversionTaskRequest' },
)

export type GetLicenseConversionTaskRequest = Static<typeof GetLicenseConversionTaskRequestSchema>

export const S3LocationSchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Name of the S3 bucket reports are published to.' }),
      ]),
    ),
    keyPrefix: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Prefix of the S3 bucket reports are published to.' }),
      ]),
    ),
  },
  {
    ref: 'S3Location',
    description: 'Details of the S3 bucket that report generator reports are published to.',
  },
)

export type S3Location = Static<typeof S3LocationSchema>

export const ReportGeneratorSchema = Type.Object(
  {
    ReportGeneratorName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of the report generator.' })]),
    ),
    ReportType: Type.Optional(
      Type.Intersect([
        ReportTypeListSchema,
        Type.Any({ description: 'Type of reports that are generated.' }),
      ]),
    ),
    ReportContext: Type.Optional(
      Type.Intersect([
        ReportContextSchema,
        Type.Any({ description: 'License configuration type for this generator.' }),
      ]),
    ),
    ReportFrequency: Type.Optional(
      Type.Intersect([
        ReportFrequencySchema,
        Type.Any({ description: 'Details about how frequently reports are generated.' }),
      ]),
    ),
    LicenseManagerReportGeneratorArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the report generator.' }),
      ]),
    ),
    LastRunStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Status of the last report generation attempt.' }),
      ]),
    ),
    LastRunFailureReason: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Failure message for the last report generation attempt.' }),
      ]),
    ),
    LastReportGenerationTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Time the last report was generated at.' }),
      ]),
    ),
    ReportCreatorAccount: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Web Services account ID used to create the report generator.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Description of the report generator.' }),
      ]),
    ),
    S3Location: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description: 'Details of the S3 bucket that report generator reports are published to.',
        }),
      ]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Time the report was created.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'Tags associated with the report generator.' }),
      ]),
    ),
  },
  { ref: 'ReportGenerator', description: 'Describe the details of a report generator.' },
)

export type ReportGenerator = Static<typeof ReportGeneratorSchema>

export const GetLicenseManagerReportGeneratorResponseSchema = Type.Object(
  {
    ReportGenerator: Type.Optional(
      Type.Intersect([
        ReportGeneratorSchema,
        Type.Any({
          description:
            'A report generator that creates periodic reports about your license configurations.',
        }),
      ]),
    ),
  },
  { ref: 'GetLicenseManagerReportGeneratorResponse' },
)

export type GetLicenseManagerReportGeneratorResponse = Static<
  typeof GetLicenseManagerReportGeneratorResponseSchema
>

export const GetLicenseManagerReportGeneratorRequestSchema = Type.Object(
  {
    LicenseManagerReportGeneratorArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the report generator.' }),
    ]),
  },
  { ref: 'GetLicenseManagerReportGeneratorRequest' },
)

export type GetLicenseManagerReportGeneratorRequest = Static<
  typeof GetLicenseManagerReportGeneratorRequestSchema
>

export const EntitlementUsageSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'Entitlement usage name.' })]),
    ConsumedValue: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Resource usage consumed.' }),
    ]),
    MaxCount: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Maximum entitlement usage count.' })]),
    ),
    Unit: Type.Intersect([
      EntitlementDataUnitSchema,
      Type.Any({ description: 'Entitlement usage unit.' }),
    ]),
  },
  { ref: 'EntitlementUsage', description: 'Usage associated with an entitlement resource.' },
)

export type EntitlementUsage = Static<typeof EntitlementUsageSchema>

export const EntitlementUsageListSchema = Type.Array(EntitlementUsageSchema, {
  ref: 'EntitlementUsageList',
})

export type EntitlementUsageList = Static<typeof EntitlementUsageListSchema>

export const LicenseUsageSchema = Type.Object(
  {
    EntitlementUsages: Type.Optional(
      Type.Intersect([
        EntitlementUsageListSchema,
        Type.Any({ description: 'License entitlement usages.' }),
      ]),
    ),
  },
  {
    ref: 'LicenseUsage',
    description: 'Describes the entitlement usage associated with a license.',
  },
)

export type LicenseUsage = Static<typeof LicenseUsageSchema>

export const GetLicenseUsageResponseSchema = Type.Object(
  {
    LicenseUsage: Type.Optional(
      Type.Intersect([LicenseUsageSchema, Type.Any({ description: 'License usage details.' })]),
    ),
  },
  { ref: 'GetLicenseUsageResponse' },
)

export type GetLicenseUsageResponse = Static<typeof GetLicenseUsageResponseSchema>

export const GetLicenseUsageRequestSchema = Type.Object(
  {
    LicenseArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ]),
  },
  { ref: 'GetLicenseUsageRequest' },
)

export type GetLicenseUsageRequest = Static<typeof GetLicenseUsageRequestSchema>

export const OrganizationConfigurationSchema = Type.Object(
  {
    EnableIntegration: Type.Intersect([
      BooleanSchema,
      Type.Any({ description: 'Enables Organizations integration.' }),
    ]),
  },
  { ref: 'OrganizationConfiguration', description: 'Configuration information for Organizations.' },
)

export type OrganizationConfiguration = Static<typeof OrganizationConfigurationSchema>

export const GetServiceSettingsResponseSchema = Type.Object(
  {
    S3BucketArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Regional S3 bucket path for storing reports, license trail event data, discovery data, and so on.',
        }),
      ]),
    ),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'SNS topic configured to receive notifications from License Manager.',
        }),
      ]),
    ),
    OrganizationConfiguration: Type.Optional(
      Type.Intersect([
        OrganizationConfigurationSchema,
        Type.Any({
          description:
            'Indicates whether Organizations is integrated with License Manager for cross-account discovery.',
        }),
      ]),
    ),
    EnableCrossAccountsDiscovery: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({ description: 'Indicates whether cross-account discovery is enabled.' }),
      ]),
    ),
    LicenseManagerResourceShareArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the resource share. The License Manager management account provides member accounts with access to this share.',
        }),
      ]),
    ),
  },
  { ref: 'GetServiceSettingsResponse' },
)

export type GetServiceSettingsResponse = Static<typeof GetServiceSettingsResponseSchema>

export const GetServiceSettingsRequestSchema = Type.Object({}, { ref: 'GetServiceSettingsRequest' })

export type GetServiceSettingsRequest = Static<typeof GetServiceSettingsRequestSchema>

export const LicenseConfigurationAssociationSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([ResourceTypeSchema, Type.Any({ description: 'Type of server resource.' })]),
    ),
    ResourceOwnerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'ID of the Amazon Web Services account that owns the resource consuming licenses.',
        }),
      ]),
    ),
    AssociationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'Time when the license configuration was associated with the resource.',
        }),
      ]),
    ),
    AmiAssociationScope: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Scope of AMI associations. The possible value is <code>cross-account</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'LicenseConfigurationAssociation',
    description: 'Describes an association with a license configuration.',
  },
)

export type LicenseConfigurationAssociation = Static<typeof LicenseConfigurationAssociationSchema>

export const LicenseConfigurationAssociationsSchema = Type.Array(
  LicenseConfigurationAssociationSchema,
  { ref: 'LicenseConfigurationAssociations' },
)

export type LicenseConfigurationAssociations = Static<typeof LicenseConfigurationAssociationsSchema>

export const ListAssociationsForLicenseConfigurationResponseSchema = Type.Object(
  {
    LicenseConfigurationAssociations: Type.Optional(
      Type.Intersect([
        LicenseConfigurationAssociationsSchema,
        Type.Any({
          description: 'Information about the associations for the license configuration.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListAssociationsForLicenseConfigurationResponse' },
)

export type ListAssociationsForLicenseConfigurationResponse = Static<
  typeof ListAssociationsForLicenseConfigurationResponseSchema
>

export const ListAssociationsForLicenseConfigurationRequestSchema = Type.Object(
  {
    LicenseConfigurationArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of a license configuration.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        BoxIntegerSchema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListAssociationsForLicenseConfigurationRequest' },
)

export type ListAssociationsForLicenseConfigurationRequest = Static<
  typeof ListAssociationsForLicenseConfigurationRequestSchema
>

export const FilterLimitExceededExceptionSchema = Type.Any({ ref: 'FilterLimitExceededException' })

export type FilterLimitExceededException = Static<typeof FilterLimitExceededExceptionSchema>

export const GrantListSchema = Type.Array(GrantSchema, { ref: 'GrantList' })

export type GrantList = Static<typeof GrantListSchema>

export const ListDistributedGrantsResponseSchema = Type.Object(
  {
    Grants: Type.Optional(
      Type.Intersect([GrantListSchema, Type.Any({ description: 'Distributed grant details.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListDistributedGrantsResponse' },
)

export type ListDistributedGrantsResponse = Static<typeof ListDistributedGrantsResponseSchema>

export const FilterNameSchema = Type.String({ ref: 'FilterName' })

export type FilterName = Static<typeof FilterNameSchema>

export const FilterValueSchema = Type.String({ ref: 'FilterValue' })

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterValuesSchema = Type.Array(FilterValueSchema, { ref: 'FilterValues' })

export type FilterValues = Static<typeof FilterValuesSchema>

export const FilterSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        FilterNameSchema,
        Type.Any({ description: 'Name of the filter. Filter names are case-sensitive.' }),
      ]),
    ),
    Values: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            'The value of the filter, which is case-sensitive. You can only specify one value for the filter.',
        }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      'A filter name and value pair that is used to return more specific results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
  },
)

export type Filter = Static<typeof FilterSchema>

export const FilterListSchema = Type.Array(FilterSchema, { ref: 'FilterList' })

export type FilterList = Static<typeof FilterListSchema>

export const MaxSize100Schema = Type.Integer({ ref: 'MaxSize100', minimum: 1, maximum: 100 })

export type MaxSize100 = Static<typeof MaxSize100Schema>

export const ListDistributedGrantsRequestSchema = Type.Object(
  {
    GrantArns: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({ description: 'Amazon Resource Names (ARNs) of the grants.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>LicenseArn</code> </p> </li> <li> <p> <code>GrantStatus</code> </p> </li> <li> <p> <code>GranteePrincipalARN</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>LicenseIssuerName</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListDistributedGrantsRequest' },
)

export type ListDistributedGrantsRequest = Static<typeof ListDistributedGrantsRequestSchema>

export const LicenseOperationFailureSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([ResourceTypeSchema, Type.Any({ description: 'Resource type.' })]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Error message.' })]),
    ),
    FailureTime: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'Failure time.' })]),
    ),
    OperationName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Name of the operation.' })]),
    ),
    ResourceOwnerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'ID of the Amazon Web Services account that owns the resource.' }),
      ]),
    ),
    OperationRequestedBy: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The requester is "License Manager Automated Discovery".' }),
      ]),
    ),
    MetadataList: Type.Optional(
      Type.Intersect([MetadataListSchema, Type.Any({ description: 'Reserved.' })]),
    ),
  },
  { ref: 'LicenseOperationFailure', description: 'Describes the failure of a license operation.' },
)

export type LicenseOperationFailure = Static<typeof LicenseOperationFailureSchema>

export const LicenseOperationFailureListSchema = Type.Array(LicenseOperationFailureSchema, {
  ref: 'LicenseOperationFailureList',
})

export type LicenseOperationFailureList = Static<typeof LicenseOperationFailureListSchema>

export const ListFailuresForLicenseConfigurationOperationsResponseSchema = Type.Object(
  {
    LicenseOperationFailureList: Type.Optional(
      Type.Intersect([
        LicenseOperationFailureListSchema,
        Type.Any({ description: 'License configuration operations that failed.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListFailuresForLicenseConfigurationOperationsResponse' },
)

export type ListFailuresForLicenseConfigurationOperationsResponse = Static<
  typeof ListFailuresForLicenseConfigurationOperationsResponseSchema
>

export const ListFailuresForLicenseConfigurationOperationsRequestSchema = Type.Object(
  {
    LicenseConfigurationArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name of the license configuration.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        BoxIntegerSchema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListFailuresForLicenseConfigurationOperationsRequest' },
)

export type ListFailuresForLicenseConfigurationOperationsRequest = Static<
  typeof ListFailuresForLicenseConfigurationOperationsRequestSchema
>

export const LicenseConfigurationSchema = Type.Object(
  {
    LicenseConfigurationId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Unique ID of the license configuration.' }),
      ]),
    ),
    LicenseConfigurationArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Name of the license configuration.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Description of the license configuration.' }),
      ]),
    ),
    LicenseCountingType: Type.Optional(
      Type.Intersect([
        LicenseCountingTypeSchema,
        Type.Any({ description: 'Dimension to use to track the license inventory.' }),
      ]),
    ),
    LicenseRules: Type.Optional(
      Type.Intersect([StringListSchema, Type.Any({ description: 'License rules.' })]),
    ),
    LicenseCount: Type.Optional(
      Type.Intersect([
        BoxLongSchema,
        Type.Any({ description: 'Number of licenses managed by the license configuration.' }),
      ]),
    ),
    LicenseCountHardLimit: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({ description: 'Number of available licenses as a hard limit.' }),
      ]),
    ),
    DisassociateWhenNotFound: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({
          description: 'When true, disassociates a resource when software is uninstalled.',
        }),
      ]),
    ),
    ConsumedLicenses: Type.Optional(
      Type.Intersect([BoxLongSchema, Type.Any({ description: 'Number of licenses consumed. ' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Status of the license configuration.' }),
      ]),
    ),
    OwnerAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: "Account ID of the license configuration's owner." }),
      ]),
    ),
    ConsumedLicenseSummaryList: Type.Optional(
      Type.Intersect([
        ConsumedLicenseSummaryListSchema,
        Type.Any({ description: 'Summaries for licenses consumed by various resources.' }),
      ]),
    ),
    ManagedResourceSummaryList: Type.Optional(
      Type.Intersect([
        ManagedResourceSummaryListSchema,
        Type.Any({ description: 'Summaries for managed resources.' }),
      ]),
    ),
    ProductInformationList: Type.Optional(
      Type.Intersect([
        ProductInformationListSchema,
        Type.Any({ description: 'Product information.' }),
      ]),
    ),
    AutomatedDiscoveryInformation: Type.Optional(
      Type.Intersect([
        AutomatedDiscoveryInformationSchema,
        Type.Any({ description: 'Automated discovery information.' }),
      ]),
    ),
  },
  {
    ref: 'LicenseConfiguration',
    description:
      'A license configuration is an abstraction of a customer license agreement that can be consumed and enforced by License Manager. Components include specifications for the license type (licensing by instance, socket, CPU, or vCPU), allowed tenancy (shared tenancy, Dedicated Instance, Dedicated Host, or all of these), host affinity (how long a VM must be associated with a host), and the number of licenses purchased and used.',
  },
)

export type LicenseConfiguration = Static<typeof LicenseConfigurationSchema>

export const LicenseConfigurationsSchema = Type.Array(LicenseConfigurationSchema, {
  ref: 'LicenseConfigurations',
})

export type LicenseConfigurations = Static<typeof LicenseConfigurationsSchema>

export const ListLicenseConfigurationsResponseSchema = Type.Object(
  {
    LicenseConfigurations: Type.Optional(
      Type.Intersect([
        LicenseConfigurationsSchema,
        Type.Any({ description: 'Information about the license configurations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListLicenseConfigurationsResponse' },
)

export type ListLicenseConfigurationsResponse = Static<
  typeof ListLicenseConfigurationsResponseSchema
>

export const FiltersSchema = Type.Array(FilterSchema, { ref: 'Filters' })

export type Filters = Static<typeof FiltersSchema>

export const ListLicenseConfigurationsRequestSchema = Type.Object(
  {
    LicenseConfigurationArns: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({ description: 'Amazon Resource Names (ARN) of the license configurations.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        BoxIntegerSchema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>licenseCountingType</code> - The dimension for which licenses are counted. Possible values are <code>vCPU</code> | <code>Instance</code> | <code>Core</code> | <code>Socket</code>. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>enforceLicenseCount</code> - A Boolean value that indicates whether hard license enforcement is used. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>usagelimitExceeded</code> - A Boolean value that indicates whether the available licenses have been exceeded. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListLicenseConfigurationsRequest' },
)

export type ListLicenseConfigurationsRequest = Static<typeof ListLicenseConfigurationsRequestSchema>

export const LicenseConversionTaskSchema = Type.Object(
  {
    LicenseConversionTaskId: Type.Optional(
      Type.Intersect([
        LicenseConversionTaskIdSchema,
        Type.Any({ description: 'The ID of the license type conversion task.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource associated with the license type conversion task.',
        }),
      ]),
    ),
    SourceLicenseContext: Type.Optional(
      Type.Intersect([
        LicenseConversionContextSchema,
        Type.Any({
          description: 'Information about the license type this conversion task converted from.',
        }),
      ]),
    ),
    DestinationLicenseContext: Type.Optional(
      Type.Intersect([
        LicenseConversionContextSchema,
        Type.Any({
          description: 'Information about the license type this conversion task converted to.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        LicenseConversionTaskStatusSchema,
        Type.Any({ description: 'The status of the conversion task.' }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status message for the conversion task.' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the conversion task was started at.' }),
      ]),
    ),
    LicenseConversionTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description: 'The time the usage operation value of the resource was changed.',
        }),
      ]),
    ),
    EndTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time the conversion task was completed.' }),
      ]),
    ),
  },
  {
    ref: 'LicenseConversionTask',
    description: 'Information about a license type conversion task.',
  },
)

export type LicenseConversionTask = Static<typeof LicenseConversionTaskSchema>

export const LicenseConversionTasksSchema = Type.Array(LicenseConversionTaskSchema, {
  ref: 'LicenseConversionTasks',
})

export type LicenseConversionTasks = Static<typeof LicenseConversionTasksSchema>

export const ListLicenseConversionTasksResponseSchema = Type.Object(
  {
    LicenseConversionTasks: Type.Optional(
      Type.Intersect([
        LicenseConversionTasksSchema,
        Type.Any({
          description: 'Information about the license configuration tasks for your account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListLicenseConversionTasksResponse' },
)

export type ListLicenseConversionTasksResponse = Static<
  typeof ListLicenseConversionTasksResponseSchema
>

export const ListLicenseConversionTasksRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        BoxIntegerSchema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            ' Filters to scope the results. Valid filters are <code>ResourceArns</code> and <code>Status</code>. ',
        }),
      ]),
    ),
  },
  { ref: 'ListLicenseConversionTasksRequest' },
)

export type ListLicenseConversionTasksRequest = Static<
  typeof ListLicenseConversionTasksRequestSchema
>

export const ReportGeneratorListSchema = Type.Array(ReportGeneratorSchema, {
  ref: 'ReportGeneratorList',
})

export type ReportGeneratorList = Static<typeof ReportGeneratorListSchema>

export const ListLicenseManagerReportGeneratorsResponseSchema = Type.Object(
  {
    ReportGenerators: Type.Optional(
      Type.Intersect([
        ReportGeneratorListSchema,
        Type.Any({
          description:
            'A report generator that creates periodic reports about your license configurations.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListLicenseManagerReportGeneratorsResponse' },
)

export type ListLicenseManagerReportGeneratorsResponse = Static<
  typeof ListLicenseManagerReportGeneratorsResponseSchema
>

export const ListLicenseManagerReportGeneratorsRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters to scope the results. The following filters are supported: </p> <ul> <li> <p> <code>LicenseConfigurationArn</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListLicenseManagerReportGeneratorsRequest' },
)

export type ListLicenseManagerReportGeneratorsRequest = Static<
  typeof ListLicenseManagerReportGeneratorsRequestSchema
>

export const LicenseSpecificationSchema = Type.Object(
  {
    LicenseConfigurationArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ]),
    AmiAssociationScope: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Scope of AMI associations. The possible value is <code>cross-account</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'LicenseSpecification',
    description: 'Details for associating a license configuration with a resource.',
  },
)

export type LicenseSpecification = Static<typeof LicenseSpecificationSchema>

export const LicenseSpecificationsSchema = Type.Array(LicenseSpecificationSchema, {
  ref: 'LicenseSpecifications',
})

export type LicenseSpecifications = Static<typeof LicenseSpecificationsSchema>

export const ListLicenseSpecificationsForResourceResponseSchema = Type.Object(
  {
    LicenseSpecifications: Type.Optional(
      Type.Intersect([
        LicenseSpecificationsSchema,
        Type.Any({ description: 'License configurations associated with a resource.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListLicenseSpecificationsForResourceResponse' },
)

export type ListLicenseSpecificationsForResourceResponse = Static<
  typeof ListLicenseSpecificationsForResourceResponseSchema
>

export const ListLicenseSpecificationsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) of a resource that has an associated license configuration.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        BoxIntegerSchema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListLicenseSpecificationsForResourceRequest' },
)

export type ListLicenseSpecificationsForResourceRequest = Static<
  typeof ListLicenseSpecificationsForResourceRequestSchema
>

export const LicenseListSchema = Type.Array(LicenseSchema, { ref: 'LicenseList' })

export type LicenseList = Static<typeof LicenseListSchema>

export const ListLicenseVersionsResponseSchema = Type.Object(
  {
    Licenses: Type.Optional(
      Type.Intersect([LicenseListSchema, Type.Any({ description: 'License details.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListLicenseVersionsResponse' },
)

export type ListLicenseVersionsResponse = Static<typeof ListLicenseVersionsResponseSchema>

export const ListLicenseVersionsRequestSchema = Type.Object(
  {
    LicenseArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListLicenseVersionsRequest' },
)

export type ListLicenseVersionsRequest = Static<typeof ListLicenseVersionsRequestSchema>

export const ListLicensesResponseSchema = Type.Object(
  {
    Licenses: Type.Optional(
      Type.Intersect([LicenseListSchema, Type.Any({ description: 'License details.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListLicensesResponse' },
)

export type ListLicensesResponse = Static<typeof ListLicensesResponseSchema>

export const ListLicensesRequestSchema = Type.Object(
  {
    LicenseArns: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({ description: 'Amazon Resource Names (ARNs) of the licenses.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>Beneficiary</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>Fingerprint</code> </p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListLicensesRequest' },
)

export type ListLicensesRequest = Static<typeof ListLicensesRequestSchema>

export const ListReceivedGrantsResponseSchema = Type.Object(
  {
    Grants: Type.Optional(
      Type.Intersect([GrantListSchema, Type.Any({ description: 'Received grant details.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListReceivedGrantsResponse' },
)

export type ListReceivedGrantsResponse = Static<typeof ListReceivedGrantsResponseSchema>

export const ListReceivedGrantsRequestSchema = Type.Object(
  {
    GrantArns: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({ description: 'Amazon Resource Names (ARNs) of the grants.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>LicenseIssuerName</code> </p> </li> <li> <p> <code>LicenseArn</code> </p> </li> <li> <p> <code>GrantStatus</code> </p> </li> <li> <p> <code>GranterAccountId</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListReceivedGrantsRequest' },
)

export type ListReceivedGrantsRequest = Static<typeof ListReceivedGrantsRequestSchema>

export const ListReceivedGrantsForOrganizationResponseSchema = Type.Object(
  {
    Grants: Type.Optional(
      Type.Intersect([
        GrantListSchema,
        Type.Any({ description: 'Lists the grants the organization has received.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListReceivedGrantsForOrganizationResponse' },
)

export type ListReceivedGrantsForOrganizationResponse = Static<
  typeof ListReceivedGrantsForOrganizationResponseSchema
>

export const ListReceivedGrantsForOrganizationRequestSchema = Type.Object(
  {
    LicenseArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the received license.' }),
    ]),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ParentArn</code> </p> </li> <li> <p> <code>GranteePrincipalArn</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListReceivedGrantsForOrganizationRequest' },
)

export type ListReceivedGrantsForOrganizationRequest = Static<
  typeof ListReceivedGrantsForOrganizationRequestSchema
>

export const ReceivedStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_WORKFLOW'),
    Type.Literal('PENDING_ACCEPT'),
    Type.Literal('REJECTED'),
    Type.Literal('ACTIVE'),
    Type.Literal('FAILED_WORKFLOW'),
    Type.Literal('DELETED'),
    Type.Literal('DISABLED'),
    Type.Literal('WORKFLOW_COMPLETED'),
  ],
  { ref: 'ReceivedStatus' },
)

export type ReceivedStatus = Static<typeof ReceivedStatusSchema>

export const ReceivedMetadataSchema = Type.Object(
  {
    ReceivedStatus: Type.Optional(
      Type.Intersect([ReceivedStatusSchema, Type.Any({ description: 'Received status.' })]),
    ),
    ReceivedStatusReason: Type.Optional(
      Type.Intersect([
        StatusReasonMessageSchema,
        Type.Any({ description: 'Received status reason.' }),
      ]),
    ),
    AllowedOperations: Type.Optional(
      Type.Intersect([
        AllowedOperationListSchema,
        Type.Any({ description: 'Allowed operations.' }),
      ]),
    ),
  },
  {
    ref: 'ReceivedMetadata',
    description: 'Metadata associated with received licenses and grants.',
  },
)

export type ReceivedMetadata = Static<typeof ReceivedMetadataSchema>

export const GrantedLicenseSchema = Type.Object(
  {
    LicenseArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the license.' }),
      ]),
    ),
    LicenseName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'License name.' })]),
    ),
    ProductName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Product name.' })]),
    ),
    ProductSKU: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Product SKU.' })]),
    ),
    Issuer: Type.Optional(
      Type.Intersect([IssuerDetailsSchema, Type.Any({ description: 'Granted license issuer.' })]),
    ),
    HomeRegion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Home Region of the granted license.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([LicenseStatusSchema, Type.Any({ description: 'Granted license status.' })]),
    ),
    Validity: Type.Optional(
      Type.Intersect([
        DatetimeRangeSchema,
        Type.Any({
          description:
            'Date and time range during which the granted license is valid, in ISO8601-UTC format.',
        }),
      ]),
    ),
    Beneficiary: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Granted license beneficiary.' })]),
    ),
    Entitlements: Type.Optional(
      Type.Intersect([EntitlementListSchema, Type.Any({ description: 'License entitlements.' })]),
    ),
    ConsumptionConfiguration: Type.Optional(
      Type.Intersect([
        ConsumptionConfigurationSchema,
        Type.Any({ description: 'Configuration for consumption of the license.' }),
      ]),
    ),
    LicenseMetadata: Type.Optional(
      Type.Intersect([MetadataListSchema, Type.Any({ description: 'Granted license metadata.' })]),
    ),
    CreateTime: Type.Optional(
      Type.Intersect([
        ISO8601DateTimeSchema,
        Type.Any({ description: 'Creation time of the granted license.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Version of the granted license.' })]),
    ),
    ReceivedMetadata: Type.Optional(
      Type.Intersect([
        ReceivedMetadataSchema,
        Type.Any({ description: 'Granted license received metadata.' }),
      ]),
    ),
  },
  { ref: 'GrantedLicense', description: 'Describes a license that is granted to a grantee.' },
)

export type GrantedLicense = Static<typeof GrantedLicenseSchema>

export const GrantedLicenseListSchema = Type.Array(GrantedLicenseSchema, {
  ref: 'GrantedLicenseList',
})

export type GrantedLicenseList = Static<typeof GrantedLicenseListSchema>

export const ListReceivedLicensesResponseSchema = Type.Object(
  {
    Licenses: Type.Optional(
      Type.Intersect([
        GrantedLicenseListSchema,
        Type.Any({ description: 'Received license details.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListReceivedLicensesResponse' },
)

export type ListReceivedLicensesResponse = Static<typeof ListReceivedLicensesResponseSchema>

export const ListReceivedLicensesRequestSchema = Type.Object(
  {
    LicenseArns: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({ description: 'Amazon Resource Names (ARNs) of the licenses.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>ProductSKU</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Fingerprint</code> </p> </li> <li> <p> <code>IssuerName</code> </p> </li> <li> <p> <code>Beneficiary</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListReceivedLicensesRequest' },
)

export type ListReceivedLicensesRequest = Static<typeof ListReceivedLicensesRequestSchema>

export const ListReceivedLicensesForOrganizationResponseSchema = Type.Object(
  {
    Licenses: Type.Optional(
      Type.Intersect([
        GrantedLicenseListSchema,
        Type.Any({ description: 'Lists the licenses the organization has received.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListReceivedLicensesForOrganizationResponse' },
)

export type ListReceivedLicensesForOrganizationResponse = Static<
  typeof ListReceivedLicensesForOrganizationResponseSchema
>

export const ListReceivedLicensesForOrganizationRequestSchema = Type.Object(
  {
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters to scope the results. The following filters are supported:</p> <ul> <li> <p> <code>Beneficiary</code> </p> </li> <li> <p> <code>ProductSKU</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListReceivedLicensesForOrganizationRequest' },
)

export type ListReceivedLicensesForOrganizationRequest = Static<
  typeof ListReceivedLicensesForOrganizationRequestSchema
>

export const ResourceInventorySchema = Type.Object(
  {
    ResourceId: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'ID of the resource.' })]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([ResourceTypeSchema, Type.Any({ description: 'Type of resource.' })]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    Platform: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Platform of the resource.' })]),
    ),
    PlatformVersion: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Platform version of the resource in the inventory.' }),
      ]),
    ),
    ResourceOwningAccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'ID of the account that owns the resource.' }),
      ]),
    ),
  },
  { ref: 'ResourceInventory', description: 'Details about a resource.' },
)

export type ResourceInventory = Static<typeof ResourceInventorySchema>

export const ResourceInventoryListSchema = Type.Array(ResourceInventorySchema, {
  ref: 'ResourceInventoryList',
})

export type ResourceInventoryList = Static<typeof ResourceInventoryListSchema>

export const ListResourceInventoryResponseSchema = Type.Object(
  {
    ResourceInventoryList: Type.Optional(
      Type.Intersect([
        ResourceInventoryListSchema,
        Type.Any({ description: 'Information about the resources.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListResourceInventoryResponse' },
)

export type ListResourceInventoryResponse = Static<typeof ListResourceInventoryResponseSchema>

export const InventoryFilterConditionSchema = Type.Union(
  [
    Type.Literal('EQUALS'),
    Type.Literal('NOT_EQUALS'),
    Type.Literal('BEGINS_WITH'),
    Type.Literal('CONTAINS'),
  ],
  { ref: 'InventoryFilterCondition' },
)

export type InventoryFilterCondition = Static<typeof InventoryFilterConditionSchema>

export const InventoryFilterSchema = Type.Object(
  {
    Name: Type.Intersect([StringSchema, Type.Any({ description: 'Name of the filter.' })]),
    Condition: Type.Intersect([
      InventoryFilterConditionSchema,
      Type.Any({ description: 'Condition of the filter.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Value of the filter.' })]),
    ),
  },
  { ref: 'InventoryFilter', description: 'An inventory filter.' },
)

export type InventoryFilter = Static<typeof InventoryFilterSchema>

export const InventoryFilterListSchema = Type.Array(InventoryFilterSchema, {
  ref: 'InventoryFilterList',
})

export type InventoryFilterList = Static<typeof InventoryFilterListSchema>

export const ListResourceInventoryRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        BoxIntegerSchema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        InventoryFilterListSchema,
        Type.Any({
          description:
            '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>account_id</code> - The ID of the Amazon Web Services account that owns the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>application_name</code> - The name of the application. Logical operators are <code>EQUALS</code> | <code>BEGINS_WITH</code>.</p> </li> <li> <p> <code>license_included</code> - The type of license included. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>. Possible values are <code>sql-server-enterprise</code> | <code>sql-server-standard</code> | <code>sql-server-web</code> | <code>windows-server-datacenter</code>.</p> </li> <li> <p> <code>platform</code> - The platform of the resource. Logical operators are <code>EQUALS</code> | <code>BEGINS_WITH</code>.</p> </li> <li> <p> <code>resource_id</code> - The ID of the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>tag:&lt;key&gt;</code> - The key/value combination of a tag assigned to the resource. Logical operators are <code>EQUALS</code> (single account) or <code>EQUALS</code> | <code>NOT_EQUALS</code> (cross account).</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListResourceInventoryRequest' },
)

export type ListResourceInventoryRequest = Static<typeof ListResourceInventoryRequestSchema>

export const FailedDependencyExceptionSchema = Type.Any({ ref: 'FailedDependencyException' })

export type FailedDependencyException = Static<typeof FailedDependencyExceptionSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([TagListSchema, Type.Any({ description: 'Information about the tags.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TokenDataSchema = Type.Object(
  {
    TokenId: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'Token ID.' })])),
    TokenType: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Type of token generated. The supported value is <code>REFRESH_TOKEN</code>.',
        }),
      ]),
    ),
    LicenseArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the license.' }),
      ]),
    ),
    ExpirationTime: Type.Optional(
      Type.Intersect([
        ISO8601DateTimeSchema,
        Type.Any({ description: 'Token expiration time, in ISO8601-UTC format.' }),
      ]),
    ),
    TokenProperties: Type.Optional(
      Type.Intersect([
        MaxSize3StringListSchema,
        Type.Any({ description: 'Data specified by the caller.' }),
      ]),
    ),
    RoleArns: Type.Optional(
      Type.Intersect([
        ArnListSchema,
        Type.Any({
          description: 'Amazon Resource Names (ARN) of the roles included in the token.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Token status. The possible values are <code>AVAILABLE</code> and <code>DELETED</code>.',
        }),
      ]),
    ),
  },
  { ref: 'TokenData', description: 'Describes a token.' },
)

export type TokenData = Static<typeof TokenDataSchema>

export const TokenListSchema = Type.Array(TokenDataSchema, { ref: 'TokenList' })

export type TokenList = Static<typeof TokenListSchema>

export const ListTokensResponseSchema = Type.Object(
  {
    Tokens: Type.Optional(
      Type.Intersect([TokenListSchema, Type.Any({ description: 'Received token details.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListTokensResponse' },
)

export type ListTokensResponse = Static<typeof ListTokensResponseSchema>

export const ListTokensRequestSchema = Type.Object(
  {
    TokenIds: Type.Optional(
      Type.Intersect([StringListSchema, Type.Any({ description: 'Token IDs.' })]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            '<p>Filters to scope the results. The following filter is supported:</p> <ul> <li> <p> <code>LicenseArns</code> </p> </li> </ul>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxSize100Schema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
  },
  { ref: 'ListTokensRequest' },
)

export type ListTokensRequest = Static<typeof ListTokensRequestSchema>

export const LicenseConfigurationUsageSchema = Type.Object(
  {
    ResourceArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Amazon Resource Name (ARN) of the resource.' }),
      ]),
    ),
    ResourceType: Type.Optional(
      Type.Intersect([ResourceTypeSchema, Type.Any({ description: 'Type of resource.' })]),
    ),
    ResourceStatus: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Status of the resource.' })]),
    ),
    ResourceOwnerId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'ID of the account that owns the resource.' }),
      ]),
    ),
    AssociationTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'Time when the license configuration was initially associated with the resource.',
        }),
      ]),
    ),
    ConsumedLicenses: Type.Optional(
      Type.Intersect([
        BoxLongSchema,
        Type.Any({ description: 'Number of licenses consumed by the resource.' }),
      ]),
    ),
  },
  {
    ref: 'LicenseConfigurationUsage',
    description: 'Details about the usage of a resource associated with a license configuration.',
  },
)

export type LicenseConfigurationUsage = Static<typeof LicenseConfigurationUsageSchema>

export const LicenseConfigurationUsageListSchema = Type.Array(LicenseConfigurationUsageSchema, {
  ref: 'LicenseConfigurationUsageList',
})

export type LicenseConfigurationUsageList = Static<typeof LicenseConfigurationUsageListSchema>

export const ListUsageForLicenseConfigurationResponseSchema = Type.Object(
  {
    LicenseConfigurationUsageList: Type.Optional(
      Type.Intersect([
        LicenseConfigurationUsageListSchema,
        Type.Any({ description: 'Information about the license configurations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
  },
  { ref: 'ListUsageForLicenseConfigurationResponse' },
)

export type ListUsageForLicenseConfigurationResponse = Static<
  typeof ListUsageForLicenseConfigurationResponseSchema
>

export const ListUsageForLicenseConfigurationRequestSchema = Type.Object(
  {
    LicenseConfigurationArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        BoxIntegerSchema,
        Type.Any({ description: 'Maximum number of results to return in a single call.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Token for the next set of results.' }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        FiltersSchema,
        Type.Any({
          description:
            '<p>Filters to scope the results. The following filters and logical operators are supported:</p> <ul> <li> <p> <code>resourceArn</code> - The ARN of the license configuration resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>resourceType</code> - The resource type (<code>EC2_INSTANCE</code> | <code>EC2_HOST</code> | <code>EC2_AMI</code> | <code>SYSTEMS_MANAGER_MANAGED_INSTANCE</code>). Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> <li> <p> <code>resourceAccount</code> - The ID of the account that owns the resource. Logical operators are <code>EQUALS</code> | <code>NOT_EQUALS</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  { ref: 'ListUsageForLicenseConfigurationRequest' },
)

export type ListUsageForLicenseConfigurationRequest = Static<
  typeof ListUsageForLicenseConfigurationRequestSchema
>

export const RejectGrantResponseSchema = Type.Object(
  {
    GrantArn: Type.Optional(Type.Intersect([ArnSchema, Type.Any({ description: 'Grant ARN.' })])),
    Status: Type.Optional(
      Type.Intersect([GrantStatusSchema, Type.Any({ description: 'Grant status.' })]),
    ),
    Version: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'Grant version.' })]),
    ),
  },
  { ref: 'RejectGrantResponse' },
)

export type RejectGrantResponse = Static<typeof RejectGrantResponseSchema>

export const RejectGrantRequestSchema = Type.Object(
  {
    GrantArn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the grant.' }),
    ]),
  },
  { ref: 'RejectGrantRequest' },
)

export type RejectGrantRequest = Static<typeof RejectGrantRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ]),
    Tags: Type.Intersect([TagListSchema, Type.Any({ description: 'One or more tags.' })]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(StringSchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ]),
    TagKeys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'Keys identifying the tags to remove.' }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateLicenseConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateLicenseConfigurationResponse' },
)

export type UpdateLicenseConfigurationResponse = Static<
  typeof UpdateLicenseConfigurationResponseSchema
>

export const LicenseConfigurationStatusSchema = Type.Union(
  [Type.Literal('AVAILABLE'), Type.Literal('DISABLED')],
  { ref: 'LicenseConfigurationStatus' },
)

export type LicenseConfigurationStatus = Static<typeof LicenseConfigurationStatusSchema>

export const UpdateLicenseConfigurationRequestSchema = Type.Object(
  {
    LicenseConfigurationArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the license configuration.' }),
    ]),
    LicenseConfigurationStatus: Type.Optional(
      Type.Intersect([
        LicenseConfigurationStatusSchema,
        Type.Any({ description: 'New status of the license configuration.' }),
      ]),
    ),
    LicenseRules: Type.Optional(
      Type.Intersect([
        StringListSchema,
        Type.Any({
          description:
            'New license rule. The only rule that you can add after you create a license configuration is licenseAffinityToHost.',
        }),
      ]),
    ),
    LicenseCount: Type.Optional(
      Type.Intersect([
        BoxLongSchema,
        Type.Any({ description: 'New number of licenses managed by the license configuration.' }),
      ]),
    ),
    LicenseCountHardLimit: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({ description: 'New hard limit of the number of available licenses.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'New name of the license configuration.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'New description of the license configuration.' }),
      ]),
    ),
    ProductInformationList: Type.Optional(
      Type.Intersect([
        ProductInformationListSchema,
        Type.Any({ description: 'New product information.' }),
      ]),
    ),
    DisassociateWhenNotFound: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({
          description: 'When true, disassociates a resource when software is uninstalled.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLicenseConfigurationRequest' },
)

export type UpdateLicenseConfigurationRequest = Static<
  typeof UpdateLicenseConfigurationRequestSchema
>

export const UpdateLicenseManagerReportGeneratorResponseSchema = Type.Object(
  {},
  { ref: 'UpdateLicenseManagerReportGeneratorResponse' },
)

export type UpdateLicenseManagerReportGeneratorResponse = Static<
  typeof UpdateLicenseManagerReportGeneratorResponseSchema
>

export const UpdateLicenseManagerReportGeneratorRequestSchema = Type.Object(
  {
    LicenseManagerReportGeneratorArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the report generator to update.' }),
    ]),
    ReportGeneratorName: Type.Intersect([
      ReportGeneratorNameSchema,
      Type.Any({ description: 'Name of the report generator.' }),
    ]),
    Type: Type.Intersect([
      ReportTypeListSchema,
      Type.Any({
        description:
          '<p>Type of reports to generate. The following report types are supported:</p> <ul> <li> <p>License configuration report - Reports the number and details of consumed licenses for a license configuration.</p> </li> <li> <p>Resource report - Reports the tracked licenses and resource consumption for a license configuration.</p> </li> </ul>',
      }),
    ]),
    ReportContext: Type.Intersect([
      ReportContextSchema,
      Type.Any({ description: 'The report context.' }),
    ]),
    ReportFrequency: Type.Intersect([
      ReportFrequencySchema,
      Type.Any({ description: 'Frequency by which reports are generated.' }),
    ]),
    ClientToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'Description of the report generator.' }),
      ]),
    ),
  },
  { ref: 'UpdateLicenseManagerReportGeneratorRequest' },
)

export type UpdateLicenseManagerReportGeneratorRequest = Static<
  typeof UpdateLicenseManagerReportGeneratorRequestSchema
>

export const UpdateLicenseSpecificationsForResourceResponseSchema = Type.Object(
  {},
  { ref: 'UpdateLicenseSpecificationsForResourceResponse' },
)

export type UpdateLicenseSpecificationsForResourceResponse = Static<
  typeof UpdateLicenseSpecificationsForResourceResponseSchema
>

export const UpdateLicenseSpecificationsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Amazon Resource Name (ARN) of the Amazon Web Services resource.' }),
    ]),
    AddLicenseSpecifications: Type.Optional(
      Type.Intersect([
        LicenseSpecificationsSchema,
        Type.Any({ description: 'ARNs of the license configurations to add.' }),
      ]),
    ),
    RemoveLicenseSpecifications: Type.Optional(
      Type.Intersect([
        LicenseSpecificationsSchema,
        Type.Any({ description: 'ARNs of the license configurations to remove.' }),
      ]),
    ),
  },
  { ref: 'UpdateLicenseSpecificationsForResourceRequest' },
)

export type UpdateLicenseSpecificationsForResourceRequest = Static<
  typeof UpdateLicenseSpecificationsForResourceRequestSchema
>

export const InvalidResourceStateExceptionSchema = Type.Any({
  ref: 'InvalidResourceStateException',
})

export type InvalidResourceStateException = Static<typeof InvalidResourceStateExceptionSchema>

export const LicenseUsageExceptionSchema = Type.Any({ ref: 'LicenseUsageException' })

export type LicenseUsageException = Static<typeof LicenseUsageExceptionSchema>

export const UpdateServiceSettingsResponseSchema = Type.Object(
  {},
  { ref: 'UpdateServiceSettingsResponse' },
)

export type UpdateServiceSettingsResponse = Static<typeof UpdateServiceSettingsResponseSchema>

export const UpdateServiceSettingsRequestSchema = Type.Object(
  {
    S3BucketArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the Amazon S3 bucket where the License Manager information is stored.',
        }),
      ]),
    ),
    SnsTopicArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Amazon Resource Name (ARN) of the Amazon SNS topic used for License Manager alerts.',
        }),
      ]),
    ),
    OrganizationConfiguration: Type.Optional(
      Type.Intersect([
        OrganizationConfigurationSchema,
        Type.Any({
          description: 'Enables integration with Organizations for cross-account discovery.',
        }),
      ]),
    ),
    EnableCrossAccountsDiscovery: Type.Optional(
      Type.Intersect([
        BoxBooleanSchema,
        Type.Any({ description: 'Activates cross-account discovery.' }),
      ]),
    ),
  },
  { ref: 'UpdateServiceSettingsRequest' },
)

export type UpdateServiceSettingsRequest = Static<typeof UpdateServiceSettingsRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
