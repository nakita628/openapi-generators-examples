import { Type, type Static } from 'typebox'

export const AssociateDomainResponseSchema = Type.Object({})

export type AssociateDomainResponse = Static<typeof AssociateDomainResponseSchema>

export const UnauthorizedExceptionSchema = Type.Any()

export type UnauthorizedException = Static<typeof UnauthorizedExceptionSchema>

export const InternalServerErrorExceptionSchema = Type.Any()

export type InternalServerErrorException = Static<typeof InternalServerErrorExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any()

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any()

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const TooManyRequestsExceptionSchema = Type.Any()

export type TooManyRequestsException = Static<typeof TooManyRequestsExceptionSchema>

export const IdSchema = Type.String({ minLength: 1, maxLength: 256 })

export type Id = Static<typeof IdSchema>

export const AssociateWebsiteAuthorizationProviderResponseSchema = Type.Object({
  AuthorizationProviderId: Type.Optional(
    Type.Intersect([
      IdSchema,
      Type.Any({ description: 'A unique identifier for the authorization provider.' }),
    ]),
  ),
})

export type AssociateWebsiteAuthorizationProviderResponse = Static<
  typeof AssociateWebsiteAuthorizationProviderResponseSchema
>

export const AssociateWebsiteCertificateAuthorityResponseSchema = Type.Object({
  WebsiteCaId: Type.Optional(
    Type.Intersect([IdSchema, Type.Any({ description: 'A unique identifier for the CA.' })]),
  ),
})

export type AssociateWebsiteCertificateAuthorityResponse = Static<
  typeof AssociateWebsiteCertificateAuthorityResponseSchema
>

export const FleetArnSchema = Type.String({ minLength: 20, maxLength: 2048 })

export type FleetArn = Static<typeof FleetArnSchema>

export const CreateFleetResponseSchema = Type.Object({
  FleetArn: Type.Optional(
    Type.Intersect([
      FleetArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
    ]),
  ),
})

export type CreateFleetResponse = Static<typeof CreateFleetResponseSchema>

export const TagValueSchema = Type.String({ maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const DeleteFleetResponseSchema = Type.Object({})

export type DeleteFleetResponse = Static<typeof DeleteFleetResponseSchema>

export const AuditStreamArnSchema = Type.String({
  pattern: '^arn:aws:kinesis:.+:[0-9]{12}:stream/AmazonWorkLink-.*$',
})

export type AuditStreamArn = Static<typeof AuditStreamArnSchema>

export const DescribeAuditStreamConfigurationResponseSchema = Type.Object({
  AuditStreamArn: Type.Optional(
    Type.Intersect([
      AuditStreamArnSchema,
      Type.Any({
        description:
          'The ARN of the Amazon Kinesis data stream that will receive the audit events.',
      }),
    ]),
  ),
})

export type DescribeAuditStreamConfigurationResponse = Static<
  typeof DescribeAuditStreamConfigurationResponseSchema
>

export const VpcIdSchema = Type.String({ pattern: '^vpc-([0-9a-f]{8}|[0-9a-f]{17})$' })

export type VpcId = Static<typeof VpcIdSchema>

export const SubnetIdSchema = Type.String({ pattern: '^subnet-([0-9a-f]{8}|[0-9a-f]{17})$' })

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdsSchema = Type.Array(SubnetIdSchema)

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const SecurityGroupIdSchema = Type.String({ pattern: '^sg-([0-9a-f]{8}|[0-9a-f]{17})$' })

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = Type.Array(SecurityGroupIdSchema, { maxItems: 5 })

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const DescribeCompanyNetworkConfigurationResponseSchema = Type.Object({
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
})

export type DescribeCompanyNetworkConfigurationResponse = Static<
  typeof DescribeCompanyNetworkConfigurationResponseSchema
>

export const DeviceStatusSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('SIGNED_OUT')])

export type DeviceStatus = Static<typeof DeviceStatusSchema>

export const DeviceModelSchema = Type.String({ minLength: 1, maxLength: 256 })

export type DeviceModel = Static<typeof DeviceModelSchema>

export const DeviceManufacturerSchema = Type.String({ minLength: 1, maxLength: 256 })

export type DeviceManufacturer = Static<typeof DeviceManufacturerSchema>

export const DeviceOperatingSystemNameSchema = Type.String({ minLength: 1, maxLength: 256 })

export type DeviceOperatingSystemName = Static<typeof DeviceOperatingSystemNameSchema>

export const DeviceOperatingSystemVersionSchema = Type.String({ minLength: 1, maxLength: 256 })

export type DeviceOperatingSystemVersion = Static<typeof DeviceOperatingSystemVersionSchema>

export const DevicePatchLevelSchema = Type.String({ minLength: 1, maxLength: 256 })

export type DevicePatchLevel = Static<typeof DevicePatchLevelSchema>

export const DateTimeSchema = Type.String({ format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const UsernameSchema = Type.String({ minLength: 1, maxLength: 256 })

export type Username = Static<typeof UsernameSchema>

export const DescribeDeviceResponseSchema = Type.Object({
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
})

export type DescribeDeviceResponse = Static<typeof DescribeDeviceResponseSchema>

export const CertificateSchema = Type.String({
  pattern:
    '-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 8192,
})

export type Certificate = Static<typeof CertificateSchema>

export const DescribeDevicePolicyConfigurationResponseSchema = Type.Object({
  DeviceCaCertificate: Type.Optional(
    Type.Intersect([
      CertificateSchema,
      Type.Any({
        description:
          'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
      }),
    ]),
  ),
})

export type DescribeDevicePolicyConfigurationResponse = Static<
  typeof DescribeDevicePolicyConfigurationResponseSchema
>

export const DomainNameSchema = Type.String({
  pattern: '^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\\.)+[a-zA-Z0-9]+$',
  minLength: 1,
  maxLength: 253,
})

export type DomainName = Static<typeof DomainNameSchema>

export const DisplayNameSchema = Type.String({ maxLength: 100 })

export type DisplayName = Static<typeof DisplayNameSchema>

export const DomainStatusSchema = Type.Union([
  Type.Literal('PENDING_VALIDATION'),
  Type.Literal('ASSOCIATING'),
  Type.Literal('ACTIVE'),
  Type.Literal('INACTIVE'),
  Type.Literal('DISASSOCIATING'),
  Type.Literal('DISASSOCIATED'),
  Type.Literal('FAILED_TO_ASSOCIATE'),
  Type.Literal('FAILED_TO_DISASSOCIATE'),
])

export type DomainStatus = Static<typeof DomainStatusSchema>

export const AcmCertificateArnSchema = Type.String({
  pattern: 'arn:[\\w+=/,.@-]+:[\\w+=/,.@-]+:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=/,.@-]+)*',
})

export type AcmCertificateArn = Static<typeof AcmCertificateArnSchema>

export const DescribeDomainResponseSchema = Type.Object({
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
})

export type DescribeDomainResponse = Static<typeof DescribeDomainResponseSchema>

export const FleetNameSchema = Type.String({
  pattern: '^[a-z0-9](?:[a-z0-9\\-]{0,46}[a-z0-9])?$',
  minLength: 1,
  maxLength: 48,
})

export type FleetName = Static<typeof FleetNameSchema>

export const BooleanSchema = Type.Boolean()

export type Boolean = Static<typeof BooleanSchema>

export const CompanyCodeSchema = Type.String({ minLength: 1, maxLength: 32 })

export type CompanyCode = Static<typeof CompanyCodeSchema>

export const FleetStatusSchema = Type.Union([
  Type.Literal('CREATING'),
  Type.Literal('ACTIVE'),
  Type.Literal('DELETING'),
  Type.Literal('DELETED'),
  Type.Literal('FAILED_TO_CREATE'),
  Type.Literal('FAILED_TO_DELETE'),
])

export type FleetStatus = Static<typeof FleetStatusSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const DescribeFleetMetadataResponseSchema = Type.Object({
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
})

export type DescribeFleetMetadataResponse = Static<typeof DescribeFleetMetadataResponseSchema>

export const IdentityProviderTypeSchema = Type.Literal('SAML')

export type IdentityProviderType = Static<typeof IdentityProviderTypeSchema>

export const SamlMetadataSchema = Type.String({ minLength: 1, maxLength: 204800 })

export type SamlMetadata = Static<typeof SamlMetadataSchema>

export const DescribeIdentityProviderConfigurationResponseSchema = Type.Object({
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
})

export type DescribeIdentityProviderConfigurationResponse = Static<
  typeof DescribeIdentityProviderConfigurationResponseSchema
>

export const DescribeWebsiteCertificateAuthorityResponseSchema = Type.Object({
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
})

export type DescribeWebsiteCertificateAuthorityResponse = Static<
  typeof DescribeWebsiteCertificateAuthorityResponseSchema
>

export const DisassociateDomainResponseSchema = Type.Object({})

export type DisassociateDomainResponse = Static<typeof DisassociateDomainResponseSchema>

export const DisassociateWebsiteAuthorizationProviderResponseSchema = Type.Object({})

export type DisassociateWebsiteAuthorizationProviderResponse = Static<
  typeof DisassociateWebsiteAuthorizationProviderResponseSchema
>

export const DisassociateWebsiteCertificateAuthorityResponseSchema = Type.Object({})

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
  { description: 'The summary of devices.' },
)

export type DeviceSummary = Static<typeof DeviceSummarySchema>

export const DeviceSummaryListSchema = Type.Array(DeviceSummarySchema)

export type DeviceSummaryList = Static<typeof DeviceSummaryListSchema>

export const NextTokenSchema = Type.String({ pattern: '[\\w\\-]+', minLength: 1, maxLength: 4096 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListDevicesResponseSchema = Type.Object({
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
})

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
  { description: 'The summary of the domain.' },
)

export type DomainSummary = Static<typeof DomainSummarySchema>

export const DomainSummaryListSchema = Type.Array(DomainSummarySchema)

export type DomainSummaryList = Static<typeof DomainSummaryListSchema>

export const ListDomainsResponseSchema = Type.Object({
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
})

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
  { description: 'The summary of the fleet.' },
)

export type FleetSummary = Static<typeof FleetSummarySchema>

export const FleetSummaryListSchema = Type.Array(FleetSummarySchema)

export type FleetSummaryList = Static<typeof FleetSummaryListSchema>

export const ListFleetsResponseSchema = Type.Object({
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
})

export type ListFleetsResponse = Static<typeof ListFleetsResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  Tags: Type.Optional(
    Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'The tags attached to the resource. A tag is a key-value pair.' }),
    ]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const AuthorizationProviderTypeSchema = Type.Literal('SAML')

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
  { description: 'The summary of the website authorization provider.' },
)

export type WebsiteAuthorizationProviderSummary = Static<
  typeof WebsiteAuthorizationProviderSummarySchema
>

export const WebsiteAuthorizationProvidersSummaryListSchema = Type.Array(
  WebsiteAuthorizationProviderSummarySchema,
)

export type WebsiteAuthorizationProvidersSummaryList = Static<
  typeof WebsiteAuthorizationProvidersSummaryListSchema
>

export const ListWebsiteAuthorizationProvidersResponseSchema = Type.Object({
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
})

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
  { description: 'The summary of the certificate authority (CA).' },
)

export type WebsiteCaSummary = Static<typeof WebsiteCaSummarySchema>

export const WebsiteCaSummaryListSchema = Type.Array(WebsiteCaSummarySchema)

export type WebsiteCaSummaryList = Static<typeof WebsiteCaSummaryListSchema>

export const ListWebsiteCertificateAuthoritiesResponseSchema = Type.Object({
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
})

export type ListWebsiteCertificateAuthoritiesResponse = Static<
  typeof ListWebsiteCertificateAuthoritiesResponseSchema
>

export const RestoreDomainAccessResponseSchema = Type.Object({})

export type RestoreDomainAccessResponse = Static<typeof RestoreDomainAccessResponseSchema>

export const RevokeDomainAccessResponseSchema = Type.Object({})

export type RevokeDomainAccessResponse = Static<typeof RevokeDomainAccessResponseSchema>

export const SignOutUserResponseSchema = Type.Object({})

export type SignOutUserResponse = Static<typeof SignOutUserResponseSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({
  pattern: '^(?!aws:)[a-zA-Z+-=._:/]+$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const UpdateAuditStreamConfigurationResponseSchema = Type.Object({})

export type UpdateAuditStreamConfigurationResponse = Static<
  typeof UpdateAuditStreamConfigurationResponseSchema
>

export const UpdateCompanyNetworkConfigurationResponseSchema = Type.Object({})

export type UpdateCompanyNetworkConfigurationResponse = Static<
  typeof UpdateCompanyNetworkConfigurationResponseSchema
>

export const UpdateDevicePolicyConfigurationResponseSchema = Type.Object({})

export type UpdateDevicePolicyConfigurationResponse = Static<
  typeof UpdateDevicePolicyConfigurationResponseSchema
>

export const UpdateDomainMetadataResponseSchema = Type.Object({})

export type UpdateDomainMetadataResponse = Static<typeof UpdateDomainMetadataResponseSchema>

export const UpdateFleetMetadataResponseSchema = Type.Object({})

export type UpdateFleetMetadataResponse = Static<typeof UpdateFleetMetadataResponseSchema>

export const UpdateIdentityProviderConfigurationResponseSchema = Type.Object({})

export type UpdateIdentityProviderConfigurationResponse = Static<
  typeof UpdateIdentityProviderConfigurationResponseSchema
>

export const AssociateDomainRequestSchema = Type.Object({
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
})

export type AssociateDomainRequest = Static<typeof AssociateDomainRequestSchema>

export const AssociateWebsiteAuthorizationProviderRequestSchema = Type.Object({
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
})

export type AssociateWebsiteAuthorizationProviderRequest = Static<
  typeof AssociateWebsiteAuthorizationProviderRequestSchema
>

export const AssociateWebsiteCertificateAuthorityRequestSchema = Type.Object({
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
})

export type AssociateWebsiteCertificateAuthorityRequest = Static<
  typeof AssociateWebsiteCertificateAuthorityRequestSchema
>

export const CertificateChainSchema = Type.String({
  pattern:
    '(-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}\\u000D?\\u000A)*-{5}BEGIN CERTIFICATE-{5}\\u000D?\\u000A([A-Za-z0-9/+]{64}\\u000D?\\u000A)*[A-Za-z0-9/+]{1,64}={0,2}\\u000D?\\u000A-{5}END CERTIFICATE-{5}(\\u000D?\\u000A)?',
  minLength: 1,
  maxLength: 32768,
})

export type CertificateChain = Static<typeof CertificateChainSchema>

export const CreateFleetRequestSchema = Type.Object({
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
})

export type CreateFleetRequest = Static<typeof CreateFleetRequestSchema>

export const DeleteFleetRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
})

export type DeleteFleetRequest = Static<typeof DeleteFleetRequestSchema>

export const DescribeAuditStreamConfigurationRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
})

export type DescribeAuditStreamConfigurationRequest = Static<
  typeof DescribeAuditStreamConfigurationRequestSchema
>

export const DescribeCompanyNetworkConfigurationRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
})

export type DescribeCompanyNetworkConfigurationRequest = Static<
  typeof DescribeCompanyNetworkConfigurationRequestSchema
>

export const DescribeDevicePolicyConfigurationRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
})

export type DescribeDevicePolicyConfigurationRequest = Static<
  typeof DescribeDevicePolicyConfigurationRequestSchema
>

export const DescribeDeviceRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  DeviceId: Type.Intersect([
    IdSchema,
    Type.Any({ description: "A unique identifier for a registered user's device." }),
  ]),
})

export type DescribeDeviceRequest = Static<typeof DescribeDeviceRequestSchema>

export const DescribeDomainRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  DomainName: Type.Intersect([
    DomainNameSchema,
    Type.Any({ description: 'The name of the domain.' }),
  ]),
})

export type DescribeDomainRequest = Static<typeof DescribeDomainRequestSchema>

export const DescribeFleetMetadataRequestSchema = Type.Object({
  FleetArn: Type.Intersect([
    FleetArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the fleet.' }),
  ]),
})

export type DescribeFleetMetadataRequest = Static<typeof DescribeFleetMetadataRequestSchema>

export const DescribeIdentityProviderConfigurationRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
})

export type DescribeIdentityProviderConfigurationRequest = Static<
  typeof DescribeIdentityProviderConfigurationRequestSchema
>

export const DescribeWebsiteCertificateAuthorityRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  WebsiteCaId: Type.Intersect([
    IdSchema,
    Type.Any({ description: 'A unique identifier for the certificate authority.' }),
  ]),
})

export type DescribeWebsiteCertificateAuthorityRequest = Static<
  typeof DescribeWebsiteCertificateAuthorityRequestSchema
>

export const DisassociateDomainRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  DomainName: Type.Intersect([
    DomainNameSchema,
    Type.Any({ description: 'The name of the domain.' }),
  ]),
})

export type DisassociateDomainRequest = Static<typeof DisassociateDomainRequestSchema>

export const DisassociateWebsiteAuthorizationProviderRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  AuthorizationProviderId: Type.Intersect([
    IdSchema,
    Type.Any({ description: 'A unique identifier for the authorization provider.' }),
  ]),
})

export type DisassociateWebsiteAuthorizationProviderRequest = Static<
  typeof DisassociateWebsiteAuthorizationProviderRequestSchema
>

export const DisassociateWebsiteCertificateAuthorityRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  WebsiteCaId: Type.Intersect([
    IdSchema,
    Type.Any({ description: 'A unique identifier for the CA.' }),
  ]),
})

export type DisassociateWebsiteCertificateAuthorityRequest = Static<
  typeof DisassociateWebsiteCertificateAuthorityRequestSchema
>

export const MaxResultsSchema = Type.Integer({ minimum: 1 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListDevicesRequestSchema = Type.Object({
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
})

export type ListDevicesRequest = Static<typeof ListDevicesRequestSchema>

export const ListDomainsRequestSchema = Type.Object({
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
})

export type ListDomainsRequest = Static<typeof ListDomainsRequestSchema>

export const ListFleetsRequestSchema = Type.Object({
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
})

export type ListFleetsRequest = Static<typeof ListFleetsRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ListWebsiteAuthorizationProvidersRequestSchema = Type.Object({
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
})

export type ListWebsiteAuthorizationProvidersRequest = Static<
  typeof ListWebsiteAuthorizationProvidersRequestSchema
>

export const ListWebsiteCertificateAuthoritiesRequestSchema = Type.Object({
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
})

export type ListWebsiteCertificateAuthoritiesRequest = Static<
  typeof ListWebsiteCertificateAuthoritiesRequestSchema
>

export const RestoreDomainAccessRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  DomainName: Type.Intersect([
    DomainNameSchema,
    Type.Any({ description: 'The name of the domain.' }),
  ]),
})

export type RestoreDomainAccessRequest = Static<typeof RestoreDomainAccessRequestSchema>

export const RevokeDomainAccessRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  DomainName: Type.Intersect([
    DomainNameSchema,
    Type.Any({ description: 'The name of the domain.' }),
  ]),
})

export type RevokeDomainAccessRequest = Static<typeof RevokeDomainAccessRequestSchema>

export const SignOutUserRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  Username: Type.Intersect([UsernameSchema, Type.Any({ description: 'The name of the user.' })]),
})

export type SignOutUserRequest = Static<typeof SignOutUserRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object({
  Tags: Type.Intersect([
    TagMapSchema,
    Type.Any({ description: 'The tags to add to the resource. A tag is a key-value pair.' }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAuditStreamConfigurationRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  AuditStreamArn: Type.Optional(
    Type.Intersect([
      AuditStreamArnSchema,
      Type.Any({
        description: 'The ARN of the Amazon Kinesis data stream that receives the audit events.',
      }),
    ]),
  ),
})

export type UpdateAuditStreamConfigurationRequest = Static<
  typeof UpdateAuditStreamConfigurationRequestSchema
>

export const UpdateCompanyNetworkConfigurationRequestSchema = Type.Object({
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
})

export type UpdateCompanyNetworkConfigurationRequest = Static<
  typeof UpdateCompanyNetworkConfigurationRequestSchema
>

export const UpdateDevicePolicyConfigurationRequestSchema = Type.Object({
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
})

export type UpdateDevicePolicyConfigurationRequest = Static<
  typeof UpdateDevicePolicyConfigurationRequestSchema
>

export const UpdateDomainMetadataRequestSchema = Type.Object({
  FleetArn: Type.Intersect([FleetArnSchema, Type.Any({ description: 'The ARN of the fleet.' })]),
  DomainName: Type.Intersect([
    DomainNameSchema,
    Type.Any({ description: 'The name of the domain.' }),
  ]),
  DisplayName: Type.Optional(
    Type.Intersect([DisplayNameSchema, Type.Any({ description: 'The name to display.' })]),
  ),
})

export type UpdateDomainMetadataRequest = Static<typeof UpdateDomainMetadataRequestSchema>

export const UpdateFleetMetadataRequestSchema = Type.Object({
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
})

export type UpdateFleetMetadataRequest = Static<typeof UpdateFleetMetadataRequestSchema>

export const UpdateIdentityProviderConfigurationRequestSchema = Type.Object({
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
})

export type UpdateIdentityProviderConfigurationRequest = Static<
  typeof UpdateIdentityProviderConfigurationRequestSchema
>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
