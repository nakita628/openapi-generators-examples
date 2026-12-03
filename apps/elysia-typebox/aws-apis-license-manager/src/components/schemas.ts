import { t } from 'elysia'

export const ArnSchema = t.String({
  pattern:
    '^arn:aws(-(cn|us-gov|iso-b|iso-c|iso-d))?:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$',
  maxLength: 2048,
})

export const GrantStatusSchema = t.UnionEnum(
  [
    'PENDING_WORKFLOW',
    'PENDING_ACCEPT',
    'REJECTED',
    'ACTIVE',
    'FAILED_WORKFLOW',
    'DELETED',
    'PENDING_DELETE',
    'DISABLED',
    'WORKFLOW_COMPLETED',
  ],
  { default: undefined },
)

export const StringSchema = t.String()

export const AcceptGrantResponseSchema = t.Object({
  GrantArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([GrantStatusSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const AcceptGrantRequestSchema = t.Object(
  { GrantArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'AcceptGrantRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const InvalidParameterValueExceptionSchema = t.Unknown()

export const AuthorizationExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const RateLimitExceededExceptionSchema = t.Unknown()

export const ResourceLimitExceededExceptionSchema = t.Unknown()

export const ServerInternalExceptionSchema = t.Unknown()

export const CheckInLicenseResponseSchema = t.Object({})

export const CheckInLicenseRequestSchema = t.Object(
  {
    LicenseConsumptionToken: t.Intersect([StringSchema, t.Unknown()]),
    Beneficiary: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CheckInLicenseRequest' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const EntitlementDataUnitSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const EntitlementDataSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Unit: t.Intersect([EntitlementDataUnitSchema, t.Unknown()]),
  },
  { description: 'Data associated with an entitlement resource.' },
)

export const EntitlementDataListSchema = t.Array(EntitlementDataSchema)

export const SignedTokenSchema = t.String({ minLength: 4096 })

export const ISO8601DateTimeSchema = t.String({
  pattern:
    '^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[0-1]|0[1-9]|[1-2][0-9])T(2[0-3]|[0-1][0-9]):([0-5][0-9]):([0-5][0-9])(\\.[0-9]+)?(Z|[+-](?:2[ 0-3]|[0-1][0-9]):[0-5][0-9])+$',
  maxLength: 50,
})

export const MetadataSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes key/value pairs.' },
)

export const MetadataListSchema = t.Array(MetadataSchema)

export const CheckoutBorrowLicenseResponseSchema = t.Object({
  LicenseArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  LicenseConsumptionToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EntitlementsAllowed: t.Optional(t.Intersect([EntitlementDataListSchema, t.Unknown()])),
  NodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SignedToken: t.Optional(t.Intersect([SignedTokenSchema, t.Unknown()])),
  IssuedAt: t.Optional(t.Intersect([ISO8601DateTimeSchema, t.Unknown()])),
  Expiration: t.Optional(t.Intersect([ISO8601DateTimeSchema, t.Unknown()])),
  CheckoutMetadata: t.Optional(t.Intersect([MetadataListSchema, t.Unknown()])),
})

export const DigitalSignatureMethodSchema = t.Literal('JWT_PS384')

export const ClientTokenSchema = t.String({ pattern: '\\S+', maxLength: 2048 })

export const CheckoutBorrowLicenseRequestSchema = t.Object(
  {
    LicenseArn: t.Intersect([ArnSchema, t.Unknown()]),
    Entitlements: t.Intersect([EntitlementDataListSchema, t.Unknown()]),
    DigitalSignatureMethod: t.Intersect([DigitalSignatureMethodSchema, t.Unknown()]),
    NodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CheckoutMetadata: t.Optional(t.Intersect([MetadataListSchema, t.Unknown()])),
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'CheckoutBorrowLicenseRequest' },
)

export const NoEntitlementsAllowedExceptionSchema = t.Unknown()

export const EntitlementNotAllowedExceptionSchema = t.Unknown()

export const UnsupportedDigitalSignatureMethodExceptionSchema = t.Unknown()

export const RedirectExceptionSchema = t.Unknown()

export const CheckoutTypeSchema = t.UnionEnum(['PROVISIONAL', 'PERPETUAL'], { default: undefined })

export const CheckoutLicenseResponseSchema = t.Object({
  CheckoutType: t.Optional(t.Intersect([CheckoutTypeSchema, t.Unknown()])),
  LicenseConsumptionToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  EntitlementsAllowed: t.Optional(t.Intersect([EntitlementDataListSchema, t.Unknown()])),
  SignedToken: t.Optional(t.Intersect([SignedTokenSchema, t.Unknown()])),
  NodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  IssuedAt: t.Optional(t.Intersect([ISO8601DateTimeSchema, t.Unknown()])),
  Expiration: t.Optional(t.Intersect([ISO8601DateTimeSchema, t.Unknown()])),
  LicenseArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const CheckoutLicenseRequestSchema = t.Object(
  {
    ProductSKU: t.Intersect([StringSchema, t.Unknown()]),
    CheckoutType: t.Intersect([CheckoutTypeSchema, t.Unknown()]),
    KeyFingerprint: t.Intersect([StringSchema, t.Unknown()]),
    Entitlements: t.Intersect([EntitlementDataListSchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    Beneficiary: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    NodeId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CheckoutLicenseRequest' },
)

export const CreateGrantResponseSchema = t.Object({
  GrantArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([GrantStatusSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PrincipalArnListSchema = t.Array(ArnSchema, { minItems: 1, maxItems: 1 })

export const AllowedOperationSchema = t.UnionEnum(
  [
    'CreateGrant',
    'CheckoutLicense',
    'CheckoutBorrowLicense',
    'CheckInLicense',
    'ExtendConsumptionLicense',
    'ListPurchasedLicenses',
    'CreateToken',
  ],
  { default: undefined },
)

export const AllowedOperationListSchema = t.Array(AllowedOperationSchema, {
  minItems: 1,
  maxItems: 7,
})

export const CreateGrantRequestSchema = t.Object(
  {
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    GrantName: t.Intersect([StringSchema, t.Unknown()]),
    LicenseArn: t.Intersect([ArnSchema, t.Unknown()]),
    Principals: t.Intersect([PrincipalArnListSchema, t.Unknown()]),
    HomeRegion: t.Intersect([StringSchema, t.Unknown()]),
    AllowedOperations: t.Intersect([AllowedOperationListSchema, t.Unknown()]),
  },
  { title: 'CreateGrantRequest' },
)

export const CreateGrantVersionResponseSchema = t.Object({
  GrantArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([GrantStatusSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StatusReasonMessageSchema = t.String({ pattern: '[\\s\\S]+', maxLength: 400 })

export const ActivationOverrideBehaviorSchema = t.UnionEnum(
  ['DISTRIBUTED_GRANTS_ONLY', 'ALL_GRANTS_PERMITTED_BY_ISSUER'],
  { default: undefined },
)

export const OptionsSchema = t.Object(
  {
    ActivationOverrideBehavior: t.Optional(
      t.Intersect([ActivationOverrideBehaviorSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The options you can specify when you create a new version of a grant, such as activation override behavior. For more information, see <a href="https://docs.aws.amazon.com/license-manager/latest/userguide/granted-licenses.html">Granted licenses in License Manager</a> in the <i>License Manager User Guide</i>.',
  },
)

export const CreateGrantVersionRequestSchema = t.Object(
  {
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    GrantArn: t.Intersect([ArnSchema, t.Unknown()]),
    GrantName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AllowedOperations: t.Optional(t.Intersect([AllowedOperationListSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([GrantStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([StatusReasonMessageSchema, t.Unknown()])),
    SourceVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([OptionsSchema, t.Unknown()])),
  },
  { title: 'CreateGrantVersionRequest' },
)

export const LicenseStatusSchema = t.UnionEnum(
  [
    'AVAILABLE',
    'PENDING_AVAILABLE',
    'DEACTIVATED',
    'SUSPENDED',
    'EXPIRED',
    'PENDING_DELETE',
    'DELETED',
  ],
  { default: undefined },
)

export const CreateLicenseResponseSchema = t.Object({
  LicenseArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([LicenseStatusSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const IssuerSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    SignKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details about the issuer of a license.' },
)

export const DatetimeRangeSchema = t.Object(
  {
    Begin: t.Intersect([ISO8601DateTimeSchema, t.Unknown()]),
    End: t.Optional(t.Intersect([ISO8601DateTimeSchema, t.Unknown()])),
  },
  { description: 'Describes a time range, in ISO8601-UTC format.' },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const BoxBooleanSchema = t.Boolean()

export const EntitlementUnitSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const EntitlementSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxCount: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Overage: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
    Unit: t.Intersect([EntitlementUnitSchema, t.Unknown()]),
    AllowCheckIn: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
  },
  { description: 'Describes a resource entitled for use with a license.' },
)

export const EntitlementListSchema = t.Array(EntitlementSchema)

export const RenewTypeSchema = t.UnionEnum(['None', 'Weekly', 'Monthly'], { default: undefined })

export const BoxIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ProvisionalConfigurationSchema = t.Object(
  { MaxTimeToLiveInMinutes: t.Intersect([BoxIntegerSchema, t.Unknown()]) },
  { description: 'Details about a provisional configuration.' },
)

export const BorrowConfigurationSchema = t.Object(
  {
    AllowEarlyCheckIn: t.Intersect([BoxBooleanSchema, t.Unknown()]),
    MaxTimeToLiveInMinutes: t.Intersect([BoxIntegerSchema, t.Unknown()]),
  },
  { description: 'Details about a borrow configuration.' },
)

export const ConsumptionConfigurationSchema = t.Object(
  {
    RenewType: t.Optional(t.Intersect([RenewTypeSchema, t.Unknown()])),
    ProvisionalConfiguration: t.Optional(
      t.Intersect([ProvisionalConfigurationSchema, t.Unknown()]),
    ),
    BorrowConfiguration: t.Optional(t.Intersect([BorrowConfigurationSchema, t.Unknown()])),
  },
  { description: 'Details about a consumption configuration.' },
)

export const CreateLicenseRequestSchema = t.Object(
  {
    LicenseName: t.Intersect([StringSchema, t.Unknown()]),
    ProductName: t.Intersect([StringSchema, t.Unknown()]),
    ProductSKU: t.Intersect([StringSchema, t.Unknown()]),
    Issuer: t.Intersect([IssuerSchema, t.Unknown()]),
    HomeRegion: t.Intersect([StringSchema, t.Unknown()]),
    Validity: t.Intersect([DatetimeRangeSchema, t.Unknown()]),
    Entitlements: t.Intersect([EntitlementListSchema, t.Unknown()]),
    Beneficiary: t.Intersect([StringSchema, t.Unknown()]),
    ConsumptionConfiguration: t.Intersect([ConsumptionConfigurationSchema, t.Unknown()]),
    LicenseMetadata: t.Optional(t.Intersect([MetadataListSchema, t.Unknown()])),
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'CreateLicenseRequest' },
)

export const CreateLicenseConfigurationResponseSchema = t.Object({
  LicenseConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LicenseCountingTypeSchema = t.UnionEnum(['vCPU', 'Instance', 'Core', 'Socket'], {
  default: undefined,
})

export const BoxLongSchema = t.Integer({ maximum: 9007199254740991 })

export const StringListSchema = t.Array(StringSchema)

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details about a tag for a license configuration.' },
)

export const TagListSchema = t.Array(TagSchema)

export const ProductInformationFilterSchema = t.Object(
  {
    ProductInformationFilterName: t.Intersect([StringSchema, t.Unknown()]),
    ProductInformationFilterValue: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    ProductInformationFilterComparator: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Describes product information filters.' },
)

export const ProductInformationFilterListSchema = t.Array(ProductInformationFilterSchema)

export const ProductInformationSchema = t.Object(
  {
    ResourceType: t.Intersect([StringSchema, t.Unknown()]),
    ProductInformationFilterList: t.Intersect([ProductInformationFilterListSchema, t.Unknown()]),
  },
  { description: 'Describes product information for a license configuration.' },
)

export const ProductInformationListSchema = t.Array(ProductInformationSchema)

export const CreateLicenseConfigurationRequestSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseCountingType: t.Intersect([LicenseCountingTypeSchema, t.Unknown()]),
    LicenseCount: t.Optional(t.Intersect([BoxLongSchema, t.Unknown()])),
    LicenseCountHardLimit: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
    LicenseRules: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    DisassociateWhenNotFound: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
    ProductInformationList: t.Optional(t.Intersect([ProductInformationListSchema, t.Unknown()])),
  },
  { title: 'CreateLicenseConfigurationRequest' },
)

export const LicenseConversionTaskIdSchema = t.String({
  pattern: '^lct-[a-zA-Z0-9]*',
  maxLength: 50,
})

export const CreateLicenseConversionTaskForResourceResponseSchema = t.Object({
  LicenseConversionTaskId: t.Optional(t.Intersect([LicenseConversionTaskIdSchema, t.Unknown()])),
})

export const UsageOperationSchema = t.String({ maxLength: 50 })

export const LicenseConversionContextSchema = t.Object(
  { UsageOperation: t.Optional(t.Intersect([UsageOperationSchema, t.Unknown()])) },
  { description: 'Information about a license type conversion task.' },
)

export const CreateLicenseConversionTaskForResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ArnSchema, t.Unknown()]),
    SourceLicenseContext: t.Intersect([LicenseConversionContextSchema, t.Unknown()]),
    DestinationLicenseContext: t.Intersect([LicenseConversionContextSchema, t.Unknown()]),
  },
  { title: 'CreateLicenseConversionTaskForResourceRequest' },
)

export const CreateLicenseManagerReportGeneratorResponseSchema = t.Object({
  LicenseManagerReportGeneratorArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ReportGeneratorNameSchema = t.String({ minLength: 1, maxLength: 100 })

export const ReportTypeSchema = t.UnionEnum(
  ['LicenseConfigurationSummaryReport', 'LicenseConfigurationUsageReport'],
  { default: undefined },
)

export const ReportTypeListSchema = t.Array(ReportTypeSchema)

export const ArnListSchema = t.Array(ArnSchema)

export const ReportContextSchema = t.Object(
  { licenseConfigurationArns: t.Intersect([ArnListSchema, t.Unknown()]) },
  { description: 'Details of the license configuration that this generator reports on.' },
)

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ReportFrequencyTypeSchema = t.UnionEnum(['DAY', 'WEEK', 'MONTH'], {
  default: undefined,
})

export const ReportFrequencySchema = t.Object(
  {
    value: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    period: t.Optional(t.Intersect([ReportFrequencyTypeSchema, t.Unknown()])),
  },
  { description: 'Details about how frequently reports are generated.' },
)

export const ClientRequestTokenSchema = t.String({ minLength: 1, maxLength: 36 })

export const CreateLicenseManagerReportGeneratorRequestSchema = t.Object(
  {
    ReportGeneratorName: t.Intersect([ReportGeneratorNameSchema, t.Unknown()]),
    Type: t.Intersect([ReportTypeListSchema, t.Unknown()]),
    ReportContext: t.Intersect([ReportContextSchema, t.Unknown()]),
    ReportFrequency: t.Intersect([ReportFrequencySchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateLicenseManagerReportGeneratorRequest' },
)

export const CreateLicenseVersionResponseSchema = t.Object({
  LicenseArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([LicenseStatusSchema, t.Unknown()])),
})

export const CreateLicenseVersionRequestSchema = t.Object(
  {
    LicenseArn: t.Intersect([ArnSchema, t.Unknown()]),
    LicenseName: t.Intersect([StringSchema, t.Unknown()]),
    ProductName: t.Intersect([StringSchema, t.Unknown()]),
    Issuer: t.Intersect([IssuerSchema, t.Unknown()]),
    HomeRegion: t.Intersect([StringSchema, t.Unknown()]),
    Validity: t.Intersect([DatetimeRangeSchema, t.Unknown()]),
    LicenseMetadata: t.Optional(t.Intersect([MetadataListSchema, t.Unknown()])),
    Entitlements: t.Intersect([EntitlementListSchema, t.Unknown()]),
    ConsumptionConfiguration: t.Intersect([ConsumptionConfigurationSchema, t.Unknown()]),
    Status: t.Intersect([LicenseStatusSchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
    SourceVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateLicenseVersionRequest' },
)

export const TokenTypeSchema = t.Literal('REFRESH_TOKEN')

export const TokenStringSchema = t.String({ pattern: '\\S+', maxLength: 4096 })

export const CreateTokenResponseSchema = t.Object({
  TokenId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  TokenType: t.Optional(t.Intersect([TokenTypeSchema, t.Unknown()])),
  Token: t.Optional(t.Intersect([TokenStringSchema, t.Unknown()])),
})

export const MaxSize3StringListSchema = t.Array(StringSchema, { maxItems: 3 })

export const CreateTokenRequestSchema = t.Object(
  {
    LicenseArn: t.Intersect([ArnSchema, t.Unknown()]),
    RoleArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    ExpirationInDays: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    TokenProperties: t.Optional(t.Intersect([MaxSize3StringListSchema, t.Unknown()])),
    ClientToken: t.Intersect([ClientTokenSchema, t.Unknown()]),
  },
  { title: 'CreateTokenRequest' },
)

export const DeleteGrantResponseSchema = t.Object({
  GrantArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([GrantStatusSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteGrantRequestSchema = t.Object(
  {
    GrantArn: t.Intersect([ArnSchema, t.Unknown()]),
    StatusReason: t.Optional(t.Intersect([StatusReasonMessageSchema, t.Unknown()])),
    Version: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DeleteGrantRequest' },
)

export const LicenseDeletionStatusSchema = t.UnionEnum(['PENDING_DELETE', 'DELETED'], {
  default: undefined,
})

export const DeleteLicenseResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([LicenseDeletionStatusSchema, t.Unknown()])),
  DeletionDate: t.Optional(t.Intersect([ISO8601DateTimeSchema, t.Unknown()])),
})

export const DeleteLicenseRequestSchema = t.Object(
  {
    LicenseArn: t.Intersect([ArnSchema, t.Unknown()]),
    SourceVersion: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DeleteLicenseRequest' },
)

export const DeleteLicenseConfigurationResponseSchema = t.Object({})

export const DeleteLicenseConfigurationRequestSchema = t.Object(
  { LicenseConfigurationArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteLicenseConfigurationRequest' },
)

export const DeleteLicenseManagerReportGeneratorResponseSchema = t.Object({})

export const DeleteLicenseManagerReportGeneratorRequestSchema = t.Object(
  { LicenseManagerReportGeneratorArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteLicenseManagerReportGeneratorRequest' },
)

export const DeleteTokenResponseSchema = t.Object({})

export const DeleteTokenRequestSchema = t.Object(
  { TokenId: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'DeleteTokenRequest' },
)

export const ExtendLicenseConsumptionResponseSchema = t.Object({
  LicenseConsumptionToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Expiration: t.Optional(t.Intersect([ISO8601DateTimeSchema, t.Unknown()])),
})

export const BooleanSchema = t.Boolean()

export const ExtendLicenseConsumptionRequestSchema = t.Object(
  {
    LicenseConsumptionToken: t.Intersect([StringSchema, t.Unknown()]),
    DryRun: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'ExtendLicenseConsumptionRequest' },
)

export const GetAccessTokenResponseSchema = t.Object({
  AccessToken: t.Optional(t.Intersect([TokenStringSchema, t.Unknown()])),
})

export const GetAccessTokenRequestSchema = t.Object(
  {
    Token: t.Intersect([TokenStringSchema, t.Unknown()]),
    TokenProperties: t.Optional(t.Intersect([MaxSize3StringListSchema, t.Unknown()])),
  },
  { title: 'GetAccessTokenRequest' },
)

export const GrantSchema = t.Object(
  {
    GrantArn: t.Intersect([ArnSchema, t.Unknown()]),
    GrantName: t.Intersect([StringSchema, t.Unknown()]),
    ParentArn: t.Intersect([ArnSchema, t.Unknown()]),
    LicenseArn: t.Intersect([ArnSchema, t.Unknown()]),
    GranteePrincipalArn: t.Intersect([ArnSchema, t.Unknown()]),
    HomeRegion: t.Intersect([StringSchema, t.Unknown()]),
    GrantStatus: t.Intersect([GrantStatusSchema, t.Unknown()]),
    StatusReason: t.Optional(t.Intersect([StatusReasonMessageSchema, t.Unknown()])),
    Version: t.Intersect([StringSchema, t.Unknown()]),
    GrantedOperations: t.Intersect([AllowedOperationListSchema, t.Unknown()]),
    Options: t.Optional(t.Intersect([OptionsSchema, t.Unknown()])),
  },
  { description: 'Describes a grant.' },
)

export const GetGrantResponseSchema = t.Object({
  Grant: t.Optional(t.Intersect([GrantSchema, t.Unknown()])),
})

export const GetGrantRequestSchema = t.Object(
  {
    GrantArn: t.Intersect([ArnSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetGrantRequest' },
)

export const IssuerDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SignKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyFingerprint: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details associated with the issuer of a license.' },
)

export const LicenseSchema = t.Object(
  {
    LicenseArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    LicenseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductSKU: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Issuer: t.Optional(t.Intersect([IssuerDetailsSchema, t.Unknown()])),
    HomeRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([LicenseStatusSchema, t.Unknown()])),
    Validity: t.Optional(t.Intersect([DatetimeRangeSchema, t.Unknown()])),
    Beneficiary: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Entitlements: t.Optional(t.Intersect([EntitlementListSchema, t.Unknown()])),
    ConsumptionConfiguration: t.Optional(
      t.Intersect([ConsumptionConfigurationSchema, t.Unknown()]),
    ),
    LicenseMetadata: t.Optional(t.Intersect([MetadataListSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([ISO8601DateTimeSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Software license that is managed in License Manager.' },
)

export const GetLicenseResponseSchema = t.Object({
  License: t.Optional(t.Intersect([LicenseSchema, t.Unknown()])),
})

export const GetLicenseRequestSchema = t.Object(
  {
    LicenseArn: t.Intersect([ArnSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetLicenseRequest' },
)

export const ResourceTypeSchema = t.UnionEnum(
  ['EC2_INSTANCE', 'EC2_HOST', 'EC2_AMI', 'RDS', 'SYSTEMS_MANAGER_MANAGED_INSTANCE'],
  { default: undefined },
)

export const ConsumedLicenseSummarySchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    ConsumedLicenses: t.Optional(t.Intersect([BoxLongSchema, t.Unknown()])),
  },
  { description: 'Details about license consumption.' },
)

export const ConsumedLicenseSummaryListSchema = t.Array(ConsumedLicenseSummarySchema)

export const ManagedResourceSummarySchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    AssociationCount: t.Optional(t.Intersect([BoxLongSchema, t.Unknown()])),
  },
  { description: 'Summary information about a managed resource.' },
)

export const ManagedResourceSummaryListSchema = t.Array(ManagedResourceSummarySchema)

export const DateTimeSchema = t.Date()

export const AutomatedDiscoveryInformationSchema = t.Object(
  { LastRunTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])) },
  { description: 'Describes automated discovery.' },
)

export const GetLicenseConfigurationResponseSchema = t.Object({
  LicenseConfigurationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LicenseConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LicenseCountingType: t.Optional(t.Intersect([LicenseCountingTypeSchema, t.Unknown()])),
  LicenseRules: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  LicenseCount: t.Optional(t.Intersect([BoxLongSchema, t.Unknown()])),
  LicenseCountHardLimit: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
  ConsumedLicenses: t.Optional(t.Intersect([BoxLongSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  OwnerAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ConsumedLicenseSummaryList: t.Optional(
    t.Intersect([ConsumedLicenseSummaryListSchema, t.Unknown()]),
  ),
  ManagedResourceSummaryList: t.Optional(
    t.Intersect([ManagedResourceSummaryListSchema, t.Unknown()]),
  ),
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  ProductInformationList: t.Optional(t.Intersect([ProductInformationListSchema, t.Unknown()])),
  AutomatedDiscoveryInformation: t.Optional(
    t.Intersect([AutomatedDiscoveryInformationSchema, t.Unknown()]),
  ),
  DisassociateWhenNotFound: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
})

export const GetLicenseConfigurationRequestSchema = t.Object(
  { LicenseConfigurationArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'GetLicenseConfigurationRequest' },
)

export const LicenseConversionTaskStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'SUCCEEDED', 'FAILED'],
  { default: undefined },
)

export const GetLicenseConversionTaskResponseSchema = t.Object({
  LicenseConversionTaskId: t.Optional(t.Intersect([LicenseConversionTaskIdSchema, t.Unknown()])),
  ResourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceLicenseContext: t.Optional(t.Intersect([LicenseConversionContextSchema, t.Unknown()])),
  DestinationLicenseContext: t.Optional(t.Intersect([LicenseConversionContextSchema, t.Unknown()])),
  StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([LicenseConversionTaskStatusSchema, t.Unknown()])),
  StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  LicenseConversionTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
})

export const GetLicenseConversionTaskRequestSchema = t.Object(
  { LicenseConversionTaskId: t.Intersect([LicenseConversionTaskIdSchema, t.Unknown()]) },
  { title: 'GetLicenseConversionTaskRequest' },
)

export const S3LocationSchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    keyPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details of the S3 bucket that report generator reports are published to.' },
)

export const ReportGeneratorSchema = t.Object(
  {
    ReportGeneratorName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReportType: t.Optional(t.Intersect([ReportTypeListSchema, t.Unknown()])),
    ReportContext: t.Optional(t.Intersect([ReportContextSchema, t.Unknown()])),
    ReportFrequency: t.Optional(t.Intersect([ReportFrequencySchema, t.Unknown()])),
    LicenseManagerReportGeneratorArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastRunStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastRunFailureReason: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LastReportGenerationTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReportCreatorAccount: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    S3Location: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { description: 'Describe the details of a report generator.' },
)

export const GetLicenseManagerReportGeneratorResponseSchema = t.Object({
  ReportGenerator: t.Optional(t.Intersect([ReportGeneratorSchema, t.Unknown()])),
})

export const GetLicenseManagerReportGeneratorRequestSchema = t.Object(
  { LicenseManagerReportGeneratorArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'GetLicenseManagerReportGeneratorRequest' },
)

export const EntitlementUsageSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    ConsumedValue: t.Intersect([StringSchema, t.Unknown()]),
    MaxCount: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Unit: t.Intersect([EntitlementDataUnitSchema, t.Unknown()]),
  },
  { description: 'Usage associated with an entitlement resource.' },
)

export const EntitlementUsageListSchema = t.Array(EntitlementUsageSchema)

export const LicenseUsageSchema = t.Object(
  { EntitlementUsages: t.Optional(t.Intersect([EntitlementUsageListSchema, t.Unknown()])) },
  { description: 'Describes the entitlement usage associated with a license.' },
)

export const GetLicenseUsageResponseSchema = t.Object({
  LicenseUsage: t.Optional(t.Intersect([LicenseUsageSchema, t.Unknown()])),
})

export const GetLicenseUsageRequestSchema = t.Object(
  { LicenseArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'GetLicenseUsageRequest' },
)

export const OrganizationConfigurationSchema = t.Object(
  { EnableIntegration: t.Intersect([BooleanSchema, t.Unknown()]) },
  { description: 'Configuration information for Organizations.' },
)

export const GetServiceSettingsResponseSchema = t.Object({
  S3BucketArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SnsTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  OrganizationConfiguration: t.Optional(
    t.Intersect([OrganizationConfigurationSchema, t.Unknown()]),
  ),
  EnableCrossAccountsDiscovery: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
  LicenseManagerResourceShareArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetServiceSettingsRequestSchema = t.Object({}, { title: 'GetServiceSettingsRequest' })

export const LicenseConfigurationAssociationSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    ResourceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    AmiAssociationScope: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes an association with a license configuration.' },
)

export const LicenseConfigurationAssociationsSchema = t.Array(LicenseConfigurationAssociationSchema)

export const ListAssociationsForLicenseConfigurationResponseSchema = t.Object({
  LicenseConfigurationAssociations: t.Optional(
    t.Intersect([LicenseConfigurationAssociationsSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListAssociationsForLicenseConfigurationRequestSchema = t.Object(
  {
    LicenseConfigurationArn: t.Intersect([StringSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([BoxIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListAssociationsForLicenseConfigurationRequest' },
)

export const FilterLimitExceededExceptionSchema = t.Unknown()

export const GrantListSchema = t.Array(GrantSchema)

export const ListDistributedGrantsResponseSchema = t.Object({
  Grants: t.Optional(t.Intersect([GrantListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FilterNameSchema = t.String()

export const FilterValueSchema = t.String()

export const FilterValuesSchema = t.Array(FilterValueSchema)

export const FilterSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    Values: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      'A filter name and value pair that is used to return more specific results from a describe operation. Filters can be used to match a set of resources by specific criteria, such as tags, attributes, or IDs.',
  },
)

export const FilterListSchema = t.Array(FilterSchema)

export const MaxSize100Schema = t.Integer({ minimum: 1, maximum: 100 })

export const ListDistributedGrantsRequestSchema = t.Object(
  {
    GrantArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
  },
  { title: 'ListDistributedGrantsRequest' },
)

export const LicenseOperationFailureSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FailureTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    OperationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OperationRequestedBy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MetadataList: t.Optional(t.Intersect([MetadataListSchema, t.Unknown()])),
  },
  { description: 'Describes the failure of a license operation.' },
)

export const LicenseOperationFailureListSchema = t.Array(LicenseOperationFailureSchema)

export const ListFailuresForLicenseConfigurationOperationsResponseSchema = t.Object({
  LicenseOperationFailureList: t.Optional(
    t.Intersect([LicenseOperationFailureListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListFailuresForLicenseConfigurationOperationsRequestSchema = t.Object(
  {
    LicenseConfigurationArn: t.Intersect([StringSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([BoxIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListFailuresForLicenseConfigurationOperationsRequest' },
)

export const LicenseConfigurationSchema = t.Object(
  {
    LicenseConfigurationId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseCountingType: t.Optional(t.Intersect([LicenseCountingTypeSchema, t.Unknown()])),
    LicenseRules: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    LicenseCount: t.Optional(t.Intersect([BoxLongSchema, t.Unknown()])),
    LicenseCountHardLimit: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
    DisassociateWhenNotFound: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
    ConsumedLicenses: t.Optional(t.Intersect([BoxLongSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OwnerAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ConsumedLicenseSummaryList: t.Optional(
      t.Intersect([ConsumedLicenseSummaryListSchema, t.Unknown()]),
    ),
    ManagedResourceSummaryList: t.Optional(
      t.Intersect([ManagedResourceSummaryListSchema, t.Unknown()]),
    ),
    ProductInformationList: t.Optional(t.Intersect([ProductInformationListSchema, t.Unknown()])),
    AutomatedDiscoveryInformation: t.Optional(
      t.Intersect([AutomatedDiscoveryInformationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A license configuration is an abstraction of a customer license agreement that can be consumed and enforced by License Manager. Components include specifications for the license type (licensing by instance, socket, CPU, or vCPU), allowed tenancy (shared tenancy, Dedicated Instance, Dedicated Host, or all of these), host affinity (how long a VM must be associated with a host), and the number of licenses purchased and used.',
  },
)

export const LicenseConfigurationsSchema = t.Array(LicenseConfigurationSchema)

export const ListLicenseConfigurationsResponseSchema = t.Object({
  LicenseConfigurations: t.Optional(t.Intersect([LicenseConfigurationsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const FiltersSchema = t.Array(FilterSchema)

export const ListLicenseConfigurationsRequestSchema = t.Object(
  {
    LicenseConfigurationArns: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([BoxIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListLicenseConfigurationsRequest' },
)

export const LicenseConversionTaskSchema = t.Object(
  {
    LicenseConversionTaskId: t.Optional(t.Intersect([LicenseConversionTaskIdSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SourceLicenseContext: t.Optional(t.Intersect([LicenseConversionContextSchema, t.Unknown()])),
    DestinationLicenseContext: t.Optional(
      t.Intersect([LicenseConversionContextSchema, t.Unknown()]),
    ),
    Status: t.Optional(t.Intersect([LicenseConversionTaskStatusSchema, t.Unknown()])),
    StatusMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LicenseConversionTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'Information about a license type conversion task.' },
)

export const LicenseConversionTasksSchema = t.Array(LicenseConversionTaskSchema)

export const ListLicenseConversionTasksResponseSchema = t.Object({
  LicenseConversionTasks: t.Optional(t.Intersect([LicenseConversionTasksSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListLicenseConversionTasksRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([BoxIntegerSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListLicenseConversionTasksRequest' },
)

export const ReportGeneratorListSchema = t.Array(ReportGeneratorSchema)

export const ListLicenseManagerReportGeneratorsResponseSchema = t.Object({
  ReportGenerators: t.Optional(t.Intersect([ReportGeneratorListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListLicenseManagerReportGeneratorsRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
  },
  { title: 'ListLicenseManagerReportGeneratorsRequest' },
)

export const LicenseSpecificationSchema = t.Object(
  {
    LicenseConfigurationArn: t.Intersect([StringSchema, t.Unknown()]),
    AmiAssociationScope: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details for associating a license configuration with a resource.' },
)

export const LicenseSpecificationsSchema = t.Array(LicenseSpecificationSchema)

export const ListLicenseSpecificationsForResourceResponseSchema = t.Object({
  LicenseSpecifications: t.Optional(t.Intersect([LicenseSpecificationsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListLicenseSpecificationsForResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([StringSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([BoxIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListLicenseSpecificationsForResourceRequest' },
)

export const LicenseListSchema = t.Array(LicenseSchema)

export const ListLicenseVersionsResponseSchema = t.Object({
  Licenses: t.Optional(t.Intersect([LicenseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListLicenseVersionsRequestSchema = t.Object(
  {
    LicenseArn: t.Intersect([ArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
  },
  { title: 'ListLicenseVersionsRequest' },
)

export const ListLicensesResponseSchema = t.Object({
  Licenses: t.Optional(t.Intersect([LicenseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListLicensesRequestSchema = t.Object(
  {
    LicenseArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
  },
  { title: 'ListLicensesRequest' },
)

export const ListReceivedGrantsResponseSchema = t.Object({
  Grants: t.Optional(t.Intersect([GrantListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListReceivedGrantsRequestSchema = t.Object(
  {
    GrantArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
  },
  { title: 'ListReceivedGrantsRequest' },
)

export const ListReceivedGrantsForOrganizationResponseSchema = t.Object({
  Grants: t.Optional(t.Intersect([GrantListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListReceivedGrantsForOrganizationRequestSchema = t.Object(
  {
    LicenseArn: t.Intersect([ArnSchema, t.Unknown()]),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
  },
  { title: 'ListReceivedGrantsForOrganizationRequest' },
)

export const ReceivedStatusSchema = t.UnionEnum(
  [
    'PENDING_WORKFLOW',
    'PENDING_ACCEPT',
    'REJECTED',
    'ACTIVE',
    'FAILED_WORKFLOW',
    'DELETED',
    'DISABLED',
    'WORKFLOW_COMPLETED',
  ],
  { default: undefined },
)

export const ReceivedMetadataSchema = t.Object(
  {
    ReceivedStatus: t.Optional(t.Intersect([ReceivedStatusSchema, t.Unknown()])),
    ReceivedStatusReason: t.Optional(t.Intersect([StatusReasonMessageSchema, t.Unknown()])),
    AllowedOperations: t.Optional(t.Intersect([AllowedOperationListSchema, t.Unknown()])),
  },
  { description: 'Metadata associated with received licenses and grants.' },
)

export const GrantedLicenseSchema = t.Object(
  {
    LicenseArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    LicenseName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductSKU: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Issuer: t.Optional(t.Intersect([IssuerDetailsSchema, t.Unknown()])),
    HomeRegion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([LicenseStatusSchema, t.Unknown()])),
    Validity: t.Optional(t.Intersect([DatetimeRangeSchema, t.Unknown()])),
    Beneficiary: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Entitlements: t.Optional(t.Intersect([EntitlementListSchema, t.Unknown()])),
    ConsumptionConfiguration: t.Optional(
      t.Intersect([ConsumptionConfigurationSchema, t.Unknown()]),
    ),
    LicenseMetadata: t.Optional(t.Intersect([MetadataListSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([ISO8601DateTimeSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ReceivedMetadata: t.Optional(t.Intersect([ReceivedMetadataSchema, t.Unknown()])),
  },
  { description: 'Describes a license that is granted to a grantee.' },
)

export const GrantedLicenseListSchema = t.Array(GrantedLicenseSchema)

export const ListReceivedLicensesResponseSchema = t.Object({
  Licenses: t.Optional(t.Intersect([GrantedLicenseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListReceivedLicensesRequestSchema = t.Object(
  {
    LicenseArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
  },
  { title: 'ListReceivedLicensesRequest' },
)

export const ListReceivedLicensesForOrganizationResponseSchema = t.Object({
  Licenses: t.Optional(t.Intersect([GrantedLicenseListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListReceivedLicensesForOrganizationRequestSchema = t.Object(
  {
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
  },
  { title: 'ListReceivedLicensesForOrganizationRequest' },
)

export const ResourceInventorySchema = t.Object(
  {
    ResourceId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Platform: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PlatformVersion: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceOwningAccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Details about a resource.' },
)

export const ResourceInventoryListSchema = t.Array(ResourceInventorySchema)

export const ListResourceInventoryResponseSchema = t.Object({
  ResourceInventoryList: t.Optional(t.Intersect([ResourceInventoryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const InventoryFilterConditionSchema = t.UnionEnum(
  ['EQUALS', 'NOT_EQUALS', 'BEGINS_WITH', 'CONTAINS'],
  { default: undefined },
)

export const InventoryFilterSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Condition: t.Intersect([InventoryFilterConditionSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'An inventory filter.' },
)

export const InventoryFilterListSchema = t.Array(InventoryFilterSchema)

export const ListResourceInventoryRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([BoxIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([InventoryFilterListSchema, t.Unknown()])),
  },
  { title: 'ListResourceInventoryRequest' },
)

export const FailedDependencyExceptionSchema = t.Unknown()

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const TokenDataSchema = t.Object(
  {
    TokenId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    TokenType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    LicenseArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ExpirationTime: t.Optional(t.Intersect([ISO8601DateTimeSchema, t.Unknown()])),
    TokenProperties: t.Optional(t.Intersect([MaxSize3StringListSchema, t.Unknown()])),
    RoleArns: t.Optional(t.Intersect([ArnListSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Describes a token.' },
)

export const TokenListSchema = t.Array(TokenDataSchema)

export const ListTokensResponseSchema = t.Object({
  Tokens: t.Optional(t.Intersect([TokenListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTokensRequestSchema = t.Object(
  {
    TokenIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxSize100Schema, t.Unknown()])),
  },
  { title: 'ListTokensRequest' },
)

export const LicenseConfigurationUsageSchema = t.Object(
  {
    ResourceArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    ResourceStatus: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResourceOwnerId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AssociationTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    ConsumedLicenses: t.Optional(t.Intersect([BoxLongSchema, t.Unknown()])),
  },
  { description: 'Details about the usage of a resource associated with a license configuration.' },
)

export const LicenseConfigurationUsageListSchema = t.Array(LicenseConfigurationUsageSchema)

export const ListUsageForLicenseConfigurationResponseSchema = t.Object({
  LicenseConfigurationUsageList: t.Optional(
    t.Intersect([LicenseConfigurationUsageListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListUsageForLicenseConfigurationRequestSchema = t.Object(
  {
    LicenseConfigurationArn: t.Intersect([StringSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([BoxIntegerSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([FiltersSchema, t.Unknown()])),
  },
  { title: 'ListUsageForLicenseConfigurationRequest' },
)

export const RejectGrantResponseSchema = t.Object({
  GrantArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([GrantStatusSchema, t.Unknown()])),
  Version: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RejectGrantRequestSchema = t.Object(
  { GrantArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'RejectGrantRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(StringSchema)

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([StringSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateLicenseConfigurationResponseSchema = t.Object({})

export const LicenseConfigurationStatusSchema = t.UnionEnum(['AVAILABLE', 'DISABLED'], {
  default: undefined,
})

export const UpdateLicenseConfigurationRequestSchema = t.Object(
  {
    LicenseConfigurationArn: t.Intersect([StringSchema, t.Unknown()]),
    LicenseConfigurationStatus: t.Optional(
      t.Intersect([LicenseConfigurationStatusSchema, t.Unknown()]),
    ),
    LicenseRules: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    LicenseCount: t.Optional(t.Intersect([BoxLongSchema, t.Unknown()])),
    LicenseCountHardLimit: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProductInformationList: t.Optional(t.Intersect([ProductInformationListSchema, t.Unknown()])),
    DisassociateWhenNotFound: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateLicenseConfigurationRequest' },
)

export const UpdateLicenseManagerReportGeneratorResponseSchema = t.Object({})

export const UpdateLicenseManagerReportGeneratorRequestSchema = t.Object(
  {
    LicenseManagerReportGeneratorArn: t.Intersect([StringSchema, t.Unknown()]),
    ReportGeneratorName: t.Intersect([ReportGeneratorNameSchema, t.Unknown()]),
    Type: t.Intersect([ReportTypeListSchema, t.Unknown()]),
    ReportContext: t.Intersect([ReportContextSchema, t.Unknown()]),
    ReportFrequency: t.Intersect([ReportFrequencySchema, t.Unknown()]),
    ClientToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'UpdateLicenseManagerReportGeneratorRequest' },
)

export const UpdateLicenseSpecificationsForResourceResponseSchema = t.Object({})

export const UpdateLicenseSpecificationsForResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([StringSchema, t.Unknown()]),
    AddLicenseSpecifications: t.Optional(t.Intersect([LicenseSpecificationsSchema, t.Unknown()])),
    RemoveLicenseSpecifications: t.Optional(
      t.Intersect([LicenseSpecificationsSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateLicenseSpecificationsForResourceRequest' },
)

export const InvalidResourceStateExceptionSchema = t.Unknown()

export const LicenseUsageExceptionSchema = t.Unknown()

export const UpdateServiceSettingsResponseSchema = t.Object({})

export const UpdateServiceSettingsRequestSchema = t.Object(
  {
    S3BucketArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SnsTopicArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OrganizationConfiguration: t.Optional(
      t.Intersect([OrganizationConfigurationSchema, t.Unknown()]),
    ),
    EnableCrossAccountsDiscovery: t.Optional(t.Intersect([BoxBooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateServiceSettingsRequest' },
)
