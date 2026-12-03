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

export const AssociateDomainResponseSchema = Type.Object({}, { ref: 'AssociateDomainResponse' })

export type AssociateDomainResponse = Static<typeof AssociateDomainResponseSchema>

export const UnauthorizedExceptionSchema = Type.Any({ ref: 'UnauthorizedException' })

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const IdSchema = Type.String({ ref: 'Id', minLength: 1, maxLength: 256 })

export type Id = Static<typeof IdSchema>

export const AssociateWebsiteAuthorizationProviderResponseSchema = Type.Object(
  {
    AuthorizationProviderId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'A unique identifier for the authorization provider.' }),
      ]),
    ),
  },
  { ref: 'AssociateWebsiteAuthorizationProviderResponse' },
)

export type AssociateWebsiteAuthorizationProviderResponse = Static<
  typeof AssociateWebsiteAuthorizationProviderResponseSchema
>

export const AssociateWebsiteCertificateAuthorityResponseSchema = Type.Object(
  {
    WebsiteCaId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'A unique identifier for the CA.' })]),
    ),
  },
  { ref: 'AssociateWebsiteCertificateAuthorityResponse' },
)

export type AssociateWebsiteCertificateAuthorityResponse = Static<
  typeof AssociateWebsiteCertificateAuthorityResponseSchema
>

export const FleetArnSchema = Type.String({ ref: 'FleetArn', minLength: 20, maxLength: 2048 })

export type FleetArn = Static<typeof FleetArnSchema>

export const CreateFleetResponseSchema = Type.Object(
  {
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      ]),
    ),
  },
  { ref: 'CreateFleetResponse' },
)

export type CreateFleetResponse = Static<typeof CreateFleetResponseSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const DeleteFleetResponseSchema = Type.Object({}, { ref: 'DeleteFleetResponse' })

export type DeleteFleetResponse = Static<typeof DeleteFleetResponseSchema>

export const AuditStreamArnSchema = Type.String({
  ref: 'AuditStreamArn',
  pattern: '^arn:aws:kinesis:.+:[0-9]{12}:stream/AmazonWorkLink-.*$',
})

export type AuditStreamArn = Static<typeof AuditStreamArnSchema>

export const DescribeAuditStreamConfigurationResponseSchema = Type.Object(
  {
    AuditStreamArn: Type.Optional(
      Type.Intersect([
        AuditStreamArnSchema,
        Type.Any({
          description:
            'The ARN of the Amazon Kinesis data stream that will receive the audit events.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAuditStreamConfigurationResponse' },
)

export type DescribeAuditStreamConfigurationResponse = Static<
  typeof DescribeAuditStreamConfigurationResponseSchema
>

export const VpcIdSchema = Type.String({
  ref: 'VpcId',
  pattern: '^vpc-([0-9a-f]{8}|[0-9a-f]{17})$',
})

export type VpcId = Static<typeof VpcIdSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '^subnet-([0-9a-f]{8}|[0-9a-f]{17})$',
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdsSchema = Type.Array(SubnetIdSchema, { ref: 'SubnetIds' })

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = Type.String({
  ref: 'SecurityGroupId',
  pattern: '^sg-([0-9a-f]{8}|[0-9a-f]{17})$',
})

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = Type.Array(SecurityGroupIdSchema, {
  ref: 'SecurityGroupIds',
  maxItems: 5,
})

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const DescribeCompanyNetworkConfigurationResponseSchema = Type.Object(
  {
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({ description: 'The VPC with connectivity to associated websites.' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdsSchema,
        Type.Any({
          description:
            'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({
          description: 'The security groups associated with access to the provided subnets.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCompanyNetworkConfigurationResponse' },
)

export type DescribeCompanyNetworkConfigurationResponse = Static<
  typeof DescribeCompanyNetworkConfigurationResponseSchema
>

export const DeviceStatusSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('SIGNED_OUT')], {
  ref: 'DeviceStatus',
})

export type DeviceStatus = Static<typeof DeviceStatusSchema>

export const DeviceModelSchema = Type.String({ ref: 'DeviceModel', minLength: 1, maxLength: 256 })

export type DeviceModel = Static<typeof DeviceModelSchema>

export const DeviceManufacturerSchema = Type.String({
  ref: 'DeviceManufacturer',
  minLength: 1,
  maxLength: 256,
})

export type DeviceManufacturer = Static<typeof DeviceManufacturerSchema>

export const DeviceOperatingSystemNameSchema = Type.String({
  ref: 'DeviceOperatingSystemName',
  minLength: 1,
  maxLength: 256,
})

export type DeviceOperatingSystemName = Static<typeof DeviceOperatingSystemNameSchema>

export const DeviceOperatingSystemVersionSchema = Type.String({
  ref: 'DeviceOperatingSystemVersion',
  minLength: 1,
  maxLength: 256,
})

export type DeviceOperatingSystemVersion = Static<typeof DeviceOperatingSystemVersionSchema>

export const DevicePatchLevelSchema = Type.String({
  ref: 'DevicePatchLevel',
  minLength: 1,
  maxLength: 256,
})

export type DevicePatchLevel = Static<typeof DevicePatchLevelSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const UsernameSchema = Type.String({ ref: 'Username', minLength: 1, maxLength: 256 })

export type Username = Static<typeof UsernameSchema>

export const DescribeDeviceResponseSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        DeviceStatusSchema,
        Type.Any({ description: 'The current state of the device.' }),
      ]),
    ),
    Model: Type.Optional(
      Type.Intersect([DeviceModelSchema, Type.Any({ description: 'The model of the device.' })]),
    ),
    Manufacturer: Type.Optional(
      Type.Intersect([
        DeviceManufacturerSchema,
        Type.Any({ description: 'The manufacturer of the device.' }),
      ]),
    ),
    OperatingSystem: Type.Optional(
      Type.Intersect([
        DeviceOperatingSystemNameSchema,
        Type.Any({ description: 'The operating system of the device.' }),
      ]),
    ),
    OperatingSystemVersion: Type.Optional(
      Type.Intersect([
        DeviceOperatingSystemVersionSchema,
        Type.Any({ description: 'The operating system version of the device.' }),
      ]),
    ),
    PatchLevel: Type.Optional(
      Type.Intersect([
        DevicePatchLevelSchema,
        Type.Any({ description: 'The operating system patch level of the device.' }),
      ]),
    ),
    FirstAccessedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date that the device first signed in to Amazon WorkLink.' }),
      ]),
    ),
    LastAccessedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The date that the device last accessed Amazon WorkLink.' }),
      ]),
    ),
    Username: Type.Optional(
      Type.Intersect([
        UsernameSchema,
        Type.Any({ description: 'The user name associated with the device.' }),
      ]),
    ),
  },
  { ref: 'DescribeDeviceResponse' },
)

export type DescribeDeviceResponse = Static<typeof DescribeDeviceResponseSchema>

export const CertificateSchema = Type.String({
  ref: 'Certificate',
  pattern:
    '-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 8192,
})

export type Certificate = Static<typeof CertificateSchema>

export const DescribeDevicePolicyConfigurationResponseSchema = Type.Object(
  {
    DeviceCaCertificate: Type.Optional(
      Type.Intersect([
        CertificateSchema,
        Type.Any({
          description:
            'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDevicePolicyConfigurationResponse' },
)

export type DescribeDevicePolicyConfigurationResponse = Static<
  typeof DescribeDevicePolicyConfigurationResponseSchema
>

export const DomainNameSchema = Type.String({
  ref: 'DomainName',
  pattern: '^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\\.)+[a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 253,
})

export type DomainName = Static<typeof DomainNameSchema>

export const DisplayNameSchema = Type.String({ ref: 'DisplayName', maxLength: 100 })

export type DisplayName = Static<typeof DisplayNameSchema>

export const DomainStatusSchema = Type.Union(
  [
    Type.Literal('PENDING_VALIDATION'),
    Type.Literal('ASSOCIATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('INACTIVE'),
    Type.Literal('DISASSOCIATING'),
    Type.Literal('DISASSOCIATED'),
    Type.Literal('FAILED_TO_ASSOCIATE'),
    Type.Literal('FAILED_TO_DISASSOCIATE'),
  ],
  { ref: 'DomainStatus' },
)

export type DomainStatus = Static<typeof DomainStatusSchema>

export const AcmCertificateArnSchema = Type.String({
  ref: 'AcmCertificateArn',
  pattern: 'arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=/,.@-]+)*',
})

export type AcmCertificateArn = Static<typeof AcmCertificateArnSchema>

export const DescribeDomainResponseSchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: 'The name of the domain.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The name to display.' })]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the domain was added.' }),
      ]),
    ),
    DomainStatus: Type.Optional(
      Type.Intersect([
        DomainStatusSchema,
        Type.Any({ description: 'The current state for the domain.' }),
      ]),
    ),
    AcmCertificateArn: Type.Optional(
      Type.Intersect([
        AcmCertificateArnSchema,
        Type.Any({
          description:
            'The ARN of an issued ACM certificate that is valid for the domain being associated.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDomainResponse' },
)

export type DescribeDomainResponse = Static<typeof DescribeDomainResponseSchema>

export const FleetNameSchema = Type.String({
  ref: 'FleetName',
  pattern: '^[a-z0-9](?:[a-z0-9\\-]{0,46}[a-z0-9])?$',
  minLength: 1,
  maxLength: 48,
})

export type FleetName = Static<typeof FleetNameSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const CompanyCodeSchema = Type.String({ ref: 'CompanyCode', minLength: 1, maxLength: 32 })

export type CompanyCode = Static<typeof CompanyCodeSchema>

export const FleetStatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('DELETING'),
    Type.Literal('DELETED'),
    Type.Literal('FAILED_TO_CREATE'),
    Type.Literal('FAILED_TO_DELETE'),
  ],
  { ref: 'FleetStatus' },
)

export type FleetStatus = Static<typeof FleetStatusSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const DescribeFleetMetadataResponseSchema = Type.Object(
  {
    CreatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the fleet was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the fleet was last updated.' }),
      ]),
    ),
    FleetName: Type.Optional(
      Type.Intersect([FleetNameSchema, Type.Any({ description: 'The name of the fleet.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The name to display.' })]),
    ),
    OptimizeForEndUserLocation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        }),
      ]),
    ),
    CompanyCode: Type.Optional(
      Type.Intersect([
        CompanyCodeSchema,
        Type.Any({
          description: 'The identifier used by users to sign in to the Amazon WorkLink app.',
        }),
      ]),
    ),
    FleetStatus: Type.Optional(
      Type.Intersect([
        FleetStatusSchema,
        Type.Any({ description: 'The current state of the fleet.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags attached to the resource. A tag is a key-value pair.' }),
      ]),
    ),
  },
  { ref: 'DescribeFleetMetadataResponse' },
)

export type DescribeFleetMetadataResponse = Static<typeof DescribeFleetMetadataResponseSchema>

export const IdentityProviderTypeSchema = Type.Literal('SAML', { ref: 'IdentityProviderType' })

export type IdentityProviderType = Static<typeof IdentityProviderTypeSchema>

export const SamlMetadataSchema = Type.String({
  ref: 'SamlMetadata',
  minLength: 1,
  maxLength: 204800,
})

export type SamlMetadata = Static<typeof SamlMetadataSchema>

export const DescribeIdentityProviderConfigurationResponseSchema = Type.Object(
  {
    IdentityProviderType: Type.Optional(
      Type.Intersect([
        IdentityProviderTypeSchema,
        Type.Any({ description: 'The type of identity provider.' }),
      ]),
    ),
    ServiceProviderSamlMetadata: Type.Optional(
      Type.Intersect([
        SamlMetadataSchema,
        Type.Any({
          description: 'The SAML metadata document uploaded to the user’s identity provider.',
        }),
      ]),
    ),
    IdentityProviderSamlMetadata: Type.Optional(
      Type.Intersect([
        SamlMetadataSchema,
        Type.Any({
          description: 'The SAML metadata document provided by the user’s identity provider.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeIdentityProviderConfigurationResponse' },
)

export type DescribeIdentityProviderConfigurationResponse = Static<
  typeof DescribeIdentityProviderConfigurationResponseSchema
>

export const DescribeWebsiteCertificateAuthorityResponseSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateSchema,
        Type.Any({ description: 'The root certificate of the certificate authority.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time that the certificate authority was added.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({ description: 'The certificate name to display.' }),
      ]),
    ),
  },
  { ref: 'DescribeWebsiteCertificateAuthorityResponse' },
)

export type DescribeWebsiteCertificateAuthorityResponse = Static<
  typeof DescribeWebsiteCertificateAuthorityResponseSchema
>

export const DisassociateDomainResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateDomainResponse' },
)

export type DisassociateDomainResponse = Static<typeof DisassociateDomainResponseSchema>

export const DisassociateWebsiteAuthorizationProviderResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateWebsiteAuthorizationProviderResponse' },
)

export type DisassociateWebsiteAuthorizationProviderResponse = Static<
  typeof DisassociateWebsiteAuthorizationProviderResponseSchema
>

export const DisassociateWebsiteCertificateAuthorityResponseSchema = Type.Object(
  {},
  { ref: 'DisassociateWebsiteCertificateAuthorityResponse' },
)

export type DisassociateWebsiteCertificateAuthorityResponse = Static<
  typeof DisassociateWebsiteCertificateAuthorityResponseSchema
>

export const DeviceSummarySchema = Type.Object(
  {
    DeviceId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'The ID of the device.' })]),
    ),
    DeviceStatus: Type.Optional(
      Type.Intersect([DeviceStatusSchema, Type.Any({ description: 'The status of the device.' })]),
    ),
  },
  { ref: 'DeviceSummary', description: 'The summary of devices.' },
)

export type DeviceSummary = Static<typeof DeviceSummarySchema>

export const DeviceSummaryListSchema = Type.Array(DeviceSummarySchema, { ref: 'DeviceSummaryList' })

export type DeviceSummaryList = Static<typeof DeviceSummaryListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '[\\w\\-]+',
  minLength: 1,
  maxLength: 4096,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListDevicesResponseSchema = Type.Object(
  {
    Devices: Type.Optional(
      Type.Intersect([
        DeviceSummaryListSchema,
        Type.Any({ description: 'Information about the devices.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListDevicesResponse' },
)

export type ListDevicesResponse = Static<typeof ListDevicesResponseSchema>

export const DomainSummarySchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain.' }),
    ]),
    DisplayName: Type.Optional(
      Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The name to display.' })]),
    ),
    CreatedTime: Type.Intersect([
      DateTimeSchema,
      Type.Any({ description: 'The time that the domain was created.' }),
    ]),
    DomainStatus: Type.Intersect([
      DomainStatusSchema,
      Type.Any({ description: 'The status of the domain.' }),
    ]),
  },
  { ref: 'DomainSummary', description: 'The summary of the domain.' },
)

export type DomainSummary = Static<typeof DomainSummarySchema>

export const DomainSummaryListSchema = Type.Array(DomainSummarySchema, { ref: 'DomainSummaryList' })

export type DomainSummaryList = Static<typeof DomainSummaryListSchema>

export const ListDomainsResponseSchema = Type.Object(
  {
    Domains: Type.Optional(
      Type.Intersect([
        DomainSummaryListSchema,
        Type.Any({ description: 'Information about the domains.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListDomainsResponse' },
)

export type ListDomainsResponse = Static<typeof ListDomainsResponseSchema>

export const FleetSummarySchema = Type.Object(
  {
    FleetArn: Type.Optional(
      Type.Intersect([
        FleetArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time when the fleet was created.' }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time when the fleet was last updated.' }),
      ]),
    ),
    FleetName: Type.Optional(
      Type.Intersect([FleetNameSchema, Type.Any({ description: 'The name of the fleet.' })]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({ description: 'The name of the fleet to display.' }),
      ]),
    ),
    CompanyCode: Type.Optional(
      Type.Intersect([
        CompanyCodeSchema,
        Type.Any({
          description: 'The identifier used by users to sign into the Amazon WorkLink app.',
        }),
      ]),
    ),
    FleetStatus: Type.Optional(
      Type.Intersect([FleetStatusSchema, Type.Any({ description: 'The status of the fleet.' })]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags attached to the resource. A tag is a key-value pair.' }),
      ]),
    ),
  },
  { ref: 'FleetSummary', description: 'The summary of the fleet.' },
)

export type FleetSummary = Static<typeof FleetSummarySchema>

export const FleetSummaryListSchema = Type.Array(FleetSummarySchema, { ref: 'FleetSummaryList' })

export type FleetSummaryList = Static<typeof FleetSummaryListSchema>

export const ListFleetsResponseSchema = Type.Object(
  {
    FleetSummaryList: Type.Optional(
      Type.Intersect([
        FleetSummaryListSchema,
        Type.Any({ description: 'The summary list of the fleets.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListFleetsResponse' },
)

export type ListFleetsResponse = Static<typeof ListFleetsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'The tags attached to the resource. A tag is a key-value pair.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AuthorizationProviderTypeSchema = Type.Literal('SAML', {
  ref: 'AuthorizationProviderType',
})

export type AuthorizationProviderType = Static<typeof AuthorizationProviderTypeSchema>

export const WebsiteAuthorizationProviderSummarySchema = Type.Object(
  {
    AuthorizationProviderId: Type.Optional(
      Type.Intersect([
        IdSchema,
        Type.Any({ description: 'A unique identifier for the authorization provider.' }),
      ]),
    ),
    AuthorizationProviderType: Type.Intersect([
      AuthorizationProviderTypeSchema,
      Type.Any({ description: 'The authorization provider type.' }),
    ]),
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description:
            'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([DateTimeSchema, Type.Any({ description: 'The time of creation.' })]),
    ),
  },
  {
    ref: 'WebsiteAuthorizationProviderSummary',
    description: 'The summary of the website authorization provider.',
  },
)

export type WebsiteAuthorizationProviderSummary = Static<
  typeof WebsiteAuthorizationProviderSummarySchema
>

export const WebsiteAuthorizationProvidersSummaryListSchema = Type.Array(
  WebsiteAuthorizationProviderSummarySchema,
  { ref: 'WebsiteAuthorizationProvidersSummaryList' },
)

export type WebsiteAuthorizationProvidersSummaryList = Static<
  typeof WebsiteAuthorizationProvidersSummaryListSchema
>

export const ListWebsiteAuthorizationProvidersResponseSchema = Type.Object(
  {
    WebsiteAuthorizationProviders: Type.Optional(
      Type.Intersect([
        WebsiteAuthorizationProvidersSummaryListSchema,
        Type.Any({ description: 'The website authorization providers.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
  },
  { ref: 'ListWebsiteAuthorizationProvidersResponse' },
)

export type ListWebsiteAuthorizationProvidersResponse = Static<
  typeof ListWebsiteAuthorizationProvidersResponseSchema
>

export const WebsiteCaSummarySchema = Type.Object(
  {
    WebsiteCaId: Type.Optional(
      Type.Intersect([IdSchema, Type.Any({ description: 'A unique identifier for the CA.' })]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({ description: 'The time when the CA was added.' }),
      ]),
    ),
    DisplayName: Type.Optional(
      Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The name to display.' })]),
    ),
  },
  { ref: 'WebsiteCaSummary', description: 'The summary of the certificate authority (CA).' },
)

export type WebsiteCaSummary = Static<typeof WebsiteCaSummarySchema>

export const WebsiteCaSummaryListSchema = Type.Array(WebsiteCaSummarySchema, {
  ref: 'WebsiteCaSummaryList',
})

export type WebsiteCaSummaryList = Static<typeof WebsiteCaSummaryListSchema>

export const ListWebsiteCertificateAuthoritiesResponseSchema = Type.Object(
  {
    WebsiteCertificateAuthorities: Type.Optional(
      Type.Intersect([
        WebsiteCaSummaryListSchema,
        Type.Any({ description: 'Information about the certificates.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        }),
      ]),
    ),
  },
  { ref: 'ListWebsiteCertificateAuthoritiesResponse' },
)

export type ListWebsiteCertificateAuthoritiesResponse = Static<
  typeof ListWebsiteCertificateAuthoritiesResponseSchema
>

export const RestoreDomainAccessResponseSchema = Type.Object(
  {},
  { ref: 'RestoreDomainAccessResponse' },
)

export type RestoreDomainAccessResponse = Static<typeof RestoreDomainAccessResponseSchema>

export const RevokeDomainAccessResponseSchema = Type.Object(
  {},
  { ref: 'RevokeDomainAccessResponse' },
)

export type RevokeDomainAccessResponse = Static<typeof RevokeDomainAccessResponseSchema>

export const SignOutUserResponseSchema = Type.Object({}, { ref: 'SignOutUserResponse' })

export type SignOutUserResponse = Static<typeof SignOutUserResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateAuditStreamConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateAuditStreamConfigurationResponse' },
)

export type UpdateAuditStreamConfigurationResponse = Static<
  typeof UpdateAuditStreamConfigurationResponseSchema
>

export const UpdateCompanyNetworkConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateCompanyNetworkConfigurationResponse' },
)

export type UpdateCompanyNetworkConfigurationResponse = Static<
  typeof UpdateCompanyNetworkConfigurationResponseSchema
>

export const UpdateDevicePolicyConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateDevicePolicyConfigurationResponse' },
)

export type UpdateDevicePolicyConfigurationResponse = Static<
  typeof UpdateDevicePolicyConfigurationResponseSchema
>

export const UpdateDomainMetadataResponseSchema = Type.Object(
  {},
  { ref: 'UpdateDomainMetadataResponse' },
)

export type UpdateDomainMetadataResponse = Static<typeof UpdateDomainMetadataResponseSchema>

export const UpdateFleetMetadataResponseSchema = Type.Object(
  {},
  { ref: 'UpdateFleetMetadataResponse' },
)

export type UpdateFleetMetadataResponse = Static<typeof UpdateFleetMetadataResponseSchema>

export const UpdateIdentityProviderConfigurationResponseSchema = Type.Object(
  {},
  { ref: 'UpdateIdentityProviderConfigurationResponse' },
)

export type UpdateIdentityProviderConfigurationResponse = Static<
  typeof UpdateIdentityProviderConfigurationResponseSchema
>

export const AssociateDomainRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([
      FleetArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The fully qualified domain name (FQDN).' }),
    ]),
    DisplayName: Type.Optional(
      Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The name to display.' })]),
    ),
    AcmCertificateArn: Type.Intersect([
      AcmCertificateArnSchema,
      Type.Any({
        description:
          'The ARN of an issued ACM certificate that is valid for the domain being associated.',
      }),
    ]),
  },
  { ref: 'AssociateDomainRequest' },
)

export type AssociateDomainRequest = Static<typeof AssociateDomainRequestSchema>

export const AssociateWebsiteAuthorizationProviderRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    AuthorizationProviderType: Type.Intersect([
      AuthorizationProviderTypeSchema,
      Type.Any({ description: 'The authorization provider type.' }),
    ]),
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description:
            'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateWebsiteAuthorizationProviderRequest' },
)

export type AssociateWebsiteAuthorizationProviderRequest = Static<
  typeof AssociateWebsiteAuthorizationProviderRequestSchema
>

export const AssociateWebsiteCertificateAuthorityRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    Certificate: Type.Intersect([
      CertificateSchema,
      Type.Any({ description: 'The root certificate of the CA.' }),
    ]),
    DisplayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({ description: 'The certificate name to display.' }),
      ]),
    ),
  },
  { ref: 'AssociateWebsiteCertificateAuthorityRequest' },
)

export type AssociateWebsiteCertificateAuthorityRequest = Static<
  typeof AssociateWebsiteCertificateAuthorityRequestSchema
>

export const CertificateChainSchema = Type.String({
  ref: 'CertificateChain',
  pattern:
    '(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 32768,
})

export type CertificateChain = Static<typeof CertificateChainSchema>

export const CreateFleetRequestSchema = Type.Object(
  {
    FleetName: Type.Intersect([
      FleetNameSchema,
      Type.Any({ description: 'A unique name for the fleet.' }),
    ]),
    DisplayName: Type.Optional(
      Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The fleet name to display.' })]),
    ),
    OptimizeForEndUserLocation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: ' The tags to add to the resource. A tag is a key-value pair.' }),
      ]),
    ),
  },
  { ref: 'CreateFleetRequest' },
)

export type CreateFleetRequest = Static<typeof CreateFleetRequestSchema>

export const DeleteFleetRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  },
  { ref: 'DeleteFleetRequest' },
)

export type DeleteFleetRequest = Static<typeof DeleteFleetRequestSchema>

export const DescribeAuditStreamConfigurationRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  },
  { ref: 'DescribeAuditStreamConfigurationRequest' },
)

export type DescribeAuditStreamConfigurationRequest = Static<
  typeof DescribeAuditStreamConfigurationRequestSchema
>

export const DescribeCompanyNetworkConfigurationRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  },
  { ref: 'DescribeCompanyNetworkConfigurationRequest' },
)

export type DescribeCompanyNetworkConfigurationRequest = Static<
  typeof DescribeCompanyNetworkConfigurationRequestSchema
>

export const DescribeDevicePolicyConfigurationRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  },
  { ref: 'DescribeDevicePolicyConfigurationRequest' },
)

export type DescribeDevicePolicyConfigurationRequest = Static<
  typeof DescribeDevicePolicyConfigurationRequestSchema
>

export const DescribeDeviceRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    DeviceId: Type.Intersect([
      IdSchema,
      Type.Any({ description: "A unique identifier for a registered user's device." }),
    ]),
  },
  { ref: 'DescribeDeviceRequest' },
)

export type DescribeDeviceRequest = Static<typeof DescribeDeviceRequestSchema>

export const DescribeDomainRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain.' }),
    ]),
  },
  { ref: 'DescribeDomainRequest' },
)

export type DescribeDomainRequest = Static<typeof DescribeDomainRequestSchema>

export const DescribeFleetMetadataRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([
      FleetArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ]),
  },
  { ref: 'DescribeFleetMetadataRequest' },
)

export type DescribeFleetMetadataRequest = Static<typeof DescribeFleetMetadataRequestSchema>

export const DescribeIdentityProviderConfigurationRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  },
  { ref: 'DescribeIdentityProviderConfigurationRequest' },
)

export type DescribeIdentityProviderConfigurationRequest = Static<
  typeof DescribeIdentityProviderConfigurationRequestSchema
>

export const DescribeWebsiteCertificateAuthorityRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    WebsiteCaId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'A unique identifier for the certificate authority.' }),
    ]),
  },
  { ref: 'DescribeWebsiteCertificateAuthorityRequest' },
)

export type DescribeWebsiteCertificateAuthorityRequest = Static<
  typeof DescribeWebsiteCertificateAuthorityRequestSchema
>

export const DisassociateDomainRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain.' }),
    ]),
  },
  { ref: 'DisassociateDomainRequest' },
)

export type DisassociateDomainRequest = Static<typeof DisassociateDomainRequestSchema>

export const DisassociateWebsiteAuthorizationProviderRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    AuthorizationProviderId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'A unique identifier for the authorization provider.' }),
    ]),
  },
  { ref: 'DisassociateWebsiteAuthorizationProviderRequest' },
)

export type DisassociateWebsiteAuthorizationProviderRequest = Static<
  typeof DisassociateWebsiteAuthorizationProviderRequestSchema
>

export const DisassociateWebsiteCertificateAuthorityRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    WebsiteCaId: Type.Intersect([
      IdSchema,
      Type.Any({ description: 'A unique identifier for the CA.' }),
    ]),
  },
  { ref: 'DisassociateWebsiteCertificateAuthorityRequest' },
)

export type DisassociateWebsiteCertificateAuthorityRequest = Static<
  typeof DisassociateWebsiteCertificateAuthorityRequestSchema
>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListDevicesRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to be included in the next page.' }),
      ]),
    ),
  },
  { ref: 'ListDevicesRequest' },
)

export type ListDevicesRequest = Static<typeof ListDevicesRequestSchema>

export const ListDomainsRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to be included in the next page.' }),
      ]),
    ),
  },
  { ref: 'ListDomainsRequest' },
)

export type ListDomainsRequest = Static<typeof ListDomainsRequestSchema>

export const ListFleetsRequestSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to be included in the next page.' }),
      ]),
    ),
  },
  { ref: 'ListFleetsRequest' },
)

export type ListFleetsRequest = Static<typeof ListFleetsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListWebsiteAuthorizationProvidersRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to be included in the next page.' }),
      ]),
    ),
  },
  { ref: 'ListWebsiteAuthorizationProvidersRequest' },
)

export type ListWebsiteAuthorizationProvidersRequest = Static<
  typeof ListWebsiteAuthorizationProvidersRequestSchema
>

export const ListWebsiteCertificateAuthoritiesRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of results to be included in the next page.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        }),
      ]),
    ),
  },
  { ref: 'ListWebsiteCertificateAuthoritiesRequest' },
)

export type ListWebsiteCertificateAuthoritiesRequest = Static<
  typeof ListWebsiteCertificateAuthoritiesRequestSchema
>

export const RestoreDomainAccessRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain.' }),
    ]),
  },
  { ref: 'RestoreDomainAccessRequest' },
)

export type RestoreDomainAccessRequest = Static<typeof RestoreDomainAccessRequestSchema>

export const RevokeDomainAccessRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain.' }),
    ]),
  },
  { ref: 'RevokeDomainAccessRequest' },
)

export type RevokeDomainAccessRequest = Static<typeof RevokeDomainAccessRequestSchema>

export const SignOutUserRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    Username: Type.Intersect([UsernameSchema, Type.Any({ description: 'The name of the user.' })]),
  },
  { ref: 'SignOutUserRequest' },
)

export type SignOutUserRequest = Static<typeof SignOutUserRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'The tags to add to the resource. A tag is a key-value pair.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAuditStreamConfigurationRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    AuditStreamArn: Type.Optional(
      Type.Intersect([
        AuditStreamArnSchema,
        Type.Any({
          description: 'The ARN of the Amazon Kinesis data stream that receives the audit events.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAuditStreamConfigurationRequest' },
)

export type UpdateAuditStreamConfigurationRequest = Static<
  typeof UpdateAuditStreamConfigurationRequestSchema
>

export const UpdateCompanyNetworkConfigurationRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    VpcId: Type.Intersect([
      VpcIdSchema,
      Type.Any({ description: 'The VPC with connectivity to associated websites.' }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdsSchema,
      Type.Any({
        description:
          'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
      }),
    ]),
    SecurityGroupIds: Type.Intersect([
      SecurityGroupIdsSchema,
      Type.Any({
        description: 'The security groups associated with access to the provided subnets.',
      }),
    ]),
  },
  { ref: 'UpdateCompanyNetworkConfigurationRequest' },
)

export type UpdateCompanyNetworkConfigurationRequest = Static<
  typeof UpdateCompanyNetworkConfigurationRequestSchema
>

export const UpdateDevicePolicyConfigurationRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    DeviceCaCertificate: Type.Optional(
      Type.Intersect([
        CertificateChainSchema,
        Type.Any({
          description:
            'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDevicePolicyConfigurationRequest' },
)

export type UpdateDevicePolicyConfigurationRequest = Static<
  typeof UpdateDevicePolicyConfigurationRequestSchema
>

export const UpdateDomainMetadataRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain.' }),
    ]),
    DisplayName: Type.Optional(
      Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The name to display.' })]),
    ),
  },
  { ref: 'UpdateDomainMetadataRequest' },
)

export type UpdateDomainMetadataRequest = Static<typeof UpdateDomainMetadataRequestSchema>

export const UpdateFleetMetadataRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    DisplayName: Type.Optional(
      Type.Intersect([
        DisplayNameSchema,
        Type.Any({
          description:
            'The fleet name to display. The existing DisplayName is unset if null is passed.',
        }),
      ]),
    ),
    OptimizeForEndUserLocation: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFleetMetadataRequest' },
)

export type UpdateFleetMetadataRequest = Static<typeof UpdateFleetMetadataRequestSchema>

export const UpdateIdentityProviderConfigurationRequestSchema = Type.Object(
  {
    FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
    IdentityProviderType: Type.Intersect([
      IdentityProviderTypeSchema,
      Type.Any({ description: 'The type of identity provider.' }),
    ]),
    IdentityProviderSamlMetadata: Type.Optional(
      Type.Intersect([
        SamlMetadataSchema,
        Type.Any({
          description:
            'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateIdentityProviderConfigurationRequest' },
)

export type UpdateIdentityProviderConfigurationRequest = Static<
  typeof UpdateIdentityProviderConfigurationRequestSchema
>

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
