import { t } from 'elysia'

export const AssociateDomainResponseSchema = t.Object({})

export const UnauthorizedExceptionSchema = t.Unknown()

export const InternalServerErrorExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const TooManyRequestsExceptionSchema = t.Unknown()

export const IdSchema = t.String({ minLength: 1, maxLength: 256 })

export const AssociateWebsiteAuthorizationProviderResponseSchema = t.Object({
  AuthorizationProviderId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
})

export const AssociateWebsiteCertificateAuthorityResponseSchema = t.Object({
  WebsiteCaId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
})

export const FleetArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const CreateFleetResponseSchema = t.Object({
  FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
})

export const TagValueSchema = t.String({ maxLength: 256 })

export const DeleteFleetResponseSchema = t.Object({})

export const AuditStreamArnSchema = t.String({
  pattern: '^arn:aws:kinesis:.+:[0-9]{12}:stream/AmazonWorkLink-.*$',
})

export const DescribeAuditStreamConfigurationResponseSchema = t.Object({
  AuditStreamArn: t.Optional(t.Intersect([AuditStreamArnSchema, t.Unknown()])),
})

export const VpcIdSchema = t.String({ pattern: '^vpc-([0-9a-f]{8}|[0-9a-f]{17})$' })

export const SubnetIdSchema = t.String({ pattern: '^subnet-([0-9a-f]{8}|[0-9a-f]{17})$' })

export const SubnetIdsSchema = t.Array(SubnetIdSchema)

export const SecurityGroupIdSchema = t.String({ pattern: '^sg-([0-9a-f]{8}|[0-9a-f]{17})$' })

export const SecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema, { maxItems: 5 })

export const DescribeCompanyNetworkConfigurationResponseSchema = t.Object({
  VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
  SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
  SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
})

export const DeviceStatusSchema = t.UnionEnum(['ACTIVE', 'SIGNED_OUT'], { default: undefined })

export const DeviceModelSchema = t.String({ minLength: 1, maxLength: 256 })

export const DeviceManufacturerSchema = t.String({ minLength: 1, maxLength: 256 })

export const DeviceOperatingSystemNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const DeviceOperatingSystemVersionSchema = t.String({ minLength: 1, maxLength: 256 })

export const DevicePatchLevelSchema = t.String({ minLength: 1, maxLength: 256 })

export const DateTimeSchema = t.Date()

export const UsernameSchema = t.String({ minLength: 1, maxLength: 256 })

export const DescribeDeviceResponseSchema = t.Object({
  Status: t.Optional(t.Intersect([DeviceStatusSchema, t.Unknown()])),
  Model: t.Optional(t.Intersect([DeviceModelSchema, t.Unknown()])),
  Manufacturer: t.Optional(t.Intersect([DeviceManufacturerSchema, t.Unknown()])),
  OperatingSystem: t.Optional(t.Intersect([DeviceOperatingSystemNameSchema, t.Unknown()])),
  OperatingSystemVersion: t.Optional(
    t.Intersect([DeviceOperatingSystemVersionSchema, t.Unknown()]),
  ),
  PatchLevel: t.Optional(t.Intersect([DevicePatchLevelSchema, t.Unknown()])),
  FirstAccessedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  LastAccessedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  Username: t.Optional(t.Intersect([UsernameSchema, t.Unknown()])),
})

export const CertificateSchema = t.String({
  pattern:
    '-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 8192,
})

export const DescribeDevicePolicyConfigurationResponseSchema = t.Object({
  DeviceCaCertificate: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])),
})

export const DomainNameSchema = t.String({
  pattern: '^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\\.)+[a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 253,
})

export const DisplayNameSchema = t.String({ maxLength: 100 })

export const DomainStatusSchema = t.UnionEnum(
  [
    'PENDING_VALIDATION',
    'ASSOCIATING',
    'ACTIVE',
    'INACTIVE',
    'DISASSOCIATING',
    'DISASSOCIATED',
    'FAILED_TO_ASSOCIATE',
    'FAILED_TO_DISASSOCIATE',
  ],
  { default: undefined },
)

export const AcmCertificateArnSchema = t.String({
  pattern: 'arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=/,.@-]+)*',
})

export const DescribeDomainResponseSchema = t.Object({
  DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
  DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
  CreatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  DomainStatus: t.Optional(t.Intersect([DomainStatusSchema, t.Unknown()])),
  AcmCertificateArn: t.Optional(t.Intersect([AcmCertificateArnSchema, t.Unknown()])),
})

export const FleetNameSchema = t.String({
  pattern: '^[a-z0-9](?:[a-z0-9\\-]{0,46}[a-z0-9])?$',
  minLength: 1,
  maxLength: 48,
})

export const BooleanSchema = t.Boolean()

export const CompanyCodeSchema = t.String({ minLength: 1, maxLength: 32 })

export const FleetStatusSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'DELETING', 'DELETED', 'FAILED_TO_CREATE', 'FAILED_TO_DELETE'],
  { default: undefined },
)

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const DescribeFleetMetadataResponseSchema = t.Object({
  CreatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  LastUpdatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  FleetName: t.Optional(t.Intersect([FleetNameSchema, t.Unknown()])),
  DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
  OptimizeForEndUserLocation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  CompanyCode: t.Optional(t.Intersect([CompanyCodeSchema, t.Unknown()])),
  FleetStatus: t.Optional(t.Intersect([FleetStatusSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const IdentityProviderTypeSchema = t.Literal('SAML')

export const SamlMetadataSchema = t.String({ minLength: 1, maxLength: 204800 })

export const DescribeIdentityProviderConfigurationResponseSchema = t.Object({
  IdentityProviderType: t.Optional(t.Intersect([IdentityProviderTypeSchema, t.Unknown()])),
  ServiceProviderSamlMetadata: t.Optional(t.Intersect([SamlMetadataSchema, t.Unknown()])),
  IdentityProviderSamlMetadata: t.Optional(t.Intersect([SamlMetadataSchema, t.Unknown()])),
})

export const DescribeWebsiteCertificateAuthorityResponseSchema = t.Object({
  Certificate: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])),
  CreatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
})

export const DisassociateDomainResponseSchema = t.Object({})

export const DisassociateWebsiteAuthorizationProviderResponseSchema = t.Object({})

export const DisassociateWebsiteCertificateAuthorityResponseSchema = t.Object({})

export const DeviceSummarySchema = t.Object(
  {
    DeviceId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    DeviceStatus: t.Optional(t.Intersect([DeviceStatusSchema, t.Unknown()])),
  },
  { description: 'The summary of devices.' },
)

export const DeviceSummaryListSchema = t.Array(DeviceSummarySchema)

export const NextTokenSchema = t.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 4096 })

export const ListDevicesResponseSchema = t.Object({
  Devices: t.Optional(t.Intersect([DeviceSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DomainSummarySchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    CreatedTime: t.Intersect([DateTimeSchema, t.Unknown()]),
    DomainStatus: t.Intersect([DomainStatusSchema, t.Unknown()]),
  },
  { description: 'The summary of the domain.' },
)

export const DomainSummaryListSchema = t.Array(DomainSummarySchema)

export const ListDomainsResponseSchema = t.Object({
  Domains: t.Optional(t.Intersect([DomainSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FleetSummarySchema = t.Object(
  {
    FleetArn: t.Optional(t.Intersect([FleetArnSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    FleetName: t.Optional(t.Intersect([FleetNameSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    CompanyCode: t.Optional(t.Intersect([CompanyCodeSchema, t.Unknown()])),
    FleetStatus: t.Optional(t.Intersect([FleetStatusSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'The summary of the fleet.' },
)

export const FleetSummaryListSchema = t.Array(FleetSummarySchema)

export const ListFleetsResponseSchema = t.Object({
  FleetSummaryList: t.Optional(t.Intersect([FleetSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const AuthorizationProviderTypeSchema = t.Literal('SAML')

export const WebsiteAuthorizationProviderSummarySchema = t.Object(
  {
    AuthorizationProviderId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    AuthorizationProviderType: t.Intersect([AuthorizationProviderTypeSchema, t.Unknown()]),
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
  },
  { description: 'The summary of the website authorization provider.' },
)

export const WebsiteAuthorizationProvidersSummaryListSchema = t.Array(
  WebsiteAuthorizationProviderSummarySchema,
)

export const ListWebsiteAuthorizationProvidersResponseSchema = t.Object({
  WebsiteAuthorizationProviders: t.Optional(
    t.Intersect([WebsiteAuthorizationProvidersSummaryListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const WebsiteCaSummarySchema = t.Object(
  {
    WebsiteCaId: t.Optional(t.Intersect([IdSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
  },
  { description: 'The summary of the certificate authority (CA).' },
)

export const WebsiteCaSummaryListSchema = t.Array(WebsiteCaSummarySchema)

export const ListWebsiteCertificateAuthoritiesResponseSchema = t.Object({
  WebsiteCertificateAuthorities: t.Optional(t.Intersect([WebsiteCaSummaryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RestoreDomainAccessResponseSchema = t.Object({})

export const RevokeDomainAccessResponseSchema = t.Object({})

export const SignOutUserResponseSchema = t.Object({})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export const UpdateAuditStreamConfigurationResponseSchema = t.Object({})

export const UpdateCompanyNetworkConfigurationResponseSchema = t.Object({})

export const UpdateDevicePolicyConfigurationResponseSchema = t.Object({})

export const UpdateDomainMetadataResponseSchema = t.Object({})

export const UpdateFleetMetadataResponseSchema = t.Object({})

export const UpdateIdentityProviderConfigurationResponseSchema = t.Object({})

export const AssociateDomainRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    AcmCertificateArn: t.Intersect([AcmCertificateArnSchema, t.Unknown()]),
  },
  { title: 'AssociateDomainRequest' },
)

export const AssociateWebsiteAuthorizationProviderRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    AuthorizationProviderType: t.Intersect([AuthorizationProviderTypeSchema, t.Unknown()]),
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
  },
  { title: 'AssociateWebsiteAuthorizationProviderRequest' },
)

export const AssociateWebsiteCertificateAuthorityRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    Certificate: t.Intersect([CertificateSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
  },
  { title: 'AssociateWebsiteCertificateAuthorityRequest' },
)

export const CertificateChainSchema = t.String({
  pattern:
    '(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 32768,
})

export const CreateFleetRequestSchema = t.Object(
  {
    FleetName: t.Intersect([FleetNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    OptimizeForEndUserLocation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateFleetRequest' },
)

export const DeleteFleetRequestSchema = t.Object(
  { FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]) },
  { title: 'DeleteFleetRequest' },
)

export const DescribeAuditStreamConfigurationRequestSchema = t.Object(
  { FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]) },
  { title: 'DescribeAuditStreamConfigurationRequest' },
)

export const DescribeCompanyNetworkConfigurationRequestSchema = t.Object(
  { FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]) },
  { title: 'DescribeCompanyNetworkConfigurationRequest' },
)

export const DescribeDevicePolicyConfigurationRequestSchema = t.Object(
  { FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]) },
  { title: 'DescribeDevicePolicyConfigurationRequest' },
)

export const DescribeDeviceRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    DeviceId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DescribeDeviceRequest' },
)

export const DescribeDomainRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
  },
  { title: 'DescribeDomainRequest' },
)

export const DescribeFleetMetadataRequestSchema = t.Object(
  { FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]) },
  { title: 'DescribeFleetMetadataRequest' },
)

export const DescribeIdentityProviderConfigurationRequestSchema = t.Object(
  { FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]) },
  { title: 'DescribeIdentityProviderConfigurationRequest' },
)

export const DescribeWebsiteCertificateAuthorityRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    WebsiteCaId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DescribeWebsiteCertificateAuthorityRequest' },
)

export const DisassociateDomainRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
  },
  { title: 'DisassociateDomainRequest' },
)

export const DisassociateWebsiteAuthorizationProviderRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    AuthorizationProviderId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DisassociateWebsiteAuthorizationProviderRequest' },
)

export const DisassociateWebsiteCertificateAuthorityRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    WebsiteCaId: t.Intersect([IdSchema, t.Unknown()]),
  },
  { title: 'DisassociateWebsiteCertificateAuthorityRequest' },
)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const ListDevicesRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDevicesRequest' },
)

export const ListDomainsRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListDomainsRequest' },
)

export const ListFleetsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListFleetsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListWebsiteAuthorizationProvidersRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'ListWebsiteAuthorizationProvidersRequest' },
)

export const ListWebsiteCertificateAuthoritiesRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListWebsiteCertificateAuthoritiesRequest' },
)

export const RestoreDomainAccessRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
  },
  { title: 'RestoreDomainAccessRequest' },
)

export const RevokeDomainAccessRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
  },
  { title: 'RevokeDomainAccessRequest' },
)

export const SignOutUserRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    Username: t.Intersect([UsernameSchema, t.Unknown()]),
  },
  { title: 'SignOutUserRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateAuditStreamConfigurationRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    AuditStreamArn: t.Optional(t.Intersect([AuditStreamArnSchema, t.Unknown()])),
  },
  { title: 'UpdateAuditStreamConfigurationRequest' },
)

export const UpdateCompanyNetworkConfigurationRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdsSchema, t.Unknown()]),
    SecurityGroupIds: t.Intersect([SecurityGroupIdsSchema, t.Unknown()]),
  },
  { title: 'UpdateCompanyNetworkConfigurationRequest' },
)

export const UpdateDevicePolicyConfigurationRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    DeviceCaCertificate: t.Optional(t.Intersect([CertificateChainSchema, t.Unknown()])),
  },
  { title: 'UpdateDevicePolicyConfigurationRequest' },
)

export const UpdateDomainMetadataRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
  },
  { title: 'UpdateDomainMetadataRequest' },
)

export const UpdateFleetMetadataRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    DisplayName: t.Optional(t.Intersect([DisplayNameSchema, t.Unknown()])),
    OptimizeForEndUserLocation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateFleetMetadataRequest' },
)

export const UpdateIdentityProviderConfigurationRequestSchema = t.Object(
  {
    FleetArn: t.Intersect([FleetArnSchema, t.Unknown()]),
    IdentityProviderType: t.Intersect([IdentityProviderTypeSchema, t.Unknown()]),
    IdentityProviderSamlMetadata: t.Optional(t.Intersect([SamlMetadataSchema, t.Unknown()])),
  },
  { title: 'UpdateIdentityProviderConfigurationRequest' },
)
