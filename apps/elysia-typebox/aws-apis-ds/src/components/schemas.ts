import { t } from 'elysia'

export const CustomerIdSchema = t.String({ pattern: '^(\\d{12})$' })

export const DirectoryIdSchema = t.String({ pattern: '^d-[0-9a-f]{10}$' })

export const ShareMethodSchema = t.UnionEnum(['ORGANIZATIONS', 'HANDSHAKE'], { default: undefined })

export const ShareStatusSchema = t.UnionEnum(
  [
    'Shared',
    'PendingAcceptance',
    'Rejected',
    'Rejecting',
    'RejectFailed',
    'Sharing',
    'ShareFailed',
    'Deleted',
    'Deleting',
  ],
  { default: undefined },
)

export const NotesSchema = t.String({ maxLength: 1024 })

export const CreatedDateTimeSchema = t.Date()

export const LastUpdatedDateTimeSchema = t.Date()

export const SharedDirectorySchema = t.Object(
  {
    OwnerAccountId: t.Optional(t.Intersect([CustomerIdSchema, t.Unknown()])),
    OwnerDirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    ShareMethod: t.Optional(t.Intersect([ShareMethodSchema, t.Unknown()])),
    SharedAccountId: t.Optional(t.Intersect([CustomerIdSchema, t.Unknown()])),
    SharedDirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    ShareStatus: t.Optional(t.Intersect([ShareStatusSchema, t.Unknown()])),
    ShareNotes: t.Optional(t.Intersect([NotesSchema, t.Unknown()])),
    CreatedDateTime: t.Optional(t.Intersect([CreatedDateTimeSchema, t.Unknown()])),
    LastUpdatedDateTime: t.Optional(t.Intersect([LastUpdatedDateTimeSchema, t.Unknown()])),
  },
  {
    description:
      'Details about the shared directory in the directory owner account for which the share request in the directory consumer account has been accepted.',
  },
)

export const AcceptSharedDirectoryResultSchema = t.Object({
  SharedDirectory: t.Optional(t.Intersect([SharedDirectorySchema, t.Unknown()])),
})

export const AcceptSharedDirectoryRequestSchema = t.Object(
  { SharedDirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]) },
  { title: 'AcceptSharedDirectoryRequest' },
)

export const InvalidParameterExceptionSchema = t.Unknown()

export const EntityDoesNotExistExceptionSchema = t.Unknown()

export const DirectoryAlreadySharedExceptionSchema = t.Unknown()

export const ClientExceptionSchema = t.Unknown()

export const ServiceExceptionSchema = t.Unknown()

export const AddIpRoutesResultSchema = t.Object({})

export const CidrIpSchema = t.String({
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/([1-9]|[1-2][0-9]|3[0-2]))$',
})

export const DescriptionSchema = t.String({
  pattern: '^([a-zA-Z0-9_])[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]*$',
  minLength: 0,
  maxLength: 128,
})

export const IpRouteSchema = t.Object(
  {
    CidrIp: t.Optional(t.Intersect([CidrIpSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  {
    description:
      'IP address block. This is often the address block of the DNS server used for your self-managed domain. ',
  },
)

export const IpRoutesSchema = t.Array(IpRouteSchema)

export const UpdateSecurityGroupForDirectoryControllersSchema = t.Boolean()

export const AddIpRoutesRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    IpRoutes: t.Intersect([IpRoutesSchema, t.Unknown()]),
    UpdateSecurityGroupForDirectoryControllers: t.Optional(
      t.Intersect([UpdateSecurityGroupForDirectoryControllersSchema, t.Unknown()]),
    ),
  },
  { title: 'AddIpRoutesRequest' },
)

export const EntityAlreadyExistsExceptionSchema = t.Unknown()

export const DirectoryUnavailableExceptionSchema = t.Unknown()

export const IpRouteLimitExceededExceptionSchema = t.Unknown()

export const AddRegionResultSchema = t.Object({})

export const RegionNameSchema = t.String({ minLength: 8, maxLength: 32 })

export const VpcIdSchema = t.String({ pattern: '^(vpc-[0-9a-f]{8}|vpc-[0-9a-f]{17})$' })

export const SubnetIdSchema = t.String({ pattern: '^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$' })

export const SubnetIdsSchema = t.Array(SubnetIdSchema)

export const DirectoryVpcSettingsSchema = t.Object(
  {
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdsSchema, t.Unknown()]),
  },
  {
    description:
      'Contains VPC information for the <a>CreateDirectory</a> or <a>CreateMicrosoftAD</a> operation.',
  },
)

export const AddRegionRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    RegionName: t.Intersect([RegionNameSchema, t.Unknown()]),
    VPCSettings: DirectoryVpcSettingsSchema,
  },
  { title: 'AddRegionRequest' },
)

export const DirectoryAlreadyInRegionExceptionSchema = t.Unknown()

export const UnsupportedOperationExceptionSchema = t.Unknown()

export const DirectoryDoesNotExistExceptionSchema = t.Unknown()

export const RegionLimitExceededExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const AddTagsToResourceResultSchema = t.Object({})

export const ResourceIdSchema = t.String({ pattern: '^[d]-[0-9a-f]{10}$' })

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'Metadata assigned to a directory consisting of a key-value pair.' },
)

export const TagsSchema = t.Array(TagSchema)

export const AddTagsToResourceRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'AddTagsToResourceRequest' },
)

export const TagLimitExceededExceptionSchema = t.Unknown()

export const CancelSchemaExtensionResultSchema = t.Object({})

export const SchemaExtensionIdSchema = t.String({ pattern: '^e-[0-9a-f]{10}$' })

export const CancelSchemaExtensionRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    SchemaExtensionId: t.Intersect([SchemaExtensionIdSchema, t.Unknown()]),
  },
  { title: 'CancelSchemaExtensionRequest' },
)

export const ConnectDirectoryResultSchema = t.Object(
  { DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])) },
  { description: 'Contains the results of the <a>ConnectDirectory</a> operation.' },
)

export const DirectoryNameSchema = t.String({ pattern: '^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+$' })

export const DirectoryShortNameSchema = t.String({ pattern: '^[^\\\\/:*?"<>|.]+[^\\\\/:*?"<>|]*$' })

export const ConnectPasswordSchema = t.String({ minLength: 1, maxLength: 128 })

export const DirectorySizeSchema = t.UnionEnum(['Small', 'Large'], { default: undefined })

export const IpAddrSchema = t.String({
  pattern:
    '^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$',
})

export const DnsIpAddrsSchema = t.Array(IpAddrSchema)

export const UserNameSchema = t.String({ pattern: '[a-zA-Z0-9._-]+', minLength: 1 })

export const DirectoryConnectSettingsSchema = t.Object(
  {
    VpcId: t.Intersect([VpcIdSchema, t.Unknown()]),
    SubnetIds: t.Intersect([SubnetIdsSchema, t.Unknown()]),
    CustomerDnsIps: t.Intersect([DnsIpAddrsSchema, t.Unknown()]),
    CustomerUserName: t.Intersect([UserNameSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information for the <a>ConnectDirectory</a> operation when an AD Connector directory is being created.',
  },
)

export const ConnectDirectoryRequestSchema = t.Object(
  {
    Name: t.Intersect([DirectoryNameSchema, t.Unknown()]),
    ShortName: t.Optional(t.Intersect([DirectoryShortNameSchema, t.Unknown()])),
    Password: t.Intersect([ConnectPasswordSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Size: t.Intersect([DirectorySizeSchema, t.Unknown()]),
    ConnectSettings: t.Intersect([DirectoryConnectSettingsSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'ConnectDirectoryRequest',
    description: 'Contains the inputs for the <a>ConnectDirectory</a> operation.',
  },
)

export const DirectoryLimitExceededExceptionSchema = t.Unknown()

export const AliasNameSchema = t.String({
  pattern: '^(?!D-|d-)([\\da-zA-Z]+)([-]*[\\da-zA-Z])*',
  minLength: 1,
  maxLength: 62,
})

export const CreateAliasResultSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    Alias: t.Optional(t.Intersect([AliasNameSchema, t.Unknown()])),
  },
  { description: 'Contains the results of the <a>CreateAlias</a> operation.' },
)

export const CreateAliasRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Alias: t.Intersect([AliasNameSchema, t.Unknown()]),
  },
  {
    title: 'CreateAliasRequest',
    description: 'Contains the inputs for the <a>CreateAlias</a> operation.',
  },
)

export const SIDSchema = t.String({ pattern: '[&\\w+-.@]+', minLength: 1, maxLength: 256 })

export const ComputerNameSchema = t.String({ minLength: 1, maxLength: 15 })

export const AttributeNameSchema = t.String({ minLength: 1 })

export const AttributeValueSchema = t.String()

export const AttributeSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([AttributeNameSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([AttributeValueSchema, t.Unknown()])),
  },
  { description: 'Represents a named directory attribute.' },
)

export const AttributesSchema = t.Array(AttributeSchema)

export const ComputerSchema = t.Object(
  {
    ComputerId: t.Optional(t.Intersect([SIDSchema, t.Unknown()])),
    ComputerName: t.Optional(t.Intersect([ComputerNameSchema, t.Unknown()])),
    ComputerAttributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
  },
  { description: 'Contains information about a computer account in a directory.' },
)

export const CreateComputerResultSchema = t.Object(
  { Computer: t.Optional(t.Intersect([ComputerSchema, t.Unknown()])) },
  { description: 'Contains the results for the <a>CreateComputer</a> operation.' },
)

export const ComputerPasswordSchema = t.String({
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 8,
  maxLength: 64,
})

export const OrganizationalUnitDNSchema = t.String({ minLength: 1, maxLength: 2000 })

export const CreateComputerRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    ComputerName: t.Intersect([ComputerNameSchema, t.Unknown()]),
    Password: t.Intersect([ComputerPasswordSchema, t.Unknown()]),
    OrganizationalUnitDistinguishedName: t.Optional(
      t.Intersect([OrganizationalUnitDNSchema, t.Unknown()]),
    ),
    ComputerAttributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
  },
  {
    title: 'CreateComputerRequest',
    description: 'Contains the inputs for the <a>CreateComputer</a> operation.',
  },
)

export const AuthenticationFailedExceptionSchema = t.Unknown()

export const CreateConditionalForwarderResultSchema = t.Object(
  {},
  { description: 'The result of a CreateConditinalForwarder request.' },
)

export const RemoteDomainNameSchema = t.String({
  pattern: '^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+[.]?$',
})

export const CreateConditionalForwarderRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    RemoteDomainName: t.Intersect([RemoteDomainNameSchema, t.Unknown()]),
    DnsIpAddrs: t.Intersect([DnsIpAddrsSchema, t.Unknown()]),
  },
  {
    title: 'CreateConditionalForwarderRequest',
    description:
      'Initiates the creation of a conditional forwarder for your Directory Service for Microsoft Active Directory. Conditional forwarders are required in order to set up a trust relationship with another domain.',
  },
)

export const CreateDirectoryResultSchema = t.Object(
  { DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])) },
  { description: 'Contains the results of the <a>CreateDirectory</a> operation.' },
)

export const PasswordSchema = t.String({
  pattern:
    '(?=^.{8,64}$)((?=.*\\d)(?=.*[A-Z])(?=.*[a-z])|(?=.*\\d)(?=.*[^A-Za-z0-9\\s])(?=.*[a-z])|(?=.*[^A-Za-z0-9\\s])(?=.*[A-Z])(?=.*[a-z])|(?=.*\\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9\\s]))^.*',
})

export const CreateDirectoryRequestSchema = t.Object(
  {
    Name: t.Intersect([DirectoryNameSchema, t.Unknown()]),
    ShortName: t.Optional(t.Intersect([DirectoryShortNameSchema, t.Unknown()])),
    Password: t.Intersect([PasswordSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Size: t.Intersect([DirectorySizeSchema, t.Unknown()]),
    VpcSettings: t.Optional(t.Intersect([DirectoryVpcSettingsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    title: 'CreateDirectoryRequest',
    description: 'Contains the inputs for the <a>CreateDirectory</a> operation. ',
  },
)

export const CreateLogSubscriptionResultSchema = t.Object({})

export const LogGroupNameSchema = t.String({
  pattern: '[-._/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export const CreateLogSubscriptionRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    LogGroupName: t.Intersect([LogGroupNameSchema, t.Unknown()]),
  },
  { title: 'CreateLogSubscriptionRequest' },
)

export const InsufficientPermissionsExceptionSchema = t.Unknown()

export const CreateMicrosoftADResultSchema = t.Object(
  { DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])) },
  { description: 'Result of a CreateMicrosoftAD request.' },
)

export const DirectoryEditionSchema = t.UnionEnum(['Enterprise', 'Standard'], {
  default: undefined,
})

export const CreateMicrosoftADRequestSchema = t.Object(
  {
    Name: t.Intersect([DirectoryNameSchema, t.Unknown()]),
    ShortName: t.Optional(t.Intersect([DirectoryShortNameSchema, t.Unknown()])),
    Password: t.Intersect([PasswordSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    VpcSettings: t.Intersect([DirectoryVpcSettingsSchema, t.Unknown()]),
    Edition: t.Optional(t.Intersect([DirectoryEditionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateMicrosoftADRequest', description: 'Creates an Managed Microsoft AD directory.' },
)

export const SnapshotIdSchema = t.String({ pattern: '^s-[0-9a-f]{10}$' })

export const CreateSnapshotResultSchema = t.Object(
  { SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])) },
  { description: 'Contains the results of the <a>CreateSnapshot</a> operation.' },
)

export const SnapshotNameSchema = t.String({
  pattern: '^([a-zA-Z0-9_])[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]*$',
  minLength: 0,
  maxLength: 128,
})

export const CreateSnapshotRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([SnapshotNameSchema, t.Unknown()])),
  },
  {
    title: 'CreateSnapshotRequest',
    description: 'Contains the inputs for the <a>CreateSnapshot</a> operation.',
  },
)

export const SnapshotLimitExceededExceptionSchema = t.Unknown()

export const TrustIdSchema = t.String({ pattern: '^t-[0-9a-f]{10}$' })

export const CreateTrustResultSchema = t.Object(
  { TrustId: t.Optional(t.Intersect([TrustIdSchema, t.Unknown()])) },
  { description: 'The result of a CreateTrust request.' },
)

export const TrustPasswordSchema = t.String({
  pattern: '^(\\p{LD}|\\p{Punct}| )+$',
  minLength: 1,
  maxLength: 128,
})

export const TrustDirectionSchema = t.UnionEnum(
  ['One-Way: Outgoing', 'One-Way: Incoming', 'Two-Way'],
  { default: undefined },
)

export const TrustTypeSchema = t.UnionEnum(['Forest', 'External'], { default: undefined })

export const SelectiveAuthSchema = t.UnionEnum(['Enabled', 'Disabled'], { default: undefined })

export const CreateTrustRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    RemoteDomainName: t.Intersect([RemoteDomainNameSchema, t.Unknown()]),
    TrustPassword: t.Intersect([TrustPasswordSchema, t.Unknown()]),
    TrustDirection: t.Intersect([TrustDirectionSchema, t.Unknown()]),
    TrustType: t.Optional(t.Intersect([TrustTypeSchema, t.Unknown()])),
    ConditionalForwarderIpAddrs: t.Optional(t.Intersect([DnsIpAddrsSchema, t.Unknown()])),
    SelectiveAuth: t.Optional(t.Intersect([SelectiveAuthSchema, t.Unknown()])),
  },
  {
    title: 'CreateTrustRequest',
    description:
      '<p>Directory Service for Microsoft Active Directory allows you to configure trust relationships. For example, you can establish a trust between your Managed Microsoft AD directory, and your existing self-managed Microsoft Active Directory. This would allow you to provide users and groups access to resources in either domain, with a single set of credentials.</p> <p>This action initiates the creation of the Amazon Web Services side of a trust relationship between an Managed Microsoft AD directory and an external domain.</p>',
  },
)

export const DeleteConditionalForwarderResultSchema = t.Object(
  {},
  { description: 'The result of a DeleteConditionalForwarder request.' },
)

export const DeleteConditionalForwarderRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    RemoteDomainName: t.Intersect([RemoteDomainNameSchema, t.Unknown()]),
  },
  { title: 'DeleteConditionalForwarderRequest', description: 'Deletes a conditional forwarder.' },
)

export const DeleteDirectoryResultSchema = t.Object(
  { DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])) },
  { description: 'Contains the results of the <a>DeleteDirectory</a> operation.' },
)

export const DeleteDirectoryRequestSchema = t.Object(
  { DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]) },
  {
    title: 'DeleteDirectoryRequest',
    description: 'Contains the inputs for the <a>DeleteDirectory</a> operation.',
  },
)

export const DeleteLogSubscriptionResultSchema = t.Object({})

export const DeleteLogSubscriptionRequestSchema = t.Object(
  { DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]) },
  { title: 'DeleteLogSubscriptionRequest' },
)

export const DeleteSnapshotResultSchema = t.Object(
  { SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])) },
  { description: 'Contains the results of the <a>DeleteSnapshot</a> operation.' },
)

export const DeleteSnapshotRequestSchema = t.Object(
  { SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]) },
  {
    title: 'DeleteSnapshotRequest',
    description: 'Contains the inputs for the <a>DeleteSnapshot</a> operation.',
  },
)

export const DeleteTrustResultSchema = t.Object(
  { TrustId: t.Optional(t.Intersect([TrustIdSchema, t.Unknown()])) },
  { description: 'The result of a DeleteTrust request.' },
)

export const DeleteAssociatedConditionalForwarderSchema = t.Boolean()

export const DeleteTrustRequestSchema = t.Object(
  {
    TrustId: t.Intersect([TrustIdSchema, t.Unknown()]),
    DeleteAssociatedConditionalForwarder: t.Optional(
      t.Intersect([DeleteAssociatedConditionalForwarderSchema, t.Unknown()]),
    ),
  },
  {
    title: 'DeleteTrustRequest',
    description:
      'Deletes the local side of an existing trust relationship between the Managed Microsoft AD directory and the external domain.',
  },
)

export const DeregisterCertificateResultSchema = t.Object({})

export const CertificateIdSchema = t.String({ pattern: '^c-[0-9a-f]{10}$' })

export const DeregisterCertificateRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    CertificateId: t.Intersect([CertificateIdSchema, t.Unknown()]),
  },
  { title: 'DeregisterCertificateRequest' },
)

export const CertificateDoesNotExistExceptionSchema = t.Unknown()

export const CertificateInUseExceptionSchema = t.Unknown()

export const DeregisterEventTopicResultSchema = t.Object(
  {},
  { description: 'The result of a DeregisterEventTopic request.' },
)

export const TopicNameSchema = t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 256 })

export const DeregisterEventTopicRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    TopicName: t.Intersect([TopicNameSchema, t.Unknown()]),
  },
  {
    title: 'DeregisterEventTopicRequest',
    description:
      'Removes the specified directory as a publisher to the specified Amazon SNS topic.',
  },
)

export const CertificateStateSchema = t.UnionEnum(
  [
    'Registering',
    'Registered',
    'RegisterFailed',
    'Deregistering',
    'Deregistered',
    'DeregisterFailed',
  ],
  { default: undefined },
)

export const CertificateStateReasonSchema = t.String()

export const CertificateCNSchema = t.String()

export const CertificateRegisteredDateTimeSchema = t.Date()

export const CertificateExpiryDateTimeSchema = t.Date()

export const CertificateTypeSchema = t.UnionEnum(['ClientCertAuth', 'ClientLDAPS'], {
  default: undefined,
})

export const OCSPUrlSchema = t.String({
  pattern: '^(https?|ftp|file|ldaps?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;()]*[-a-zA-Z0-9+&@#/%=~_|()]',
  minLength: 1,
  maxLength: 1024,
})

export const ClientCertAuthSettingsSchema = t.Object(
  { OCSPUrl: t.Optional(t.Intersect([OCSPUrlSchema, t.Unknown()])) },
  {
    description:
      'Contains information about the client certificate authentication settings for the <code>RegisterCertificate</code> and <code>DescribeCertificate</code> operations. ',
  },
)

export const CertificateSchema = t.Object(
  {
    CertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CertificateStateSchema, t.Unknown()])),
    StateReason: t.Optional(t.Intersect([CertificateStateReasonSchema, t.Unknown()])),
    CommonName: t.Optional(t.Intersect([CertificateCNSchema, t.Unknown()])),
    RegisteredDateTime: t.Optional(t.Intersect([CertificateRegisteredDateTimeSchema, t.Unknown()])),
    ExpiryDateTime: t.Optional(t.Intersect([CertificateExpiryDateTimeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([CertificateTypeSchema, t.Unknown()])),
    ClientCertAuthSettings: t.Optional(t.Intersect([ClientCertAuthSettingsSchema, t.Unknown()])),
  },
  { description: 'Information about the certificate.' },
)

export const DescribeCertificateResultSchema = t.Object({
  Certificate: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])),
})

export const DescribeCertificateRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    CertificateId: t.Intersect([CertificateIdSchema, t.Unknown()]),
  },
  { title: 'DescribeCertificateRequest' },
)

export const ClientAuthenticationTypeSchema = t.UnionEnum(['SmartCard', 'SmartCardOrPassword'], {
  default: undefined,
})

export const ClientAuthenticationStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const ClientAuthenticationSettingInfoSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([ClientAuthenticationTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ClientAuthenticationStatusSchema, t.Unknown()])),
    LastUpdatedDateTime: t.Optional(t.Intersect([LastUpdatedDateTimeSchema, t.Unknown()])),
  },
  { description: 'Contains information about a client authentication method for a directory.' },
)

export const ClientAuthenticationSettingsInfoSchema = t.Array(ClientAuthenticationSettingInfoSchema)

export const NextTokenSchema = t.String()

export const DescribeClientAuthenticationSettingsResultSchema = t.Object({
  ClientAuthenticationSettingsInfo: t.Optional(
    t.Intersect([ClientAuthenticationSettingsInfoSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PageLimitSchema = t.Integer({ minimum: 1, maximum: 50 })

export const DescribeClientAuthenticationSettingsRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([ClientAuthenticationTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PageLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeClientAuthenticationSettingsRequest' },
)

export const ReplicationScopeSchema = t.Literal('Domain')

export const ConditionalForwarderSchema = t.Object(
  {
    RemoteDomainName: t.Optional(t.Intersect([RemoteDomainNameSchema, t.Unknown()])),
    DnsIpAddrs: t.Optional(t.Intersect([DnsIpAddrsSchema, t.Unknown()])),
    ReplicationScope: t.Optional(t.Intersect([ReplicationScopeSchema, t.Unknown()])),
  },
  {
    description:
      'Points to a remote domain with which you are setting up a trust relationship. Conditional forwarders are required in order to set up a trust relationship with another domain.',
  },
)

export const ConditionalForwardersSchema = t.Array(ConditionalForwarderSchema)

export const DescribeConditionalForwardersResultSchema = t.Object(
  { ConditionalForwarders: t.Optional(t.Intersect([ConditionalForwardersSchema, t.Unknown()])) },
  { description: 'The result of a DescribeConditionalForwarder request.' },
)

export const RemoteDomainNamesSchema = t.Array(RemoteDomainNameSchema)

export const DescribeConditionalForwardersRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    RemoteDomainNames: t.Optional(t.Intersect([RemoteDomainNamesSchema, t.Unknown()])),
  },
  {
    title: 'DescribeConditionalForwardersRequest',
    description: 'Describes a conditional forwarder.',
  },
)

export const AccessUrlSchema = t.String({ minLength: 1, maxLength: 128 })

export const DirectoryStageSchema = t.UnionEnum(
  [
    'Requested',
    'Creating',
    'Created',
    'Active',
    'Inoperable',
    'Impaired',
    'Restoring',
    'RestoreFailed',
    'Deleting',
    'Deleted',
    'Failed',
  ],
  { default: undefined },
)

export const LaunchTimeSchema = t.Date()

export const DirectoryTypeSchema = t.UnionEnum(
  ['SimpleAD', 'ADConnector', 'MicrosoftAD', 'SharedMicrosoftAD'],
  { default: undefined },
)

export const SecurityGroupIdSchema = t.String({ pattern: '^(sg-[0-9a-f]{8}|sg-[0-9a-f]{17})$' })

export const AvailabilityZoneSchema = t.String()

export const AvailabilityZonesSchema = t.Array(AvailabilityZoneSchema)

export const DirectoryVpcSettingsDescriptionSchema = t.Object(
  {
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    SecurityGroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
  },
  { description: 'Contains information about the directory.' },
)

export const IpAddrsSchema = t.Array(IpAddrSchema)

export const DirectoryConnectSettingsDescriptionSchema = t.Object(
  {
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    CustomerUserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    SecurityGroupId: t.Optional(t.Intersect([SecurityGroupIdSchema, t.Unknown()])),
    AvailabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    ConnectIps: t.Optional(t.Intersect([IpAddrsSchema, t.Unknown()])),
  },
  { description: 'Contains information about an AD Connector directory.' },
)

export const ServerSchema = t.String({ minLength: 1, maxLength: 256 })

export const ServersSchema = t.Array(ServerSchema)

export const PortNumberSchema = t.Integer({ minimum: 1025, maximum: 65535 })

export const RadiusTimeoutSchema = t.Integer({ minimum: 1, maximum: 20 })

export const RadiusRetriesSchema = t.Integer({ minimum: 0, maximum: 10 })

export const RadiusSharedSecretSchema = t.String({
  pattern: '^(\\p{LD}|\\p{Punct}| )+$',
  minLength: 8,
  maxLength: 512,
})

export const RadiusAuthenticationProtocolSchema = t.UnionEnum(
  ['PAP', 'CHAP', 'MS-CHAPv1', 'MS-CHAPv2'],
  { default: undefined },
)

export const RadiusDisplayLabelSchema = t.String({ minLength: 1, maxLength: 64 })

export const UseSameUsernameSchema = t.Boolean()

export const RadiusSettingsSchema = t.Object(
  {
    RadiusServers: t.Optional(t.Intersect([ServersSchema, t.Unknown()])),
    RadiusPort: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
    RadiusTimeout: t.Optional(t.Intersect([RadiusTimeoutSchema, t.Unknown()])),
    RadiusRetries: t.Optional(t.Intersect([RadiusRetriesSchema, t.Unknown()])),
    SharedSecret: t.Optional(t.Intersect([RadiusSharedSecretSchema, t.Unknown()])),
    AuthenticationProtocol: t.Optional(
      t.Intersect([RadiusAuthenticationProtocolSchema, t.Unknown()]),
    ),
    DisplayLabel: t.Optional(t.Intersect([RadiusDisplayLabelSchema, t.Unknown()])),
    UseSameUsername: t.Optional(t.Intersect([UseSameUsernameSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about a Remote Authentication Dial In User Service (RADIUS) server.',
  },
)

export const RadiusStatusSchema = t.UnionEnum(['Creating', 'Completed', 'Failed'], {
  default: undefined,
})

export const StageReasonSchema = t.String()

export const SsoEnabledSchema = t.Boolean()

export const DesiredNumberOfDomainControllersSchema = t.Integer({
  minimum: 2,
  maximum: 9007199254740991,
})

export const OwnerDirectoryDescriptionSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([CustomerIdSchema, t.Unknown()])),
    DnsIpAddrs: t.Optional(t.Intersect([DnsIpAddrsSchema, t.Unknown()])),
    VpcSettings: t.Optional(t.Intersect([DirectoryVpcSettingsDescriptionSchema, t.Unknown()])),
    RadiusSettings: t.Optional(t.Intersect([RadiusSettingsSchema, t.Unknown()])),
    RadiusStatus: t.Optional(t.Intersect([RadiusStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the directory owner account details that have been shared to the directory consumer account.',
  },
)

export const AdditionalRegionsSchema = t.Array(RegionNameSchema)

export const RegionsInfoSchema = t.Object(
  {
    PrimaryRegion: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    AdditionalRegions: t.Optional(t.Intersect([AdditionalRegionsSchema, t.Unknown()])),
  },
  {
    description:
      'Provides information about the Regions that are configured for multi-Region replication.',
  },
)

export const OSVersionSchema = t.UnionEnum(['SERVER_2012', 'SERVER_2019'], { default: undefined })

export const DirectoryDescriptionSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([DirectoryNameSchema, t.Unknown()])),
    ShortName: t.Optional(t.Intersect([DirectoryShortNameSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([DirectorySizeSchema, t.Unknown()])),
    Edition: t.Optional(t.Intersect([DirectoryEditionSchema, t.Unknown()])),
    Alias: t.Optional(t.Intersect([AliasNameSchema, t.Unknown()])),
    AccessUrl: t.Optional(t.Intersect([AccessUrlSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    DnsIpAddrs: t.Optional(t.Intersect([DnsIpAddrsSchema, t.Unknown()])),
    Stage: t.Optional(t.Intersect([DirectoryStageSchema, t.Unknown()])),
    ShareStatus: t.Optional(t.Intersect([ShareStatusSchema, t.Unknown()])),
    ShareMethod: t.Optional(t.Intersect([ShareMethodSchema, t.Unknown()])),
    ShareNotes: t.Optional(t.Intersect([NotesSchema, t.Unknown()])),
    LaunchTime: t.Optional(t.Intersect([LaunchTimeSchema, t.Unknown()])),
    StageLastUpdatedDateTime: t.Optional(t.Intersect([LastUpdatedDateTimeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([DirectoryTypeSchema, t.Unknown()])),
    VpcSettings: t.Optional(t.Intersect([DirectoryVpcSettingsDescriptionSchema, t.Unknown()])),
    ConnectSettings: t.Optional(
      t.Intersect([DirectoryConnectSettingsDescriptionSchema, t.Unknown()]),
    ),
    RadiusSettings: t.Optional(t.Intersect([RadiusSettingsSchema, t.Unknown()])),
    RadiusStatus: t.Optional(t.Intersect([RadiusStatusSchema, t.Unknown()])),
    StageReason: t.Optional(t.Intersect([StageReasonSchema, t.Unknown()])),
    SsoEnabled: t.Optional(t.Intersect([SsoEnabledSchema, t.Unknown()])),
    DesiredNumberOfDomainControllers: t.Optional(
      t.Intersect([DesiredNumberOfDomainControllersSchema, t.Unknown()]),
    ),
    OwnerDirectoryDescription: t.Optional(
      t.Intersect([OwnerDirectoryDescriptionSchema, t.Unknown()]),
    ),
    RegionsInfo: t.Optional(t.Intersect([RegionsInfoSchema, t.Unknown()])),
    OsVersion: t.Optional(t.Intersect([OSVersionSchema, t.Unknown()])),
  },
  { description: 'Contains information about an Directory Service directory.' },
)

export const DirectoryDescriptionsSchema = t.Array(DirectoryDescriptionSchema, {
  description: 'A list of directory descriptions.',
})

export const DescribeDirectoriesResultSchema = t.Object(
  {
    DirectoryDescriptions: t.Optional(t.Intersect([DirectoryDescriptionsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Contains the results of the <a>DescribeDirectories</a> operation.' },
)

export const DirectoryIdsSchema = t.Array(DirectoryIdSchema, {
  description: 'A list of directory identifiers.',
})

export const LimitSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const DescribeDirectoriesRequestSchema = t.Object(
  {
    DirectoryIds: t.Optional(t.Intersect([DirectoryIdsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  {
    title: 'DescribeDirectoriesRequest',
    description: 'Contains the inputs for the <a>DescribeDirectories</a> operation.',
  },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const DomainControllerIdSchema = t.String({ pattern: '^dc-[0-9a-f]{10}$' })

export const DomainControllerStatusSchema = t.UnionEnum(
  ['Creating', 'Active', 'Impaired', 'Restoring', 'Deleting', 'Deleted', 'Failed'],
  { default: undefined },
)

export const DomainControllerStatusReasonSchema = t.String()

export const DomainControllerSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    DomainControllerId: t.Optional(t.Intersect([DomainControllerIdSchema, t.Unknown()])),
    DnsIpAddr: t.Optional(t.Intersect([IpAddrSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([SubnetIdSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([AvailabilityZoneSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DomainControllerStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([DomainControllerStatusReasonSchema, t.Unknown()])),
    LaunchTime: t.Optional(t.Intersect([LaunchTimeSchema, t.Unknown()])),
    StatusLastUpdatedDateTime: t.Optional(t.Intersect([LastUpdatedDateTimeSchema, t.Unknown()])),
  },
  { description: 'Contains information about the domain controllers for a specified directory.' },
)

export const DomainControllersSchema = t.Array(DomainControllerSchema)

export const DescribeDomainControllersResultSchema = t.Object({
  DomainControllers: t.Optional(t.Intersect([DomainControllersSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DomainControllerIdsSchema = t.Array(DomainControllerIdSchema)

export const DescribeDomainControllersRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    DomainControllerIds: t.Optional(t.Intersect([DomainControllerIdsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'DescribeDomainControllersRequest' },
)

export const TopicArnSchema = t.String()

export const TopicStatusSchema = t.UnionEnum(
  ['Registered', 'Topic not found', 'Failed', 'Deleted'],
  { default: undefined },
)

export const EventTopicSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    TopicName: t.Optional(t.Intersect([TopicNameSchema, t.Unknown()])),
    TopicArn: t.Optional(t.Intersect([TopicArnSchema, t.Unknown()])),
    CreatedDateTime: t.Optional(t.Intersect([CreatedDateTimeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TopicStatusSchema, t.Unknown()])),
  },
  {
    description: 'Information about Amazon SNS topic and Directory Service directory associations.',
  },
)

export const EventTopicsSchema = t.Array(EventTopicSchema)

export const DescribeEventTopicsResultSchema = t.Object(
  { EventTopics: t.Optional(t.Intersect([EventTopicsSchema, t.Unknown()])) },
  { description: 'The result of a DescribeEventTopic request.' },
)

export const TopicNamesSchema = t.Array(TopicNameSchema)

export const DescribeEventTopicsRequestSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    TopicNames: t.Optional(t.Intersect([TopicNamesSchema, t.Unknown()])),
  },
  { title: 'DescribeEventTopicsRequest', description: 'Describes event topics.' },
)

export const LDAPSStatusSchema = t.UnionEnum(['Enabling', 'Enabled', 'EnableFailed', 'Disabled'], {
  default: undefined,
})

export const LDAPSStatusReasonSchema = t.String()

export const LDAPSSettingInfoSchema = t.Object(
  {
    LDAPSStatus: t.Optional(t.Intersect([LDAPSStatusSchema, t.Unknown()])),
    LDAPSStatusReason: t.Optional(t.Intersect([LDAPSStatusReasonSchema, t.Unknown()])),
    LastUpdatedDateTime: t.Optional(t.Intersect([LastUpdatedDateTimeSchema, t.Unknown()])),
  },
  { description: 'Contains general information about the LDAPS settings.' },
)

export const LDAPSSettingsInfoSchema = t.Array(LDAPSSettingInfoSchema)

export const DescribeLDAPSSettingsResultSchema = t.Object({
  LDAPSSettingsInfo: t.Optional(t.Intersect([LDAPSSettingsInfoSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const LDAPSTypeSchema = t.Literal('Client')

export const DescribeLDAPSSettingsRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([LDAPSTypeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PageLimitSchema, t.Unknown()])),
  },
  { title: 'DescribeLDAPSSettingsRequest' },
)

export const RegionTypeSchema = t.UnionEnum(['Primary', 'Additional'], { default: undefined })

export const StateLastUpdatedDateTimeSchema = t.Date()

export const RegionDescriptionSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    RegionName: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    RegionType: t.Optional(t.Intersect([RegionTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([DirectoryStageSchema, t.Unknown()])),
    VpcSettings: t.Optional(DirectoryVpcSettingsSchema),
    DesiredNumberOfDomainControllers: t.Optional(
      t.Intersect([DesiredNumberOfDomainControllersSchema, t.Unknown()]),
    ),
    LaunchTime: t.Optional(t.Intersect([LaunchTimeSchema, t.Unknown()])),
    StatusLastUpdatedDateTime: t.Optional(
      t.Intersect([StateLastUpdatedDateTimeSchema, t.Unknown()]),
    ),
    LastUpdatedDateTime: t.Optional(t.Intersect([LastUpdatedDateTimeSchema, t.Unknown()])),
  },
  { description: 'The replicated Region information for a directory.' },
)

export const RegionsDescriptionSchema = t.Array(RegionDescriptionSchema)

export const DescribeRegionsResultSchema = t.Object({
  RegionsDescription: t.Optional(t.Intersect([RegionsDescriptionSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeRegionsRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    RegionName: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeRegionsRequest' },
)

export const DirectoryConfigurationSettingTypeSchema = t.String()

export const DirectoryConfigurationSettingNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-/. _]*$',
  minLength: 1,
  maxLength: 255,
})

export const DirectoryConfigurationSettingAllowedValuesSchema = t.String()

export const DirectoryConfigurationSettingValueSchema = t.String({
  pattern: '^[a-zA-Z0-9]*$',
  minLength: 1,
  maxLength: 255,
})

export const DirectoryConfigurationStatusSchema = t.UnionEnum(
  ['Requested', 'Updating', 'Updated', 'Failed', 'Default'],
  { default: undefined },
)

export const DirectoryConfigurationSettingRequestDetailedStatusSchema = t.Record(
  t.String(),
  DirectoryConfigurationStatusSchema,
)

export const DirectoryConfigurationSettingRequestStatusMessageSchema = t.String()

export const DirectoryConfigurationSettingLastUpdatedDateTimeSchema = t.Date()

export const DirectoryConfigurationSettingLastRequestedDateTimeSchema = t.Date()

export const SettingEntrySchema = t.Object(
  {
    Type: t.Optional(t.Intersect([DirectoryConfigurationSettingTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([DirectoryConfigurationSettingNameSchema, t.Unknown()])),
    AllowedValues: t.Optional(
      t.Intersect([DirectoryConfigurationSettingAllowedValuesSchema, t.Unknown()]),
    ),
    AppliedValue: t.Optional(t.Intersect([DirectoryConfigurationSettingValueSchema, t.Unknown()])),
    RequestedValue: t.Optional(
      t.Intersect([DirectoryConfigurationSettingValueSchema, t.Unknown()]),
    ),
    RequestStatus: t.Optional(t.Intersect([DirectoryConfigurationStatusSchema, t.Unknown()])),
    RequestDetailedStatus: t.Optional(
      t.Intersect([DirectoryConfigurationSettingRequestDetailedStatusSchema, t.Unknown()]),
    ),
    RequestStatusMessage: t.Optional(
      t.Intersect([DirectoryConfigurationSettingRequestStatusMessageSchema, t.Unknown()]),
    ),
    LastUpdatedDateTime: t.Optional(
      t.Intersect([DirectoryConfigurationSettingLastUpdatedDateTimeSchema, t.Unknown()]),
    ),
    LastRequestedDateTime: t.Optional(
      t.Intersect([DirectoryConfigurationSettingLastRequestedDateTimeSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about the specified configurable setting for a directory.' },
)

export const SettingEntriesSchema = t.Array(SettingEntrySchema)

export const DescribeSettingsResultSchema = t.Object({
  DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
  SettingEntries: t.Optional(t.Intersect([SettingEntriesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeSettingsRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Status: t.Optional(t.Intersect([DirectoryConfigurationStatusSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeSettingsRequest' },
)

export const SharedDirectoriesSchema = t.Array(SharedDirectorySchema)

export const DescribeSharedDirectoriesResultSchema = t.Object({
  SharedDirectories: t.Optional(t.Intersect([SharedDirectoriesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeSharedDirectoriesRequestSchema = t.Object(
  {
    OwnerDirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    SharedDirectoryIds: t.Optional(t.Intersect([DirectoryIdsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'DescribeSharedDirectoriesRequest' },
)

export const SnapshotTypeSchema = t.UnionEnum(['Auto', 'Manual'], { default: undefined })

export const SnapshotStatusSchema = t.UnionEnum(['Creating', 'Completed', 'Failed'], {
  default: undefined,
})

export const StartTimeSchema = t.Date()

export const SnapshotSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    SnapshotId: t.Optional(t.Intersect([SnapshotIdSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([SnapshotTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([SnapshotNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SnapshotStatusSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([StartTimeSchema, t.Unknown()])),
  },
  { description: 'Describes a directory snapshot.' },
)

export const SnapshotsSchema = t.Array(SnapshotSchema, {
  description: 'A list of descriptions of directory snapshots.',
})

export const DescribeSnapshotsResultSchema = t.Object(
  {
    Snapshots: t.Optional(t.Intersect([SnapshotsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'Contains the results of the <a>DescribeSnapshots</a> operation.' },
)

export const SnapshotIdsSchema = t.Array(SnapshotIdSchema, {
  description: 'A list of directory snapshot identifiers.',
})

export const DescribeSnapshotsRequestSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    SnapshotIds: t.Optional(t.Intersect([SnapshotIdsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  {
    title: 'DescribeSnapshotsRequest',
    description: 'Contains the inputs for the <a>DescribeSnapshots</a> operation.',
  },
)

export const TrustStateSchema = t.UnionEnum(
  [
    'Creating',
    'Created',
    'Verifying',
    'VerifyFailed',
    'Verified',
    'Updating',
    'UpdateFailed',
    'Updated',
    'Deleting',
    'Deleted',
    'Failed',
  ],
  { default: undefined },
)

export const TrustStateReasonSchema = t.String()

export const TrustSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    TrustId: t.Optional(t.Intersect([TrustIdSchema, t.Unknown()])),
    RemoteDomainName: t.Optional(t.Intersect([RemoteDomainNameSchema, t.Unknown()])),
    TrustType: t.Optional(t.Intersect([TrustTypeSchema, t.Unknown()])),
    TrustDirection: t.Optional(t.Intersect([TrustDirectionSchema, t.Unknown()])),
    TrustState: t.Optional(t.Intersect([TrustStateSchema, t.Unknown()])),
    CreatedDateTime: t.Optional(t.Intersect([CreatedDateTimeSchema, t.Unknown()])),
    LastUpdatedDateTime: t.Optional(t.Intersect([LastUpdatedDateTimeSchema, t.Unknown()])),
    StateLastUpdatedDateTime: t.Optional(
      t.Intersect([StateLastUpdatedDateTimeSchema, t.Unknown()]),
    ),
    TrustStateReason: t.Optional(t.Intersect([TrustStateReasonSchema, t.Unknown()])),
    SelectiveAuth: t.Optional(t.Intersect([SelectiveAuthSchema, t.Unknown()])),
  },
  {
    description:
      'Describes a trust relationship between an Managed Microsoft AD directory and an external domain.',
  },
)

export const TrustsSchema = t.Array(TrustSchema)

export const DescribeTrustsResultSchema = t.Object(
  {
    Trusts: t.Optional(t.Intersect([TrustsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'The result of a DescribeTrust request.' },
)

export const TrustIdsSchema = t.Array(TrustIdSchema)

export const DescribeTrustsRequestSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    TrustIds: t.Optional(t.Intersect([TrustIdsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  {
    title: 'DescribeTrustsRequest',
    description:
      'Describes the trust relationships for a particular Managed Microsoft AD directory. If no input parameters are provided, such as directory ID or trust ID, this request describes all the trust relationships.',
  },
)

export const UpdateStatusSchema = t.UnionEnum(['Updated', 'Updating', 'UpdateFailed'], {
  default: undefined,
})

export const UpdateStatusReasonSchema = t.String()

export const InitiatedBySchema = t.String()

export const OSUpdateSettingsSchema = t.Object(
  { OSVersion: t.Optional(t.Intersect([OSVersionSchema, t.Unknown()])) },
  { description: ' OS version that the directory needs to be updated to. ' },
)

export const UpdateValueSchema = t.Object(
  { OSUpdateSettings: t.Optional(t.Intersect([OSUpdateSettingsSchema, t.Unknown()])) },
  { description: ' The value for a given type of <code>UpdateSettings</code>. ' },
)

export const StartDateTimeSchema = t.Date()

export const UpdateInfoEntrySchema = t.Object(
  {
    Region: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([UpdateStatusSchema, t.Unknown()])),
    StatusReason: t.Optional(t.Intersect([UpdateStatusReasonSchema, t.Unknown()])),
    InitiatedBy: t.Optional(t.Intersect([InitiatedBySchema, t.Unknown()])),
    NewValue: t.Optional(t.Intersect([UpdateValueSchema, t.Unknown()])),
    PreviousValue: t.Optional(t.Intersect([UpdateValueSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([StartDateTimeSchema, t.Unknown()])),
    LastUpdatedDateTime: t.Optional(t.Intersect([LastUpdatedDateTimeSchema, t.Unknown()])),
  },
  { description: ' An entry of update information related to a requested update type. ' },
)

export const UpdateActivitiesSchema = t.Array(UpdateInfoEntrySchema)

export const DescribeUpdateDirectoryResultSchema = t.Object({
  UpdateActivities: t.Optional(t.Intersect([UpdateActivitiesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const UpdateTypeSchema = t.Literal('OS')

export const DescribeUpdateDirectoryRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    UpdateType: t.Intersect([UpdateTypeSchema, t.Unknown()]),
    RegionName: t.Optional(t.Intersect([RegionNameSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeUpdateDirectoryRequest' },
)

export const DisableClientAuthenticationResultSchema = t.Object({})

export const DisableClientAuthenticationRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Type: t.Intersect([ClientAuthenticationTypeSchema, t.Unknown()]),
  },
  { title: 'DisableClientAuthenticationRequest' },
)

export const InvalidClientAuthStatusExceptionSchema = t.Unknown()

export const DisableLDAPSResultSchema = t.Object({})

export const DisableLDAPSRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Type: t.Intersect([LDAPSTypeSchema, t.Unknown()]),
  },
  { title: 'DisableLDAPSRequest' },
)

export const InvalidLDAPSStatusExceptionSchema = t.Unknown()

export const DisableRadiusResultSchema = t.Object(
  {},
  { description: 'Contains the results of the <a>DisableRadius</a> operation.' },
)

export const DisableRadiusRequestSchema = t.Object(
  { DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]) },
  {
    title: 'DisableRadiusRequest',
    description: 'Contains the inputs for the <a>DisableRadius</a> operation.',
  },
)

export const DisableSsoResultSchema = t.Object(
  {},
  { description: 'Contains the results of the <a>DisableSso</a> operation.' },
)

export const DisableSsoRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([ConnectPasswordSchema, t.Unknown()])),
  },
  {
    title: 'DisableSsoRequest',
    description: 'Contains the inputs for the <a>DisableSso</a> operation.',
  },
)

export const EnableClientAuthenticationResultSchema = t.Object({})

export const EnableClientAuthenticationRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Type: t.Intersect([ClientAuthenticationTypeSchema, t.Unknown()]),
  },
  { title: 'EnableClientAuthenticationRequest' },
)

export const NoAvailableCertificateExceptionSchema = t.Unknown()

export const EnableLDAPSResultSchema = t.Object({})

export const EnableLDAPSRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Type: t.Intersect([LDAPSTypeSchema, t.Unknown()]),
  },
  { title: 'EnableLDAPSRequest' },
)

export const EnableRadiusResultSchema = t.Object(
  {},
  { description: 'Contains the results of the <a>EnableRadius</a> operation.' },
)

export const EnableRadiusRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    RadiusSettings: t.Intersect([RadiusSettingsSchema, t.Unknown()]),
  },
  {
    title: 'EnableRadiusRequest',
    description: 'Contains the inputs for the <a>EnableRadius</a> operation.',
  },
)

export const EnableSsoResultSchema = t.Object(
  {},
  { description: 'Contains the results of the <a>EnableSso</a> operation.' },
)

export const EnableSsoRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([ConnectPasswordSchema, t.Unknown()])),
  },
  {
    title: 'EnableSsoRequest',
    description: 'Contains the inputs for the <a>EnableSso</a> operation.',
  },
)

export const CloudOnlyDirectoriesLimitReachedSchema = t.Boolean()

export const ConnectedDirectoriesLimitReachedSchema = t.Boolean()

export const DirectoryLimitsSchema = t.Object(
  {
    CloudOnlyDirectoriesLimit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    CloudOnlyDirectoriesCurrentCount: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    CloudOnlyDirectoriesLimitReached: t.Optional(
      t.Intersect([CloudOnlyDirectoriesLimitReachedSchema, t.Unknown()]),
    ),
    CloudOnlyMicrosoftADLimit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    CloudOnlyMicrosoftADCurrentCount: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    CloudOnlyMicrosoftADLimitReached: t.Optional(
      t.Intersect([CloudOnlyDirectoriesLimitReachedSchema, t.Unknown()]),
    ),
    ConnectedDirectoriesLimit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    ConnectedDirectoriesCurrentCount: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    ConnectedDirectoriesLimitReached: t.Optional(
      t.Intersect([ConnectedDirectoriesLimitReachedSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains directory limit information for a Region.' },
)

export const GetDirectoryLimitsResultSchema = t.Object(
  { DirectoryLimits: t.Optional(t.Intersect([DirectoryLimitsSchema, t.Unknown()])) },
  { description: 'Contains the results of the <a>GetDirectoryLimits</a> operation.' },
)

export const GetDirectoryLimitsRequestSchema = t.Object(
  {},
  {
    title: 'GetDirectoryLimitsRequest',
    description: 'Contains the inputs for the <a>GetDirectoryLimits</a> operation.',
  },
)

export const ManualSnapshotsLimitReachedSchema = t.Boolean()

export const SnapshotLimitsSchema = t.Object(
  {
    ManualSnapshotsLimit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    ManualSnapshotsCurrentCount: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
    ManualSnapshotsLimitReached: t.Optional(
      t.Intersect([ManualSnapshotsLimitReachedSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains manual snapshot limit information for a directory.' },
)

export const GetSnapshotLimitsResultSchema = t.Object(
  { SnapshotLimits: t.Optional(t.Intersect([SnapshotLimitsSchema, t.Unknown()])) },
  { description: 'Contains the results of the <a>GetSnapshotLimits</a> operation.' },
)

export const GetSnapshotLimitsRequestSchema = t.Object(
  { DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]) },
  {
    title: 'GetSnapshotLimitsRequest',
    description: 'Contains the inputs for the <a>GetSnapshotLimits</a> operation.',
  },
)

export const CertificateInfoSchema = t.Object(
  {
    CertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    CommonName: t.Optional(t.Intersect([CertificateCNSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CertificateStateSchema, t.Unknown()])),
    ExpiryDateTime: t.Optional(t.Intersect([CertificateExpiryDateTimeSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([CertificateTypeSchema, t.Unknown()])),
  },
  { description: 'Contains general information about a certificate.' },
)

export const CertificatesInfoSchema = t.Array(CertificateInfoSchema)

export const ListCertificatesResultSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  CertificatesInfo: t.Optional(t.Intersect([CertificatesInfoSchema, t.Unknown()])),
})

export const ListCertificatesRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([PageLimitSchema, t.Unknown()])),
  },
  { title: 'ListCertificatesRequest' },
)

export const IpRouteStatusMsgSchema = t.UnionEnum(
  ['Adding', 'Added', 'Removing', 'Removed', 'AddFailed', 'RemoveFailed'],
  { default: undefined },
)

export const AddedDateTimeSchema = t.Date()

export const IpRouteStatusReasonSchema = t.String()

export const IpRouteInfoSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    CidrIp: t.Optional(t.Intersect([CidrIpSchema, t.Unknown()])),
    IpRouteStatusMsg: t.Optional(t.Intersect([IpRouteStatusMsgSchema, t.Unknown()])),
    AddedDateTime: t.Optional(t.Intersect([AddedDateTimeSchema, t.Unknown()])),
    IpRouteStatusReason: t.Optional(t.Intersect([IpRouteStatusReasonSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { description: 'Information about one or more IP address blocks.' },
)

export const IpRoutesInfoSchema = t.Array(IpRouteInfoSchema)

export const ListIpRoutesResultSchema = t.Object({
  IpRoutesInfo: t.Optional(t.Intersect([IpRoutesInfoSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListIpRoutesRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'ListIpRoutesRequest' },
)

export const SubscriptionCreatedDateTimeSchema = t.Date()

export const LogSubscriptionSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    LogGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    SubscriptionCreatedDateTime: t.Optional(
      t.Intersect([SubscriptionCreatedDateTimeSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Represents a log subscription, which tracks real-time data from a chosen log group to a specified destination.',
  },
)

export const LogSubscriptionsSchema = t.Array(LogSubscriptionSchema)

export const ListLogSubscriptionsResultSchema = t.Object({
  LogSubscriptions: t.Optional(t.Intersect([LogSubscriptionsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListLogSubscriptionsRequestSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'ListLogSubscriptionsRequest' },
)

export const SchemaExtensionStatusSchema = t.UnionEnum(
  [
    'Initializing',
    'CreatingSnapshot',
    'UpdatingSchema',
    'Replicating',
    'CancelInProgress',
    'RollbackInProgress',
    'Cancelled',
    'Failed',
    'Completed',
  ],
  { default: undefined },
)

export const SchemaExtensionStatusReasonSchema = t.String()

export const EndDateTimeSchema = t.Date()

export const SchemaExtensionInfoSchema = t.Object(
  {
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    SchemaExtensionId: t.Optional(t.Intersect([SchemaExtensionIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    SchemaExtensionStatus: t.Optional(t.Intersect([SchemaExtensionStatusSchema, t.Unknown()])),
    SchemaExtensionStatusReason: t.Optional(
      t.Intersect([SchemaExtensionStatusReasonSchema, t.Unknown()]),
    ),
    StartDateTime: t.Optional(t.Intersect([StartDateTimeSchema, t.Unknown()])),
    EndDateTime: t.Optional(t.Intersect([EndDateTimeSchema, t.Unknown()])),
  },
  { description: 'Information about a schema extension.' },
)

export const SchemaExtensionsInfoSchema = t.Array(SchemaExtensionInfoSchema)

export const ListSchemaExtensionsResultSchema = t.Object({
  SchemaExtensionsInfo: t.Optional(t.Intersect([SchemaExtensionsInfoSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListSchemaExtensionsRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'ListSchemaExtensionsRequest' },
)

export const ListTagsForResourceResultSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Limit: t.Optional(t.Intersect([LimitSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const RegisterCertificateResultSchema = t.Object({
  CertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
})

export const CertificateDataSchema = t.String({ minLength: 1, maxLength: 8192 })

export const RegisterCertificateRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    CertificateData: t.Intersect([CertificateDataSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([CertificateTypeSchema, t.Unknown()])),
    ClientCertAuthSettings: t.Optional(t.Intersect([ClientCertAuthSettingsSchema, t.Unknown()])),
  },
  { title: 'RegisterCertificateRequest' },
)

export const InvalidCertificateExceptionSchema = t.Unknown()

export const CertificateLimitExceededExceptionSchema = t.Unknown()

export const CertificateAlreadyExistsExceptionSchema = t.Unknown()

export const RegisterEventTopicResultSchema = t.Object(
  {},
  { description: 'The result of a RegisterEventTopic request.' },
)

export const RegisterEventTopicRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    TopicName: t.Intersect([TopicNameSchema, t.Unknown()]),
  },
  { title: 'RegisterEventTopicRequest', description: 'Registers a new event topic.' },
)

export const RejectSharedDirectoryResultSchema = t.Object({
  SharedDirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
})

export const RejectSharedDirectoryRequestSchema = t.Object(
  { SharedDirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]) },
  { title: 'RejectSharedDirectoryRequest' },
)

export const RemoveIpRoutesResultSchema = t.Object({})

export const CidrIpsSchema = t.Array(CidrIpSchema)

export const RemoveIpRoutesRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    CidrIps: t.Intersect([CidrIpsSchema, t.Unknown()]),
  },
  { title: 'RemoveIpRoutesRequest' },
)

export const RemoveRegionResultSchema = t.Object({})

export const RemoveRegionRequestSchema = t.Object(
  { DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]) },
  { title: 'RemoveRegionRequest' },
)

export const RemoveTagsFromResourceResultSchema = t.Object({})

export const TagKeysSchema = t.Array(TagKeySchema)

export const RemoveTagsFromResourceRequestSchema = t.Object(
  {
    ResourceId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'RemoveTagsFromResourceRequest' },
)

export const ResetUserPasswordResultSchema = t.Object({})

export const CustomerUserNameSchema = t.String({
  pattern:
    '^(?!.*\\\\|.*"|.*\\/|.*\\[|.*\\]|.*:|.*;|.*\\||.*=|.*,|.*\\+|.*\\*|.*\\?|.*<|.*>|.*@).*$',
  minLength: 1,
  maxLength: 64,
})

export const UserPasswordSchema = t.String({ minLength: 1, maxLength: 127 })

export const ResetUserPasswordRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    UserName: t.Intersect([CustomerUserNameSchema, t.Unknown()]),
    NewPassword: t.Intersect([UserPasswordSchema, t.Unknown()]),
  },
  { title: 'ResetUserPasswordRequest' },
)

export const UserDoesNotExistExceptionSchema = t.Unknown()

export const InvalidPasswordExceptionSchema = t.Unknown()

export const RestoreFromSnapshotResultSchema = t.Object(
  {},
  { description: 'Contains the results of the <a>RestoreFromSnapshot</a> operation.' },
)

export const RestoreFromSnapshotRequestSchema = t.Object(
  { SnapshotId: t.Intersect([SnapshotIdSchema, t.Unknown()]) },
  {
    title: 'RestoreFromSnapshotRequest',
    description: 'An object representing the inputs for the <a>RestoreFromSnapshot</a> operation.',
  },
)

export const ShareDirectoryResultSchema = t.Object({
  SharedDirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
})

export const TargetIdSchema = t.String({ minLength: 1, maxLength: 64 })

export const TargetTypeSchema = t.Literal('ACCOUNT')

export const ShareTargetSchema = t.Object(
  {
    Id: t.Intersect([TargetIdSchema, t.Unknown()]),
    Type: t.Intersect([TargetTypeSchema, t.Unknown()]),
  },
  { description: 'Identifier that contains details about the directory consumer account.' },
)

export const ShareDirectoryRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    ShareNotes: t.Optional(t.Intersect([NotesSchema, t.Unknown()])),
    ShareTarget: t.Intersect([ShareTargetSchema, t.Unknown()]),
    ShareMethod: t.Intersect([ShareMethodSchema, t.Unknown()]),
  },
  { title: 'ShareDirectoryRequest' },
)

export const InvalidTargetExceptionSchema = t.Unknown()

export const ShareLimitExceededExceptionSchema = t.Unknown()

export const OrganizationsExceptionSchema = t.Unknown()

export const StartSchemaExtensionResultSchema = t.Object({
  SchemaExtensionId: t.Optional(t.Intersect([SchemaExtensionIdSchema, t.Unknown()])),
})

export const CreateSnapshotBeforeSchemaExtensionSchema = t.Boolean()

export const LdifContentSchema = t.String({ minLength: 1, maxLength: 500000 })

export const StartSchemaExtensionRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    CreateSnapshotBeforeSchemaExtension: t.Intersect([
      CreateSnapshotBeforeSchemaExtensionSchema,
      t.Unknown(),
    ]),
    LdifContent: t.Intersect([LdifContentSchema, t.Unknown()]),
    Description: t.Intersect([DescriptionSchema, t.Unknown()]),
  },
  { title: 'StartSchemaExtensionRequest' },
)

export const UnshareDirectoryResultSchema = t.Object({
  SharedDirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
})

export const UnshareTargetSchema = t.Object(
  {
    Id: t.Intersect([TargetIdSchema, t.Unknown()]),
    Type: t.Intersect([TargetTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Identifier that contains details about the directory consumer account with whom the directory is being unshared.',
  },
)

export const UnshareDirectoryRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    UnshareTarget: t.Intersect([UnshareTargetSchema, t.Unknown()]),
  },
  { title: 'UnshareDirectoryRequest' },
)

export const DirectoryNotSharedExceptionSchema = t.Unknown()

export const UpdateConditionalForwarderResultSchema = t.Object(
  {},
  { description: 'The result of an UpdateConditionalForwarder request.' },
)

export const UpdateConditionalForwarderRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    RemoteDomainName: t.Intersect([RemoteDomainNameSchema, t.Unknown()]),
    DnsIpAddrs: t.Intersect([DnsIpAddrsSchema, t.Unknown()]),
  },
  { title: 'UpdateConditionalForwarderRequest', description: 'Updates a conditional forwarder.' },
)

export const UpdateDirectorySetupResultSchema = t.Object({})

export const CreateSnapshotBeforeUpdateSchema = t.Boolean()

export const UpdateDirectorySetupRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    UpdateType: t.Intersect([UpdateTypeSchema, t.Unknown()]),
    OSUpdateSettings: t.Optional(t.Intersect([OSUpdateSettingsSchema, t.Unknown()])),
    CreateSnapshotBeforeUpdate: t.Optional(
      t.Intersect([CreateSnapshotBeforeUpdateSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateDirectorySetupRequest' },
)

export const DirectoryInDesiredStateExceptionSchema = t.Unknown()

export const UpdateNumberOfDomainControllersResultSchema = t.Object({})

export const UpdateNumberOfDomainControllersRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    DesiredNumber: t.Intersect([DesiredNumberOfDomainControllersSchema, t.Unknown()]),
  },
  { title: 'UpdateNumberOfDomainControllersRequest' },
)

export const DomainControllerLimitExceededExceptionSchema = t.Unknown()

export const UpdateRadiusResultSchema = t.Object(
  {},
  { description: 'Contains the results of the <a>UpdateRadius</a> operation.' },
)

export const UpdateRadiusRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    RadiusSettings: t.Intersect([RadiusSettingsSchema, t.Unknown()]),
  },
  {
    title: 'UpdateRadiusRequest',
    description: 'Contains the inputs for the <a>UpdateRadius</a> operation.',
  },
)

export const UpdateSettingsResultSchema = t.Object({
  DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
})

export const SettingSchema = t.Object(
  {
    Name: t.Intersect([DirectoryConfigurationSettingNameSchema, t.Unknown()]),
    Value: t.Intersect([DirectoryConfigurationSettingValueSchema, t.Unknown()]),
  },
  { description: 'Contains information about the configurable settings for a directory.' },
)

export const SettingsSchema = t.Array(SettingSchema)

export const UpdateSettingsRequestSchema = t.Object(
  {
    DirectoryId: t.Intersect([DirectoryIdSchema, t.Unknown()]),
    Settings: t.Intersect([SettingsSchema, t.Unknown()]),
  },
  { title: 'UpdateSettingsRequest' },
)

export const IncompatibleSettingsExceptionSchema = t.Unknown()

export const UnsupportedSettingsExceptionSchema = t.Unknown()

export const RequestIdSchema = t.String({
  pattern: '^([A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12})$',
  description: 'The Amazon Web Services request identifier.',
})

export const UpdateTrustResultSchema = t.Object({
  RequestId: t.Optional(RequestIdSchema),
  TrustId: t.Optional(t.Intersect([TrustIdSchema, t.Unknown()])),
})

export const UpdateTrustRequestSchema = t.Object(
  {
    TrustId: t.Intersect([TrustIdSchema, t.Unknown()]),
    SelectiveAuth: t.Optional(t.Intersect([SelectiveAuthSchema, t.Unknown()])),
  },
  { title: 'UpdateTrustRequest' },
)

export const VerifyTrustResultSchema = t.Object(
  { TrustId: t.Optional(t.Intersect([TrustIdSchema, t.Unknown()])) },
  { description: 'Result of a VerifyTrust request.' },
)

export const VerifyTrustRequestSchema = t.Object(
  { TrustId: t.Intersect([TrustIdSchema, t.Unknown()]) },
  {
    title: 'VerifyTrustRequest',
    description:
      'Initiates the verification of an existing trust relationship between an Managed Microsoft AD directory and an external domain.',
  },
)
