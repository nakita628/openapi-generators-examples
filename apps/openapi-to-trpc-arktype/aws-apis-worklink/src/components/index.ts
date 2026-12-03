import { type } from 'arktype'

export const AssociateDomainResponseSchema = type({})

export type AssociateDomainResponseSchema = typeof AssociateDomainResponseSchema.infer

export const UnauthorizedExceptionSchema = type('unknown')

export type UnauthorizedExceptionSchema = typeof UnauthorizedExceptionSchema.infer

export const InternalServerErrorExceptionSchema = type('unknown')

export type InternalServerErrorExceptionSchema = typeof InternalServerErrorExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestExceptionSchema = typeof InvalidRequestExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown')

export type ResourceAlreadyExistsExceptionSchema = typeof ResourceAlreadyExistsExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type('unknown')

export type TooManyRequestsExceptionSchema = typeof TooManyRequestsExceptionSchema.infer

export const IdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type IdSchema = typeof IdSchema.infer

export const AssociateWebsiteAuthorizationProviderResponseSchema = type({
  'AuthorizationProviderId?': type(IdSchema).and(
    type('unknown').describe('A unique identifier for the authorization provider.'),
  ),
})

export type AssociateWebsiteAuthorizationProviderResponseSchema =
  typeof AssociateWebsiteAuthorizationProviderResponseSchema.infer

export const AssociateWebsiteCertificateAuthorityResponseSchema = type({
  'WebsiteCaId?': type(IdSchema).and(type('unknown').describe('A unique identifier for the CA.')),
})

export type AssociateWebsiteCertificateAuthorityResponseSchema =
  typeof AssociateWebsiteCertificateAuthorityResponseSchema.infer

export const FleetArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type FleetArnSchema = typeof FleetArnSchema.infer

export const CreateFleetResponseSchema = type({
  'FleetArn?': type(FleetArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
})

export type CreateFleetResponseSchema = typeof CreateFleetResponseSchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValueSchema = typeof TagValueSchema.infer

export const DeleteFleetResponseSchema = type({})

export type DeleteFleetResponseSchema = typeof DeleteFleetResponseSchema.infer

export const AuditStreamArnSchema = type('string').and(
  /^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/,
)

export type AuditStreamArnSchema = typeof AuditStreamArnSchema.infer

export const DescribeAuditStreamConfigurationResponseSchema = type({
  'AuditStreamArn?': type(AuditStreamArnSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Kinesis data stream that will receive the audit events.',
    ),
  ),
})

export type DescribeAuditStreamConfigurationResponseSchema =
  typeof DescribeAuditStreamConfigurationResponseSchema.infer

export const VpcIdSchema = type('string').and(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type VpcIdSchema = typeof VpcIdSchema.infer

export const SubnetIdSchema = type('string').and(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type SubnetIdSchema = typeof SubnetIdSchema.infer

export const SubnetIdsSchema = type(SubnetIdSchema).array()

export type SubnetIdsSchema = typeof SubnetIdsSchema.infer

export const SecurityGroupIdSchema = type('string').and(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)

export type SecurityGroupIdSchema = typeof SecurityGroupIdSchema.infer

export const SecurityGroupIdsSchema = type(type(SecurityGroupIdSchema).array()).and(
  type('unknown[] <= 5'),
)

export type SecurityGroupIdsSchema = typeof SecurityGroupIdsSchema.infer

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

export type DescribeCompanyNetworkConfigurationResponseSchema =
  typeof DescribeCompanyNetworkConfigurationResponseSchema.infer

export const DeviceStatusSchema = type("'ACTIVE' | 'SIGNED_OUT'")

export type DeviceStatusSchema = typeof DeviceStatusSchema.infer

export const DeviceModelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceModelSchema = typeof DeviceModelSchema.infer

export const DeviceManufacturerSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceManufacturerSchema = typeof DeviceManufacturerSchema.infer

export const DeviceOperatingSystemNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceOperatingSystemNameSchema = typeof DeviceOperatingSystemNameSchema.infer

export const DeviceOperatingSystemVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DeviceOperatingSystemVersionSchema = typeof DeviceOperatingSystemVersionSchema.infer

export const DevicePatchLevelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type DevicePatchLevelSchema = typeof DevicePatchLevelSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTimeSchema = typeof DateTimeSchema.infer

export const UsernameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type UsernameSchema = typeof UsernameSchema.infer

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

export type DescribeDeviceResponseSchema = typeof DescribeDeviceResponseSchema.infer

export const CertificateSchema = type('string')
  .and(
    /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type CertificateSchema = typeof CertificateSchema.infer

export const DescribeDevicePolicyConfigurationResponseSchema = type({
  'DeviceCaCertificate?': type(CertificateSchema).and(
    type('unknown').describe(
      'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
    ),
  ),
})

export type DescribeDevicePolicyConfigurationResponseSchema =
  typeof DescribeDevicePolicyConfigurationResponseSchema.infer

export const DomainNameSchema = type('string')
  .and(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type DomainNameSchema = typeof DomainNameSchema.infer

export const DisplayNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
)

export type DisplayNameSchema = typeof DisplayNameSchema.infer

export const DomainStatusSchema = type(
  "'PENDING_VALIDATION' | 'ASSOCIATING' | 'ACTIVE' | 'INACTIVE' | 'DISASSOCIATING' | 'DISASSOCIATED' | 'FAILED_TO_ASSOCIATE' | 'FAILED_TO_DISASSOCIATE'",
)

export type DomainStatusSchema = typeof DomainStatusSchema.infer

export const AcmCertificateArnSchema = type('string').and(
  /arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/,
)

export type AcmCertificateArnSchema = typeof AcmCertificateArnSchema.infer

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

export type DescribeDomainResponseSchema = typeof DescribeDomainResponseSchema.infer

export const FleetNameSchema = type('string')
  .and(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))

export type FleetNameSchema = typeof FleetNameSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const CompanyCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type CompanyCodeSchema = typeof CompanyCodeSchema.infer

export const FleetStatusSchema = type(
  "'CREATING' | 'ACTIVE' | 'DELETING' | 'DELETED' | 'FAILED_TO_CREATE' | 'FAILED_TO_DELETE'",
)

export type FleetStatusSchema = typeof FleetStatusSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMapSchema = typeof TagMapSchema.infer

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

export type DescribeFleetMetadataResponseSchema = typeof DescribeFleetMetadataResponseSchema.infer

export const IdentityProviderTypeSchema = type("'SAML'")

export type IdentityProviderTypeSchema = typeof IdentityProviderTypeSchema.infer

export const SamlMetadataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 204800 || ctx.mustBe('at most 204800 characters'))

export type SamlMetadataSchema = typeof SamlMetadataSchema.infer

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

export type DescribeIdentityProviderConfigurationResponseSchema =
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

export type DescribeWebsiteCertificateAuthorityResponseSchema =
  typeof DescribeWebsiteCertificateAuthorityResponseSchema.infer

export const DisassociateDomainResponseSchema = type({})

export type DisassociateDomainResponseSchema = typeof DisassociateDomainResponseSchema.infer

export const DisassociateWebsiteAuthorizationProviderResponseSchema = type({})

export type DisassociateWebsiteAuthorizationProviderResponseSchema =
  typeof DisassociateWebsiteAuthorizationProviderResponseSchema.infer

export const DisassociateWebsiteCertificateAuthorityResponseSchema = type({})

export type DisassociateWebsiteCertificateAuthorityResponseSchema =
  typeof DisassociateWebsiteCertificateAuthorityResponseSchema.infer

export const DeviceSummarySchema = type({
  'DeviceId?': type(IdSchema).and(type('unknown').describe('The ID of the device.')),
  'DeviceStatus?': type(DeviceStatusSchema).and(
    type('unknown').describe('The status of the device.'),
  ),
}).describe('The summary of devices.')

export type DeviceSummarySchema = typeof DeviceSummarySchema.infer

export const DeviceSummaryListSchema = type(DeviceSummarySchema).array()

export type DeviceSummaryListSchema = typeof DeviceSummaryListSchema.infer

export const NextTokenSchema = type('string')
  .and(/[\w\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type NextTokenSchema = typeof NextTokenSchema.infer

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

export type ListDevicesResponseSchema = typeof ListDevicesResponseSchema.infer

export const DomainSummarySchema = type({
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
  'DisplayName?': type(DisplayNameSchema).and(type('unknown').describe('The name to display.')),
  CreatedTime: type(DateTimeSchema).and(
    type('unknown').describe('The time that the domain was created.'),
  ),
  DomainStatus: type(DomainStatusSchema).and(type('unknown').describe('The status of the domain.')),
}).describe('The summary of the domain.')

export type DomainSummarySchema = typeof DomainSummarySchema.infer

export const DomainSummaryListSchema = type(DomainSummarySchema).array()

export type DomainSummaryListSchema = typeof DomainSummaryListSchema.infer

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

export type ListDomainsResponseSchema = typeof ListDomainsResponseSchema.infer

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

export type FleetSummarySchema = typeof FleetSummarySchema.infer

export const FleetSummaryListSchema = type(FleetSummarySchema).array()

export type FleetSummaryListSchema = typeof FleetSummaryListSchema.infer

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

export type ListFleetsResponseSchema = typeof ListFleetsResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('The tags attached to the resource. A tag is a key-value pair.'),
  ),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const AuthorizationProviderTypeSchema = type("'SAML'")

export type AuthorizationProviderTypeSchema = typeof AuthorizationProviderTypeSchema.infer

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

export type WebsiteAuthorizationProviderSummarySchema =
  typeof WebsiteAuthorizationProviderSummarySchema.infer

export const WebsiteAuthorizationProvidersSummaryListSchema = type(
  WebsiteAuthorizationProviderSummarySchema,
).array()

export type WebsiteAuthorizationProvidersSummaryListSchema =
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

export type ListWebsiteAuthorizationProvidersResponseSchema =
  typeof ListWebsiteAuthorizationProvidersResponseSchema.infer

export const WebsiteCaSummarySchema = type({
  'WebsiteCaId?': type(IdSchema).and(type('unknown').describe('A unique identifier for the CA.')),
  'CreatedTime?': type(DateTimeSchema).and(
    type('unknown').describe('The time when the CA was added.'),
  ),
  'DisplayName?': type(DisplayNameSchema).and(type('unknown').describe('The name to display.')),
}).describe('The summary of the certificate authority (CA).')

export type WebsiteCaSummarySchema = typeof WebsiteCaSummarySchema.infer

export const WebsiteCaSummaryListSchema = type(WebsiteCaSummarySchema).array()

export type WebsiteCaSummaryListSchema = typeof WebsiteCaSummaryListSchema.infer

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

export type ListWebsiteCertificateAuthoritiesResponseSchema =
  typeof ListWebsiteCertificateAuthoritiesResponseSchema.infer

export const RestoreDomainAccessResponseSchema = type({})

export type RestoreDomainAccessResponseSchema = typeof RestoreDomainAccessResponseSchema.infer

export const RevokeDomainAccessResponseSchema = type({})

export type RevokeDomainAccessResponseSchema = typeof RevokeDomainAccessResponseSchema.infer

export const SignOutUserResponseSchema = type({})

export type SignOutUserResponseSchema = typeof SignOutUserResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .and(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const UpdateAuditStreamConfigurationResponseSchema = type({})

export type UpdateAuditStreamConfigurationResponseSchema =
  typeof UpdateAuditStreamConfigurationResponseSchema.infer

export const UpdateCompanyNetworkConfigurationResponseSchema = type({})

export type UpdateCompanyNetworkConfigurationResponseSchema =
  typeof UpdateCompanyNetworkConfigurationResponseSchema.infer

export const UpdateDevicePolicyConfigurationResponseSchema = type({})

export type UpdateDevicePolicyConfigurationResponseSchema =
  typeof UpdateDevicePolicyConfigurationResponseSchema.infer

export const UpdateDomainMetadataResponseSchema = type({})

export type UpdateDomainMetadataResponseSchema = typeof UpdateDomainMetadataResponseSchema.infer

export const UpdateFleetMetadataResponseSchema = type({})

export type UpdateFleetMetadataResponseSchema = typeof UpdateFleetMetadataResponseSchema.infer

export const UpdateIdentityProviderConfigurationResponseSchema = type({})

export type UpdateIdentityProviderConfigurationResponseSchema =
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

export type AssociateDomainRequestSchema = typeof AssociateDomainRequestSchema.infer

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

export type AssociateWebsiteAuthorizationProviderRequestSchema =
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

export type AssociateWebsiteCertificateAuthorityRequestSchema =
  typeof AssociateWebsiteCertificateAuthorityRequestSchema.infer

export const CertificateChainSchema = type('string')
  .and(
    /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))

export type CertificateChainSchema = typeof CertificateChainSchema.infer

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

export type CreateFleetRequestSchema = typeof CreateFleetRequestSchema.infer

export const DeleteFleetRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
})

export type DeleteFleetRequestSchema = typeof DeleteFleetRequestSchema.infer

export const DescribeAuditStreamConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
})

export type DescribeAuditStreamConfigurationRequestSchema =
  typeof DescribeAuditStreamConfigurationRequestSchema.infer

export const DescribeCompanyNetworkConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
})

export type DescribeCompanyNetworkConfigurationRequestSchema =
  typeof DescribeCompanyNetworkConfigurationRequestSchema.infer

export const DescribeDevicePolicyConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
})

export type DescribeDevicePolicyConfigurationRequestSchema =
  typeof DescribeDevicePolicyConfigurationRequestSchema.infer

export const DescribeDeviceRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DeviceId: type(IdSchema).and(
    type('unknown').describe("A unique identifier for a registered user's device."),
  ),
})

export type DescribeDeviceRequestSchema = typeof DescribeDeviceRequestSchema.infer

export const DescribeDomainRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
})

export type DescribeDomainRequestSchema = typeof DescribeDomainRequestSchema.infer

export const DescribeFleetMetadataRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the fleet.'),
  ),
})

export type DescribeFleetMetadataRequestSchema = typeof DescribeFleetMetadataRequestSchema.infer

export const DescribeIdentityProviderConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
})

export type DescribeIdentityProviderConfigurationRequestSchema =
  typeof DescribeIdentityProviderConfigurationRequestSchema.infer

export const DescribeWebsiteCertificateAuthorityRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  WebsiteCaId: type(IdSchema).and(
    type('unknown').describe('A unique identifier for the certificate authority.'),
  ),
})

export type DescribeWebsiteCertificateAuthorityRequestSchema =
  typeof DescribeWebsiteCertificateAuthorityRequestSchema.infer

export const DisassociateDomainRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
})

export type DisassociateDomainRequestSchema = typeof DisassociateDomainRequestSchema.infer

export const DisassociateWebsiteAuthorizationProviderRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  AuthorizationProviderId: type(IdSchema).and(
    type('unknown').describe('A unique identifier for the authorization provider.'),
  ),
})

export type DisassociateWebsiteAuthorizationProviderRequestSchema =
  typeof DisassociateWebsiteAuthorizationProviderRequestSchema.infer

export const DisassociateWebsiteCertificateAuthorityRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  WebsiteCaId: type(IdSchema).and(type('unknown').describe('A unique identifier for the CA.')),
})

export type DisassociateWebsiteCertificateAuthorityRequestSchema =
  typeof DisassociateWebsiteCertificateAuthorityRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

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

export type ListDevicesRequestSchema = typeof ListDevicesRequestSchema.infer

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

export type ListDomainsRequestSchema = typeof ListDomainsRequestSchema.infer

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

export type ListFleetsRequestSchema = typeof ListFleetsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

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

export type ListWebsiteAuthorizationProvidersRequestSchema =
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

export type ListWebsiteCertificateAuthoritiesRequestSchema =
  typeof ListWebsiteCertificateAuthoritiesRequestSchema.infer

export const RestoreDomainAccessRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
})

export type RestoreDomainAccessRequestSchema = typeof RestoreDomainAccessRequestSchema.infer

export const RevokeDomainAccessRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
})

export type RevokeDomainAccessRequestSchema = typeof RevokeDomainAccessRequestSchema.infer

export const SignOutUserRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  Username: type(UsernameSchema).and(type('unknown').describe('The name of the user.')),
})

export type SignOutUserRequestSchema = typeof SignOutUserRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(
    type('unknown').describe('The tags to add to the resource. A tag is a key-value pair.'),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateAuditStreamConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  'AuditStreamArn?': type(AuditStreamArnSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon Kinesis data stream that receives the audit events.',
    ),
  ),
})

export type UpdateAuditStreamConfigurationRequestSchema =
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

export type UpdateCompanyNetworkConfigurationRequestSchema =
  typeof UpdateCompanyNetworkConfigurationRequestSchema.infer

export const UpdateDevicePolicyConfigurationRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  'DeviceCaCertificate?': type(CertificateChainSchema).and(
    type('unknown').describe(
      'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
    ),
  ),
})

export type UpdateDevicePolicyConfigurationRequestSchema =
  typeof UpdateDevicePolicyConfigurationRequestSchema.infer

export const UpdateDomainMetadataRequestSchema = type({
  FleetArn: type(FleetArnSchema).and(type('unknown').describe('The ARN of the fleet.')),
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
  'DisplayName?': type(DisplayNameSchema).and(type('unknown').describe('The name to display.')),
})

export type UpdateDomainMetadataRequestSchema = typeof UpdateDomainMetadataRequestSchema.infer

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

export type UpdateFleetMetadataRequestSchema = typeof UpdateFleetMetadataRequestSchema.infer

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

export type UpdateIdentityProviderConfigurationRequestSchema =
  typeof UpdateIdentityProviderConfigurationRequestSchema.infer
