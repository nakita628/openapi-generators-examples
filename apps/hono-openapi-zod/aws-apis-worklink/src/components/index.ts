import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AssociateDomainResponseSchema = z.object({}).meta({ ref: 'AssociateDomainResponse' })

export type AssociateDomainResponse = z.infer<typeof AssociateDomainResponseSchema>

export const UnauthorizedExceptionSchema = z.any().meta({ ref: 'UnauthorizedException' })

export type UnauthorizedException = z.infer<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = z
  .any()
  .meta({ ref: 'InternalServerErrorException' })

export type InternalServerErrorException = z.infer<typeof InternalServerErrorExceptionSchema>

export const InvalidRequestExceptionSchema = z.any().meta({ ref: 'InvalidRequestException' })

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = z
  .any()
  .meta({ ref: 'ResourceAlreadyExistsException' })

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const TooManyRequestsExceptionSchema = z.any().meta({ ref: 'TooManyRequestsException' })

export type TooManyRequestsException = z.infer<typeof TooManyRequestsExceptionSchema>

export const IdSchema = z.string().min(1).max(256).meta({ ref: 'Id' })

export type Id = z.infer<typeof IdSchema>

export const AssociateWebsiteAuthorizationProviderResponseSchema = z
  .object({
    AuthorizationProviderId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'A unique identifier for the authorization provider.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateWebsiteAuthorizationProviderResponse' })

export type AssociateWebsiteAuthorizationProviderResponse = z.infer<
  typeof AssociateWebsiteAuthorizationProviderResponseSchema
>

export const AssociateWebsiteCertificateAuthorityResponseSchema = z
  .object({
    WebsiteCaId: z
      .intersection(IdSchema, z.any().meta({ description: 'A unique identifier for the CA.' }))
      .exactOptional(),
  })
  .meta({ ref: 'AssociateWebsiteCertificateAuthorityResponse' })

export type AssociateWebsiteCertificateAuthorityResponse = z.infer<
  typeof AssociateWebsiteCertificateAuthorityResponseSchema
>

export const FleetArnSchema = z.string().min(20).max(2048).meta({ ref: 'FleetArn' })

export type FleetArn = z.infer<typeof FleetArnSchema>

export const CreateFleetResponseSchema = z
  .object({
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateFleetResponse' })

export type CreateFleetResponse = z.infer<typeof CreateFleetResponseSchema>

export const TagValueSchema = z.string().max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const DeleteFleetResponseSchema = z.object({}).meta({ ref: 'DeleteFleetResponse' })

export type DeleteFleetResponse = z.infer<typeof DeleteFleetResponseSchema>

export const AuditStreamArnSchema = z
  .string()
  .regex(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/)
  .meta({ ref: 'AuditStreamArn' })

export type AuditStreamArn = z.infer<typeof AuditStreamArnSchema>

export const DescribeAuditStreamConfigurationResponseSchema = z
  .object({
    AuditStreamArn: z
      .intersection(
        AuditStreamArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Amazon Kinesis data stream that will receive the audit events.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeAuditStreamConfigurationResponse' })

export type DescribeAuditStreamConfigurationResponse = z.infer<
  typeof DescribeAuditStreamConfigurationResponseSchema
>

export const VpcIdSchema = z
  .string()
  .regex(/^vpc-([0-9a-f]{8}|[0-9a-f]{17})$/)
  .meta({ ref: 'VpcId' })

export type VpcId = z.infer<typeof VpcIdSchema>

export const SubnetIdSchema = z
  .string()
  .regex(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)
  .meta({ ref: 'SubnetId' })

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetIdsSchema = z.array(SubnetIdSchema).meta({ ref: 'SubnetIds' })

export type SubnetIds = z.infer<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = z
  .string()
  .regex(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)
  .meta({ ref: 'SecurityGroupId' })

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = z
  .array(SecurityGroupIdSchema)
  .max(5)
  .meta({ ref: 'SecurityGroupIds' })

export type SecurityGroupIds = z.infer<typeof SecurityGroupIdsSchema>

export const DescribeCompanyNetworkConfigurationResponseSchema = z
  .object({
    VpcId: z
      .intersection(
        VpcIdSchema,
        z.any().meta({ description: 'The VPC with connectivity to associated websites.' }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        SubnetIdsSchema,
        z
          .any()
          .meta({
            description:
              'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsSchema,
        z
          .any()
          .meta({
            description: 'The security groups associated with access to the provided subnets.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeCompanyNetworkConfigurationResponse' })

export type DescribeCompanyNetworkConfigurationResponse = z.infer<
  typeof DescribeCompanyNetworkConfigurationResponseSchema
>

export const DeviceStatusSchema = z.enum(['ACTIVE', 'SIGNED_OUT']).meta({ ref: 'DeviceStatus' })

export type DeviceStatus = z.infer<typeof DeviceStatusSchema>

export const DeviceModelSchema = z.string().min(1).max(256).meta({ ref: 'DeviceModel' })

export type DeviceModel = z.infer<typeof DeviceModelSchema>

export const DeviceManufacturerSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({ ref: 'DeviceManufacturer' })

export type DeviceManufacturer = z.infer<typeof DeviceManufacturerSchema>

export const DeviceOperatingSystemNameSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({ ref: 'DeviceOperatingSystemName' })

export type DeviceOperatingSystemName = z.infer<typeof DeviceOperatingSystemNameSchema>

export const DeviceOperatingSystemVersionSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({ ref: 'DeviceOperatingSystemVersion' })

export type DeviceOperatingSystemVersion = z.infer<typeof DeviceOperatingSystemVersionSchema>

export const DevicePatchLevelSchema = z.string().min(1).max(256).meta({ ref: 'DevicePatchLevel' })

export type DevicePatchLevel = z.infer<typeof DevicePatchLevelSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'DateTime' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const UsernameSchema = z.string().min(1).max(256).meta({ ref: 'Username' })

export type Username = z.infer<typeof UsernameSchema>

export const DescribeDeviceResponseSchema = z
  .object({
    Status: z
      .intersection(
        DeviceStatusSchema,
        z.any().meta({ description: 'The current state of the device.' }),
      )
      .exactOptional(),
    Model: z
      .intersection(DeviceModelSchema, z.any().meta({ description: 'The model of the device.' }))
      .exactOptional(),
    Manufacturer: z
      .intersection(
        DeviceManufacturerSchema,
        z.any().meta({ description: 'The manufacturer of the device.' }),
      )
      .exactOptional(),
    OperatingSystem: z
      .intersection(
        DeviceOperatingSystemNameSchema,
        z.any().meta({ description: 'The operating system of the device.' }),
      )
      .exactOptional(),
    OperatingSystemVersion: z
      .intersection(
        DeviceOperatingSystemVersionSchema,
        z.any().meta({ description: 'The operating system version of the device.' }),
      )
      .exactOptional(),
    PatchLevel: z
      .intersection(
        DevicePatchLevelSchema,
        z.any().meta({ description: 'The operating system patch level of the device.' }),
      )
      .exactOptional(),
    FirstAccessedTime: z
      .intersection(
        DateTimeSchema,
        z
          .any()
          .meta({ description: 'The date that the device first signed in to Amazon WorkLink.' }),
      )
      .exactOptional(),
    LastAccessedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date that the device last accessed Amazon WorkLink.' }),
      )
      .exactOptional(),
    Username: z
      .intersection(
        UsernameSchema,
        z.any().meta({ description: 'The user name associated with the device.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDeviceResponse' })

export type DescribeDeviceResponse = z.infer<typeof DescribeDeviceResponseSchema>

export const CertificateSchema = z
  .string()
  .regex(
    /-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .min(1)
  .max(8192)
  .meta({ ref: 'Certificate' })

export type Certificate = z.infer<typeof CertificateSchema>

export const DescribeDevicePolicyConfigurationResponseSchema = z
  .object({
    DeviceCaCertificate: z
      .intersection(
        CertificateSchema,
        z
          .any()
          .meta({
            description:
              'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDevicePolicyConfigurationResponse' })

export type DescribeDevicePolicyConfigurationResponse = z.infer<
  typeof DescribeDevicePolicyConfigurationResponseSchema
>

export const DomainNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/)
  .min(1)
  .max(253)
  .meta({ ref: 'DomainName' })

export type DomainName = z.infer<typeof DomainNameSchema>

export const DisplayNameSchema = z.string().max(100).meta({ ref: 'DisplayName' })

export type DisplayName = z.infer<typeof DisplayNameSchema>

export const DomainStatusSchema = z
  .enum([
    'PENDING_VALIDATION',
    'ASSOCIATING',
    'ACTIVE',
    'INACTIVE',
    'DISASSOCIATING',
    'DISASSOCIATED',
    'FAILED_TO_ASSOCIATE',
    'FAILED_TO_DISASSOCIATE',
  ])
  .meta({ ref: 'DomainStatus' })

export type DomainStatus = z.infer<typeof DomainStatusSchema>

export const AcmCertificateArnSchema = z
  .string()
  .regex(/arn:[\w+=\/,.@-]+:[\w+=\/,.@-]+:[\w+=\/,.@-]*:[0-9]+:[\w+=,.@-]+(\/[\w+=\/,.@-]+)*/)
  .meta({ ref: 'AcmCertificateArn' })

export type AcmCertificateArn = z.infer<typeof AcmCertificateArnSchema>

export const DescribeDomainResponseSchema = z
  .object({
    DomainName: z
      .intersection(DomainNameSchema, z.any().meta({ description: 'The name of the domain.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
      .exactOptional(),
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the domain was added.' }),
      )
      .exactOptional(),
    DomainStatus: z
      .intersection(
        DomainStatusSchema,
        z.any().meta({ description: 'The current state for the domain.' }),
      )
      .exactOptional(),
    AcmCertificateArn: z
      .intersection(
        AcmCertificateArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of an issued ACM certificate that is valid for the domain being associated.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDomainResponse' })

export type DescribeDomainResponse = z.infer<typeof DescribeDomainResponseSchema>

export const FleetNameSchema = z
  .string()
  .regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/)
  .min(1)
  .max(48)
  .meta({ ref: 'FleetName' })

export type FleetName = z.infer<typeof FleetNameSchema>

export const BooleanSchema = z.boolean().meta({ ref: 'Boolean' })

export type Boolean = z.infer<typeof BooleanSchema>

export const CompanyCodeSchema = z.string().min(1).max(32).meta({ ref: 'CompanyCode' })

export type CompanyCode = z.infer<typeof CompanyCodeSchema>

export const FleetStatusSchema = z
  .enum(['CREATING', 'ACTIVE', 'DELETING', 'DELETED', 'FAILED_TO_CREATE', 'FAILED_TO_DELETE'])
  .meta({ ref: 'FleetStatus' })

export type FleetStatus = z.infer<typeof FleetStatusSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagMap' })

export type TagMap = z.infer<typeof TagMapSchema>

export const DescribeFleetMetadataResponseSchema = z
  .object({
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the fleet was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the fleet was last updated.' }),
      )
      .exactOptional(),
    FleetName: z
      .intersection(FleetNameSchema, z.any().meta({ description: 'The name of the fleet.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
      .exactOptional(),
    OptimizeForEndUserLocation: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
          }),
      )
      .exactOptional(),
    CompanyCode: z
      .intersection(
        CompanyCodeSchema,
        z
          .any()
          .meta({
            description: 'The identifier used by users to sign in to the Amazon WorkLink app.',
          }),
      )
      .exactOptional(),
    FleetStatus: z
      .intersection(
        FleetStatusSchema,
        z.any().meta({ description: 'The current state of the fleet.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({ description: 'The tags attached to the resource. A tag is a key-value pair.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeFleetMetadataResponse' })

export type DescribeFleetMetadataResponse = z.infer<typeof DescribeFleetMetadataResponseSchema>

export const IdentityProviderTypeSchema = z.literal('SAML').meta({ ref: 'IdentityProviderType' })

export type IdentityProviderType = z.infer<typeof IdentityProviderTypeSchema>

export const SamlMetadataSchema = z.string().min(1).max(204800).meta({ ref: 'SamlMetadata' })

export type SamlMetadata = z.infer<typeof SamlMetadataSchema>

export const DescribeIdentityProviderConfigurationResponseSchema = z
  .object({
    IdentityProviderType: z
      .intersection(
        IdentityProviderTypeSchema,
        z.any().meta({ description: 'The type of identity provider.' }),
      )
      .exactOptional(),
    ServiceProviderSamlMetadata: z
      .intersection(
        SamlMetadataSchema,
        z
          .any()
          .meta({
            description: 'The SAML metadata document uploaded to the user’s identity provider.',
          }),
      )
      .exactOptional(),
    IdentityProviderSamlMetadata: z
      .intersection(
        SamlMetadataSchema,
        z
          .any()
          .meta({
            description: 'The SAML metadata document provided by the user’s identity provider.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeIdentityProviderConfigurationResponse' })

export type DescribeIdentityProviderConfigurationResponse = z.infer<
  typeof DescribeIdentityProviderConfigurationResponseSchema
>

export const DescribeWebsiteCertificateAuthorityResponseSchema = z
  .object({
    Certificate: z
      .intersection(
        CertificateSchema,
        z.any().meta({ description: 'The root certificate of the certificate authority.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time that the certificate authority was added.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z.any().meta({ description: 'The certificate name to display.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeWebsiteCertificateAuthorityResponse' })

export type DescribeWebsiteCertificateAuthorityResponse = z.infer<
  typeof DescribeWebsiteCertificateAuthorityResponseSchema
>

export const DisassociateDomainResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateDomainResponse' })

export type DisassociateDomainResponse = z.infer<typeof DisassociateDomainResponseSchema>

export const DisassociateWebsiteAuthorizationProviderResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateWebsiteAuthorizationProviderResponse' })

export type DisassociateWebsiteAuthorizationProviderResponse = z.infer<
  typeof DisassociateWebsiteAuthorizationProviderResponseSchema
>

export const DisassociateWebsiteCertificateAuthorityResponseSchema = z
  .object({})
  .meta({ ref: 'DisassociateWebsiteCertificateAuthorityResponse' })

export type DisassociateWebsiteCertificateAuthorityResponse = z.infer<
  typeof DisassociateWebsiteCertificateAuthorityResponseSchema
>

export const DeviceSummarySchema = z
  .object({
    DeviceId: z
      .intersection(IdSchema, z.any().meta({ description: 'The ID of the device.' }))
      .exactOptional(),
    DeviceStatus: z
      .intersection(DeviceStatusSchema, z.any().meta({ description: 'The status of the device.' }))
      .exactOptional(),
  })
  .meta({ description: 'The summary of devices.' })
  .meta({ ref: 'DeviceSummary' })

export type DeviceSummary = z.infer<typeof DeviceSummarySchema>

export const DeviceSummaryListSchema = z
  .array(DeviceSummarySchema)
  .meta({ ref: 'DeviceSummaryList' })

export type DeviceSummaryList = z.infer<typeof DeviceSummaryListSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[\w\-]+/)
  .min(1)
  .max(4096)
  .meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListDevicesResponseSchema = z
  .object({
    Devices: z
      .intersection(
        DeviceSummaryListSchema,
        z.any().meta({ description: 'Information about the devices.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDevicesResponse' })

export type ListDevicesResponse = z.infer<typeof ListDevicesResponseSchema>

export const DomainSummarySchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain.' }),
    ),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
      .exactOptional(),
    CreatedTime: z.intersection(
      DateTimeSchema,
      z.any().meta({ description: 'The time that the domain was created.' }),
    ),
    DomainStatus: z.intersection(
      DomainStatusSchema,
      z.any().meta({ description: 'The status of the domain.' }),
    ),
  })
  .meta({ description: 'The summary of the domain.' })
  .meta({ ref: 'DomainSummary' })

export type DomainSummary = z.infer<typeof DomainSummarySchema>

export const DomainSummaryListSchema = z
  .array(DomainSummarySchema)
  .meta({ ref: 'DomainSummaryList' })

export type DomainSummaryList = z.infer<typeof DomainSummaryListSchema>

export const ListDomainsResponseSchema = z
  .object({
    Domains: z
      .intersection(
        DomainSummaryListSchema,
        z.any().meta({ description: 'Information about the domains.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDomainsResponse' })

export type ListDomainsResponse = z.infer<typeof ListDomainsResponseSchema>

export const FleetSummarySchema = z
  .object({
    FleetArn: z
      .intersection(
        FleetArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time when the fleet was created.' }),
      )
      .exactOptional(),
    LastUpdatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time when the fleet was last updated.' }),
      )
      .exactOptional(),
    FleetName: z
      .intersection(FleetNameSchema, z.any().meta({ description: 'The name of the fleet.' }))
      .exactOptional(),
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z.any().meta({ description: 'The name of the fleet to display.' }),
      )
      .exactOptional(),
    CompanyCode: z
      .intersection(
        CompanyCodeSchema,
        z
          .any()
          .meta({
            description: 'The identifier used by users to sign into the Amazon WorkLink app.',
          }),
      )
      .exactOptional(),
    FleetStatus: z
      .intersection(FleetStatusSchema, z.any().meta({ description: 'The status of the fleet.' }))
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({ description: 'The tags attached to the resource. A tag is a key-value pair.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The summary of the fleet.' })
  .meta({ ref: 'FleetSummary' })

export type FleetSummary = z.infer<typeof FleetSummarySchema>

export const FleetSummaryListSchema = z.array(FleetSummarySchema).meta({ ref: 'FleetSummaryList' })

export type FleetSummaryList = z.infer<typeof FleetSummaryListSchema>

export const ListFleetsResponseSchema = z
  .object({
    FleetSummaryList: z
      .intersection(
        FleetSummaryListSchema,
        z.any().meta({ description: 'The summary list of the fleets.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListFleetsResponse' })

export type ListFleetsResponse = z.infer<typeof ListFleetsResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({ description: 'The tags attached to the resource. A tag is a key-value pair.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const AuthorizationProviderTypeSchema = z
  .literal('SAML')
  .meta({ ref: 'AuthorizationProviderType' })

export type AuthorizationProviderType = z.infer<typeof AuthorizationProviderTypeSchema>

export const WebsiteAuthorizationProviderSummarySchema = z
  .object({
    AuthorizationProviderId: z
      .intersection(
        IdSchema,
        z.any().meta({ description: 'A unique identifier for the authorization provider.' }),
      )
      .exactOptional(),
    AuthorizationProviderType: z.intersection(
      AuthorizationProviderTypeSchema,
      z.any().meta({ description: 'The authorization provider type.' }),
    ),
    DomainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({
            description:
              'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(DateTimeSchema, z.any().meta({ description: 'The time of creation.' }))
      .exactOptional(),
  })
  .meta({ description: 'The summary of the website authorization provider.' })
  .meta({ ref: 'WebsiteAuthorizationProviderSummary' })

export type WebsiteAuthorizationProviderSummary = z.infer<
  typeof WebsiteAuthorizationProviderSummarySchema
>

export const WebsiteAuthorizationProvidersSummaryListSchema = z
  .array(WebsiteAuthorizationProviderSummarySchema)
  .meta({ ref: 'WebsiteAuthorizationProvidersSummaryList' })

export type WebsiteAuthorizationProvidersSummaryList = z.infer<
  typeof WebsiteAuthorizationProvidersSummaryListSchema
>

export const ListWebsiteAuthorizationProvidersResponseSchema = z
  .object({
    WebsiteAuthorizationProviders: z
      .intersection(
        WebsiteAuthorizationProvidersSummaryListSchema,
        z.any().meta({ description: 'The website authorization providers.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListWebsiteAuthorizationProvidersResponse' })

export type ListWebsiteAuthorizationProvidersResponse = z.infer<
  typeof ListWebsiteAuthorizationProvidersResponseSchema
>

export const WebsiteCaSummarySchema = z
  .object({
    WebsiteCaId: z
      .intersection(IdSchema, z.any().meta({ description: 'A unique identifier for the CA.' }))
      .exactOptional(),
    CreatedTime: z
      .intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The time when the CA was added.' }),
      )
      .exactOptional(),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
      .exactOptional(),
  })
  .meta({ description: 'The summary of the certificate authority (CA).' })
  .meta({ ref: 'WebsiteCaSummary' })

export type WebsiteCaSummary = z.infer<typeof WebsiteCaSummarySchema>

export const WebsiteCaSummaryListSchema = z
  .array(WebsiteCaSummarySchema)
  .meta({ ref: 'WebsiteCaSummaryList' })

export type WebsiteCaSummaryList = z.infer<typeof WebsiteCaSummaryListSchema>

export const ListWebsiteCertificateAuthoritiesResponseSchema = z
  .object({
    WebsiteCertificateAuthorities: z
      .intersection(
        WebsiteCaSummaryListSchema,
        z.any().meta({ description: 'Information about the certificates.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation. If there are no more pages, this value is null.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListWebsiteCertificateAuthoritiesResponse' })

export type ListWebsiteCertificateAuthoritiesResponse = z.infer<
  typeof ListWebsiteCertificateAuthoritiesResponseSchema
>

export const RestoreDomainAccessResponseSchema = z
  .object({})
  .meta({ ref: 'RestoreDomainAccessResponse' })

export type RestoreDomainAccessResponse = z.infer<typeof RestoreDomainAccessResponseSchema>

export const RevokeDomainAccessResponseSchema = z
  .object({})
  .meta({ ref: 'RevokeDomainAccessResponse' })

export type RevokeDomainAccessResponse = z.infer<typeof RevokeDomainAccessResponseSchema>

export const SignOutUserResponseSchema = z.object({}).meta({ ref: 'SignOutUserResponse' })

export type SignOutUserResponse = z.infer<typeof SignOutUserResponseSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z
  .string()
  .regex(/^(?!aws:)[a-zA-Z+-=._:\/]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateAuditStreamConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateAuditStreamConfigurationResponse' })

export type UpdateAuditStreamConfigurationResponse = z.infer<
  typeof UpdateAuditStreamConfigurationResponseSchema
>

export const UpdateCompanyNetworkConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateCompanyNetworkConfigurationResponse' })

export type UpdateCompanyNetworkConfigurationResponse = z.infer<
  typeof UpdateCompanyNetworkConfigurationResponseSchema
>

export const UpdateDevicePolicyConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateDevicePolicyConfigurationResponse' })

export type UpdateDevicePolicyConfigurationResponse = z.infer<
  typeof UpdateDevicePolicyConfigurationResponseSchema
>

export const UpdateDomainMetadataResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateDomainMetadataResponse' })

export type UpdateDomainMetadataResponse = z.infer<typeof UpdateDomainMetadataResponseSchema>

export const UpdateFleetMetadataResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateFleetMetadataResponse' })

export type UpdateFleetMetadataResponse = z.infer<typeof UpdateFleetMetadataResponseSchema>

export const UpdateIdentityProviderConfigurationResponseSchema = z
  .object({})
  .meta({ ref: 'UpdateIdentityProviderConfigurationResponse' })

export type UpdateIdentityProviderConfigurationResponse = z.infer<
  typeof UpdateIdentityProviderConfigurationResponseSchema
>

export const AssociateDomainRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ),
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The fully qualified domain name (FQDN).' }),
    ),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
      .exactOptional(),
    AcmCertificateArn: z.intersection(
      AcmCertificateArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of an issued ACM certificate that is valid for the domain being associated.',
        }),
    ),
  })
  .meta({ ref: 'AssociateDomainRequest' })

export type AssociateDomainRequest = z.infer<typeof AssociateDomainRequestSchema>

export const AssociateWebsiteAuthorizationProviderRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    AuthorizationProviderType: z.intersection(
      AuthorizationProviderTypeSchema,
      z.any().meta({ description: 'The authorization provider type.' }),
    ),
    DomainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({
            description:
              'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateWebsiteAuthorizationProviderRequest' })

export type AssociateWebsiteAuthorizationProviderRequest = z.infer<
  typeof AssociateWebsiteAuthorizationProviderRequestSchema
>

export const AssociateWebsiteCertificateAuthorityRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    Certificate: z.intersection(
      CertificateSchema,
      z.any().meta({ description: 'The root certificate of the CA.' }),
    ),
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z.any().meta({ description: 'The certificate name to display.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'AssociateWebsiteCertificateAuthorityRequest' })

export type AssociateWebsiteCertificateAuthorityRequest = z.infer<
  typeof AssociateWebsiteCertificateAuthorityRequestSchema
>

export const CertificateChainSchema = z
  .string()
  .regex(
    /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
  )
  .min(1)
  .max(32768)
  .meta({ ref: 'CertificateChain' })

export type CertificateChain = z.infer<typeof CertificateChainSchema>

export const CreateFleetRequestSchema = z
  .object({
    FleetName: z.intersection(
      FleetNameSchema,
      z.any().meta({ description: 'A unique name for the fleet.' }),
    ),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The fleet name to display.' }))
      .exactOptional(),
    OptimizeForEndUserLocation: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z
          .any()
          .meta({ description: ' The tags to add to the resource. A tag is a key-value pair.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateFleetRequest' })

export type CreateFleetRequest = z.infer<typeof CreateFleetRequestSchema>

export const DeleteFleetRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
  })
  .meta({ ref: 'DeleteFleetRequest' })

export type DeleteFleetRequest = z.infer<typeof DeleteFleetRequestSchema>

export const DescribeAuditStreamConfigurationRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
  })
  .meta({ ref: 'DescribeAuditStreamConfigurationRequest' })

export type DescribeAuditStreamConfigurationRequest = z.infer<
  typeof DescribeAuditStreamConfigurationRequestSchema
>

export const DescribeCompanyNetworkConfigurationRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
  })
  .meta({ ref: 'DescribeCompanyNetworkConfigurationRequest' })

export type DescribeCompanyNetworkConfigurationRequest = z.infer<
  typeof DescribeCompanyNetworkConfigurationRequestSchema
>

export const DescribeDevicePolicyConfigurationRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
  })
  .meta({ ref: 'DescribeDevicePolicyConfigurationRequest' })

export type DescribeDevicePolicyConfigurationRequest = z.infer<
  typeof DescribeDevicePolicyConfigurationRequestSchema
>

export const DescribeDeviceRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    DeviceId: z.intersection(
      IdSchema,
      z.any().meta({ description: "A unique identifier for a registered user's device." }),
    ),
  })
  .meta({ ref: 'DescribeDeviceRequest' })

export type DescribeDeviceRequest = z.infer<typeof DescribeDeviceRequestSchema>

export const DescribeDomainRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain.' }),
    ),
  })
  .meta({ ref: 'DescribeDomainRequest' })

export type DescribeDomainRequest = z.infer<typeof DescribeDomainRequestSchema>

export const DescribeFleetMetadataRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ),
  })
  .meta({ ref: 'DescribeFleetMetadataRequest' })

export type DescribeFleetMetadataRequest = z.infer<typeof DescribeFleetMetadataRequestSchema>

export const DescribeIdentityProviderConfigurationRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
  })
  .meta({ ref: 'DescribeIdentityProviderConfigurationRequest' })

export type DescribeIdentityProviderConfigurationRequest = z.infer<
  typeof DescribeIdentityProviderConfigurationRequestSchema
>

export const DescribeWebsiteCertificateAuthorityRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    WebsiteCaId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'A unique identifier for the certificate authority.' }),
    ),
  })
  .meta({ ref: 'DescribeWebsiteCertificateAuthorityRequest' })

export type DescribeWebsiteCertificateAuthorityRequest = z.infer<
  typeof DescribeWebsiteCertificateAuthorityRequestSchema
>

export const DisassociateDomainRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain.' }),
    ),
  })
  .meta({ ref: 'DisassociateDomainRequest' })

export type DisassociateDomainRequest = z.infer<typeof DisassociateDomainRequestSchema>

export const DisassociateWebsiteAuthorizationProviderRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    AuthorizationProviderId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'A unique identifier for the authorization provider.' }),
    ),
  })
  .meta({ ref: 'DisassociateWebsiteAuthorizationProviderRequest' })

export type DisassociateWebsiteAuthorizationProviderRequest = z.infer<
  typeof DisassociateWebsiteAuthorizationProviderRequestSchema
>

export const DisassociateWebsiteCertificateAuthorityRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    WebsiteCaId: z.intersection(
      IdSchema,
      z.any().meta({ description: 'A unique identifier for the CA.' }),
    ),
  })
  .meta({ ref: 'DisassociateWebsiteCertificateAuthorityRequest' })

export type DisassociateWebsiteCertificateAuthorityRequest = z.infer<
  typeof DisassociateWebsiteCertificateAuthorityRequestSchema
>

export const MaxResultsSchema = z.int().min(1).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListDevicesRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of results to be included in the next page.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDevicesRequest' })

export type ListDevicesRequest = z.infer<typeof ListDevicesRequestSchema>

export const ListDomainsRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of results to be included in the next page.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDomainsRequest' })

export type ListDomainsRequest = z.infer<typeof ListDomainsRequestSchema>

export const ListFleetsRequestSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of results to be included in the next page.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListFleetsRequest' })

export type ListFleetsRequest = z.infer<typeof ListFleetsRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ListWebsiteAuthorizationProvidersRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of results to be included in the next page.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListWebsiteAuthorizationProvidersRequest' })

export type ListWebsiteAuthorizationProvidersRequest = z.infer<
  typeof ListWebsiteAuthorizationProvidersRequestSchema
>

export const ListWebsiteCertificateAuthoritiesRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({ description: 'The maximum number of results to be included in the next page.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The pagination token used to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListWebsiteCertificateAuthoritiesRequest' })

export type ListWebsiteCertificateAuthoritiesRequest = z.infer<
  typeof ListWebsiteCertificateAuthoritiesRequestSchema
>

export const RestoreDomainAccessRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain.' }),
    ),
  })
  .meta({ ref: 'RestoreDomainAccessRequest' })

export type RestoreDomainAccessRequest = z.infer<typeof RestoreDomainAccessRequestSchema>

export const RevokeDomainAccessRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain.' }),
    ),
  })
  .meta({ ref: 'RevokeDomainAccessRequest' })

export type RevokeDomainAccessRequest = z.infer<typeof RevokeDomainAccessRequestSchema>

export const SignOutUserRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    Username: z.intersection(
      UsernameSchema,
      z.any().meta({ description: 'The name of the user.' }),
    ),
  })
  .meta({ ref: 'SignOutUserRequest' })

export type SignOutUserRequest = z.infer<typeof SignOutUserRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      TagMapSchema,
      z.any().meta({ description: 'The tags to add to the resource. A tag is a key-value pair.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAuditStreamConfigurationRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    AuditStreamArn: z
      .intersection(
        AuditStreamArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Amazon Kinesis data stream that receives the audit events.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateAuditStreamConfigurationRequest' })

export type UpdateAuditStreamConfigurationRequest = z.infer<
  typeof UpdateAuditStreamConfigurationRequestSchema
>

export const UpdateCompanyNetworkConfigurationRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    VpcId: z.intersection(
      VpcIdSchema,
      z.any().meta({ description: 'The VPC with connectivity to associated websites.' }),
    ),
    SubnetIds: z.intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            'The subnets used for X-ENI connections from Amazon WorkLink rendering containers.',
        }),
    ),
    SecurityGroupIds: z.intersection(
      SecurityGroupIdsSchema,
      z
        .any()
        .meta({
          description: 'The security groups associated with access to the provided subnets.',
        }),
    ),
  })
  .meta({ ref: 'UpdateCompanyNetworkConfigurationRequest' })

export type UpdateCompanyNetworkConfigurationRequest = z.infer<
  typeof UpdateCompanyNetworkConfigurationRequestSchema
>

export const UpdateDevicePolicyConfigurationRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    DeviceCaCertificate: z
      .intersection(
        CertificateChainSchema,
        z
          .any()
          .meta({
            description:
              'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDevicePolicyConfigurationRequest' })

export type UpdateDevicePolicyConfigurationRequest = z.infer<
  typeof UpdateDevicePolicyConfigurationRequestSchema
>

export const UpdateDomainMetadataRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain.' }),
    ),
    DisplayName: z
      .intersection(DisplayNameSchema, z.any().meta({ description: 'The name to display.' }))
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDomainMetadataRequest' })

export type UpdateDomainMetadataRequest = z.infer<typeof UpdateDomainMetadataRequestSchema>

export const UpdateFleetMetadataRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    DisplayName: z
      .intersection(
        DisplayNameSchema,
        z
          .any()
          .meta({
            description:
              'The fleet name to display. The existing DisplayName is unset if null is passed.',
          }),
      )
      .exactOptional(),
    OptimizeForEndUserLocation: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateFleetMetadataRequest' })

export type UpdateFleetMetadataRequest = z.infer<typeof UpdateFleetMetadataRequestSchema>

export const UpdateIdentityProviderConfigurationRequestSchema = z
  .object({
    FleetArn: z.intersection(
      FleetArnSchema,
      z.any().meta({ description: 'The ARN of the fleet.' }),
    ),
    IdentityProviderType: z.intersection(
      IdentityProviderTypeSchema,
      z.any().meta({ description: 'The type of identity provider.' }),
    ),
    IdentityProviderSamlMetadata: z
      .intersection(
        SamlMetadataSchema,
        z
          .any()
          .meta({
            description:
              'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateIdentityProviderConfigurationRequest' })

export type UpdateIdentityProviderConfigurationRequest = z.infer<
  typeof UpdateIdentityProviderConfigurationRequestSchema
>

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
