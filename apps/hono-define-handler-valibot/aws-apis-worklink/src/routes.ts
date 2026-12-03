import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AssociateDomainResponseSchema = v.partial(v.object({}))

export type AssociateDomainResponse = v.InferOutput<typeof AssociateDomainResponseSchema>

export const UnauthorizedExceptionSchema = v.any()

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = v.any()

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const TooManyRequestsExceptionSchema = v.any()

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const IdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type Id = v.InferOutput<typeof IdSchema>

export const AssociateWebsiteAuthorizationProviderResponseSchema = v.partial(
  v.object({
    AuthorizationProviderId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the authorization provider.')),
    ]),
  }),
)

export type AssociateWebsiteAuthorizationProviderResponse = v.InferOutput<
  typeof AssociateWebsiteAuthorizationProviderResponseSchema
>

export const AssociateWebsiteCertificateAuthorityResponseSchema = v.partial(
  v.object({
    WebsiteCaId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the CA.')),
    ]),
  }),
)

export type AssociateWebsiteCertificateAuthorityResponse = v.InferOutput<
  typeof AssociateWebsiteCertificateAuthorityResponseSchema
>

export const FleetArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type FleetArn = v.InferOutput<typeof FleetArnSchema>

export const CreateFleetResponseSchema = v.partial(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
    ]),
  }),
)

export type CreateFleetResponse = v.InferOutput<typeof CreateFleetResponseSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const DeleteFleetResponseSchema = v.partial(v.object({}))

export type DeleteFleetResponse = v.InferOutput<typeof DeleteFleetResponseSchema>

export const AuditStreamArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/),
)

export type AuditStreamArn = v.InferOutput<typeof AuditStreamArnSchema>

export const DescribeAuditStreamConfigurationResponseSchema = v.partial(
  v.object({
    AuditStreamArn: v.intersect([
      AuditStreamArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Amazon Kinesis data stream that will receive the audit events.',
        ),
      ),
    ]),
  }),
)

export type DescribeAuditStreamConfigurationResponse = v.InferOutput<
  typeof DescribeAuditStreamConfigurationResponseSchema
>

export const VpcIdSchema = v.pipe(v.string(), v.regex(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/))

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const SubnetIdSchema = v.pipe(v.string(), v.regex(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/))

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdsSchema = v.array(SubnetIdSchema)

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = v.pipe(v.string(), v.regex(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/))

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = v.pipe(v.array(SecurityGroupIdSchema), v.maxLength(5))

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const DescribeCompanyNetworkConfigurationResponseSchema = v.partial(
  v.object({
    VpcId: v.intersect([
      VpcIdSchema,
      v.pipe(v.any(), v.description('The VPC with connectivity to associated websites.')),
    ]),
    SubnetIds: v.intersect([
      SubnetIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
        ),
      ),
    ]),
    SecurityGroupIds: v.intersect([
      SecurityGroupIdsSchema,
      v.pipe(
        v.any(),
        v.description('The security groups associated with access to the provided subnets.'),
      ),
    ]),
  }),
)

export type DescribeCompanyNetworkConfigurationResponse = v.InferOutput<
  typeof DescribeCompanyNetworkConfigurationResponseSchema
>

export const DeviceStatusSchema = v.picklist(['ACTIVE', 'SIGNED_OUT'])

export type DeviceStatus = v.InferOutput<typeof DeviceStatusSchema>

export const DeviceModelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type DeviceModel = v.InferOutput<typeof DeviceModelSchema>

export const DeviceManufacturerSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type DeviceManufacturer = v.InferOutput<typeof DeviceManufacturerSchema>

export const DeviceOperatingSystemNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DeviceOperatingSystemName = v.InferOutput<typeof DeviceOperatingSystemNameSchema>

export const DeviceOperatingSystemVersionSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type DeviceOperatingSystemVersion = v.InferOutput<typeof DeviceOperatingSystemVersionSchema>

export const DevicePatchLevelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type DevicePatchLevel = v.InferOutput<typeof DevicePatchLevelSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const UsernameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type Username = v.InferOutput<typeof UsernameSchema>

export const DescribeDeviceResponseSchema = v.partial(
  v.object({
    Status: v.intersect([
      DeviceStatusSchema,
      v.pipe(v.any(), v.description('The current state of the device.')),
    ]),
    Model: v.intersect([
      DeviceModelSchema,
      v.pipe(v.any(), v.description('The model of the device.')),
    ]),
    Manufacturer: v.intersect([
      DeviceManufacturerSchema,
      v.pipe(v.any(), v.description('The manufacturer of the device.')),
    ]),
    OperatingSystem: v.intersect([
      DeviceOperatingSystemNameSchema,
      v.pipe(v.any(), v.description('The operating system of the device.')),
    ]),
    OperatingSystemVersion: v.intersect([
      DeviceOperatingSystemVersionSchema,
      v.pipe(v.any(), v.description('The operating system version of the device.')),
    ]),
    PatchLevel: v.intersect([
      DevicePatchLevelSchema,
      v.pipe(v.any(), v.description('The operating system patch level of the device.')),
    ]),
    FirstAccessedTime: v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description('The date that the device first signed in to Amazon WorkLink.'),
      ),
    ]),
    LastAccessedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The date that the device last accessed Amazon WorkLink.')),
    ]),
    Username: v.intersect([
      UsernameSchema,
      v.pipe(v.any(), v.description('The user name associated with the device.')),
    ]),
  }),
)

export type DescribeDeviceResponse = v.InferOutput<typeof DescribeDeviceResponseSchema>

export const CertificateSchema = v.pipe(
  v.string(),
  v.regex(
    /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(8192),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const DescribeDevicePolicyConfigurationResponseSchema = v.partial(
  v.object({
    DeviceCaCertificate: v.intersect([
      CertificateSchema,
      v.pipe(
        v.any(),
        v.description(
          'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
        ),
      ),
    ]),
  }),
)

export type DescribeDevicePolicyConfigurationResponse = v.InferOutput<
  typeof DescribeDevicePolicyConfigurationResponseSchema
>

export const DomainNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(253),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const DisplayNameSchema = v.pipe(v.string(), v.maxCodePoints(100))

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const DomainStatusSchema = v.picklist([
  'PENDING_VALIDATION',
  'ASSOCIATING',
  'ACTIVE',
  'INACTIVE',
  'DISASSOCIATING',
  'DISASSOCIATED',
  'FAILED_TO_ASSOCIATE',
  'FAILED_TO_DISASSOCIATE',
])

export type DomainStatus = v.InferOutput<typeof DomainStatusSchema>

export const AcmCertificateArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/),
)

export type AcmCertificateArn = v.InferOutput<typeof AcmCertificateArnSchema>

export const DescribeDomainResponseSchema = v.partial(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain.')),
    ]),
    DisplayName: v.intersect([
      DisplayNameSchema,
      v.pipe(v.any(), v.description('The name to display.')),
    ]),
    CreatedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the domain was added.')),
    ]),
    DomainStatus: v.intersect([
      DomainStatusSchema,
      v.pipe(v.any(), v.description('The current state for the domain.')),
    ]),
    AcmCertificateArn: v.intersect([
      AcmCertificateArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of an issued ACM certificate that is valid for the domain being associated.',
        ),
      ),
    ]),
  }),
)

export type DescribeDomainResponse = v.InferOutput<typeof DescribeDomainResponseSchema>

export const FleetNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/),
  v.minCodePoints(1),
  v.maxCodePoints(48),
)

export type FleetName = v.InferOutput<typeof FleetNameSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CompanyCodeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))

export type CompanyCode = v.InferOutput<typeof CompanyCodeSchema>

export const FleetStatusSchema = v.picklist([
  'CREATING',
  'ACTIVE',
  'DELETING',
  'DELETED',
  'FAILED_TO_CREATE',
  'FAILED_TO_DELETE',
])

export type FleetStatus = v.InferOutput<typeof FleetStatusSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const DescribeFleetMetadataResponseSchema = v.partial(
  v.object({
    CreatedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the fleet was created.')),
    ]),
    LastUpdatedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the fleet was last updated.')),
    ]),
    FleetName: v.intersect([
      FleetNameSchema,
      v.pipe(v.any(), v.description('The name of the fleet.')),
    ]),
    DisplayName: v.intersect([
      DisplayNameSchema,
      v.pipe(v.any(), v.description('The name to display.')),
    ]),
    OptimizeForEndUserLocation: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        ),
      ),
    ]),
    CompanyCode: v.intersect([
      CompanyCodeSchema,
      v.pipe(
        v.any(),
        v.description('The identifier used by users to sign in to the Amazon WorkLink app.'),
      ),
    ]),
    FleetStatus: v.intersect([
      FleetStatusSchema,
      v.pipe(v.any(), v.description('The current state of the fleet.')),
    ]),
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags attached to the resource. A tag is a key-value pair.'),
      ),
    ]),
  }),
)

export type DescribeFleetMetadataResponse = v.InferOutput<
  typeof DescribeFleetMetadataResponseSchema
>

export const IdentityProviderTypeSchema = v.literal('SAML')

export type IdentityProviderType = v.InferOutput<typeof IdentityProviderTypeSchema>

export const SamlMetadataSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(204800))

export type SamlMetadata = v.InferOutput<typeof SamlMetadataSchema>

export const DescribeIdentityProviderConfigurationResponseSchema = v.partial(
  v.object({
    IdentityProviderType: v.intersect([
      IdentityProviderTypeSchema,
      v.pipe(v.any(), v.description('The type of identity provider.')),
    ]),
    ServiceProviderSamlMetadata: v.intersect([
      SamlMetadataSchema,
      v.pipe(
        v.any(),
        v.description('The SAML metadata document uploaded to the user’s identity provider.'),
      ),
    ]),
    IdentityProviderSamlMetadata: v.intersect([
      SamlMetadataSchema,
      v.pipe(
        v.any(),
        v.description('The SAML metadata document provided by the user’s identity provider.'),
      ),
    ]),
  }),
)

export type DescribeIdentityProviderConfigurationResponse = v.InferOutput<
  typeof DescribeIdentityProviderConfigurationResponseSchema
>

export const DescribeWebsiteCertificateAuthorityResponseSchema = v.partial(
  v.object({
    Certificate: v.intersect([
      CertificateSchema,
      v.pipe(v.any(), v.description('The root certificate of the certificate authority.')),
    ]),
    CreatedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the certificate authority was added.')),
    ]),
    DisplayName: v.intersect([
      DisplayNameSchema,
      v.pipe(v.any(), v.description('The certificate name to display.')),
    ]),
  }),
)

export type DescribeWebsiteCertificateAuthorityResponse = v.InferOutput<
  typeof DescribeWebsiteCertificateAuthorityResponseSchema
>

export const DisassociateDomainResponseSchema = v.partial(v.object({}))

export type DisassociateDomainResponse = v.InferOutput<typeof DisassociateDomainResponseSchema>

export const DisassociateWebsiteAuthorizationProviderResponseSchema = v.partial(v.object({}))

export type DisassociateWebsiteAuthorizationProviderResponse = v.InferOutput<
  typeof DisassociateWebsiteAuthorizationProviderResponseSchema
>

export const DisassociateWebsiteCertificateAuthorityResponseSchema = v.partial(v.object({}))

export type DisassociateWebsiteCertificateAuthorityResponse = v.InferOutput<
  typeof DisassociateWebsiteCertificateAuthorityResponseSchema
>

export const DeviceSummarySchema = v.pipe(
  v.partial(
    v.object({
      DeviceId: v.intersect([IdSchema, v.pipe(v.any(), v.description('The ID of the device.'))]),
      DeviceStatus: v.intersect([
        DeviceStatusSchema,
        v.pipe(v.any(), v.description('The status of the device.')),
      ]),
    }),
  ),
  v.description('The summary of devices.'),
)

export type DeviceSummary = v.InferOutput<typeof DeviceSummarySchema>

export const DeviceSummaryListSchema = v.array(DeviceSummarySchema)

export type DeviceSummaryList = v.InferOutput<typeof DeviceSummaryListSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[\w\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(4096),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListDevicesResponseSchema = v.partial(
  v.object({
    Devices: v.intersect([
      DeviceSummaryListSchema,
      v.pipe(v.any(), v.description('Information about the devices.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        ),
      ),
    ]),
  }),
)

export type ListDevicesResponse = v.InferOutput<typeof ListDevicesResponseSchema>

export const DomainSummarySchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain.')),
    ]),
    DisplayName: v.optional(
      v.intersect([DisplayNameSchema, v.pipe(v.any(), v.description('The name to display.'))]),
    ),
    CreatedTime: v.intersect([
      DateTimeSchema,
      v.pipe(v.any(), v.description('The time that the domain was created.')),
    ]),
    DomainStatus: v.intersect([
      DomainStatusSchema,
      v.pipe(v.any(), v.description('The status of the domain.')),
    ]),
  }),
  v.description('The summary of the domain.'),
)

export type DomainSummary = v.InferOutput<typeof DomainSummarySchema>

export const DomainSummaryListSchema = v.array(DomainSummarySchema)

export type DomainSummaryList = v.InferOutput<typeof DomainSummaryListSchema>

export const ListDomainsResponseSchema = v.partial(
  v.object({
    Domains: v.intersect([
      DomainSummaryListSchema,
      v.pipe(v.any(), v.description('Information about the domains.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        ),
      ),
    ]),
  }),
)

export type ListDomainsResponse = v.InferOutput<typeof ListDomainsResponseSchema>

export const FleetSummarySchema = v.pipe(
  v.partial(
    v.object({
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
      CreatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time when the fleet was created.')),
      ]),
      LastUpdatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time when the fleet was last updated.')),
      ]),
      FleetName: v.intersect([
        FleetNameSchema,
        v.pipe(v.any(), v.description('The name of the fleet.')),
      ]),
      DisplayName: v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The name of the fleet to display.')),
      ]),
      CompanyCode: v.intersect([
        CompanyCodeSchema,
        v.pipe(
          v.any(),
          v.description('The identifier used by users to sign into the Amazon WorkLink app.'),
        ),
      ]),
      FleetStatus: v.intersect([
        FleetStatusSchema,
        v.pipe(v.any(), v.description('The status of the fleet.')),
      ]),
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('The tags attached to the resource. A tag is a key-value pair.'),
        ),
      ]),
    }),
  ),
  v.description('The summary of the fleet.'),
)

export type FleetSummary = v.InferOutput<typeof FleetSummarySchema>

export const FleetSummaryListSchema = v.array(FleetSummarySchema)

export type FleetSummaryList = v.InferOutput<typeof FleetSummaryListSchema>

export const ListFleetsResponseSchema = v.partial(
  v.object({
    FleetSummaryList: v.intersect([
      FleetSummaryListSchema,
      v.pipe(v.any(), v.description('The summary list of the fleets.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        ),
      ),
    ]),
  }),
)

export type ListFleetsResponse = v.InferOutput<typeof ListFleetsResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description('The tags attached to the resource. A tag is a key-value pair.'),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AuthorizationProviderTypeSchema = v.literal('SAML')

export type AuthorizationProviderType = v.InferOutput<typeof AuthorizationProviderTypeSchema>

export const WebsiteAuthorizationProviderSummarySchema = v.pipe(
  v.object({
    AuthorizationProviderId: v.optional(
      v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the authorization provider.')),
      ]),
    ),
    AuthorizationProviderType: v.intersect([
      AuthorizationProviderTypeSchema,
      v.pipe(v.any(), v.description('The authorization provider type.')),
    ]),
    DomainName: v.optional(
      v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
          ),
        ),
      ]),
    ),
    CreatedTime: v.optional(
      v.intersect([DateTimeSchema, v.pipe(v.any(), v.description('The time of creation.'))]),
    ),
  }),
  v.description('The summary of the website authorization provider.'),
)

export type WebsiteAuthorizationProviderSummary = v.InferOutput<
  typeof WebsiteAuthorizationProviderSummarySchema
>

export const WebsiteAuthorizationProvidersSummaryListSchema = v.array(
  WebsiteAuthorizationProviderSummarySchema,
)

export type WebsiteAuthorizationProvidersSummaryList = v.InferOutput<
  typeof WebsiteAuthorizationProvidersSummaryListSchema
>

export const ListWebsiteAuthorizationProvidersResponseSchema = v.partial(
  v.object({
    WebsiteAuthorizationProviders: v.intersect([
      WebsiteAuthorizationProvidersSummaryListSchema,
      v.pipe(v.any(), v.description('The website authorization providers.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
  }),
)

export type ListWebsiteAuthorizationProvidersResponse = v.InferOutput<
  typeof ListWebsiteAuthorizationProvidersResponseSchema
>

export const WebsiteCaSummarySchema = v.pipe(
  v.partial(
    v.object({
      WebsiteCaId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the CA.')),
      ]),
      CreatedTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The time when the CA was added.')),
      ]),
      DisplayName: v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The name to display.')),
      ]),
    }),
  ),
  v.description('The summary of the certificate authority (CA).'),
)

export type WebsiteCaSummary = v.InferOutput<typeof WebsiteCaSummarySchema>

export const WebsiteCaSummaryListSchema = v.array(WebsiteCaSummarySchema)

export type WebsiteCaSummaryList = v.InferOutput<typeof WebsiteCaSummaryListSchema>

export const ListWebsiteCertificateAuthoritiesResponseSchema = v.partial(
  v.object({
    WebsiteCertificateAuthorities: v.intersect([
      WebsiteCaSummaryListSchema,
      v.pipe(v.any(), v.description('Information about the certificates.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
        ),
      ),
    ]),
  }),
)

export type ListWebsiteCertificateAuthoritiesResponse = v.InferOutput<
  typeof ListWebsiteCertificateAuthoritiesResponseSchema
>

export const RestoreDomainAccessResponseSchema = v.partial(v.object({}))

export type RestoreDomainAccessResponse = v.InferOutput<typeof RestoreDomainAccessResponseSchema>

export const RevokeDomainAccessResponseSchema = v.partial(v.object({}))

export type RevokeDomainAccessResponse = v.InferOutput<typeof RevokeDomainAccessResponseSchema>

export const SignOutUserResponseSchema = v.partial(v.object({}))

export type SignOutUserResponse = v.InferOutput<typeof SignOutUserResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateAuditStreamConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateAuditStreamConfigurationResponse = v.InferOutput<
  typeof UpdateAuditStreamConfigurationResponseSchema
>

export const UpdateCompanyNetworkConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateCompanyNetworkConfigurationResponse = v.InferOutput<
  typeof UpdateCompanyNetworkConfigurationResponseSchema
>

export const UpdateDevicePolicyConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateDevicePolicyConfigurationResponse = v.InferOutput<
  typeof UpdateDevicePolicyConfigurationResponseSchema
>

export const UpdateDomainMetadataResponseSchema = v.partial(v.object({}))

export type UpdateDomainMetadataResponse = v.InferOutput<typeof UpdateDomainMetadataResponseSchema>

export const UpdateFleetMetadataResponseSchema = v.partial(v.object({}))

export type UpdateFleetMetadataResponse = v.InferOutput<typeof UpdateFleetMetadataResponseSchema>

export const UpdateIdentityProviderConfigurationResponseSchema = v.partial(v.object({}))

export type UpdateIdentityProviderConfigurationResponse = v.InferOutput<
  typeof UpdateIdentityProviderConfigurationResponseSchema
>

export const AssociateDomainRequestSchema = v.object({
  FleetArn: v.intersect([
    FleetArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
  ]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The fully qualified domain name (FQDN).')),
  ]),
  DisplayName: v.optional(
    v.intersect([DisplayNameSchema, v.pipe(v.any(), v.description('The name to display.'))]),
  ),
  AcmCertificateArn: v.intersect([
    AcmCertificateArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARN of an issued ACM certificate that is valid for the domain being associated.',
      ),
    ),
  ]),
})

export type AssociateDomainRequest = v.InferOutput<typeof AssociateDomainRequestSchema>

export const AssociateWebsiteAuthorizationProviderRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  AuthorizationProviderType: v.intersect([
    AuthorizationProviderTypeSchema,
    v.pipe(v.any(), v.description('The authorization provider type.')),
  ]),
  DomainName: v.optional(
    v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
        ),
      ),
    ]),
  ),
})

export type AssociateWebsiteAuthorizationProviderRequest = v.InferOutput<
  typeof AssociateWebsiteAuthorizationProviderRequestSchema
>

export const AssociateWebsiteCertificateAuthorityRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  Certificate: v.intersect([
    CertificateSchema,
    v.pipe(v.any(), v.description('The root certificate of the CA.')),
  ]),
  DisplayName: v.optional(
    v.intersect([
      DisplayNameSchema,
      v.pipe(v.any(), v.description('The certificate name to display.')),
    ]),
  ),
})

export type AssociateWebsiteCertificateAuthorityRequest = v.InferOutput<
  typeof AssociateWebsiteCertificateAuthorityRequestSchema
>

export const CertificateChainSchema = v.pipe(
  v.string(),
  v.regex(
    /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(32768),
)

export type CertificateChain = v.InferOutput<typeof CertificateChainSchema>

export const CreateFleetRequestSchema = v.object({
  FleetName: v.intersect([
    FleetNameSchema,
    v.pipe(v.any(), v.description('A unique name for the fleet.')),
  ]),
  DisplayName: v.optional(
    v.intersect([DisplayNameSchema, v.pipe(v.any(), v.description('The fleet name to display.'))]),
  ),
  OptimizeForEndUserLocation: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(
        v.any(),
        v.description(' The tags to add to the resource. A tag is a key-value pair.'),
      ),
    ]),
  ),
})

export type CreateFleetRequest = v.InferOutput<typeof CreateFleetRequestSchema>

export const DeleteFleetRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
})

export type DeleteFleetRequest = v.InferOutput<typeof DeleteFleetRequestSchema>

export const DescribeAuditStreamConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
})

export type DescribeAuditStreamConfigurationRequest = v.InferOutput<
  typeof DescribeAuditStreamConfigurationRequestSchema
>

export const DescribeCompanyNetworkConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
})

export type DescribeCompanyNetworkConfigurationRequest = v.InferOutput<
  typeof DescribeCompanyNetworkConfigurationRequestSchema
>

export const DescribeDevicePolicyConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
})

export type DescribeDevicePolicyConfigurationRequest = v.InferOutput<
  typeof DescribeDevicePolicyConfigurationRequestSchema
>

export const DescribeDeviceRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DeviceId: v.intersect([
    IdSchema,
    v.pipe(v.any(), v.description("A unique identifier for a registered user's device.")),
  ]),
})

export type DescribeDeviceRequest = v.InferOutput<typeof DescribeDeviceRequestSchema>

export const DescribeDomainRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain.')),
  ]),
})

export type DescribeDomainRequest = v.InferOutput<typeof DescribeDomainRequestSchema>

export const DescribeFleetMetadataRequestSchema = v.object({
  FleetArn: v.intersect([
    FleetArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
  ]),
})

export type DescribeFleetMetadataRequest = v.InferOutput<typeof DescribeFleetMetadataRequestSchema>

export const DescribeIdentityProviderConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
})

export type DescribeIdentityProviderConfigurationRequest = v.InferOutput<
  typeof DescribeIdentityProviderConfigurationRequestSchema
>

export const DescribeWebsiteCertificateAuthorityRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  WebsiteCaId: v.intersect([
    IdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the certificate authority.')),
  ]),
})

export type DescribeWebsiteCertificateAuthorityRequest = v.InferOutput<
  typeof DescribeWebsiteCertificateAuthorityRequestSchema
>

export const DisassociateDomainRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain.')),
  ]),
})

export type DisassociateDomainRequest = v.InferOutput<typeof DisassociateDomainRequestSchema>

export const DisassociateWebsiteAuthorizationProviderRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  AuthorizationProviderId: v.intersect([
    IdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the authorization provider.')),
  ]),
})

export type DisassociateWebsiteAuthorizationProviderRequest = v.InferOutput<
  typeof DisassociateWebsiteAuthorizationProviderRequestSchema
>

export const DisassociateWebsiteCertificateAuthorityRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  WebsiteCaId: v.intersect([
    IdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the CA.')),
  ]),
})

export type DisassociateWebsiteCertificateAuthorityRequest = v.InferOutput<
  typeof DisassociateWebsiteCertificateAuthorityRequestSchema
>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListDevicesRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ]),
  ),
})

export type ListDevicesRequest = v.InferOutput<typeof ListDevicesRequestSchema>

export const ListDomainsRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ]),
  ),
})

export type ListDomainsRequest = v.InferOutput<typeof ListDomainsRequestSchema>

export const ListFleetsRequestSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ]),
  }),
)

export type ListFleetsRequest = v.InferOutput<typeof ListFleetsRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListWebsiteAuthorizationProvidersRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
  ),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ]),
  ),
})

export type ListWebsiteAuthorizationProvidersRequest = v.InferOutput<
  typeof ListWebsiteAuthorizationProvidersRequestSchema
>

export const ListWebsiteCertificateAuthoritiesRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ]),
  ),
})

export type ListWebsiteCertificateAuthoritiesRequest = v.InferOutput<
  typeof ListWebsiteCertificateAuthoritiesRequestSchema
>

export const RestoreDomainAccessRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain.')),
  ]),
})

export type RestoreDomainAccessRequest = v.InferOutput<typeof RestoreDomainAccessRequestSchema>

export const RevokeDomainAccessRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain.')),
  ]),
})

export type RevokeDomainAccessRequest = v.InferOutput<typeof RevokeDomainAccessRequestSchema>

export const SignOutUserRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  Username: v.intersect([UsernameSchema, v.pipe(v.any(), v.description('The name of the user.'))]),
})

export type SignOutUserRequest = v.InferOutput<typeof SignOutUserRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description('The tags to add to the resource. A tag is a key-value pair.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAuditStreamConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  AuditStreamArn: v.optional(
    v.intersect([
      AuditStreamArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the Amazon Kinesis data stream that receives the audit events.'),
      ),
    ]),
  ),
})

export type UpdateAuditStreamConfigurationRequest = v.InferOutput<
  typeof UpdateAuditStreamConfigurationRequestSchema
>

export const UpdateCompanyNetworkConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  VpcId: v.intersect([
    VpcIdSchema,
    v.pipe(v.any(), v.description('The VPC with connectivity to associated websites.')),
  ]),
  SubnetIds: v.intersect([
    SubnetIdsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
      ),
    ),
  ]),
  SecurityGroupIds: v.intersect([
    SecurityGroupIdsSchema,
    v.pipe(
      v.any(),
      v.description('The security groups associated with access to the provided subnets.'),
    ),
  ]),
})

export type UpdateCompanyNetworkConfigurationRequest = v.InferOutput<
  typeof UpdateCompanyNetworkConfigurationRequestSchema
>

export const UpdateDevicePolicyConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DeviceCaCertificate: v.optional(
    v.intersect([
      CertificateChainSchema,
      v.pipe(
        v.any(),
        v.description(
          'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
        ),
      ),
    ]),
  ),
})

export type UpdateDevicePolicyConfigurationRequest = v.InferOutput<
  typeof UpdateDevicePolicyConfigurationRequestSchema
>

export const UpdateDomainMetadataRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain.')),
  ]),
  DisplayName: v.optional(
    v.intersect([DisplayNameSchema, v.pipe(v.any(), v.description('The name to display.'))]),
  ),
})

export type UpdateDomainMetadataRequest = v.InferOutput<typeof UpdateDomainMetadataRequestSchema>

export const UpdateFleetMetadataRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  DisplayName: v.optional(
    v.intersect([
      DisplayNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The fleet name to display. The existing DisplayName is unset if null is passed.',
        ),
      ),
    ]),
  ),
  OptimizeForEndUserLocation: v.optional(
    v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        ),
      ),
    ]),
  ),
})

export type UpdateFleetMetadataRequest = v.InferOutput<typeof UpdateFleetMetadataRequestSchema>

export const UpdateIdentityProviderConfigurationRequestSchema = v.object({
  FleetArn: v.intersect([FleetArnSchema, v.pipe(v.any(), v.description('The ARN of the fleet.'))]),
  IdentityProviderType: v.intersect([
    IdentityProviderTypeSchema,
    v.pipe(v.any(), v.description('The type of identity provider.')),
  ]),
  IdentityProviderSamlMetadata: v.optional(
    v.intersect([
      SamlMetadataSchema,
      v.pipe(
        v.any(),
        v.description(
          'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
        ),
      ),
    ]),
  ),
})

export type UpdateIdentityProviderConfigurationRequest = v.InferOutput<
  typeof UpdateIdentityProviderConfigurationRequestSchema
>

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

export const postAssociateDomainHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The Amazon Resource Name (ARN) of the fleet.'),
    ),
    DomainName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(253),
      ),
      v.description('The fully qualified domain name (FQDN).'),
    ),
    DisplayName: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('The name to display.')),
    ),
    AcmCertificateArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/,
        ),
      ),
      v.description(
        'The ARN of an issued ACM certificate that is valid for the domain being associated.',
      ),
    ),
  }),
  response: AssociateDomainResponseSchema,
})

export const postAssociateWebsiteAuthorizationProviderHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    AuthorizationProviderType: v.pipe(
      v.literal('SAML'),
      v.description('The authorization provider type.'),
    ),
    DomainName: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(253),
        ),
        v.description(
          'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
        ),
      ),
    ),
  }),
  response: AssociateWebsiteAuthorizationProviderResponseSchema,
})

export const postAssociateWebsiteCertificateAuthorityHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    Certificate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(8192),
      ),
      v.description('The root certificate of the CA.'),
    ),
    DisplayName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The certificate name to display.'),
      ),
    ),
  }),
  response: AssociateWebsiteCertificateAuthorityResponseSchema,
})

export const postCreateFleetHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/),
        v.minCodePoints(1),
        v.maxCodePoints(48),
      ),
      v.description('A unique name for the fleet.'),
    ),
    DisplayName: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('The fleet name to display.')),
    ),
    OptimizeForEndUserLocation: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description(' The tags to add to the resource. A tag is a key-value pair.'),
      ),
    ),
  }),
  response: CreateFleetResponseSchema,
})

export const postDeleteFleetHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
  }),
  response: DeleteFleetResponseSchema,
})

export const postDescribeAuditStreamConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
  }),
  response: DescribeAuditStreamConfigurationResponseSchema,
})

export const postDescribeCompanyNetworkConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
  }),
  response: DescribeCompanyNetworkConfigurationResponseSchema,
})

export const postDescribeDeviceHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    DeviceId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description("A unique identifier for a registered user's device."),
    ),
  }),
  response: DescribeDeviceResponseSchema,
})

export const postDescribeDevicePolicyConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
  }),
  response: DescribeDevicePolicyConfigurationResponseSchema,
})

export const postDescribeDomainHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    DomainName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(253),
      ),
      v.description('The name of the domain.'),
    ),
  }),
  response: DescribeDomainResponseSchema,
})

export const postDescribeFleetMetadataHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The Amazon Resource Name (ARN) of the fleet.'),
    ),
  }),
  response: DescribeFleetMetadataResponseSchema,
})

export const postDescribeIdentityProviderConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
  }),
  response: DescribeIdentityProviderConfigurationResponseSchema,
})

export const postDescribeWebsiteCertificateAuthorityHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    WebsiteCaId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('A unique identifier for the certificate authority.'),
    ),
  }),
  response: DescribeWebsiteCertificateAuthorityResponseSchema,
})

export const postDisassociateDomainHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    DomainName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(253),
      ),
      v.description('The name of the domain.'),
    ),
  }),
  response: DisassociateDomainResponseSchema,
})

export const postDisassociateWebsiteAuthorizationProviderHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    AuthorizationProviderId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('A unique identifier for the authorization provider.'),
    ),
  }),
  response: DisassociateWebsiteAuthorizationProviderResponseSchema,
})

export const postDisassociateWebsiteCertificateAuthorityHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    WebsiteCaId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('A unique identifier for the CA.'),
    ),
  }),
  response: DisassociateWebsiteCertificateAuthorityResponseSchema,
})

export const postListDevicesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ),
  }),
  response: ListDevicesResponseSchema,
})

export const postListDomainsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ),
  }),
  response: ListDomainsResponseSchema,
})

export const postListFleetsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      NextToken: v.pipe(
        v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
      MaxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    }),
  ),
  response: ListFleetsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({ ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description('The tags to add to the resource. A tag is a key-value pair.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(50),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})

export const postListWebsiteAuthorizationProvidersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
        v.description(
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ),
  }),
  response: ListWebsiteAuthorizationProvidersResponseSchema,
})

export const postListWebsiteCertificateAuthoritiesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    MaxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('The maximum number of results to be included in the next page.'),
      ),
    ),
    NextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
        v.description(
          'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
        ),
      ),
    ),
  }),
  response: ListWebsiteCertificateAuthoritiesResponseSchema,
})

export const postRestoreDomainAccessHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    DomainName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(253),
      ),
      v.description('The name of the domain.'),
    ),
  }),
  response: RestoreDomainAccessResponseSchema,
})

export const postRevokeDomainAccessHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    DomainName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(253),
      ),
      v.description('The name of the domain.'),
    ),
  }),
  response: RevokeDomainAccessResponseSchema,
})

export const postSignOutUserHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    Username: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description('The name of the user.'),
    ),
  }),
  response: SignOutUserResponseSchema,
})

export const postUpdateAuditStreamConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    AuditStreamArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)),
        v.description('The ARN of the Amazon Kinesis data stream that receives the audit events.'),
      ),
    ),
  }),
  response: UpdateAuditStreamConfigurationResponseSchema,
})

export const postUpdateCompanyNetworkConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    VpcId: v.pipe(
      v.pipe(v.string(), v.regex(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)),
      v.description('The VPC with connectivity to associated websites.'),
    ),
    SubnetIds: v.pipe(
      v.array(SubnetIdSchema),
      v.description(
        'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
      ),
    ),
    SecurityGroupIds: v.pipe(
      v.pipe(v.array(SecurityGroupIdSchema), v.maxLength(5)),
      v.description('The security groups associated with access to the provided subnets.'),
    ),
  }),
  response: UpdateCompanyNetworkConfigurationResponseSchema,
})

export const postUpdateDevicePolicyConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    DeviceCaCertificate: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(32768),
        ),
        v.description(
          'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
        ),
      ),
    ),
  }),
  response: UpdateDevicePolicyConfigurationResponseSchema,
})

export const postUpdateDomainMetadataHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    DomainName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(253),
      ),
      v.description('The name of the domain.'),
    ),
    DisplayName: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(100)), v.description('The name to display.')),
    ),
  }),
  response: UpdateDomainMetadataResponseSchema,
})

export const postUpdateFleetMetadataHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    DisplayName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description(
          'The fleet name to display. The existing DisplayName is unset if null is passed.',
        ),
      ),
    ),
    OptimizeForEndUserLocation: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
        ),
      ),
    ),
  }),
  response: UpdateFleetMetadataResponseSchema,
})

export const postUpdateIdentityProviderConfigurationHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    FleetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description('The ARN of the fleet.'),
    ),
    IdentityProviderType: v.pipe(
      v.literal('SAML'),
      v.description('The type of identity provider.'),
    ),
    IdentityProviderSamlMetadata: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(204800)),
        v.description(
          'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
        ),
      ),
    ),
  }),
  response: UpdateIdentityProviderConfigurationResponseSchema,
})
