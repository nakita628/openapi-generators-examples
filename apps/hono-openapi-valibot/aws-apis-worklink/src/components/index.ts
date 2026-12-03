import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AssociateDomainResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateDomainResponse' }),
)

export type AssociateDomainResponse = v.InferOutput<typeof AssociateDomainResponseSchema>

export const UnauthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnauthorizedException' }),
)

export type UnauthorizedException = v.InferOutput<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerErrorException' }),
)

export type InternalServerErrorException = v.InferOutput<typeof InternalServerErrorExceptionSchema>

export const InvalidRequestExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequestException' }),
)

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceAlreadyExistsException' }),
)

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const TooManyRequestsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRequestsException' }),
)

export type TooManyRequestsException = v.InferOutput<typeof TooManyRequestsExceptionSchema>

export const IdSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'Id' }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const AssociateWebsiteAuthorizationProviderResponseSchema = v.pipe(
  v.partial(
    v.object({
      AuthorizationProviderId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the authorization provider.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateWebsiteAuthorizationProviderResponse' }),
)

export type AssociateWebsiteAuthorizationProviderResponse = v.InferOutput<
  typeof AssociateWebsiteAuthorizationProviderResponseSchema
>

export const AssociateWebsiteCertificateAuthorityResponseSchema = v.pipe(
  v.partial(
    v.object({
      WebsiteCaId: v.intersect([
        IdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the CA.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AssociateWebsiteCertificateAuthorityResponse' }),
)

export type AssociateWebsiteCertificateAuthorityResponse = v.InferOutput<
  typeof AssociateWebsiteCertificateAuthorityResponseSchema
>

export const FleetArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'FleetArn' }),
)

export type FleetArn = v.InferOutput<typeof FleetArnSchema>

export const CreateFleetResponseSchema = v.pipe(
  v.partial(
    v.object({
      FleetArn: v.intersect([
        FleetArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFleetResponse' }),
)

export type CreateFleetResponse = v.InferOutput<typeof CreateFleetResponseSchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const DeleteFleetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFleetResponse' }),
)

export type DeleteFleetResponse = v.InferOutput<typeof DeleteFleetResponseSchema>

export const AuditStreamArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)),
  v.metadata({ ref: 'AuditStreamArn' }),
)

export type AuditStreamArn = v.InferOutput<typeof AuditStreamArnSchema>

export const DescribeAuditStreamConfigurationResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeAuditStreamConfigurationResponse' }),
)

export type DescribeAuditStreamConfigurationResponse = v.InferOutput<
  typeof DescribeAuditStreamConfigurationResponseSchema
>

export const VpcIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)),
  v.metadata({ ref: 'VpcId' }),
)

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const SubnetIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)),
  v.metadata({ ref: 'SubnetId' }),
)

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdsSchema = v.pipe(v.array(SubnetIdSchema), v.metadata({ ref: 'SubnetIds' }))

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)),
  v.metadata({ ref: 'SecurityGroupId' }),
)

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = v.pipe(
  v.pipe(v.array(SecurityGroupIdSchema), v.maxLength(5)),
  v.metadata({ ref: 'SecurityGroupIds' }),
)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const DescribeCompanyNetworkConfigurationResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeCompanyNetworkConfigurationResponse' }),
)

export type DescribeCompanyNetworkConfigurationResponse = v.InferOutput<
  typeof DescribeCompanyNetworkConfigurationResponseSchema
>

export const DeviceStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'SIGNED_OUT']),
  v.metadata({ ref: 'DeviceStatus' }),
)

export type DeviceStatus = v.InferOutput<typeof DeviceStatusSchema>

export const DeviceModelSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DeviceModel' }),
)

export type DeviceModel = v.InferOutput<typeof DeviceModelSchema>

export const DeviceManufacturerSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DeviceManufacturer' }),
)

export type DeviceManufacturer = v.InferOutput<typeof DeviceManufacturerSchema>

export const DeviceOperatingSystemNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DeviceOperatingSystemName' }),
)

export type DeviceOperatingSystemName = v.InferOutput<typeof DeviceOperatingSystemNameSchema>

export const DeviceOperatingSystemVersionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DeviceOperatingSystemVersion' }),
)

export type DeviceOperatingSystemVersion = v.InferOutput<typeof DeviceOperatingSystemVersionSchema>

export const DevicePatchLevelSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'DevicePatchLevel' }),
)

export type DevicePatchLevel = v.InferOutput<typeof DevicePatchLevelSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const UsernameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'Username' }),
)

export type Username = v.InferOutput<typeof UsernameSchema>

export const DescribeDeviceResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeDeviceResponse' }),
)

export type DescribeDeviceResponse = v.InferOutput<typeof DescribeDeviceResponseSchema>

export const CertificateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(8192),
  ),
  v.metadata({ ref: 'Certificate' }),
)

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const DescribeDevicePolicyConfigurationResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeDevicePolicyConfigurationResponse' }),
)

export type DescribeDevicePolicyConfigurationResponse = v.InferOutput<
  typeof DescribeDevicePolicyConfigurationResponseSchema
>

export const DomainNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(253),
  ),
  v.metadata({ ref: 'DomainName' }),
)

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const DisplayNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(100)),
  v.metadata({ ref: 'DisplayName' }),
)

export type DisplayName = v.InferOutput<typeof DisplayNameSchema>

export const DomainStatusSchema = v.pipe(
  v.picklist([
    'PENDING_VALIDATION',
    'ASSOCIATING',
    'ACTIVE',
    'INACTIVE',
    'DISASSOCIATING',
    'DISASSOCIATED',
    'FAILED_TO_ASSOCIATE',
    'FAILED_TO_DISASSOCIATE',
  ]),
  v.metadata({ ref: 'DomainStatus' }),
)

export type DomainStatus = v.InferOutput<typeof DomainStatusSchema>

export const AcmCertificateArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/),
  ),
  v.metadata({ ref: 'AcmCertificateArn' }),
)

export type AcmCertificateArn = v.InferOutput<typeof AcmCertificateArnSchema>

export const DescribeDomainResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeDomainResponse' }),
)

export type DescribeDomainResponse = v.InferOutput<typeof DescribeDomainResponseSchema>

export const FleetNameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/),
    v.minCodePoints(1),
    v.maxCodePoints(48),
  ),
  v.metadata({ ref: 'FleetName' }),
)

export type FleetName = v.InferOutput<typeof FleetNameSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'Boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const CompanyCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'CompanyCode' }),
)

export type CompanyCode = v.InferOutput<typeof CompanyCodeSchema>

export const FleetStatusSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'DELETING', 'DELETED', 'FAILED_TO_CREATE', 'FAILED_TO_DELETE']),
  v.metadata({ ref: 'FleetStatus' }),
)

export type FleetStatus = v.InferOutput<typeof FleetStatusSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const DescribeFleetMetadataResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeFleetMetadataResponse' }),
)

export type DescribeFleetMetadataResponse = v.InferOutput<
  typeof DescribeFleetMetadataResponseSchema
>

export const IdentityProviderTypeSchema = v.pipe(
  v.literal('SAML'),
  v.metadata({ ref: 'IdentityProviderType' }),
)

export type IdentityProviderType = v.InferOutput<typeof IdentityProviderTypeSchema>

export const SamlMetadataSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(204800)),
  v.metadata({ ref: 'SamlMetadata' }),
)

export type SamlMetadata = v.InferOutput<typeof SamlMetadataSchema>

export const DescribeIdentityProviderConfigurationResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeIdentityProviderConfigurationResponse' }),
)

export type DescribeIdentityProviderConfigurationResponse = v.InferOutput<
  typeof DescribeIdentityProviderConfigurationResponseSchema
>

export const DescribeWebsiteCertificateAuthorityResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeWebsiteCertificateAuthorityResponse' }),
)

export type DescribeWebsiteCertificateAuthorityResponse = v.InferOutput<
  typeof DescribeWebsiteCertificateAuthorityResponseSchema
>

export const DisassociateDomainResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateDomainResponse' }),
)

export type DisassociateDomainResponse = v.InferOutput<typeof DisassociateDomainResponseSchema>

export const DisassociateWebsiteAuthorizationProviderResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWebsiteAuthorizationProviderResponse' }),
)

export type DisassociateWebsiteAuthorizationProviderResponse = v.InferOutput<
  typeof DisassociateWebsiteAuthorizationProviderResponseSchema
>

export const DisassociateWebsiteCertificateAuthorityResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DisassociateWebsiteCertificateAuthorityResponse' }),
)

export type DisassociateWebsiteCertificateAuthorityResponse = v.InferOutput<
  typeof DisassociateWebsiteCertificateAuthorityResponseSchema
>

export const DeviceSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DeviceSummary' }),
)

export type DeviceSummary = v.InferOutput<typeof DeviceSummarySchema>

export const DeviceSummaryListSchema = v.pipe(
  v.array(DeviceSummarySchema),
  v.metadata({ ref: 'DeviceSummaryList' }),
)

export type DeviceSummaryList = v.InferOutput<typeof DeviceSummaryListSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\w\-]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListDevicesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListDevicesResponse' }),
)

export type ListDevicesResponse = v.InferOutput<typeof ListDevicesResponseSchema>

export const DomainSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DomainSummary' }),
)

export type DomainSummary = v.InferOutput<typeof DomainSummarySchema>

export const DomainSummaryListSchema = v.pipe(
  v.array(DomainSummarySchema),
  v.metadata({ ref: 'DomainSummaryList' }),
)

export type DomainSummaryList = v.InferOutput<typeof DomainSummaryListSchema>

export const ListDomainsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListDomainsResponse' }),
)

export type ListDomainsResponse = v.InferOutput<typeof ListDomainsResponseSchema>

export const FleetSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FleetSummary' }),
)

export type FleetSummary = v.InferOutput<typeof FleetSummarySchema>

export const FleetSummaryListSchema = v.pipe(
  v.array(FleetSummarySchema),
  v.metadata({ ref: 'FleetSummaryList' }),
)

export type FleetSummaryList = v.InferOutput<typeof FleetSummaryListSchema>

export const ListFleetsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListFleetsResponse' }),
)

export type ListFleetsResponse = v.InferOutput<typeof ListFleetsResponseSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description('The tags attached to the resource. A tag is a key-value pair.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const AuthorizationProviderTypeSchema = v.pipe(
  v.literal('SAML'),
  v.metadata({ ref: 'AuthorizationProviderType' }),
)

export type AuthorizationProviderType = v.InferOutput<typeof AuthorizationProviderTypeSchema>

export const WebsiteAuthorizationProviderSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WebsiteAuthorizationProviderSummary' }),
)

export type WebsiteAuthorizationProviderSummary = v.InferOutput<
  typeof WebsiteAuthorizationProviderSummarySchema
>

export const WebsiteAuthorizationProvidersSummaryListSchema = v.pipe(
  v.array(WebsiteAuthorizationProviderSummarySchema),
  v.metadata({ ref: 'WebsiteAuthorizationProvidersSummaryList' }),
)

export type WebsiteAuthorizationProvidersSummaryList = v.InferOutput<
  typeof WebsiteAuthorizationProvidersSummaryListSchema
>

export const ListWebsiteAuthorizationProvidersResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListWebsiteAuthorizationProvidersResponse' }),
)

export type ListWebsiteAuthorizationProvidersResponse = v.InferOutput<
  typeof ListWebsiteAuthorizationProvidersResponseSchema
>

export const WebsiteCaSummarySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'WebsiteCaSummary' }),
)

export type WebsiteCaSummary = v.InferOutput<typeof WebsiteCaSummarySchema>

export const WebsiteCaSummaryListSchema = v.pipe(
  v.array(WebsiteCaSummarySchema),
  v.metadata({ ref: 'WebsiteCaSummaryList' }),
)

export type WebsiteCaSummaryList = v.InferOutput<typeof WebsiteCaSummaryListSchema>

export const ListWebsiteCertificateAuthoritiesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListWebsiteCertificateAuthoritiesResponse' }),
)

export type ListWebsiteCertificateAuthoritiesResponse = v.InferOutput<
  typeof ListWebsiteCertificateAuthoritiesResponseSchema
>

export const RestoreDomainAccessResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RestoreDomainAccessResponse' }),
)

export type RestoreDomainAccessResponse = v.InferOutput<typeof RestoreDomainAccessResponseSchema>

export const RevokeDomainAccessResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'RevokeDomainAccessResponse' }),
)

export type RevokeDomainAccessResponse = v.InferOutput<typeof RevokeDomainAccessResponseSchema>

export const SignOutUserResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'SignOutUserResponse' }),
)

export type SignOutUserResponse = v.InferOutput<typeof SignOutUserResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateAuditStreamConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateAuditStreamConfigurationResponse' }),
)

export type UpdateAuditStreamConfigurationResponse = v.InferOutput<
  typeof UpdateAuditStreamConfigurationResponseSchema
>

export const UpdateCompanyNetworkConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateCompanyNetworkConfigurationResponse' }),
)

export type UpdateCompanyNetworkConfigurationResponse = v.InferOutput<
  typeof UpdateCompanyNetworkConfigurationResponseSchema
>

export const UpdateDevicePolicyConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDevicePolicyConfigurationResponse' }),
)

export type UpdateDevicePolicyConfigurationResponse = v.InferOutput<
  typeof UpdateDevicePolicyConfigurationResponseSchema
>

export const UpdateDomainMetadataResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDomainMetadataResponse' }),
)

export type UpdateDomainMetadataResponse = v.InferOutput<typeof UpdateDomainMetadataResponseSchema>

export const UpdateFleetMetadataResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateFleetMetadataResponse' }),
)

export type UpdateFleetMetadataResponse = v.InferOutput<typeof UpdateFleetMetadataResponseSchema>

export const UpdateIdentityProviderConfigurationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateIdentityProviderConfigurationResponse' }),
)

export type UpdateIdentityProviderConfigurationResponse = v.InferOutput<
  typeof UpdateIdentityProviderConfigurationResponseSchema
>

export const AssociateDomainRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'AssociateDomainRequest' }),
)

export type AssociateDomainRequest = v.InferOutput<typeof AssociateDomainRequestSchema>

export const AssociateWebsiteAuthorizationProviderRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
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
  }),
  v.metadata({ ref: 'AssociateWebsiteAuthorizationProviderRequest' }),
)

export type AssociateWebsiteAuthorizationProviderRequest = v.InferOutput<
  typeof AssociateWebsiteAuthorizationProviderRequestSchema
>

export const AssociateWebsiteCertificateAuthorityRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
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
  }),
  v.metadata({ ref: 'AssociateWebsiteCertificateAuthorityRequest' }),
)

export type AssociateWebsiteCertificateAuthorityRequest = v.InferOutput<
  typeof AssociateWebsiteCertificateAuthorityRequestSchema
>

export const CertificateChainSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
    ),
    v.minCodePoints(1),
    v.maxCodePoints(32768),
  ),
  v.metadata({ ref: 'CertificateChain' }),
)

export type CertificateChain = v.InferOutput<typeof CertificateChainSchema>

export const CreateFleetRequestSchema = v.pipe(
  v.object({
    FleetName: v.intersect([
      FleetNameSchema,
      v.pipe(v.any(), v.description('A unique name for the fleet.')),
    ]),
    DisplayName: v.optional(
      v.intersect([
        DisplayNameSchema,
        v.pipe(v.any(), v.description('The fleet name to display.')),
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
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(
          v.any(),
          v.description(' The tags to add to the resource. A tag is a key-value pair.'),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateFleetRequest' }),
)

export type CreateFleetRequest = v.InferOutput<typeof CreateFleetRequestSchema>

export const DeleteFleetRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteFleetRequest' }),
)

export type DeleteFleetRequest = v.InferOutput<typeof DeleteFleetRequestSchema>

export const DescribeAuditStreamConfigurationRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeAuditStreamConfigurationRequest' }),
)

export type DescribeAuditStreamConfigurationRequest = v.InferOutput<
  typeof DescribeAuditStreamConfigurationRequestSchema
>

export const DescribeCompanyNetworkConfigurationRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeCompanyNetworkConfigurationRequest' }),
)

export type DescribeCompanyNetworkConfigurationRequest = v.InferOutput<
  typeof DescribeCompanyNetworkConfigurationRequestSchema
>

export const DescribeDevicePolicyConfigurationRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeDevicePolicyConfigurationRequest' }),
)

export type DescribeDevicePolicyConfigurationRequest = v.InferOutput<
  typeof DescribeDevicePolicyConfigurationRequestSchema
>

export const DescribeDeviceRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
    DeviceId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description("A unique identifier for a registered user's device.")),
    ]),
  }),
  v.metadata({ ref: 'DescribeDeviceRequest' }),
)

export type DescribeDeviceRequest = v.InferOutput<typeof DescribeDeviceRequestSchema>

export const DescribeDomainRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeDomainRequest' }),
)

export type DescribeDomainRequest = v.InferOutput<typeof DescribeDomainRequestSchema>

export const DescribeFleetMetadataRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the fleet.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeFleetMetadataRequest' }),
)

export type DescribeFleetMetadataRequest = v.InferOutput<typeof DescribeFleetMetadataRequestSchema>

export const DescribeIdentityProviderConfigurationRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeIdentityProviderConfigurationRequest' }),
)

export type DescribeIdentityProviderConfigurationRequest = v.InferOutput<
  typeof DescribeIdentityProviderConfigurationRequestSchema
>

export const DescribeWebsiteCertificateAuthorityRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
    WebsiteCaId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the certificate authority.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeWebsiteCertificateAuthorityRequest' }),
)

export type DescribeWebsiteCertificateAuthorityRequest = v.InferOutput<
  typeof DescribeWebsiteCertificateAuthorityRequestSchema
>

export const DisassociateDomainRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateDomainRequest' }),
)

export type DisassociateDomainRequest = v.InferOutput<typeof DisassociateDomainRequestSchema>

export const DisassociateWebsiteAuthorizationProviderRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
    AuthorizationProviderId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the authorization provider.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateWebsiteAuthorizationProviderRequest' }),
)

export type DisassociateWebsiteAuthorizationProviderRequest = v.InferOutput<
  typeof DisassociateWebsiteAuthorizationProviderRequestSchema
>

export const DisassociateWebsiteCertificateAuthorityRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
    WebsiteCaId: v.intersect([
      IdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the CA.')),
    ]),
  }),
  v.metadata({ ref: 'DisassociateWebsiteCertificateAuthorityRequest' }),
)

export type DisassociateWebsiteCertificateAuthorityRequest = v.InferOutput<
  typeof DisassociateWebsiteCertificateAuthorityRequestSchema
>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListDevicesRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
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
  }),
  v.metadata({ ref: 'ListDevicesRequest' }),
)

export type ListDevicesRequest = v.InferOutput<typeof ListDevicesRequestSchema>

export const ListDomainsRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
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
  }),
  v.metadata({ ref: 'ListDomainsRequest' }),
)

export type ListDomainsRequest = v.InferOutput<typeof ListDomainsRequestSchema>

export const ListFleetsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ListFleetsRequest' }),
)

export type ListFleetsRequest = v.InferOutput<typeof ListFleetsRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ListWebsiteAuthorizationProvidersRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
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
  }),
  v.metadata({ ref: 'ListWebsiteAuthorizationProvidersRequest' }),
)

export type ListWebsiteAuthorizationProvidersRequest = v.InferOutput<
  typeof ListWebsiteAuthorizationProvidersRequestSchema
>

export const ListWebsiteCertificateAuthoritiesRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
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
  }),
  v.metadata({ ref: 'ListWebsiteCertificateAuthoritiesRequest' }),
)

export type ListWebsiteCertificateAuthoritiesRequest = v.InferOutput<
  typeof ListWebsiteCertificateAuthoritiesRequestSchema
>

export const RestoreDomainAccessRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain.')),
    ]),
  }),
  v.metadata({ ref: 'RestoreDomainAccessRequest' }),
)

export type RestoreDomainAccessRequest = v.InferOutput<typeof RestoreDomainAccessRequestSchema>

export const RevokeDomainAccessRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain.')),
    ]),
  }),
  v.metadata({ ref: 'RevokeDomainAccessRequest' }),
)

export type RevokeDomainAccessRequest = v.InferOutput<typeof RevokeDomainAccessRequestSchema>

export const SignOutUserRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
    Username: v.intersect([
      UsernameSchema,
      v.pipe(v.any(), v.description('The name of the user.')),
    ]),
  }),
  v.metadata({ ref: 'SignOutUserRequest' }),
)

export type SignOutUserRequest = v.InferOutput<typeof SignOutUserRequestSchema>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('The tags to add to the resource. A tag is a key-value pair.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAuditStreamConfigurationRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
    AuditStreamArn: v.optional(
      v.intersect([
        AuditStreamArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the Amazon Kinesis data stream that receives the audit events.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateAuditStreamConfigurationRequest' }),
)

export type UpdateAuditStreamConfigurationRequest = v.InferOutput<
  typeof UpdateAuditStreamConfigurationRequestSchema
>

export const UpdateCompanyNetworkConfigurationRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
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
  v.metadata({ ref: 'UpdateCompanyNetworkConfigurationRequest' }),
)

export type UpdateCompanyNetworkConfigurationRequest = v.InferOutput<
  typeof UpdateCompanyNetworkConfigurationRequestSchema
>

export const UpdateDevicePolicyConfigurationRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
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
  }),
  v.metadata({ ref: 'UpdateDevicePolicyConfigurationRequest' }),
)

export type UpdateDevicePolicyConfigurationRequest = v.InferOutput<
  typeof UpdateDevicePolicyConfigurationRequestSchema
>

export const UpdateDomainMetadataRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain.')),
    ]),
    DisplayName: v.optional(
      v.intersect([DisplayNameSchema, v.pipe(v.any(), v.description('The name to display.'))]),
    ),
  }),
  v.metadata({ ref: 'UpdateDomainMetadataRequest' }),
)

export type UpdateDomainMetadataRequest = v.InferOutput<typeof UpdateDomainMetadataRequestSchema>

export const UpdateFleetMetadataRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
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
  }),
  v.metadata({ ref: 'UpdateFleetMetadataRequest' }),
)

export type UpdateFleetMetadataRequest = v.InferOutput<typeof UpdateFleetMetadataRequestSchema>

export const UpdateIdentityProviderConfigurationRequestSchema = v.pipe(
  v.object({
    FleetArn: v.intersect([
      FleetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the fleet.')),
    ]),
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
  }),
  v.metadata({ ref: 'UpdateIdentityProviderConfigurationRequest' }),
)

export type UpdateIdentityProviderConfigurationRequest = v.InferOutput<
  typeof UpdateIdentityProviderConfigurationRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
