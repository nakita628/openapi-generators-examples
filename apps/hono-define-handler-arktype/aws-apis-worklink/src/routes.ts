import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssociateDomainResponseSchema = type({})

export type AssociateDomainResponse = typeof AssociateDomainResponseSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedException = typeof UnauthorizedExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorException = typeof InternalServerErrorExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsException = typeof TooManyRequestsExceptionSchema.infer

export const IdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Id = typeof IdSchema.infer

export const AssociateWebsiteAuthorizationProviderResponseSchema = type({
  'AuthorizationProviderId?': type(IdSchema).and(
    type('unknown').describe('A unique identifier for the authorization provider.'),
  ),
})

export type AssociateWebsiteAuthorizationProviderResponse =
  typeof AssociateWebsiteAuthorizationProviderResponseSchema.infer

export const AssociateWebsiteCertificateAuthorityResponseSchema = type({
  'WebsiteCaId?': type(IdSchema).and(type('unknown').describe('A unique identifier for the CA.')),
})

export type AssociateWebsiteCertificateAuthorityResponse =
  typeof AssociateWebsiteCertificateAuthorityResponseSchema.infer

export const FleetArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type FleetArn = typeof FleetArnSchema.infer

export const CreateFleetResponseSchema = type({
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
})

export type CreateFleetResponse = typeof CreateFleetResponseSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const DeleteFleetResponseSchema = type({})

export type DeleteFleetResponse = typeof DeleteFleetResponseSchema.infer

export const AuditStreamArnSchema = type('string').and(
  /^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/,
)

export type AuditStreamArn = typeof AuditStreamArnSchema.infer

export const DescribeAuditStreamConfigurationResponseSchema = type({
  'AuditStreamArn?': type(AuditStreamArnSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Kinesis data stream that will receive the audit events.',
    ),
  ),
})

export type DescribeAuditStreamConfigurationResponse =
  typeof DescribeAuditStreamConfigurationResponseSchema.infer

export const VpcIdSchema = type('string').and(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type VpcId = typeof VpcIdSchema.infer

export const SubnetIdSchema = type('string').and(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetIdsSchema = type(SubnetIdSchema).array()

export type SubnetIds = typeof SubnetIdsSchema.infer

export const SecurityGroupIdSchema = type('string').and(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupIdsSchema = type(type(SecurityGroupIdSchema).array()).and(
  type('unknown[] <= 5'),
)

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const DescribeCompanyNetworkConfigurationResponseSchema = type({
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe('The VPC with connectivity to associated websites.'),
  ),
  'SubnetIds?': type(SubnetIdsSchema).and(
    type('unknown').describe(
      'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
    ),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe('The security groups associated with access to the provided subnets.'),
  ),
})

export type DescribeCompanyNetworkConfigurationResponse =
  typeof DescribeCompanyNetworkConfigurationResponseSchema.infer

export const DeviceStatusSchema = type("'ACTIVE' | 'SIGNED_OUT'")

export type DeviceStatus = typeof DeviceStatusSchema.infer

export const DeviceModelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceModel = typeof DeviceModelSchema.infer

export const DeviceManufacturerSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceManufacturer = typeof DeviceManufacturerSchema.infer

export const DeviceOperatingSystemNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceOperatingSystemName = typeof DeviceOperatingSystemNameSchema.infer

export const DeviceOperatingSystemVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceOperatingSystemVersion = typeof DeviceOperatingSystemVersionSchema.infer

export const DevicePatchLevelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DevicePatchLevel = typeof DevicePatchLevelSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTime = typeof DateTimeSchema.infer

export const UsernameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Username = typeof UsernameSchema.infer

export const DescribeDeviceResponseSchema = type({
  'Status?': type(DeviceStatusSchema).and(
    type('unknown').describe('The current state of the device.'),
  ),
  'Model?': type(DeviceModelSchema).and(type('unknown').describe('The model of the device.')),
  'Manufacturer?': type(DeviceManufacturerSchema).and(
    type('unknown').describe('The manufacturer of the device.'),
  ),
  'OperatingSystem?': type(DeviceOperatingSystemNameSchema).and(
    type('unknown').describe('The operating system of the device.'),
  ),
  'OperatingSystemVersion?': type(DeviceOperatingSystemVersionSchema).and(
    type('unknown').describe('The operating system version of the device.'),
  ),
  'PatchLevel?': type(DevicePatchLevelSchema).and(
    type('unknown').describe('The operating system patch level of the device.'),
  ),
  'FirstAccessedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date that the device first signed in to Amazon WorkLink.'),
  ),
  'LastAccessedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The date that the device last accessed Amazon WorkLink.'),
  ),
  'Username?': type(UsernameSchema).and(
    type('unknown').describe('The user name associated with the device.'),
  ),
})

export type DescribeDeviceResponse = typeof DescribeDeviceResponseSchema.infer

export const CertificateSchema = type('string')
  .and(
    /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type Certificate = typeof CertificateSchema.infer

export const DescribeDevicePolicyConfigurationResponseSchema = type({
  'DeviceCaCertificate?': type(CertificateSchema).and(
    type('unknown').describe(
      'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
    ),
  ),
})

export type DescribeDevicePolicyConfigurationResponse =
  typeof DescribeDevicePolicyConfigurationResponseSchema.infer

export const DomainNameSchema = type('string')
  .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type DomainName = typeof DomainNameSchema.infer

export const DisplayNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)

export type DisplayName = typeof DisplayNameSchema.infer

export const DomainStatusSchema = type(
  "'PENDING_VALIDATION' | 'ASSOCIATING' | 'ACTIVE' | 'INACTIVE' | 'DISASSOCIATING' | 'DISASSOCIATED' | 'FAILED_TO_ASSOCIATE' | 'FAILED_TO_DISASSOCIATE'",
)

export type DomainStatus = typeof DomainStatusSchema.infer

export const AcmCertificateArnSchema = type('string').and(
  /arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/,
)

export type AcmCertificateArn = typeof AcmCertificateArnSchema.infer

export const DescribeDomainResponseSchema = type({
  'DomainName?': type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
  'DisplayName?': type(DisplayNameSchema).and(type('unknown').describe('The name to display.')),
  'CreatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the domain was added.'),
  ),
  'DomainStatus?': type(DomainStatusSchema).and(
    type('unknown').describe('The current state for the domain.'),
  ),
  'AcmCertificateArn?': type(AcmCertificateArnSchema).and(
    type('unknown').describe(
      'The ARN of an issued ACM certificate that is valid for the domain being associated.',
    ),
  ),
})

export type DescribeDomainResponse = typeof DescribeDomainResponseSchema.infer

export const FleetNameSchema = type('string')
  .and(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))

export type FleetName = typeof FleetNameSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const CompanyCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type CompanyCode = typeof CompanyCodeSchema.infer

export const FleetStatusSchema = type(
  "'CREATING' | 'ACTIVE' | 'DELETING' | 'DELETED' | 'FAILED_TO_CREATE' | 'FAILED_TO_DELETE'",
)

export type FleetStatus = typeof FleetStatusSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

export const DescribeFleetMetadataResponseSchema = type({
  'CreatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the fleet was created.'),
  ),
  'LastUpdatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the fleet was last updated.'),
  ),
  'FleetName?': type(FleetNameSchema).and(type('unknown').describe('The name of the fleet.')),
  'DisplayName?': type(DisplayNameSchema).and(type('unknown').describe('The name to display.')),
  'OptimizeForEndUserLocation?': type(BooleanSchema).and(
    type('unknown').describe(
      'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
    ),
  ),
  'CompanyCode?': type(CompanyCodeSchema).and(
    type('unknown').describe('The identifier used by users to sign in to the Amazon WorkLink app.'),
  ),
  'FleetStatus?': type(FleetStatusSchema).and(
    type('unknown').describe('The current state of the fleet.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags attached to the resource. A tag is a key-value pair.'),
  ),
})

export type DescribeFleetMetadataResponse = typeof DescribeFleetMetadataResponseSchema.infer

export const IdentityProviderTypeSchema = type("'SAML'")

export type IdentityProviderType = typeof IdentityProviderTypeSchema.infer

export const SamlMetadataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'))

export type SamlMetadata = typeof SamlMetadataSchema.infer

export const DescribeIdentityProviderConfigurationResponseSchema = type({
  'IdentityProviderType?': type(IdentityProviderTypeSchema).and(
    type('unknown').describe('The type of identity provider.'),
  ),
  'ServiceProviderSamlMetadata?': type(SamlMetadataSchema).and(
    type('unknown').describe(
      'The SAML metadata document uploaded to the user’s identity provider.',
    ),
  ),
  'IdentityProviderSamlMetadata?': type(SamlMetadataSchema).and(
    type('unknown').describe(
      'The SAML metadata document provided by the user’s identity provider.',
    ),
  ),
})

export type DescribeIdentityProviderConfigurationResponse =
  typeof DescribeIdentityProviderConfigurationResponseSchema.infer

export const DescribeWebsiteCertificateAuthorityResponseSchema = type({
  'Certificate?': type(CertificateSchema).and(
    type('unknown').describe('The root certificate of the certificate authority.'),
  ),
  'CreatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time that the certificate authority was added.'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The certificate name to display.'),
  ),
})

export type DescribeWebsiteCertificateAuthorityResponse =
  typeof DescribeWebsiteCertificateAuthorityResponseSchema.infer

export const DisassociateDomainResponseSchema = type({})

export type DisassociateDomainResponse = typeof DisassociateDomainResponseSchema.infer

export const DisassociateWebsiteAuthorizationProviderResponseSchema = type({})

export type DisassociateWebsiteAuthorizationProviderResponse =
  typeof DisassociateWebsiteAuthorizationProviderResponseSchema.infer

export const DisassociateWebsiteCertificateAuthorityResponseSchema = type({})

export type DisassociateWebsiteCertificateAuthorityResponse =
  typeof DisassociateWebsiteCertificateAuthorityResponseSchema.infer

export const DeviceSummarySchema = type({
  'DeviceId?': type(IdSchema).and(type('unknown').describe('The ID of the device.')),
  'DeviceStatus?': type(DeviceStatusSchema).and(
    type('unknown').describe('The status of the device.'),
  ),
}).describe('The summary of devices.')

export type DeviceSummary = typeof DeviceSummarySchema.infer

export const DeviceSummaryListSchema = type(DeviceSummarySchema).array()

export type DeviceSummaryList = typeof DeviceSummaryListSchema.infer

export const NextTokenSchema = type('string')
  .and(/[\w\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListDevicesResponseSchema = type({
  'Devices?': type(DeviceSummaryListSchema).and(
    type('unknown').describe('Information about the devices.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListDevicesResponse = typeof ListDevicesResponseSchema.infer

export const DomainSummarySchema = type({
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
  'DisplayName?': type(DisplayNameSchema).and(type('unknown').describe('The name to display.')),
  CreatedTime: type(DateTimeSchema).and(
    type('unknown').describe('The time that the domain was created.'),
  ),
  DomainStatus: type(DomainStatusSchema).and(type('unknown').describe('The status of the domain.')),
}).describe('The summary of the domain.')

export type DomainSummary = typeof DomainSummarySchema.infer

export const DomainSummaryListSchema = type(DomainSummarySchema).array()

export type DomainSummaryList = typeof DomainSummaryListSchema.infer

export const ListDomainsResponseSchema = type({
  'Domains?': type(DomainSummaryListSchema).and(
    type('unknown').describe('Information about the domains.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListDomainsResponse = typeof ListDomainsResponseSchema.infer

export const FleetSummarySchema = type({
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  'CreatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time when the fleet was created.'),
  ),
  'LastUpdatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time when the fleet was last updated.'),
  ),
  'FleetName?': type(FleetNameSchema).and(type('unknown').describe('The name of the fleet.')),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The name of the fleet to display.'),
  ),
  'CompanyCode?': type(CompanyCodeSchema).and(
    type('unknown').describe('The identifier used by users to sign into the Amazon WorkLink app.'),
  ),
  'FleetStatus?': type(FleetStatusSchema).and(type('unknown').describe('The status of the fleet.')),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags attached to the resource. A tag is a key-value pair.'),
  ),
}).describe('The summary of the fleet.')

export type FleetSummary = typeof FleetSummarySchema.infer

export const FleetSummaryListSchema = type(FleetSummarySchema).array()

export type FleetSummaryList = typeof FleetSummaryListSchema.infer

export const ListFleetsResponseSchema = type({
  'FleetSummaryList?': type(FleetSummaryListSchema).and(
    type('unknown').describe('The summary list of the fleets.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListFleetsResponse = typeof ListFleetsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags attached to the resource. A tag is a key-value pair.'),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const AuthorizationProviderTypeSchema = type("'SAML'")

export type AuthorizationProviderType = typeof AuthorizationProviderTypeSchema.infer

export const WebsiteAuthorizationProviderSummarySchema = type({
  'AuthorizationProviderId?': type(IdSchema).and(
    type('unknown').describe('A unique identifier for the authorization provider.'),
  ),
  AuthorizationProviderType: type(AuthorizationProviderTypeSchema).and(
    type('unknown').describe('The authorization provider type.'),
  ),
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
    ),
  ),
  'CreatedTime?': type(DateTimeSchema).and(type('unknown').describe('The time of creation.')),
}).describe('The summary of the website authorization provider.')

export type WebsiteAuthorizationProviderSummary =
  typeof WebsiteAuthorizationProviderSummarySchema.infer

export const WebsiteAuthorizationProvidersSummaryListSchema = type(
  WebsiteAuthorizationProviderSummarySchema,
).array()

export type WebsiteAuthorizationProvidersSummaryList =
  typeof WebsiteAuthorizationProvidersSummaryListSchema.infer

export const ListWebsiteAuthorizationProvidersResponseSchema = type({
  'WebsiteAuthorizationProviders?': type(WebsiteAuthorizationProvidersSummaryListSchema).and(
    type('unknown').describe('The website authorization providers.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type ListWebsiteAuthorizationProvidersResponse =
  typeof ListWebsiteAuthorizationProvidersResponseSchema.infer

export const WebsiteCaSummarySchema = type({
  'WebsiteCaId?': type(IdSchema).and(type('unknown').describe('A unique identifier for the CA.')),
  'CreatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time when the CA was added.'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(type('unknown').describe('The name to display.')),
}).describe('The summary of the certificate authority (CA).')

export type WebsiteCaSummary = typeof WebsiteCaSummarySchema.infer

export const WebsiteCaSummaryListSchema = type(WebsiteCaSummarySchema).array()

export type WebsiteCaSummaryList = typeof WebsiteCaSummaryListSchema.infer

export const ListWebsiteCertificateAuthoritiesResponseSchema = type({
  'WebsiteCertificateAuthorities?': type(WebsiteCaSummaryListSchema).and(
    type('unknown').describe('Information about the certificates.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
    ),
  ),
})

export type ListWebsiteCertificateAuthoritiesResponse =
  typeof ListWebsiteCertificateAuthoritiesResponseSchema.infer

export const RestoreDomainAccessResponseSchema = type({})

export type RestoreDomainAccessResponse = typeof RestoreDomainAccessResponseSchema.infer

export const RevokeDomainAccessResponseSchema = type({})

export type RevokeDomainAccessResponse = typeof RevokeDomainAccessResponseSchema.infer

export const SignOutUserResponseSchema = type({})

export type SignOutUserResponse = typeof SignOutUserResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const UpdateAuditStreamConfigurationResponseSchema = type({})

export type UpdateAuditStreamConfigurationResponse =
  typeof UpdateAuditStreamConfigurationResponseSchema.infer

export const UpdateCompanyNetworkConfigurationResponseSchema = type({})

export type UpdateCompanyNetworkConfigurationResponse =
  typeof UpdateCompanyNetworkConfigurationResponseSchema.infer

export const UpdateDevicePolicyConfigurationResponseSchema = type({})

export type UpdateDevicePolicyConfigurationResponse =
  typeof UpdateDevicePolicyConfigurationResponseSchema.infer

export const UpdateDomainMetadataResponseSchema = type({})

export type UpdateDomainMetadataResponse = typeof UpdateDomainMetadataResponseSchema.infer

export const UpdateFleetMetadataResponseSchema = type({})

export type UpdateFleetMetadataResponse = typeof UpdateFleetMetadataResponseSchema.infer

export const UpdateIdentityProviderConfigurationResponseSchema = type({})

export type UpdateIdentityProviderConfigurationResponse =
  typeof UpdateIdentityProviderConfigurationResponseSchema.infer

export const AssociateDomainRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The fully qualified domain name (FQDN).'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(type('unknown').describe('The name to display.')),
  AcmCertificateArn: type(AcmCertificateArnSchema).and(
    type('unknown').describe(
      'The ARN of an issued ACM certificate that is valid for the domain being associated.',
    ),
  ),
})

export type AssociateDomainRequest = typeof AssociateDomainRequestSchema.infer

export const AssociateWebsiteAuthorizationProviderRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  AuthorizationProviderType: type(AuthorizationProviderTypeSchema).and(
    type('unknown').describe('The authorization provider type.'),
  ),
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
    ),
  ),
})

export type AssociateWebsiteAuthorizationProviderRequest =
  typeof AssociateWebsiteAuthorizationProviderRequestSchema.infer

export const AssociateWebsiteCertificateAuthorityRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  Certificate: type(CertificateSchema).and(
    type('unknown').describe('The root certificate of the CA.'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The certificate name to display.'),
  ),
})

export type AssociateWebsiteCertificateAuthorityRequest =
  typeof AssociateWebsiteCertificateAuthorityRequestSchema.infer

export const CertificateChainSchema = type('string')
  .and(
    /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))

export type CertificateChain = typeof CertificateChainSchema.infer

export const CreateFleetRequestSchema = type({
  FleetName: type(FleetNameSchema).and(type('unknown').describe('A unique name for the fleet.')),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe('The fleet name to display.'),
  ),
  'OptimizeForEndUserLocation?': type(BooleanSchema).and(
    type('unknown').describe(
      'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe(' The tags to add to the resource. A tag is a key-value pair.'),
  ),
})

export type CreateFleetRequest = typeof CreateFleetRequestSchema.infer

export const DeleteFleetRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
})

export type DeleteFleetRequest = typeof DeleteFleetRequestSchema.infer

export const DescribeAuditStreamConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
})

export type DescribeAuditStreamConfigurationRequest =
  typeof DescribeAuditStreamConfigurationRequestSchema.infer

export const DescribeCompanyNetworkConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
})

export type DescribeCompanyNetworkConfigurationRequest =
  typeof DescribeCompanyNetworkConfigurationRequestSchema.infer

export const DescribeDevicePolicyConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
})

export type DescribeDevicePolicyConfigurationRequest =
  typeof DescribeDevicePolicyConfigurationRequestSchema.infer

export const DescribeDeviceRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DeviceId: type(IdSchema).and(
    type('unknown').describe("A unique identifier for a registered user's device."),
  ),
})

export type DescribeDeviceRequest = typeof DescribeDeviceRequestSchema.infer

export const DescribeDomainRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
})

export type DescribeDomainRequest = typeof DescribeDomainRequestSchema.infer

export const DescribeFleetMetadataRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
})

export type DescribeFleetMetadataRequest = typeof DescribeFleetMetadataRequestSchema.infer

export const DescribeIdentityProviderConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
})

export type DescribeIdentityProviderConfigurationRequest =
  typeof DescribeIdentityProviderConfigurationRequestSchema.infer

export const DescribeWebsiteCertificateAuthorityRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  WebsiteCaId: type(IdSchema).and(
    type('unknown').describe('A unique identifier for the certificate authority.'),
  ),
})

export type DescribeWebsiteCertificateAuthorityRequest =
  typeof DescribeWebsiteCertificateAuthorityRequestSchema.infer

export const DisassociateDomainRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
})

export type DisassociateDomainRequest = typeof DisassociateDomainRequestSchema.infer

export const DisassociateWebsiteAuthorizationProviderRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  AuthorizationProviderId: type(IdSchema).and(
    type('unknown').describe('A unique identifier for the authorization provider.'),
  ),
})

export type DisassociateWebsiteAuthorizationProviderRequest =
  typeof DisassociateWebsiteAuthorizationProviderRequestSchema.infer

export const DisassociateWebsiteCertificateAuthorityRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  WebsiteCaId: type(IdSchema).and(type('unknown').describe('A unique identifier for the CA.')),
})

export type DisassociateWebsiteCertificateAuthorityRequest =
  typeof DisassociateWebsiteCertificateAuthorityRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListDevicesRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be included in the next page.'),
  ),
})

export type ListDevicesRequest = typeof ListDevicesRequestSchema.infer

export const ListDomainsRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be included in the next page.'),
  ),
})

export type ListDomainsRequest = typeof ListDomainsRequestSchema.infer

export const ListFleetsRequestSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be included in the next page.'),
  ),
})

export type ListFleetsRequest = typeof ListFleetsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ListWebsiteAuthorizationProvidersRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be included in the next page.'),
  ),
})

export type ListWebsiteAuthorizationProvidersRequest =
  typeof ListWebsiteAuthorizationProvidersRequestSchema.infer

export const ListWebsiteCertificateAuthoritiesRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of results to be included in the next page.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
    ),
  ),
})

export type ListWebsiteCertificateAuthoritiesRequest =
  typeof ListWebsiteCertificateAuthoritiesRequestSchema.infer

export const RestoreDomainAccessRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
})

export type RestoreDomainAccessRequest = typeof RestoreDomainAccessRequestSchema.infer

export const RevokeDomainAccessRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
})

export type RevokeDomainAccessRequest = typeof RevokeDomainAccessRequestSchema.infer

export const SignOutUserRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  Username: type(UsernameSchema).and(type('unknown').describe('The name of the user.')),
})

export type SignOutUserRequest = typeof SignOutUserRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(
    type('unknown').describe('The tags to add to the resource. A tag is a key-value pair.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAuditStreamConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  'AuditStreamArn?': type(AuditStreamArnSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Kinesis data stream that receives the audit events.',
    ),
  ),
})

export type UpdateAuditStreamConfigurationRequest =
  typeof UpdateAuditStreamConfigurationRequestSchema.infer

export const UpdateCompanyNetworkConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  VpcId: type(VpcIdSchema).and(
    type('unknown').describe('The VPC with connectivity to associated websites.'),
  ),
  SubnetIds: type(SubnetIdsSchema).and(
    type('unknown').describe(
      'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
    ),
  ),
  SecurityGroupIds: type(SecurityGroupIdsSchema).and(
    type('unknown').describe('The security groups associated with access to the provided subnets.'),
  ),
})

export type UpdateCompanyNetworkConfigurationRequest =
  typeof UpdateCompanyNetworkConfigurationRequestSchema.infer

export const UpdateDevicePolicyConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  'DeviceCaCertificate?': type(CertificateChainSchema).and(
    type('unknown').describe(
      'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
    ),
  ),
})

export type UpdateDevicePolicyConfigurationRequest =
  typeof UpdateDevicePolicyConfigurationRequestSchema.infer

export const UpdateDomainMetadataRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
  'DisplayName?': type(DisplayNameSchema).and(type('unknown').describe('The name to display.')),
})

export type UpdateDomainMetadataRequest = typeof UpdateDomainMetadataRequestSchema.infer

export const UpdateFleetMetadataRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  'DisplayName?': type(DisplayNameSchema).and(
    type('unknown').describe(
      'The fleet name to display. The existing DisplayName is unset if null is passed.',
    ),
  ),
  'OptimizeForEndUserLocation?': type(BooleanSchema).and(
    type('unknown').describe(
      'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
    ),
  ),
})

export type UpdateFleetMetadataRequest = typeof UpdateFleetMetadataRequestSchema.infer

export const UpdateIdentityProviderConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  IdentityProviderType: type(IdentityProviderTypeSchema).and(
    type('unknown').describe('The type of identity provider.'),
  ),
  'IdentityProviderSamlMetadata?': type(SamlMetadataSchema).and(
    type('unknown').describe(
      'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
    ),
  ),
})

export type UpdateIdentityProviderConfigurationRequest =
  typeof UpdateIdentityProviderConfigurationRequestSchema.infer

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

export const postAssociateDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The Amazon Resource Name (ARN) of the fleet.'),
      DomainName: type('string')
        .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
        .describe('The fully qualified domain name (FQDN).'),
      'DisplayName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name to display.'),
      AcmCertificateArn: type('string')
        .and(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/)
        .describe(
          'The ARN of an issued ACM certificate that is valid for the domain being associated.',
        ),
    })['~standard'],
  },
  response: { '~standard': AssociateDomainResponseSchema['~standard'] },
})

export const postAssociateWebsiteAuthorizationProviderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      AuthorizationProviderType: type("'SAML'").describe('The authorization provider type.'),
      'DomainName?': type('string')
        .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
        .describe(
          'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
        ),
    })['~standard'],
  },
  response: { '~standard': AssociateWebsiteAuthorizationProviderResponseSchema['~standard'] },
})

export const postAssociateWebsiteCertificateAuthorityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      Certificate: type('string')
        .and(
          /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))
        .describe('The root certificate of the CA.'),
      'DisplayName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The certificate name to display.'),
    })['~standard'],
  },
  response: { '~standard': AssociateWebsiteCertificateAuthorityResponseSchema['~standard'] },
})

export const postCreateFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetName: type('string')
        .and(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))
        .describe('A unique name for the fleet.'),
      'DisplayName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The fleet name to display.'),
      'OptimizeForEndUserLocation?': type('boolean').describe(
        'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
      ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        ' The tags to add to the resource. A tag is a key-value pair.',
      ),
    })['~standard'],
  },
  response: { '~standard': CreateFleetResponseSchema['~standard'] },
})

export const postDeleteFleetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    })['~standard'],
  },
  response: { '~standard': DeleteFleetResponseSchema['~standard'] },
})

export const postDescribeAuditStreamConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    })['~standard'],
  },
  response: { '~standard': DescribeAuditStreamConfigurationResponseSchema['~standard'] },
})

export const postDescribeCompanyNetworkConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    })['~standard'],
  },
  response: { '~standard': DescribeCompanyNetworkConfigurationResponseSchema['~standard'] },
})

export const postDescribeDeviceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      DeviceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe("A unique identifier for a registered user's device."),
    })['~standard'],
  },
  response: { '~standard': DescribeDeviceResponseSchema['~standard'] },
})

export const postDescribeDevicePolicyConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    })['~standard'],
  },
  response: { '~standard': DescribeDevicePolicyConfigurationResponseSchema['~standard'] },
})

export const postDescribeDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      DomainName: type('string')
        .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
        .describe('The name of the domain.'),
    })['~standard'],
  },
  response: { '~standard': DescribeDomainResponseSchema['~standard'] },
})

export const postDescribeFleetMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The Amazon Resource Name (ARN) of the fleet.'),
    })['~standard'],
  },
  response: { '~standard': DescribeFleetMetadataResponseSchema['~standard'] },
})

export const postDescribeIdentityProviderConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
    })['~standard'],
  },
  response: { '~standard': DescribeIdentityProviderConfigurationResponseSchema['~standard'] },
})

export const postDescribeWebsiteCertificateAuthorityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      WebsiteCaId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique identifier for the certificate authority.'),
    })['~standard'],
  },
  response: { '~standard': DescribeWebsiteCertificateAuthorityResponseSchema['~standard'] },
})

export const postDisassociateDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      DomainName: type('string')
        .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
        .describe('The name of the domain.'),
    })['~standard'],
  },
  response: { '~standard': DisassociateDomainResponseSchema['~standard'] },
})

export const postDisassociateWebsiteAuthorizationProviderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      AuthorizationProviderId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique identifier for the authorization provider.'),
    })['~standard'],
  },
  response: { '~standard': DisassociateWebsiteAuthorizationProviderResponseSchema['~standard'] },
})

export const postDisassociateWebsiteCertificateAuthorityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      WebsiteCaId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique identifier for the CA.'),
    })['~standard'],
  },
  response: { '~standard': DisassociateWebsiteCertificateAuthorityResponseSchema['~standard'] },
})

export const postListDevicesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      'NextToken?': type('string')
        .and(/[\w\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      'MaxResults?': type('number.integer >= 1').describe(
        'The maximum number of results to be included in the next page.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListDevicesResponseSchema['~standard'] },
})

export const postListDomainsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      'NextToken?': type('string')
        .and(/[\w\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      'MaxResults?': type('number.integer >= 1').describe(
        'The maximum number of results to be included in the next page.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListDomainsResponseSchema['~standard'] },
})

export const postListFleetsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'NextToken?': type('string')
        .and(/[\w\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      'MaxResults?': type('number.integer >= 1').describe(
        'The maximum number of results to be included in the next page.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListFleetsResponseSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      Tags: type({ '[string]': TagValueSchema }).describe(
        'The tags to add to the resource. A tag is a key-value pair.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50')),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postListWebsiteAuthorizationProvidersHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      'NextToken?': type('string')
        .and(/[\w\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe(
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      'MaxResults?': type('number.integer >= 1').describe(
        'The maximum number of results to be included in the next page.',
      ),
    })['~standard'],
  },
  response: { '~standard': ListWebsiteAuthorizationProvidersResponseSchema['~standard'] },
})

export const postListWebsiteCertificateAuthoritiesHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      'MaxResults?': type('number.integer >= 1').describe(
        'The maximum number of results to be included in the next page.',
      ),
      'NextToken?': type('string')
        .and(/[\w\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
    })['~standard'],
  },
  response: { '~standard': ListWebsiteCertificateAuthoritiesResponseSchema['~standard'] },
})

export const postRestoreDomainAccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      DomainName: type('string')
        .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
        .describe('The name of the domain.'),
    })['~standard'],
  },
  response: { '~standard': RestoreDomainAccessResponseSchema['~standard'] },
})

export const postRevokeDomainAccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      DomainName: type('string')
        .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
        .describe('The name of the domain.'),
    })['~standard'],
  },
  response: { '~standard': RevokeDomainAccessResponseSchema['~standard'] },
})

export const postSignOutUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      Username: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the user.'),
    })['~standard'],
  },
  response: { '~standard': SignOutUserResponseSchema['~standard'] },
})

export const postUpdateAuditStreamConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      'AuditStreamArn?': type('string')
        .and(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)
        .describe('The ARN of the Amazon Kinesis data stream that receives the audit events.'),
    })['~standard'],
  },
  response: { '~standard': UpdateAuditStreamConfigurationResponseSchema['~standard'] },
})

export const postUpdateCompanyNetworkConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      VpcId: type('string')
        .and(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)
        .describe('The VPC with connectivity to associated websites.'),
      SubnetIds: type(SubnetIdSchema)
        .array()
        .describe(
          'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
        ),
      SecurityGroupIds: type(type(SecurityGroupIdSchema).array())
        .and(type('unknown[] <= 5'))
        .describe('The security groups associated with access to the provided subnets.'),
    })['~standard'],
  },
  response: { '~standard': UpdateCompanyNetworkConfigurationResponseSchema['~standard'] },
})

export const postUpdateDevicePolicyConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      'DeviceCaCertificate?': type('string')
        .and(
          /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
        .describe(
          'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateDevicePolicyConfigurationResponseSchema['~standard'] },
})

export const postUpdateDomainMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      DomainName: type('string')
        .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))
        .describe('The name of the domain.'),
      'DisplayName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name to display.'),
    })['~standard'],
  },
  response: { '~standard': UpdateDomainMetadataResponseSchema['~standard'] },
})

export const postUpdateFleetMetadataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      'DisplayName?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'The fleet name to display. The existing DisplayName is unset if null is passed.',
        ),
      'OptimizeForEndUserLocation?': type('boolean').describe(
        'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
      ),
    })['~standard'],
  },
  response: { '~standard': UpdateFleetMetadataResponseSchema['~standard'] },
})

export const postUpdateIdentityProviderConfigurationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      FleetArn: type('string')
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The ARN of the fleet.'),
      IdentityProviderType: type("'SAML'").describe('The type of identity provider.'),
      'IdentityProviderSamlMetadata?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'),
        )
        .describe(
          'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
        ),
    })['~standard'],
  },
  response: { '~standard': UpdateIdentityProviderConfigurationResponseSchema['~standard'] },
})
