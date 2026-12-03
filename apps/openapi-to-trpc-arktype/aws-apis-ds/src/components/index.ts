import { type } from 'arktype'

export const CustomerIdSchema = type('string').and(/^(\d{12})$/)

export type CustomerIdSchema = typeof CustomerIdSchema.infer

export const DirectoryIdSchema = type('string').and(/^d-[0-9a-f]{10}$/)

export type DirectoryIdSchema = typeof DirectoryIdSchema.infer

export const ShareMethodSchema = type("'ORGANIZATIONS' | 'HANDSHAKE'")

export type ShareMethodSchema = typeof ShareMethodSchema.infer

export const ShareStatusSchema = type(
  "'Shared' | 'PendingAcceptance' | 'Rejected' | 'Rejecting' | 'RejectFailed' | 'Sharing' | 'ShareFailed' | 'Deleted' | 'Deleting'",
)

export type ShareStatusSchema = typeof ShareStatusSchema.infer

export const NotesSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type NotesSchema = typeof NotesSchema.infer

export const CreatedDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CreatedDateTimeSchema = typeof CreatedDateTimeSchema.infer

export const LastUpdatedDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LastUpdatedDateTimeSchema = typeof LastUpdatedDateTimeSchema.infer

export const SharedDirectorySchema = type({
  'OwnerAccountId?': type(CustomerIdSchema).and(
    type('unknown').describe(
      'Identifier of the directory owner account, which contains the directory that has been shared to the consumer account.',
    ),
  ),
  'OwnerDirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('Identifier of the directory in the directory owner account. '),
  ),
  'ShareMethod?': type(ShareMethodSchema).and(
    type('unknown').describe(
      'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a shared directory request (<code>HANDSHAKE</code>).',
    ),
  ),
  'SharedAccountId?': type(CustomerIdSchema).and(
    type('unknown').describe(
      'Identifier of the directory consumer account that has access to the shared directory (<code>OwnerDirectoryId</code>) in the directory owner account.',
    ),
  ),
  'SharedDirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account.',
    ),
  ),
  'ShareStatus?': type(ShareStatusSchema).and(
    type('unknown').describe(
      'Current directory status of the shared Managed Microsoft AD directory.',
    ),
  ),
  'ShareNotes?': type(NotesSchema).and(
    type('unknown').describe(
      'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
    ),
  ),
  'CreatedDateTime?': type(CreatedDateTimeSchema).and(
    type('unknown').describe('The date and time that the shared directory was created.'),
  ),
  'LastUpdatedDateTime?': type(LastUpdatedDateTimeSchema).and(
    type('unknown').describe('The date and time that the shared directory was last updated.'),
  ),
}).describe(
  'Details about the shared directory in the directory owner account for which the share request in the directory consumer account has been accepted.',
)

export type SharedDirectorySchema = typeof SharedDirectorySchema.infer

export const AcceptSharedDirectoryResultSchema = type({
  'SharedDirectory?': type(SharedDirectorySchema).and(
    type('unknown').describe('The shared directory in the directory consumer account.'),
  ),
})

export type AcceptSharedDirectoryResultSchema = typeof AcceptSharedDirectoryResultSchema.infer

export const AcceptSharedDirectoryRequestSchema = type({
  SharedDirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account. ',
    ),
  ),
})

export type AcceptSharedDirectoryRequestSchema = typeof AcceptSharedDirectoryRequestSchema.infer

export const InvalidParameterExceptionSchema = type('unknown')

export type InvalidParameterExceptionSchema = typeof InvalidParameterExceptionSchema.infer

export const EntityDoesNotExistExceptionSchema = type('unknown')

export type EntityDoesNotExistExceptionSchema = typeof EntityDoesNotExistExceptionSchema.infer

export const DirectoryAlreadySharedExceptionSchema = type('unknown')

export type DirectoryAlreadySharedExceptionSchema =
  typeof DirectoryAlreadySharedExceptionSchema.infer

export const ClientExceptionSchema = type('unknown')

export type ClientExceptionSchema = typeof ClientExceptionSchema.infer

export const ServiceExceptionSchema = type('unknown')

export type ServiceExceptionSchema = typeof ServiceExceptionSchema.infer

export const AddIpRoutesResultSchema = type({})

export type AddIpRoutesResultSchema = typeof AddIpRoutesResultSchema.infer

export const CidrIpSchema = type('string').and(
  /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/([1-9]|[1-2][0-9]|3[0-2]))$/,
)

export type CidrIpSchema = typeof CidrIpSchema.infer

export const DescriptionSchema = type('string')
  .and(/^([a-zA-Z0-9_])[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type DescriptionSchema = typeof DescriptionSchema.infer

export const IpRouteSchema = type({
  'CidrIp?': type(CidrIpSchema).and(
    type('unknown').describe(
      'IP address block using CIDR format, for example 10.0.0.0/24. This is often the address block of the DNS server used for your self-managed domain. For a single IP address use a CIDR address block with /32. For example 10.0.0.0/32.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Description of the address block.'),
  ),
}).describe(
  'IP address block. This is often the address block of the DNS server used for your self-managed domain. ',
)

export type IpRouteSchema = typeof IpRouteSchema.infer

export const IpRoutesSchema = type(IpRouteSchema).array()

export type IpRoutesSchema = typeof IpRoutesSchema.infer

export const UpdateSecurityGroupForDirectoryControllersSchema = type('boolean')

export type UpdateSecurityGroupForDirectoryControllersSchema =
  typeof UpdateSecurityGroupForDirectoryControllersSchema.infer

export const AddIpRoutesRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('Identifier (ID) of the directory to which to add the address block.'),
  ),
  IpRoutes: type(IpRoutesSchema).and(
    type('unknown').describe(
      'IP address blocks, using CIDR format, of the traffic to route. This is often the IP address block of the DNS server used for your self-managed domain.',
    ),
  ),
  'UpdateSecurityGroupForDirectoryControllers?': type(
    UpdateSecurityGroupForDirectoryControllersSchema,
  ).and(
    type('unknown').describe(
      '<p>If set to true, updates the inbound and outbound rules of the security group that has the description: "Amazon Web Services created security group for <i>directory ID</i> directory controllers." Following are the new rules: </p> <p>Inbound:</p> <ul> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 88, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 123, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 138, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 389, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 464, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 445, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 88, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 135, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 445, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 464, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 636, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 1024-65535, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 3268-33269, Source: 0.0.0.0/0</p> </li> <li> <p>Type: DNS (UDP), Protocol: UDP, Range: 53, Source: 0.0.0.0/0</p> </li> <li> <p>Type: DNS (TCP), Protocol: TCP, Range: 53, Source: 0.0.0.0/0</p> </li> <li> <p>Type: LDAP, Protocol: TCP, Range: 389, Source: 0.0.0.0/0</p> </li> <li> <p>Type: All ICMP, Protocol: All, Range: N/A, Source: 0.0.0.0/0</p> </li> </ul> <p/> <p>Outbound:</p> <ul> <li> <p>Type: All traffic, Protocol: All, Range: All, Destination: 0.0.0.0/0</p> </li> </ul> <p>These security rules impact an internal network interface that is not exposed publicly.</p>',
    ),
  ),
})

export type AddIpRoutesRequestSchema = typeof AddIpRoutesRequestSchema.infer

export const EntityAlreadyExistsExceptionSchema = type('unknown')

export type EntityAlreadyExistsExceptionSchema = typeof EntityAlreadyExistsExceptionSchema.infer

export const DirectoryUnavailableExceptionSchema = type('unknown')

export type DirectoryUnavailableExceptionSchema = typeof DirectoryUnavailableExceptionSchema.infer

export const IpRouteLimitExceededExceptionSchema = type('unknown')

export type IpRouteLimitExceededExceptionSchema = typeof IpRouteLimitExceededExceptionSchema.infer

export const AddRegionResultSchema = type({})

export type AddRegionResultSchema = typeof AddRegionResultSchema.infer

export const RegionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type RegionNameSchema = typeof RegionNameSchema.infer

export const VpcIdSchema = type('string').and(/^(vpc-[0-9a-f]{8}|vpc-[0-9a-f]{17})$/)

export type VpcIdSchema = typeof VpcIdSchema.infer

export const SubnetIdSchema = type('string').and(/^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$/)

export type SubnetIdSchema = typeof SubnetIdSchema.infer

export const SubnetIdsSchema = type(SubnetIdSchema).array()

export type SubnetIdsSchema = typeof SubnetIdsSchema.infer

export const DirectoryVpcSettingsSchema = type({
  VpcId: type(VpcIdSchema).and(
    type('unknown').describe('The identifier of the VPC in which to create the directory.'),
  ),
  SubnetIds: type(SubnetIdsSchema).and(
    type('unknown').describe(
      'The identifiers of the subnets for the directory servers. The two subnets must be in different Availability Zones. Directory Service creates a directory server and a DNS server in each of these subnets.',
    ),
  ),
}).describe(
  'Contains VPC information for the <a>CreateDirectory</a> or <a>CreateMicrosoftAD</a> operation.',
)

export type DirectoryVpcSettingsSchema = typeof DirectoryVpcSettingsSchema.infer

export const AddRegionRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory to which you want to add Region replication.',
    ),
  ),
  RegionName: type(RegionNameSchema).and(
    type('unknown').describe(
      'The name of the Region where you want to add domain controllers for replication. For example, <code>us-east-1</code>.',
    ),
  ),
  VPCSettings: DirectoryVpcSettingsSchema,
})

export type AddRegionRequestSchema = typeof AddRegionRequestSchema.infer

export const DirectoryAlreadyInRegionExceptionSchema = type('unknown')

export type DirectoryAlreadyInRegionExceptionSchema =
  typeof DirectoryAlreadyInRegionExceptionSchema.infer

export const UnsupportedOperationExceptionSchema = type('unknown')

export type UnsupportedOperationExceptionSchema = typeof UnsupportedOperationExceptionSchema.infer

export const DirectoryDoesNotExistExceptionSchema = type('unknown')

export type DirectoryDoesNotExistExceptionSchema = typeof DirectoryDoesNotExistExceptionSchema.infer

export const RegionLimitExceededExceptionSchema = type('unknown')

export type RegionLimitExceededExceptionSchema = typeof RegionLimitExceededExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const AddTagsToResourceResultSchema = type({})

export type AddTagsToResourceResultSchema = typeof AddTagsToResourceResultSchema.infer

export const ResourceIdSchema = type('string').and(/^[d]-[0-9a-f]{10}$/)

export type ResourceIdSchema = typeof ResourceIdSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      "Required name of the tag. The string value can be Unicode characters and cannot be prefixed with \"aws:\". The string can contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      "The optional value of the tag. The string value can be Unicode characters. The string can contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
    ),
  ),
}).describe('Metadata assigned to a directory consisting of a key-value pair.')

export type TagSchema = typeof TagSchema.infer

export const TagsSchema = type(TagSchema).array()

export type TagsSchema = typeof TagsSchema.infer

export const AddTagsToResourceRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('Identifier (ID) for the directory to which to add the tag.'),
  ),
  Tags: type(TagsSchema).and(type('unknown').describe('The tags to be assigned to the directory.')),
})

export type AddTagsToResourceRequestSchema = typeof AddTagsToResourceRequestSchema.infer

export const TagLimitExceededExceptionSchema = type('unknown')

export type TagLimitExceededExceptionSchema = typeof TagLimitExceededExceptionSchema.infer

export const CancelSchemaExtensionResultSchema = type({})

export type CancelSchemaExtensionResultSchema = typeof CancelSchemaExtensionResultSchema.infer

export const SchemaExtensionIdSchema = type('string').and(/^e-[0-9a-f]{10}$/)

export type SchemaExtensionIdSchema = typeof SchemaExtensionIdSchema.infer

export const CancelSchemaExtensionRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory whose schema extension will be canceled.',
    ),
  ),
  SchemaExtensionId: type(SchemaExtensionIdSchema).and(
    type('unknown').describe('The identifier of the schema extension that will be canceled.'),
  ),
})

export type CancelSchemaExtensionRequestSchema = typeof CancelSchemaExtensionRequestSchema.infer

export const ConnectDirectoryResultSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the new directory.'),
  ),
}).describe('Contains the results of the <a>ConnectDirectory</a> operation.')

export type ConnectDirectoryResultSchema = typeof ConnectDirectoryResultSchema.infer

export const DirectoryNameSchema = type('string').and(/^([a-zA-Z0-9]+[\\.-])+([a-zA-Z0-9])+$/)

export type DirectoryNameSchema = typeof DirectoryNameSchema.infer

export const DirectoryShortNameSchema = type('string').and(/^[^\\/:*?"<>|.]+[^\\/:*?"<>|]*$/)

export type DirectoryShortNameSchema = typeof DirectoryShortNameSchema.infer

export const ConnectPasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ConnectPasswordSchema = typeof ConnectPasswordSchema.infer

export const DirectorySizeSchema = type("'Small' | 'Large'")

export type DirectorySizeSchema = typeof DirectorySizeSchema.infer

export const IpAddrSchema = type('string').and(
  /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,
)

export type IpAddrSchema = typeof IpAddrSchema.infer

export const DnsIpAddrsSchema = type(IpAddrSchema).array()

export type DnsIpAddrsSchema = typeof DnsIpAddrsSchema.infer

export const UserNameSchema = type('string')
  .and(/[a-zA-Z0-9._-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))

export type UserNameSchema = typeof UserNameSchema.infer

export const DirectoryConnectSettingsSchema = type({
  VpcId: type(VpcIdSchema).and(
    type('unknown').describe('The identifier of the VPC in which the AD Connector is created.'),
  ),
  SubnetIds: type(SubnetIdsSchema).and(
    type('unknown').describe(
      'A list of subnet identifiers in the VPC in which the AD Connector is created.',
    ),
  ),
  CustomerDnsIps: type(DnsIpAddrsSchema).and(
    type('unknown').describe(
      'A list of one or more IP addresses of DNS servers or domain controllers in your self-managed directory.',
    ),
  ),
  CustomerUserName: type(UserNameSchema).and(
    type('unknown').describe(
      '<p>The user name of an account in your self-managed directory that is used to connect to the directory. This account must have the following permissions:</p> <ul> <li> <p>Read users and groups</p> </li> <li> <p>Create computer objects</p> </li> <li> <p>Join computers to the domain</p> </li> </ul>',
    ),
  ),
}).describe(
  'Contains information for the <a>ConnectDirectory</a> operation when an AD Connector directory is being created.',
)

export type DirectoryConnectSettingsSchema = typeof DirectoryConnectSettingsSchema.infer

export const ConnectDirectoryRequestSchema = type({
  Name: type(DirectoryNameSchema).and(
    type('unknown').describe(
      'The fully qualified name of your self-managed directory, such as <code>corp.example.com</code>.',
    ),
  ),
  'ShortName?': type(DirectoryShortNameSchema).and(
    type('unknown').describe(
      'The NetBIOS name of your self-managed directory, such as <code>CORP</code>.',
    ),
  ),
  Password: type(ConnectPasswordSchema).and(
    type('unknown').describe('The password for your self-managed user account.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the directory.'),
  ),
  Size: type(DirectorySizeSchema).and(type('unknown').describe('The size of the directory.')),
  ConnectSettings: type(DirectoryConnectSettingsSchema).and(
    type('unknown').describe(
      'A <a>DirectoryConnectSettings</a> object that contains additional information for the operation.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The tags to be assigned to AD Connector.'),
  ),
}).describe('Contains the inputs for the <a>ConnectDirectory</a> operation.')

export type ConnectDirectoryRequestSchema = typeof ConnectDirectoryRequestSchema.infer

export const DirectoryLimitExceededExceptionSchema = type('unknown')

export type DirectoryLimitExceededExceptionSchema =
  typeof DirectoryLimitExceededExceptionSchema.infer

export const AliasNameSchema = type('string')
  .and(/^(?!D-|d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 62 || ctx.mustBe('at most 62 characters'))

export type AliasNameSchema = typeof AliasNameSchema.infer

export const CreateAliasResultSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  'Alias?': type(AliasNameSchema).and(type('unknown').describe('The alias for the directory.')),
}).describe('Contains the results of the <a>CreateAlias</a> operation.')

export type CreateAliasResultSchema = typeof CreateAliasResultSchema.infer

export const CreateAliasRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory for which to create the alias.'),
  ),
  Alias: type(AliasNameSchema).and(
    type('unknown').describe(
      '<p>The requested alias.</p> <p>The alias must be unique amongst all aliases in Amazon Web Services. This operation throws an <code>EntityAlreadyExistsException</code> error if the alias already exists.</p>',
    ),
  ),
}).describe('Contains the inputs for the <a>CreateAlias</a> operation.')

export type CreateAliasRequestSchema = typeof CreateAliasRequestSchema.infer

export const SIDSchema = type('string')
  .and(/[&\w+-.@]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SIDSchema = typeof SIDSchema.infer

export const ComputerNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type ComputerNameSchema = typeof ComputerNameSchema.infer

export const AttributeNameSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type AttributeNameSchema = typeof AttributeNameSchema.infer

export const AttributeValueSchema = type('string')

export type AttributeValueSchema = typeof AttributeValueSchema.infer

export const AttributeSchema = type({
  'Name?': type(AttributeNameSchema).and(type('unknown').describe('The name of the attribute.')),
  'Value?': type(AttributeValueSchema).and(type('unknown').describe('The value of the attribute.')),
}).describe('Represents a named directory attribute.')

export type AttributeSchema = typeof AttributeSchema.infer

export const AttributesSchema = type(AttributeSchema).array()

export type AttributesSchema = typeof AttributesSchema.infer

export const ComputerSchema = type({
  'ComputerId?': type(SIDSchema).and(type('unknown').describe('The identifier of the computer.')),
  'ComputerName?': type(ComputerNameSchema).and(type('unknown').describe('The computer name.')),
  'ComputerAttributes?': type(AttributesSchema).and(
    type('unknown').describe(
      'An array of <a>Attribute</a> objects containing the LDAP attributes that belong to the computer account.',
    ),
  ),
}).describe('Contains information about a computer account in a directory.')

export type ComputerSchema = typeof ComputerSchema.infer

export const CreateComputerResultSchema = type({
  'Computer?': type(ComputerSchema).and(
    type('unknown').describe('A <a>Computer</a> object that represents the computer account.'),
  ),
}).describe('Contains the results for the <a>CreateComputer</a> operation.')

export type CreateComputerResultSchema = typeof CreateComputerResultSchema.infer

export const ComputerPasswordSchema = type('string')
  .and(/[\u0020-\u00FF]+/)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ComputerPasswordSchema = typeof ComputerPasswordSchema.infer

export const OrganizationalUnitDNSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))

export type OrganizationalUnitDNSchema = typeof OrganizationalUnitDNSchema.infer

export const CreateComputerRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory in which to create the computer account.',
    ),
  ),
  ComputerName: type(ComputerNameSchema).and(
    type('unknown').describe('The name of the computer account.'),
  ),
  Password: type(ComputerPasswordSchema).and(
    type('unknown').describe(
      'A one-time password that is used to join the computer to the directory. You should generate a random, strong password to use for this parameter.',
    ),
  ),
  'OrganizationalUnitDistinguishedName?': type(OrganizationalUnitDNSchema).and(
    type('unknown').describe(
      'The fully-qualified distinguished name of the organizational unit to place the computer account in.',
    ),
  ),
  'ComputerAttributes?': type(AttributesSchema).and(
    type('unknown').describe(
      'An array of <a>Attribute</a> objects that contain any LDAP attributes to apply to the computer account.',
    ),
  ),
}).describe('Contains the inputs for the <a>CreateComputer</a> operation.')

export type CreateComputerRequestSchema = typeof CreateComputerRequestSchema.infer

export const AuthenticationFailedExceptionSchema = type('unknown')

export type AuthenticationFailedExceptionSchema = typeof AuthenticationFailedExceptionSchema.infer

export const CreateConditionalForwarderResultSchema = type({}).describe(
  'The result of a CreateConditinalForwarder request.',
)

export type CreateConditionalForwarderResultSchema =
  typeof CreateConditionalForwarderResultSchema.infer

export const RemoteDomainNameSchema = type('string').and(
  /^([a-zA-Z0-9]+[\\.-])+([a-zA-Z0-9])+[.]?$/,
)

export type RemoteDomainNameSchema = typeof RemoteDomainNameSchema.infer

export const CreateConditionalForwarderRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The directory ID of the Amazon Web Services directory for which you are creating the conditional forwarder.',
    ),
  ),
  RemoteDomainName: type(RemoteDomainNameSchema).and(
    type('unknown').describe(
      'The fully qualified domain name (FQDN) of the remote domain with which you will set up a trust relationship.',
    ),
  ),
  DnsIpAddrs: type(DnsIpAddrsSchema).and(
    type('unknown').describe(
      'The IP addresses of the remote DNS server associated with RemoteDomainName.',
    ),
  ),
}).describe(
  'Initiates the creation of a conditional forwarder for your Directory Service for Microsoft Active Directory. Conditional forwarders are required in order to set up a trust relationship with another domain.',
)

export type CreateConditionalForwarderRequestSchema =
  typeof CreateConditionalForwarderRequestSchema.infer

export const CreateDirectoryResultSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory that was created.'),
  ),
}).describe('Contains the results of the <a>CreateDirectory</a> operation.')

export type CreateDirectoryResultSchema = typeof CreateDirectoryResultSchema.infer

export const PasswordSchema = type('string').and(
  /(?=^.{8,64}$)((?=.*\d)(?=.*[A-Z])(?=.*[a-z])|(?=.*\d)(?=.*[^A-Za-z0-9\s])(?=.*[a-z])|(?=.*[^A-Za-z0-9\s])(?=.*[A-Z])(?=.*[a-z])|(?=.*\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9\s]))^.*/,
)

export type PasswordSchema = typeof PasswordSchema.infer

export const CreateDirectoryRequestSchema = type({
  Name: type(DirectoryNameSchema).and(
    type('unknown').describe(
      'The fully qualified name for the directory, such as <code>corp.example.com</code>.',
    ),
  ),
  'ShortName?': type(DirectoryShortNameSchema).and(
    type('unknown').describe('The NetBIOS name of the directory, such as <code>CORP</code>.'),
  ),
  Password: type(PasswordSchema).and(
    type('unknown').describe(
      '<p>The password for the directory administrator. The directory creation process creates a directory administrator account with the user name <code>Administrator</code> and this password.</p> <p>If you need to change the password for the administrator account, you can use the <a>ResetUserPassword</a> API call.</p> <p>The regex pattern for this string is made up of the following conditions:</p> <ul> <li> <p>Length (?=^.{8,64}$) – Must be between 8 and 64 characters</p> </li> </ul> <p>AND any 3 of the following password complexity rules required by Active Directory:</p> <ul> <li> <p>Numbers and upper case and lowercase (?=.*\\d)(?=.*[A-Z])(?=.*[a-z])</p> </li> <li> <p>Numbers and special characters and lower case (?=.*\\d)(?=.*[^A-Za-z0-9\\s])(?=.*[a-z])</p> </li> <li> <p>Special characters and upper case and lower case (?=.*[^A-Za-z0-9\\s])(?=.*[A-Z])(?=.*[a-z])</p> </li> <li> <p>Numbers and upper case and special characters (?=.*\\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9\\s])</p> </li> </ul> <p>For additional information about how Active Directory passwords are enforced, see <a href="https://docs.microsoft.com/en-us/windows/security/threat-protection/security-policy-settings/password-must-meet-complexity-requirements">Password must meet complexity requirements</a> on the Microsoft website.</p>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description for the directory.'),
  ),
  Size: type(DirectorySizeSchema).and(type('unknown').describe('The size of the directory.')),
  'VpcSettings?': type(DirectoryVpcSettingsSchema).and(
    type('unknown').describe(
      'A <a>DirectoryVpcSettings</a> object that contains additional information for the operation.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The tags to be assigned to the Simple AD directory.'),
  ),
}).describe('Contains the inputs for the <a>CreateDirectory</a> operation. ')

export type CreateDirectoryRequestSchema = typeof CreateDirectoryRequestSchema.infer

export const CreateLogSubscriptionResultSchema = type({})

export type CreateLogSubscriptionResultSchema = typeof CreateLogSubscriptionResultSchema.infer

export const LogGroupNameSchema = type('string')
  .and(/[-._\/#A-Za-z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogGroupNameSchema = typeof LogGroupNameSchema.infer

export const CreateLogSubscriptionRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the directory to which you want to subscribe and receive real-time logs to your specified CloudWatch log group.',
    ),
  ),
  LogGroupName: type(LogGroupNameSchema).and(
    type('unknown').describe(
      'The name of the CloudWatch log group where the real-time domain controller logs are forwarded.',
    ),
  ),
})

export type CreateLogSubscriptionRequestSchema = typeof CreateLogSubscriptionRequestSchema.infer

export const InsufficientPermissionsExceptionSchema = type('unknown')

export type InsufficientPermissionsExceptionSchema =
  typeof InsufficientPermissionsExceptionSchema.infer

export const CreateMicrosoftADResultSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory that was created.'),
  ),
}).describe('Result of a CreateMicrosoftAD request.')

export type CreateMicrosoftADResultSchema = typeof CreateMicrosoftADResultSchema.infer

export const DirectoryEditionSchema = type("'Enterprise' | 'Standard'")

export type DirectoryEditionSchema = typeof DirectoryEditionSchema.infer

export const CreateMicrosoftADRequestSchema = type({
  Name: type(DirectoryNameSchema).and(
    type('unknown').describe(
      'The fully qualified domain name for the Managed Microsoft AD directory, such as <code>corp.example.com</code>. This name will resolve inside your VPC only. It does not need to be publicly resolvable.',
    ),
  ),
  'ShortName?': type(DirectoryShortNameSchema).and(
    type('unknown').describe(
      "The NetBIOS name for your domain, such as <code>CORP</code>. If you don't specify a NetBIOS name, it will default to the first part of your directory DNS. For example, <code>CORP</code> for the directory DNS <code>corp.example.com</code>. ",
    ),
  ),
  Password: type(PasswordSchema).and(
    type('unknown').describe(
      '<p>The password for the default administrative user named <code>Admin</code>.</p> <p>If you need to change the password for the administrator account, you can use the <a>ResetUserPassword</a> API call.</p>',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'A description for the directory. This label will appear on the Amazon Web Services console <code>Directory Details</code> page after the directory is created.',
    ),
  ),
  VpcSettings: type(DirectoryVpcSettingsSchema).and(
    type('unknown').describe(
      'Contains VPC information for the <a>CreateDirectory</a> or <a>CreateMicrosoftAD</a> operation.',
    ),
  ),
  'Edition?': type(DirectoryEditionSchema).and(
    type('unknown').describe(
      'Managed Microsoft AD is available in two editions: <code>Standard</code> and <code>Enterprise</code>. <code>Enterprise</code> is the default.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('The tags to be assigned to the Managed Microsoft AD directory.'),
  ),
}).describe('Creates an Managed Microsoft AD directory.')

export type CreateMicrosoftADRequestSchema = typeof CreateMicrosoftADRequestSchema.infer

export const SnapshotIdSchema = type('string').and(/^s-[0-9a-f]{10}$/)

export type SnapshotIdSchema = typeof SnapshotIdSchema.infer

export const CreateSnapshotResultSchema = type({
  'SnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe('The identifier of the snapshot that was created.'),
  ),
}).describe('Contains the results of the <a>CreateSnapshot</a> operation.')

export type CreateSnapshotResultSchema = typeof CreateSnapshotResultSchema.infer

export const SnapshotNameSchema = type('string')
  .and(/^([a-zA-Z0-9_])[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SnapshotNameSchema = typeof SnapshotNameSchema.infer

export const CreateSnapshotRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory of which to take a snapshot.'),
  ),
  'Name?': type(SnapshotNameSchema).and(
    type('unknown').describe('The descriptive name to apply to the snapshot.'),
  ),
}).describe('Contains the inputs for the <a>CreateSnapshot</a> operation.')

export type CreateSnapshotRequestSchema = typeof CreateSnapshotRequestSchema.infer

export const SnapshotLimitExceededExceptionSchema = type('unknown')

export type SnapshotLimitExceededExceptionSchema = typeof SnapshotLimitExceededExceptionSchema.infer

export const TrustIdSchema = type('string').and(/^t-[0-9a-f]{10}$/)

export type TrustIdSchema = typeof TrustIdSchema.infer

export const CreateTrustResultSchema = type({
  'TrustId?': type(TrustIdSchema).and(
    type('unknown').describe('A unique identifier for the trust relationship that was created.'),
  ),
}).describe('The result of a CreateTrust request.')

export type CreateTrustResultSchema = typeof CreateTrustResultSchema.infer

export const TrustPasswordSchema = type('string')
  .and(/^(\p{LD}|\p{Punct}| )+$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TrustPasswordSchema = typeof TrustPasswordSchema.infer

export const TrustDirectionSchema = type("'One-Way: Outgoing' | 'One-Way: Incoming' | 'Two-Way'")

export type TrustDirectionSchema = typeof TrustDirectionSchema.infer

export const TrustTypeSchema = type("'Forest' | 'External'")

export type TrustTypeSchema = typeof TrustTypeSchema.infer

export const SelectiveAuthSchema = type("'Enabled' | 'Disabled'")

export type SelectiveAuthSchema = typeof SelectiveAuthSchema.infer

export const CreateTrustRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The Directory ID of the Managed Microsoft AD directory for which to establish the trust relationship.',
    ),
  ),
  RemoteDomainName: type(RemoteDomainNameSchema).and(
    type('unknown').describe(
      'The Fully Qualified Domain Name (FQDN) of the external domain for which to create the trust relationship.',
    ),
  ),
  TrustPassword: type(TrustPasswordSchema).and(
    type('unknown').describe(
      'The trust password. The must be the same password that was used when creating the trust relationship on the external domain.',
    ),
  ),
  TrustDirection: type(TrustDirectionSchema).and(
    type('unknown').describe('The direction of the trust relationship.'),
  ),
  'TrustType?': type(TrustTypeSchema).and(
    type('unknown').describe('The trust relationship type. <code>Forest</code> is the default.'),
  ),
  'ConditionalForwarderIpAddrs?': type(DnsIpAddrsSchema).and(
    type('unknown').describe(
      'The IP addresses of the remote DNS server associated with RemoteDomainName.',
    ),
  ),
  'SelectiveAuth?': type(SelectiveAuthSchema).and(
    type('unknown').describe(
      'Optional parameter to enable selective authentication for the trust.',
    ),
  ),
}).describe(
  '<p>Directory Service for Microsoft Active Directory allows you to configure trust relationships. For example, you can establish a trust between your Managed Microsoft AD directory, and your existing self-managed Microsoft Active Directory. This would allow you to provide users and groups access to resources in either domain, with a single set of credentials.</p> <p>This action initiates the creation of the Amazon Web Services side of a trust relationship between an Managed Microsoft AD directory and an external domain.</p>',
)

export type CreateTrustRequestSchema = typeof CreateTrustRequestSchema.infer

export const DeleteConditionalForwarderResultSchema = type({}).describe(
  'The result of a DeleteConditionalForwarder request.',
)

export type DeleteConditionalForwarderResultSchema =
  typeof DeleteConditionalForwarderResultSchema.infer

export const DeleteConditionalForwarderRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The directory ID for which you are deleting the conditional forwarder.',
    ),
  ),
  RemoteDomainName: type(RemoteDomainNameSchema).and(
    type('unknown').describe(
      'The fully qualified domain name (FQDN) of the remote domain with which you are deleting the conditional forwarder.',
    ),
  ),
}).describe('Deletes a conditional forwarder.')

export type DeleteConditionalForwarderRequestSchema =
  typeof DeleteConditionalForwarderRequestSchema.infer

export const DeleteDirectoryResultSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The directory identifier.'),
  ),
}).describe('Contains the results of the <a>DeleteDirectory</a> operation.')

export type DeleteDirectoryResultSchema = typeof DeleteDirectoryResultSchema.infer

export const DeleteDirectoryRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory to delete.'),
  ),
}).describe('Contains the inputs for the <a>DeleteDirectory</a> operation.')

export type DeleteDirectoryRequestSchema = typeof DeleteDirectoryRequestSchema.infer

export const DeleteLogSubscriptionResultSchema = type({})

export type DeleteLogSubscriptionResultSchema = typeof DeleteLogSubscriptionResultSchema.infer

export const DeleteLogSubscriptionRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the directory whose log subscription you want to delete.',
    ),
  ),
})

export type DeleteLogSubscriptionRequestSchema = typeof DeleteLogSubscriptionRequestSchema.infer

export const DeleteSnapshotResultSchema = type({
  'SnapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe('The identifier of the directory snapshot that was deleted.'),
  ),
}).describe('Contains the results of the <a>DeleteSnapshot</a> operation.')

export type DeleteSnapshotResultSchema = typeof DeleteSnapshotResultSchema.infer

export const DeleteSnapshotRequestSchema = type({
  SnapshotId: type(SnapshotIdSchema).and(
    type('unknown').describe('The identifier of the directory snapshot to be deleted.'),
  ),
}).describe('Contains the inputs for the <a>DeleteSnapshot</a> operation.')

export type DeleteSnapshotRequestSchema = typeof DeleteSnapshotRequestSchema.infer

export const DeleteTrustResultSchema = type({
  'TrustId?': type(TrustIdSchema).and(
    type('unknown').describe('The Trust ID of the trust relationship that was deleted.'),
  ),
}).describe('The result of a DeleteTrust request.')

export type DeleteTrustResultSchema = typeof DeleteTrustResultSchema.infer

export const DeleteAssociatedConditionalForwarderSchema = type('boolean')

export type DeleteAssociatedConditionalForwarderSchema =
  typeof DeleteAssociatedConditionalForwarderSchema.infer

export const DeleteTrustRequestSchema = type({
  TrustId: type(TrustIdSchema).and(
    type('unknown').describe('The Trust ID of the trust relationship to be deleted.'),
  ),
  'DeleteAssociatedConditionalForwarder?': type(DeleteAssociatedConditionalForwarderSchema).and(
    type('unknown').describe('Delete a conditional forwarder as part of a DeleteTrustRequest.'),
  ),
}).describe(
  'Deletes the local side of an existing trust relationship between the Managed Microsoft AD directory and the external domain.',
)

export type DeleteTrustRequestSchema = typeof DeleteTrustRequestSchema.infer

export const DeregisterCertificateResultSchema = type({})

export type DeregisterCertificateResultSchema = typeof DeregisterCertificateResultSchema.infer

export const CertificateIdSchema = type('string').and(/^c-[0-9a-f]{10}$/)

export type CertificateIdSchema = typeof CertificateIdSchema.infer

export const DeregisterCertificateRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  CertificateId: type(CertificateIdSchema).and(
    type('unknown').describe('The identifier of the certificate.'),
  ),
})

export type DeregisterCertificateRequestSchema = typeof DeregisterCertificateRequestSchema.infer

export const CertificateDoesNotExistExceptionSchema = type('unknown')

export type CertificateDoesNotExistExceptionSchema =
  typeof CertificateDoesNotExistExceptionSchema.infer

export const CertificateInUseExceptionSchema = type('unknown')

export type CertificateInUseExceptionSchema = typeof CertificateInUseExceptionSchema.infer

export const DeregisterEventTopicResultSchema = type({}).describe(
  'The result of a DeregisterEventTopic request.',
)

export type DeregisterEventTopicResultSchema = typeof DeregisterEventTopicResultSchema.infer

export const TopicNameSchema = type('string')
  .and(/[a-zA-Z0-9_-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TopicNameSchema = typeof TopicNameSchema.infer

export const DeregisterEventTopicRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The Directory ID to remove as a publisher. This directory will no longer send messages to the specified Amazon SNS topic.',
    ),
  ),
  TopicName: type(TopicNameSchema).and(
    type('unknown').describe(
      'The name of the Amazon SNS topic from which to remove the directory as a publisher.',
    ),
  ),
}).describe('Removes the specified directory as a publisher to the specified Amazon SNS topic.')

export type DeregisterEventTopicRequestSchema = typeof DeregisterEventTopicRequestSchema.infer

export const CertificateStateSchema = type(
  "'Registering' | 'Registered' | 'RegisterFailed' | 'Deregistering' | 'Deregistered' | 'DeregisterFailed'",
)

export type CertificateStateSchema = typeof CertificateStateSchema.infer

export const CertificateStateReasonSchema = type('string')

export type CertificateStateReasonSchema = typeof CertificateStateReasonSchema.infer

export const CertificateCNSchema = type('string')

export type CertificateCNSchema = typeof CertificateCNSchema.infer

export const CertificateRegisteredDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CertificateRegisteredDateTimeSchema = typeof CertificateRegisteredDateTimeSchema.infer

export const CertificateExpiryDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CertificateExpiryDateTimeSchema = typeof CertificateExpiryDateTimeSchema.infer

export const CertificateTypeSchema = type("'ClientCertAuth' | 'ClientLDAPS'")

export type CertificateTypeSchema = typeof CertificateTypeSchema.infer

export const OCSPUrlSchema = type('string')
  .and(/^(https?|ftp|file|ldaps?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;()]*[-a-zA-Z0-9+&@#\/%=~_|()]/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type OCSPUrlSchema = typeof OCSPUrlSchema.infer

export const ClientCertAuthSettingsSchema = type({
  'OCSPUrl?': type(OCSPUrlSchema).and(
    type('unknown').describe(
      'Specifies the URL of the default OCSP server used to check for revocation status. A secondary value to any OCSP address found in the AIA extension of the user certificate.',
    ),
  ),
}).describe(
  'Contains information about the client certificate authentication settings for the <code>RegisterCertificate</code> and <code>DescribeCertificate</code> operations. ',
)

export type ClientCertAuthSettingsSchema = typeof ClientCertAuthSettingsSchema.infer

export const CertificateSchema = type({
  'CertificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The identifier of the certificate.'),
  ),
  'State?': type(CertificateStateSchema).and(
    type('unknown').describe('The state of the certificate.'),
  ),
  'StateReason?': type(CertificateStateReasonSchema).and(
    type('unknown').describe('Describes a state change for the certificate.'),
  ),
  'CommonName?': type(CertificateCNSchema).and(
    type('unknown').describe('The common name for the certificate.'),
  ),
  'RegisteredDateTime?': type(CertificateRegisteredDateTimeSchema).and(
    type('unknown').describe('The date and time that the certificate was registered.'),
  ),
  'ExpiryDateTime?': type(CertificateExpiryDateTimeSchema).and(
    type('unknown').describe('The date and time when the certificate will expire.'),
  ),
  'Type?': type(CertificateTypeSchema).and(
    type('unknown').describe(
      'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
    ),
  ),
  'ClientCertAuthSettings?': type(ClientCertAuthSettingsSchema).and(
    type('unknown').describe(
      'A <code>ClientCertAuthSettings</code> object that contains client certificate authentication settings.',
    ),
  ),
}).describe('Information about the certificate.')

export type CertificateSchema = typeof CertificateSchema.infer

export const DescribeCertificateResultSchema = type({
  'Certificate?': type(CertificateSchema).and(
    type('unknown').describe(
      'Information about the certificate, including registered date time, certificate state, the reason for the state, expiration date time, and certificate common name.',
    ),
  ),
})

export type DescribeCertificateResultSchema = typeof DescribeCertificateResultSchema.infer

export const DescribeCertificateRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  CertificateId: type(CertificateIdSchema).and(
    type('unknown').describe('The identifier of the certificate.'),
  ),
})

export type DescribeCertificateRequestSchema = typeof DescribeCertificateRequestSchema.infer

export const ClientAuthenticationTypeSchema = type("'SmartCard' | 'SmartCardOrPassword'")

export type ClientAuthenticationTypeSchema = typeof ClientAuthenticationTypeSchema.infer

export const ClientAuthenticationStatusSchema = type("'Enabled' | 'Disabled'")

export type ClientAuthenticationStatusSchema = typeof ClientAuthenticationStatusSchema.infer

export const ClientAuthenticationSettingInfoSchema = type({
  'Type?': type(ClientAuthenticationTypeSchema).and(
    type('unknown').describe(
      'The type of client authentication for the specified directory. If no type is specified, a list of all client authentication types that are supported for the directory is retrieved. ',
    ),
  ),
  'Status?': type(ClientAuthenticationStatusSchema).and(
    type('unknown').describe(
      'Whether the client authentication type is enabled or disabled for the specified directory.',
    ),
  ),
  'LastUpdatedDateTime?': type(LastUpdatedDateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the status of the client authentication type was last updated.',
    ),
  ),
}).describe('Contains information about a client authentication method for a directory.')

export type ClientAuthenticationSettingInfoSchema =
  typeof ClientAuthenticationSettingInfoSchema.infer

export const ClientAuthenticationSettingsInfoSchema = type(
  ClientAuthenticationSettingInfoSchema,
).array()

export type ClientAuthenticationSettingsInfoSchema =
  typeof ClientAuthenticationSettingsInfoSchema.infer

export const NextTokenSchema = type('string')

export type NextTokenSchema = typeof NextTokenSchema.infer

export const DescribeClientAuthenticationSettingsResultSchema = type({
  'ClientAuthenticationSettingsInfo?': type(ClientAuthenticationSettingsInfoSchema).and(
    type('unknown').describe(
      'Information about the type of client authentication for the specified directory. The following information is retrieved: The date and time when the status of the client authentication type was last updated, whether the client authentication type is enabled or disabled, and the type of client authentication.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next token used to retrieve the client authentication settings if the number of setting types exceeds page limit and there is another page.',
    ),
  ),
})

export type DescribeClientAuthenticationSettingsResultSchema =
  typeof DescribeClientAuthenticationSettingsResultSchema.infer

export const PageLimitSchema = type('number.integer >= 1 & number.integer <= 50')

export type PageLimitSchema = typeof PageLimitSchema.infer

export const DescribeClientAuthenticationSettingsRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory for which to retrieve information.'),
  ),
  'Type?': type(ClientAuthenticationTypeSchema).and(
    type('unknown').describe(
      'The type of client authentication for which to retrieve information. If no type is specified, a list of all client authentication types that are supported for the specified directory is retrieved.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <i>DescribeClientAuthenticationSettingsResult.NextToken</i> value from a previous call to <a>DescribeClientAuthenticationSettings</a>. Pass null if this is the first call.',
    ),
  ),
  'Limit?': type(PageLimitSchema).and(
    type('unknown').describe(
      'The maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation. ',
    ),
  ),
})

export type DescribeClientAuthenticationSettingsRequestSchema =
  typeof DescribeClientAuthenticationSettingsRequestSchema.infer

export const ReplicationScopeSchema = type("'Domain'")

export type ReplicationScopeSchema = typeof ReplicationScopeSchema.infer

export const ConditionalForwarderSchema = type({
  'RemoteDomainName?': type(RemoteDomainNameSchema).and(
    type('unknown').describe(
      'The fully qualified domain name (FQDN) of the remote domains pointed to by the conditional forwarder.',
    ),
  ),
  'DnsIpAddrs?': type(DnsIpAddrsSchema).and(
    type('unknown').describe(
      'The IP addresses of the remote DNS server associated with RemoteDomainName. This is the IP address of the DNS server that your conditional forwarder points to.',
    ),
  ),
  'ReplicationScope?': type(ReplicationScopeSchema).and(
    type('unknown').describe(
      'The replication scope of the conditional forwarder. The only allowed value is <code>Domain</code>, which will replicate the conditional forwarder to all of the domain controllers for your Amazon Web Services directory.',
    ),
  ),
}).describe(
  'Points to a remote domain with which you are setting up a trust relationship. Conditional forwarders are required in order to set up a trust relationship with another domain.',
)

export type ConditionalForwarderSchema = typeof ConditionalForwarderSchema.infer

export const ConditionalForwardersSchema = type(ConditionalForwarderSchema).array()

export type ConditionalForwardersSchema = typeof ConditionalForwardersSchema.infer

export const DescribeConditionalForwardersResultSchema = type({
  'ConditionalForwarders?': type(ConditionalForwardersSchema).and(
    type('unknown').describe('The list of conditional forwarders that have been created.'),
  ),
}).describe('The result of a DescribeConditionalForwarder request.')

export type DescribeConditionalForwardersResultSchema =
  typeof DescribeConditionalForwardersResultSchema.infer

export const RemoteDomainNamesSchema = type(RemoteDomainNameSchema).array()

export type RemoteDomainNamesSchema = typeof RemoteDomainNamesSchema.infer

export const DescribeConditionalForwardersRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The directory ID for which to get the list of associated conditional forwarders.',
    ),
  ),
  'RemoteDomainNames?': type(RemoteDomainNamesSchema).and(
    type('unknown').describe(
      'The fully qualified domain names (FQDN) of the remote domains for which to get the list of associated conditional forwarders. If this member is null, all conditional forwarders are returned.',
    ),
  ),
}).describe('Describes a conditional forwarder.')

export type DescribeConditionalForwardersRequestSchema =
  typeof DescribeConditionalForwardersRequestSchema.infer

export const AccessUrlSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AccessUrlSchema = typeof AccessUrlSchema.infer

export const DirectoryStageSchema = type(
  "'Requested' | 'Creating' | 'Created' | 'Active' | 'Inoperable' | 'Impaired' | 'Restoring' | 'RestoreFailed' | 'Deleting' | 'Deleted' | 'Failed'",
)

export type DirectoryStageSchema = typeof DirectoryStageSchema.infer

export const LaunchTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type LaunchTimeSchema = typeof LaunchTimeSchema.infer

export const DirectoryTypeSchema = type(
  "'SimpleAD' | 'ADConnector' | 'MicrosoftAD' | 'SharedMicrosoftAD'",
)

export type DirectoryTypeSchema = typeof DirectoryTypeSchema.infer

export const SecurityGroupIdSchema = type('string').and(/^(sg-[0-9a-f]{8}|sg-[0-9a-f]{17})$/)

export type SecurityGroupIdSchema = typeof SecurityGroupIdSchema.infer

export const AvailabilityZoneSchema = type('string')

export type AvailabilityZoneSchema = typeof AvailabilityZoneSchema.infer

export const AvailabilityZonesSchema = type(AvailabilityZoneSchema).array()

export type AvailabilityZonesSchema = typeof AvailabilityZonesSchema.infer

export const DirectoryVpcSettingsDescriptionSchema = type({
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe('The identifier of the VPC that the directory is in.'),
  ),
  'SubnetIds?': type(SubnetIdsSchema).and(
    type('unknown').describe('The identifiers of the subnets for the directory servers.'),
  ),
  'SecurityGroupId?': type(SecurityGroupIdSchema).and(
    type('unknown').describe('The domain controller security group identifier for the directory.'),
  ),
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe('The list of Availability Zones that the directory is in.'),
  ),
}).describe('Contains information about the directory.')

export type DirectoryVpcSettingsDescriptionSchema =
  typeof DirectoryVpcSettingsDescriptionSchema.infer

export const IpAddrsSchema = type(IpAddrSchema).array()

export type IpAddrsSchema = typeof IpAddrsSchema.infer

export const DirectoryConnectSettingsDescriptionSchema = type({
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe('The identifier of the VPC that the AD Connector is in.'),
  ),
  'SubnetIds?': type(SubnetIdsSchema).and(
    type('unknown').describe(
      'A list of subnet identifiers in the VPC that the AD Connector is in.',
    ),
  ),
  'CustomerUserName?': type(UserNameSchema).and(
    type('unknown').describe(
      'The user name of the service account in your self-managed directory.',
    ),
  ),
  'SecurityGroupId?': type(SecurityGroupIdSchema).and(
    type('unknown').describe('The security group identifier for the AD Connector directory.'),
  ),
  'AvailabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe('A list of the Availability Zones that the directory is in.'),
  ),
  'ConnectIps?': type(IpAddrsSchema).and(
    type('unknown').describe('The IP addresses of the AD Connector servers.'),
  ),
}).describe('Contains information about an AD Connector directory.')

export type DirectoryConnectSettingsDescriptionSchema =
  typeof DirectoryConnectSettingsDescriptionSchema.infer

export const ServerSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ServerSchema = typeof ServerSchema.infer

export const ServersSchema = type(ServerSchema).array()

export type ServersSchema = typeof ServersSchema.infer

export const PortNumberSchema = type('number.integer >= 1025 & number.integer <= 65535')

export type PortNumberSchema = typeof PortNumberSchema.infer

export const RadiusTimeoutSchema = type('number.integer >= 1 & number.integer <= 20')

export type RadiusTimeoutSchema = typeof RadiusTimeoutSchema.infer

export const RadiusRetriesSchema = type('number.integer >= 0 & number.integer <= 10')

export type RadiusRetriesSchema = typeof RadiusRetriesSchema.infer

export const RadiusSharedSecretSchema = type('string')
  .and(/^(\p{LD}|\p{Punct}| )+$/u)
  .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type RadiusSharedSecretSchema = typeof RadiusSharedSecretSchema.infer

export const RadiusAuthenticationProtocolSchema = type("'PAP' | 'CHAP' | 'MS-CHAPv1' | 'MS-CHAPv2'")

export type RadiusAuthenticationProtocolSchema = typeof RadiusAuthenticationProtocolSchema.infer

export const RadiusDisplayLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type RadiusDisplayLabelSchema = typeof RadiusDisplayLabelSchema.infer

export const UseSameUsernameSchema = type('boolean')

export type UseSameUsernameSchema = typeof UseSameUsernameSchema.infer

export const RadiusSettingsSchema = type({
  'RadiusServers?': type(ServersSchema).and(
    type('unknown').describe(
      'An array of strings that contains the fully qualified domain name (FQDN) or IP addresses of the RADIUS server endpoints, or the FQDN or IP addresses of your RADIUS server load balancer.',
    ),
  ),
  'RadiusPort?': type(PortNumberSchema).and(
    type('unknown').describe(
      'The port that your RADIUS server is using for communications. Your self-managed network must allow inbound traffic over this port from the Directory Service servers.',
    ),
  ),
  'RadiusTimeout?': type(RadiusTimeoutSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, to wait for the RADIUS server to respond.',
    ),
  ),
  'RadiusRetries?': type(RadiusRetriesSchema).and(
    type('unknown').describe(
      'The maximum number of times that communication with the RADIUS server is attempted.',
    ),
  ),
  'SharedSecret?': type(RadiusSharedSecretSchema).and(
    type('unknown').describe('Required for enabling RADIUS on the directory.'),
  ),
  'AuthenticationProtocol?': type(RadiusAuthenticationProtocolSchema).and(
    type('unknown').describe('The protocol specified for your RADIUS endpoints.'),
  ),
  'DisplayLabel?': type(RadiusDisplayLabelSchema).and(
    type('unknown').describe('Not currently used.'),
  ),
  'UseSameUsername?': type(UseSameUsernameSchema).and(
    type('unknown').describe('Not currently used.'),
  ),
}).describe(
  'Contains information about a Remote Authentication Dial In User Service (RADIUS) server.',
)

export type RadiusSettingsSchema = typeof RadiusSettingsSchema.infer

export const RadiusStatusSchema = type("'Creating' | 'Completed' | 'Failed'")

export type RadiusStatusSchema = typeof RadiusStatusSchema.infer

export const StageReasonSchema = type('string')

export type StageReasonSchema = typeof StageReasonSchema.infer

export const SsoEnabledSchema = type('boolean')

export type SsoEnabledSchema = typeof SsoEnabledSchema.infer

export const DesiredNumberOfDomainControllersSchema = type('number.integer >= 2')

export type DesiredNumberOfDomainControllersSchema =
  typeof DesiredNumberOfDomainControllersSchema.infer

export const OwnerDirectoryDescriptionSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the Managed Microsoft AD directory in the directory owner account.',
    ),
  ),
  'AccountId?': type(CustomerIdSchema).and(
    type('unknown').describe('Identifier of the directory owner account.'),
  ),
  'DnsIpAddrs?': type(DnsIpAddrsSchema).and(
    type('unknown').describe('IP address of the directory’s domain controllers.'),
  ),
  'VpcSettings?': type(DirectoryVpcSettingsDescriptionSchema).and(
    type('unknown').describe('Information about the VPC settings for the directory.'),
  ),
  'RadiusSettings?': type(RadiusSettingsSchema).and(
    type('unknown').describe(
      'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
    ),
  ),
  'RadiusStatus?': type(RadiusStatusSchema).and(
    type('unknown').describe('Information about the status of the RADIUS server.'),
  ),
}).describe(
  'Describes the directory owner account details that have been shared to the directory consumer account.',
)

export type OwnerDirectoryDescriptionSchema = typeof OwnerDirectoryDescriptionSchema.infer

export const AdditionalRegionsSchema = type(RegionNameSchema).array()

export type AdditionalRegionsSchema = typeof AdditionalRegionsSchema.infer

export const RegionsInfoSchema = type({
  'PrimaryRegion?': type(RegionNameSchema).and(
    type('unknown').describe(
      'The Region where the Managed Microsoft AD directory was originally created.',
    ),
  ),
  'AdditionalRegions?': type(AdditionalRegionsSchema).and(
    type('unknown').describe(
      'Lists the Regions where the directory has been replicated, excluding the primary Region.',
    ),
  ),
}).describe(
  'Provides information about the Regions that are configured for multi-Region replication.',
)

export type RegionsInfoSchema = typeof RegionsInfoSchema.infer

export const OSVersionSchema = type("'SERVER_2012' | 'SERVER_2019'")

export type OSVersionSchema = typeof OSVersionSchema.infer

export const DirectoryDescriptionSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The directory identifier.'),
  ),
  'Name?': type(DirectoryNameSchema).and(
    type('unknown').describe('The fully qualified name of the directory.'),
  ),
  'ShortName?': type(DirectoryShortNameSchema).and(
    type('unknown').describe('The short name of the directory.'),
  ),
  'Size?': type(DirectorySizeSchema).and(type('unknown').describe('The directory size.')),
  'Edition?': type(DirectoryEditionSchema).and(
    type('unknown').describe('The edition associated with this directory.'),
  ),
  'Alias?': type(AliasNameSchema).and(
    type('unknown').describe(
      'The alias for the directory. If no alias has been created for the directory, the alias is the directory identifier, such as <code>d-XXXXXXXXXX</code>.',
    ),
  ),
  'AccessUrl?': type(AccessUrlSchema).and(
    type('unknown').describe(
      'The access URL for the directory, such as <code>http://&lt;alias&gt;.awsapps.com</code>. If no alias has been created for the directory, <code>&lt;alias&gt;</code> is the directory identifier, such as <code>d-XXXXXXXXXX</code>.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('The description for the directory.'),
  ),
  'DnsIpAddrs?': type(DnsIpAddrsSchema).and(
    type('unknown').describe(
      'The IP addresses of the DNS servers for the directory. For a Simple AD or Microsoft AD directory, these are the IP addresses of the Simple AD or Microsoft AD directory servers. For an AD Connector directory, these are the IP addresses of the DNS servers or domain controllers in your self-managed directory to which the AD Connector is connected.',
    ),
  ),
  'Stage?': type(DirectoryStageSchema).and(
    type('unknown').describe('The current stage of the directory.'),
  ),
  'ShareStatus?': type(ShareStatusSchema).and(
    type('unknown').describe(
      'Current directory status of the shared Managed Microsoft AD directory.',
    ),
  ),
  'ShareMethod?': type(ShareMethodSchema).and(
    type('unknown').describe(
      'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a shared directory request (<code>HANDSHAKE</code>).',
    ),
  ),
  'ShareNotes?': type(NotesSchema).and(
    type('unknown').describe(
      'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
    ),
  ),
  'LaunchTime?': type(LaunchTimeSchema).and(
    type('unknown').describe('Specifies when the directory was created.'),
  ),
  'StageLastUpdatedDateTime?': type(LastUpdatedDateTimeSchema).and(
    type('unknown').describe('The date and time that the stage was last updated.'),
  ),
  'Type?': type(DirectoryTypeSchema).and(type('unknown').describe('The directory size.')),
  'VpcSettings?': type(DirectoryVpcSettingsDescriptionSchema).and(
    type('unknown').describe(
      'A <a>DirectoryVpcSettingsDescription</a> object that contains additional information about a directory. This member is only present if the directory is a Simple AD or Managed Microsoft AD directory.',
    ),
  ),
  'ConnectSettings?': type(DirectoryConnectSettingsDescriptionSchema).and(
    type('unknown').describe(
      'A <a>DirectoryConnectSettingsDescription</a> object that contains additional information about an AD Connector directory. This member is only present if the directory is an AD Connector directory.',
    ),
  ),
  'RadiusSettings?': type(RadiusSettingsSchema).and(
    type('unknown').describe(
      'A <a>RadiusSettings</a> object that contains information about the RADIUS server configured for this directory.',
    ),
  ),
  'RadiusStatus?': type(RadiusStatusSchema).and(
    type('unknown').describe('The status of the RADIUS MFA server connection.'),
  ),
  'StageReason?': type(StageReasonSchema).and(
    type('unknown').describe('Additional information about the directory stage.'),
  ),
  'SsoEnabled?': type(SsoEnabledSchema).and(
    type('unknown').describe(
      'Indicates if single sign-on is enabled for the directory. For more information, see <a>EnableSso</a> and <a>DisableSso</a>.',
    ),
  ),
  'DesiredNumberOfDomainControllers?': type(DesiredNumberOfDomainControllersSchema).and(
    type('unknown').describe(
      'The desired number of domain controllers in the directory if the directory is Microsoft AD.',
    ),
  ),
  'OwnerDirectoryDescription?': type(OwnerDirectoryDescriptionSchema).and(
    type('unknown').describe(
      'Describes the Managed Microsoft AD directory in the directory owner account.',
    ),
  ),
  'RegionsInfo?': type(RegionsInfoSchema).and(
    type('unknown').describe('Lists the Regions where the directory has replicated.'),
  ),
  'OsVersion?': type(OSVersionSchema).and(
    type('unknown').describe('The operating system (OS) version of the directory.'),
  ),
}).describe('Contains information about an Directory Service directory.')

export type DirectoryDescriptionSchema = typeof DirectoryDescriptionSchema.infer

export const DirectoryDescriptionsSchema = type(DirectoryDescriptionSchema)
  .array()
  .describe('A list of directory descriptions.')

export type DirectoryDescriptionsSchema = typeof DirectoryDescriptionsSchema.infer

export const DescribeDirectoriesResultSchema = type({
  'DirectoryDescriptions?': type(DirectoryDescriptionsSchema).and(
    type('unknown').describe(
      '<p>The list of <a>DirectoryDescription</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <code>Limit</code> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeDirectories</a> to retrieve the next set of items.',
    ),
  ),
}).describe('Contains the results of the <a>DescribeDirectories</a> operation.')

export type DescribeDirectoriesResultSchema = typeof DescribeDirectoriesResultSchema.infer

export const DirectoryIdsSchema = type(DirectoryIdSchema)
  .array()
  .describe('A list of directory identifiers.')

export type DirectoryIdsSchema = typeof DirectoryIdsSchema.infer

export const LimitSchema = type('number.integer >= 0')

export type LimitSchema = typeof LimitSchema.infer

export const DescribeDirectoriesRequestSchema = type({
  'DirectoryIds?': type(DirectoryIdsSchema).and(
    type('unknown').describe(
      '<p>A list of identifiers of the directories for which to obtain the information. If this member is null, all directories that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>DescribeDirectoriesResult.NextToken</code> value from a previous call to <a>DescribeDirectories</a>. Pass null if this is the first call.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation.',
    ),
  ),
}).describe('Contains the inputs for the <a>DescribeDirectories</a> operation.')

export type DescribeDirectoriesRequestSchema = typeof DescribeDirectoriesRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenExceptionSchema = typeof InvalidNextTokenExceptionSchema.infer

export const DomainControllerIdSchema = type('string').and(/^dc-[0-9a-f]{10}$/)

export type DomainControllerIdSchema = typeof DomainControllerIdSchema.infer

export const DomainControllerStatusSchema = type(
  "'Creating' | 'Active' | 'Impaired' | 'Restoring' | 'Deleting' | 'Deleted' | 'Failed'",
)

export type DomainControllerStatusSchema = typeof DomainControllerStatusSchema.infer

export const DomainControllerStatusReasonSchema = type('string')

export type DomainControllerStatusReasonSchema = typeof DomainControllerStatusReasonSchema.infer

export const DomainControllerSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('Identifier of the directory where the domain controller resides.'),
  ),
  'DomainControllerId?': type(DomainControllerIdSchema).and(
    type('unknown').describe('Identifies a specific domain controller in the directory.'),
  ),
  'DnsIpAddr?': type(IpAddrSchema).and(
    type('unknown').describe('The IP address of the domain controller.'),
  ),
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe('The identifier of the VPC that contains the domain controller.'),
  ),
  'SubnetId?': type(SubnetIdSchema).and(
    type('unknown').describe(
      'Identifier of the subnet in the VPC that contains the domain controller.',
    ),
  ),
  'AvailabilityZone?': type(AvailabilityZoneSchema).and(
    type('unknown').describe('The Availability Zone where the domain controller is located.'),
  ),
  'Status?': type(DomainControllerStatusSchema).and(
    type('unknown').describe('The status of the domain controller.'),
  ),
  'StatusReason?': type(DomainControllerStatusReasonSchema).and(
    type('unknown').describe('A description of the domain controller state.'),
  ),
  'LaunchTime?': type(LaunchTimeSchema).and(
    type('unknown').describe('Specifies when the domain controller was created.'),
  ),
  'StatusLastUpdatedDateTime?': type(LastUpdatedDateTimeSchema).and(
    type('unknown').describe('The date and time that the status was last updated.'),
  ),
}).describe('Contains information about the domain controllers for a specified directory.')

export type DomainControllerSchema = typeof DomainControllerSchema.infer

export const DomainControllersSchema = type(DomainControllerSchema).array()

export type DomainControllersSchema = typeof DomainControllersSchema.infer

export const DescribeDomainControllersResultSchema = type({
  'DomainControllers?': type(DomainControllersSchema).and(
    type('unknown').describe('List of the <a>DomainController</a> objects that were retrieved.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeDomainControllers</a> retrieve the next set of items.',
    ),
  ),
})

export type DescribeDomainControllersResultSchema =
  typeof DescribeDomainControllersResultSchema.infer

export const DomainControllerIdsSchema = type(DomainControllerIdSchema).array()

export type DomainControllerIdsSchema = typeof DomainControllerIdsSchema.infer

export const DescribeDomainControllersRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the directory for which to retrieve the domain controller information.',
    ),
  ),
  'DomainControllerIds?': type(DomainControllerIdsSchema).and(
    type('unknown').describe(
      'A list of identifiers for the domain controllers whose information will be provided.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <i>DescribeDomainControllers.NextToken</i> value from a previous call to <a>DescribeDomainControllers</a>. Pass null if this is the first call. ',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of items to return.'),
  ),
})

export type DescribeDomainControllersRequestSchema =
  typeof DescribeDomainControllersRequestSchema.infer

export const TopicArnSchema = type('string')

export type TopicArnSchema = typeof TopicArnSchema.infer

export const TopicStatusSchema = type("'Registered' | 'Topic not found' | 'Failed' | 'Deleted'")

export type TopicStatusSchema = typeof TopicStatusSchema.infer

export const EventTopicSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The Directory ID of an Directory Service directory that will publish status messages to an Amazon SNS topic.',
    ),
  ),
  'TopicName?': type(TopicNameSchema).and(
    type('unknown').describe(
      'The name of an Amazon SNS topic the receives status messages from the directory.',
    ),
  ),
  'TopicArn?': type(TopicArnSchema).and(
    type('unknown').describe('The Amazon SNS topic ARN (Amazon Resource Name).'),
  ),
  'CreatedDateTime?': type(CreatedDateTimeSchema).and(
    type('unknown').describe(
      'The date and time of when you associated your directory with the Amazon SNS topic.',
    ),
  ),
  'Status?': type(TopicStatusSchema).and(
    type('unknown').describe('The topic registration status.'),
  ),
}).describe('Information about Amazon SNS topic and Directory Service directory associations.')

export type EventTopicSchema = typeof EventTopicSchema.infer

export const EventTopicsSchema = type(EventTopicSchema).array()

export type EventTopicsSchema = typeof EventTopicsSchema.infer

export const DescribeEventTopicsResultSchema = type({
  'EventTopics?': type(EventTopicsSchema).and(
    type('unknown').describe(
      'A list of Amazon SNS topic names that receive status messages from the specified Directory ID.',
    ),
  ),
}).describe('The result of a DescribeEventTopic request.')

export type DescribeEventTopicsResultSchema = typeof DescribeEventTopicsResultSchema.infer

export const TopicNamesSchema = type(TopicNameSchema).array()

export type TopicNamesSchema = typeof TopicNamesSchema.infer

export const DescribeEventTopicsRequestSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The Directory ID for which to get the list of associated Amazon SNS topics. If this member is null, associations for all Directory IDs are returned.',
    ),
  ),
  'TopicNames?': type(TopicNamesSchema).and(
    type('unknown').describe(
      '<p>A list of Amazon SNS topic names for which to obtain the information. If this member is null, all associations for the specified Directory ID are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
    ),
  ),
}).describe('Describes event topics.')

export type DescribeEventTopicsRequestSchema = typeof DescribeEventTopicsRequestSchema.infer

export const LDAPSStatusSchema = type("'Enabling' | 'Enabled' | 'EnableFailed' | 'Disabled'")

export type LDAPSStatusSchema = typeof LDAPSStatusSchema.infer

export const LDAPSStatusReasonSchema = type('string')

export type LDAPSStatusReasonSchema = typeof LDAPSStatusReasonSchema.infer

export const LDAPSSettingInfoSchema = type({
  'LDAPSStatus?': type(LDAPSStatusSchema).and(
    type('unknown').describe('The state of the LDAPS settings.'),
  ),
  'LDAPSStatusReason?': type(LDAPSStatusReasonSchema).and(
    type('unknown').describe('Describes a state change for LDAPS.'),
  ),
  'LastUpdatedDateTime?': type(LastUpdatedDateTimeSchema).and(
    type('unknown').describe('The date and time when the LDAPS settings were last updated.'),
  ),
}).describe('Contains general information about the LDAPS settings.')

export type LDAPSSettingInfoSchema = typeof LDAPSSettingInfoSchema.infer

export const LDAPSSettingsInfoSchema = type(LDAPSSettingInfoSchema).array()

export type LDAPSSettingsInfoSchema = typeof LDAPSSettingsInfoSchema.infer

export const DescribeLDAPSSettingsResultSchema = type({
  'LDAPSSettingsInfo?': type(LDAPSSettingsInfoSchema).and(
    type('unknown').describe(
      'Information about LDAP security for the specified directory, including status of enablement, state last updated date time, and the reason for the state.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The next token used to retrieve the LDAPS settings if the number of setting types exceeds page limit and there is another page.',
    ),
  ),
})

export type DescribeLDAPSSettingsResultSchema = typeof DescribeLDAPSSettingsResultSchema.infer

export const LDAPSTypeSchema = type("'Client'")

export type LDAPSTypeSchema = typeof LDAPSTypeSchema.infer

export const DescribeLDAPSSettingsRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  'Type?': type(LDAPSTypeSchema).and(
    type('unknown').describe(
      'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The type of next token used for pagination.'),
  ),
  'Limit?': type(PageLimitSchema).and(
    type('unknown').describe('Specifies the number of items that should be displayed on one page.'),
  ),
})

export type DescribeLDAPSSettingsRequestSchema = typeof DescribeLDAPSSettingsRequestSchema.infer

export const RegionTypeSchema = type("'Primary' | 'Additional'")

export type RegionTypeSchema = typeof RegionTypeSchema.infer

export const StateLastUpdatedDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type StateLastUpdatedDateTimeSchema = typeof StateLastUpdatedDateTimeSchema.infer

export const RegionDescriptionSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  'RegionName?': type(RegionNameSchema).and(
    type('unknown').describe('The name of the Region. For example, <code>us-east-1</code>.'),
  ),
  'RegionType?': type(RegionTypeSchema).and(
    type('unknown').describe(
      'Specifies whether the Region is the primary Region or an additional Region.',
    ),
  ),
  'Status?': type(DirectoryStageSchema).and(
    type('unknown').describe('The status of the replication process for the specified Region.'),
  ),
  'VpcSettings?': DirectoryVpcSettingsSchema,
  'DesiredNumberOfDomainControllers?': type(DesiredNumberOfDomainControllersSchema).and(
    type('unknown').describe(
      'The desired number of domain controllers in the specified Region for the specified directory.',
    ),
  ),
  'LaunchTime?': type(LaunchTimeSchema).and(
    type('unknown').describe('Specifies when the Region replication began.'),
  ),
  'StatusLastUpdatedDateTime?': type(StateLastUpdatedDateTimeSchema).and(
    type('unknown').describe('The date and time that the Region status was last updated.'),
  ),
  'LastUpdatedDateTime?': type(LastUpdatedDateTimeSchema).and(
    type('unknown').describe('The date and time that the Region description was last updated.'),
  ),
}).describe('The replicated Region information for a directory.')

export type RegionDescriptionSchema = typeof RegionDescriptionSchema.infer

export const RegionsDescriptionSchema = type(RegionDescriptionSchema).array()

export type RegionsDescriptionSchema = typeof RegionsDescriptionSchema.infer

export const DescribeRegionsResultSchema = type({
  'RegionsDescription?': type(RegionsDescriptionSchema).and(
    type('unknown').describe(
      'List of Region information related to the directory for each replicated Region.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeRegions</a> to retrieve the next set of items.',
    ),
  ),
})

export type DescribeRegionsResultSchema = typeof DescribeRegionsResultSchema.infer

export const DescribeRegionsRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  'RegionName?': type(RegionNameSchema).and(
    type('unknown').describe('The name of the Region. For example, <code>us-east-1</code>.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>DescribeRegionsResult.NextToken</code> value from a previous call to <a>DescribeRegions</a>. Pass null if this is the first call.',
    ),
  ),
})

export type DescribeRegionsRequestSchema = typeof DescribeRegionsRequestSchema.infer

export const DirectoryConfigurationSettingTypeSchema = type('string')

export type DirectoryConfigurationSettingTypeSchema =
  typeof DirectoryConfigurationSettingTypeSchema.infer

export const DirectoryConfigurationSettingNameSchema = type('string')
  .and(/^[a-zA-Z0-9-\/. _]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DirectoryConfigurationSettingNameSchema =
  typeof DirectoryConfigurationSettingNameSchema.infer

export const DirectoryConfigurationSettingAllowedValuesSchema = type('string')

export type DirectoryConfigurationSettingAllowedValuesSchema =
  typeof DirectoryConfigurationSettingAllowedValuesSchema.infer

export const DirectoryConfigurationSettingValueSchema = type('string')
  .and(/^[a-zA-Z0-9]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DirectoryConfigurationSettingValueSchema =
  typeof DirectoryConfigurationSettingValueSchema.infer

export const DirectoryConfigurationStatusSchema = type(
  "'Requested' | 'Updating' | 'Updated' | 'Failed' | 'Default'",
)

export type DirectoryConfigurationStatusSchema = typeof DirectoryConfigurationStatusSchema.infer

export const DirectoryConfigurationSettingRequestDetailedStatusSchema = type({
  '[string]': DirectoryConfigurationStatusSchema,
})

export type DirectoryConfigurationSettingRequestDetailedStatusSchema =
  typeof DirectoryConfigurationSettingRequestDetailedStatusSchema.infer

export const DirectoryConfigurationSettingRequestStatusMessageSchema = type('string')

export type DirectoryConfigurationSettingRequestStatusMessageSchema =
  typeof DirectoryConfigurationSettingRequestStatusMessageSchema.infer

export const DirectoryConfigurationSettingLastUpdatedDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DirectoryConfigurationSettingLastUpdatedDateTimeSchema =
  typeof DirectoryConfigurationSettingLastUpdatedDateTimeSchema.infer

export const DirectoryConfigurationSettingLastRequestedDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DirectoryConfigurationSettingLastRequestedDateTimeSchema =
  typeof DirectoryConfigurationSettingLastRequestedDateTimeSchema.infer

export const SettingEntrySchema = type({
  'Type?': type(DirectoryConfigurationSettingTypeSchema).and(
    type('unknown').describe(
      'The type of directory setting. For example, <code>Protocol</code> or <code>Cipher</code>.',
    ),
  ),
  'Name?': type(DirectoryConfigurationSettingNameSchema).and(
    type('unknown').describe(
      '<p>The name of the directory setting. For example:</p> <p> <code>TLS_1_0</code> </p>',
    ),
  ),
  'AllowedValues?': type(DirectoryConfigurationSettingAllowedValuesSchema).and(
    type('unknown').describe('The valid range of values for the directory setting.'),
  ),
  'AppliedValue?': type(DirectoryConfigurationSettingValueSchema).and(
    type('unknown').describe(
      'The value of the directory setting that is applied to the directory.',
    ),
  ),
  'RequestedValue?': type(DirectoryConfigurationSettingValueSchema).and(
    type('unknown').describe('The value that was last requested for the directory setting.'),
  ),
  'RequestStatus?': type(DirectoryConfigurationStatusSchema).and(
    type('unknown').describe(
      'The overall status of the request to update the directory setting request. If the directory setting is deployed in more than one region, and the request fails in any region, the overall status is <code>Failed</code>.',
    ),
  ),
  'RequestDetailedStatus?': type(DirectoryConfigurationSettingRequestDetailedStatusSchema).and(
    type('unknown').describe(
      'Details about the status of the request to update the directory setting. If the directory setting is deployed in more than one region, status is returned for the request in each region where the setting is deployed.',
    ),
  ),
  'RequestStatusMessage?': type(DirectoryConfigurationSettingRequestStatusMessageSchema).and(
    type('unknown').describe('The last status message for the directory status request.'),
  ),
  'LastUpdatedDateTime?': type(DirectoryConfigurationSettingLastUpdatedDateTimeSchema).and(
    type('unknown').describe('The date and time when the directory setting was last updated.'),
  ),
  'LastRequestedDateTime?': type(DirectoryConfigurationSettingLastRequestedDateTimeSchema).and(
    type('unknown').describe(
      'The date and time when the request to update a directory setting was last submitted.',
    ),
  ),
}).describe('Contains information about the specified configurable setting for a directory.')

export type SettingEntrySchema = typeof SettingEntrySchema.infer

export const SettingEntriesSchema = type(SettingEntrySchema).array()

export type SettingEntriesSchema = typeof SettingEntriesSchema.infer

export const DescribeSettingsResultSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  'SettingEntries?': type(SettingEntriesSchema).and(
    type('unknown').describe(
      '<p>The list of <a>SettingEntry</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <code>Limit</code> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If not null, token that indicates that more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <code>DescribeSettings</code> to retrieve the next set of items. ',
    ),
  ),
})

export type DescribeSettingsResultSchema = typeof DescribeSettingsResultSchema.infer

export const DescribeSettingsRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory for which to retrieve information.'),
  ),
  'Status?': type(DirectoryConfigurationStatusSchema).and(
    type('unknown').describe(
      'The status of the directory settings for which to retrieve information.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>DescribeSettingsResult.NextToken</code> value from a previous call to <a>DescribeSettings</a>. Pass null if this is the first call.',
    ),
  ),
})

export type DescribeSettingsRequestSchema = typeof DescribeSettingsRequestSchema.infer

export const SharedDirectoriesSchema = type(SharedDirectorySchema).array()

export type SharedDirectoriesSchema = typeof SharedDirectoriesSchema.infer

export const DescribeSharedDirectoriesResultSchema = type({
  'SharedDirectories?': type(SharedDirectoriesSchema).and(
    type('unknown').describe('A list of all shared directories in your account.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If not null, token that indicates that more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeSharedDirectories</a> to retrieve the next set of items.',
    ),
  ),
})

export type DescribeSharedDirectoriesResultSchema =
  typeof DescribeSharedDirectoriesResultSchema.infer

export const DescribeSharedDirectoriesRequestSchema = type({
  OwnerDirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Returns the identifier of the directory in the directory owner account. ',
    ),
  ),
  'SharedDirectoryIds?': type(DirectoryIdsSchema).and(
    type('unknown').describe('A list of identifiers of all shared directories in your account. '),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>DescribeSharedDirectoriesResult.NextToken</code> value from a previous call to <a>DescribeSharedDirectories</a>. Pass null if this is the first call. ',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The number of shared directories to return in the response object.'),
  ),
})

export type DescribeSharedDirectoriesRequestSchema =
  typeof DescribeSharedDirectoriesRequestSchema.infer

export const SnapshotTypeSchema = type("'Auto' | 'Manual'")

export type SnapshotTypeSchema = typeof SnapshotTypeSchema.infer

export const SnapshotStatusSchema = type("'Creating' | 'Completed' | 'Failed'")

export type SnapshotStatusSchema = typeof SnapshotStatusSchema.infer

export const StartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type StartTimeSchema = typeof StartTimeSchema.infer

export const SnapshotSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The directory identifier.'),
  ),
  'SnapshotId?': type(SnapshotIdSchema).and(type('unknown').describe('The snapshot identifier.')),
  'Type?': type(SnapshotTypeSchema).and(type('unknown').describe('The snapshot type.')),
  'Name?': type(SnapshotNameSchema).and(
    type('unknown').describe('The descriptive name of the snapshot.'),
  ),
  'Status?': type(SnapshotStatusSchema).and(type('unknown').describe('The snapshot status.')),
  'StartTime?': type(StartTimeSchema).and(
    type('unknown').describe('The date and time that the snapshot was taken.'),
  ),
}).describe('Describes a directory snapshot.')

export type SnapshotSchema = typeof SnapshotSchema.infer

export const SnapshotsSchema = type(SnapshotSchema)
  .array()
  .describe('A list of descriptions of directory snapshots.')

export type SnapshotsSchema = typeof SnapshotsSchema.infer

export const DescribeSnapshotsResultSchema = type({
  'Snapshots?': type(SnapshotsSchema).and(
    type('unknown').describe(
      '<p>The list of <a>Snapshot</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <i>Limit</i> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If not null, more results are available. Pass this value in the <i>NextToken</i> member of a subsequent call to <a>DescribeSnapshots</a>.',
    ),
  ),
}).describe('Contains the results of the <a>DescribeSnapshots</a> operation.')

export type DescribeSnapshotsResultSchema = typeof DescribeSnapshotsResultSchema.infer

export const SnapshotIdsSchema = type(SnapshotIdSchema)
  .array()
  .describe('A list of directory snapshot identifiers.')

export type SnapshotIdsSchema = typeof SnapshotIdsSchema.infer

export const DescribeSnapshotsRequestSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory for which to retrieve snapshot information.',
    ),
  ),
  'SnapshotIds?': type(SnapshotIdsSchema).and(
    type('unknown').describe(
      'A list of identifiers of the snapshots to obtain the information for. If this member is null or empty, all snapshots are returned using the <i>Limit</i> and <i>NextToken</i> members.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <i>DescribeSnapshotsResult.NextToken</i> value from a previous call to <a>DescribeSnapshots</a>. Pass null if this is the first call.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of objects to return.'),
  ),
}).describe('Contains the inputs for the <a>DescribeSnapshots</a> operation.')

export type DescribeSnapshotsRequestSchema = typeof DescribeSnapshotsRequestSchema.infer

export const TrustStateSchema = type(
  "'Creating' | 'Created' | 'Verifying' | 'VerifyFailed' | 'Verified' | 'Updating' | 'UpdateFailed' | 'Updated' | 'Deleting' | 'Deleted' | 'Failed'",
)

export type TrustStateSchema = typeof TrustStateSchema.infer

export const TrustStateReasonSchema = type('string')

export type TrustStateReasonSchema = typeof TrustStateReasonSchema.infer

export const TrustSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The Directory ID of the Amazon Web Services directory involved in the trust relationship.',
    ),
  ),
  'TrustId?': type(TrustIdSchema).and(
    type('unknown').describe('The unique ID of the trust relationship.'),
  ),
  'RemoteDomainName?': type(RemoteDomainNameSchema).and(
    type('unknown').describe(
      'The Fully Qualified Domain Name (FQDN) of the external domain involved in the trust relationship.',
    ),
  ),
  'TrustType?': type(TrustTypeSchema).and(
    type('unknown').describe('The trust relationship type. <code>Forest</code> is the default.'),
  ),
  'TrustDirection?': type(TrustDirectionSchema).and(
    type('unknown').describe('The trust relationship direction.'),
  ),
  'TrustState?': type(TrustStateSchema).and(
    type('unknown').describe('The trust relationship state.'),
  ),
  'CreatedDateTime?': type(CreatedDateTimeSchema).and(
    type('unknown').describe('The date and time that the trust relationship was created.'),
  ),
  'LastUpdatedDateTime?': type(LastUpdatedDateTimeSchema).and(
    type('unknown').describe('The date and time that the trust relationship was last updated.'),
  ),
  'StateLastUpdatedDateTime?': type(StateLastUpdatedDateTimeSchema).and(
    type('unknown').describe('The date and time that the TrustState was last updated.'),
  ),
  'TrustStateReason?': type(TrustStateReasonSchema).and(
    type('unknown').describe('The reason for the TrustState.'),
  ),
  'SelectiveAuth?': type(SelectiveAuthSchema).and(
    type('unknown').describe('Current state of selective authentication for the trust.'),
  ),
}).describe(
  'Describes a trust relationship between an Managed Microsoft AD directory and an external domain.',
)

export type TrustSchema = typeof TrustSchema.infer

export const TrustsSchema = type(TrustSchema).array()

export type TrustsSchema = typeof TrustsSchema.infer

export const DescribeTrustsResultSchema = type({
  'Trusts?': type(TrustsSchema).and(
    type('unknown').describe(
      '<p>The list of Trust objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <i>Limit</i> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If not null, more results are available. Pass this value for the <i>NextToken</i> parameter in a subsequent call to <a>DescribeTrusts</a> to retrieve the next set of items.',
    ),
  ),
}).describe('The result of a DescribeTrust request.')

export type DescribeTrustsResultSchema = typeof DescribeTrustsResultSchema.infer

export const TrustIdsSchema = type(TrustIdSchema).array()

export type TrustIdsSchema = typeof TrustIdsSchema.infer

export const DescribeTrustsRequestSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The Directory ID of the Amazon Web Services directory that is a part of the requested trust relationship.',
    ),
  ),
  'TrustIds?': type(TrustIdsSchema).and(
    type('unknown').describe(
      '<p>A list of identifiers of the trust relationships for which to obtain the information. If this member is null, all trust relationships that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <i>DescribeTrustsResult.NextToken</i> value from a previous call to <a>DescribeTrusts</a>. Pass null if this is the first call.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of objects to return.'),
  ),
}).describe(
  'Describes the trust relationships for a particular Managed Microsoft AD directory. If no input parameters are provided, such as directory ID or trust ID, this request describes all the trust relationships.',
)

export type DescribeTrustsRequestSchema = typeof DescribeTrustsRequestSchema.infer

export const UpdateStatusSchema = type("'Updated' | 'Updating' | 'UpdateFailed'")

export type UpdateStatusSchema = typeof UpdateStatusSchema.infer

export const UpdateStatusReasonSchema = type('string')

export type UpdateStatusReasonSchema = typeof UpdateStatusReasonSchema.infer

export const InitiatedBySchema = type('string')

export type InitiatedBySchema = typeof InitiatedBySchema.infer

export const OSUpdateSettingsSchema = type({
  'OSVersion?': type(OSVersionSchema).and(
    type('unknown').describe(' OS version that the directory needs to be updated to. '),
  ),
}).describe(' OS version that the directory needs to be updated to. ')

export type OSUpdateSettingsSchema = typeof OSUpdateSettingsSchema.infer

export const UpdateValueSchema = type({
  'OSUpdateSettings?': type(OSUpdateSettingsSchema).and(
    type('unknown').describe(' The OS update related settings. '),
  ),
}).describe(' The value for a given type of <code>UpdateSettings</code>. ')

export type UpdateValueSchema = typeof UpdateValueSchema.infer

export const StartDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type StartDateTimeSchema = typeof StartDateTimeSchema.infer

export const UpdateInfoEntrySchema = type({
  'Region?': type(RegionNameSchema).and(type('unknown').describe(' The name of the Region. ')),
  'Status?': type(UpdateStatusSchema).and(
    type('unknown').describe(' The status of the update performed on the directory. '),
  ),
  'StatusReason?': type(UpdateStatusReasonSchema).and(
    type('unknown').describe(' The reason for the current status of the update type activity. '),
  ),
  'InitiatedBy?': type(InitiatedBySchema).and(
    type('unknown').describe(
      ' This specifies if the update was initiated by the customer or by the service team. ',
    ),
  ),
  'NewValue?': type(UpdateValueSchema).and(
    type('unknown').describe(' The new value of the target setting. '),
  ),
  'PreviousValue?': type(UpdateValueSchema).and(
    type('unknown').describe(' The old value of the target setting. '),
  ),
  'StartTime?': type(StartDateTimeSchema).and(
    type('unknown').describe(
      ' The start time of the <code>UpdateDirectorySetup</code> for the particular type. ',
    ),
  ),
  'LastUpdatedDateTime?': type(LastUpdatedDateTimeSchema).and(
    type('unknown').describe(' The last updated date and time of a particular directory setting. '),
  ),
}).describe(' An entry of update information related to a requested update type. ')

export type UpdateInfoEntrySchema = typeof UpdateInfoEntrySchema.infer

export const UpdateActivitiesSchema = type(UpdateInfoEntrySchema).array()

export type UpdateActivitiesSchema = typeof UpdateActivitiesSchema.infer

export const DescribeUpdateDirectoryResultSchema = type({
  'UpdateActivities?': type(UpdateActivitiesSchema).and(
    type('unknown').describe(
      ' The list of update activities on a directory for the requested update type. ',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' If not null, more results are available. Pass this value for the <code>NextToken</code> parameter. ',
    ),
  ),
})

export type DescribeUpdateDirectoryResultSchema = typeof DescribeUpdateDirectoryResultSchema.infer

export const UpdateTypeSchema = type("'OS'")

export type UpdateTypeSchema = typeof UpdateTypeSchema.infer

export const DescribeUpdateDirectoryRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(' The unique identifier of the directory. '),
  ),
  UpdateType: type(UpdateTypeSchema).and(
    type('unknown').describe(' The type of updates you want to describe for the directory. '),
  ),
  'RegionName?': type(RegionNameSchema).and(type('unknown').describe(' The name of the Region. ')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' The <code>DescribeUpdateDirectoryResult</code>. NextToken value from a previous call to <a>DescribeUpdateDirectory</a>. Pass null if this is the first call. ',
    ),
  ),
})

export type DescribeUpdateDirectoryRequestSchema = typeof DescribeUpdateDirectoryRequestSchema.infer

export const DisableClientAuthenticationResultSchema = type({})

export type DisableClientAuthenticationResultSchema =
  typeof DisableClientAuthenticationResultSchema.infer

export const DisableClientAuthenticationRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory '),
  ),
  Type: type(ClientAuthenticationTypeSchema).and(
    type('unknown').describe(
      'The type of client authentication to disable. Currently, only the parameter, <code>SmartCard</code> is supported.',
    ),
  ),
})

export type DisableClientAuthenticationRequestSchema =
  typeof DisableClientAuthenticationRequestSchema.infer

export const InvalidClientAuthStatusExceptionSchema = type('unknown')

export type InvalidClientAuthStatusExceptionSchema =
  typeof InvalidClientAuthStatusExceptionSchema.infer

export const DisableLDAPSResultSchema = type({})

export type DisableLDAPSResultSchema = typeof DisableLDAPSResultSchema.infer

export const DisableLDAPSRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  Type: type(LDAPSTypeSchema).and(
    type('unknown').describe(
      'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
    ),
  ),
})

export type DisableLDAPSRequestSchema = typeof DisableLDAPSRequestSchema.infer

export const InvalidLDAPSStatusExceptionSchema = type('unknown')

export type InvalidLDAPSStatusExceptionSchema = typeof InvalidLDAPSStatusExceptionSchema.infer

export const DisableRadiusResultSchema = type({}).describe(
  'Contains the results of the <a>DisableRadius</a> operation.',
)

export type DisableRadiusResultSchema = typeof DisableRadiusResultSchema.infer

export const DisableRadiusRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory for which to disable MFA.'),
  ),
}).describe('Contains the inputs for the <a>DisableRadius</a> operation.')

export type DisableRadiusRequestSchema = typeof DisableRadiusRequestSchema.infer

export const DisableSsoResultSchema = type({}).describe(
  'Contains the results of the <a>DisableSso</a> operation.',
)

export type DisableSsoResultSchema = typeof DisableSsoResultSchema.infer

export const DisableSsoRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory for which to disable single-sign on.',
    ),
  ),
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      '<p>The username of an alternate account to use to disable single-sign on. This is only used for AD Connector directories. This account must have privileges to remove a service principal name.</p> <p>If the AD Connector service account does not have privileges to remove a service principal name, you can specify an alternate account with the <i>UserName</i> and <i>Password</i> parameters. These credentials are only used to disable single sign-on and are not stored by the service. The AD Connector service account is not changed.</p>',
    ),
  ),
  'Password?': type(ConnectPasswordSchema).and(
    type('unknown').describe(
      'The password of an alternate account to use to disable single-sign on. This is only used for AD Connector directories. For more information, see the <i>UserName</i> parameter.',
    ),
  ),
}).describe('Contains the inputs for the <a>DisableSso</a> operation.')

export type DisableSsoRequestSchema = typeof DisableSsoRequestSchema.infer

export const EnableClientAuthenticationResultSchema = type({})

export type EnableClientAuthenticationResultSchema =
  typeof EnableClientAuthenticationResultSchema.infer

export const EnableClientAuthenticationRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the specified directory. '),
  ),
  Type: type(ClientAuthenticationTypeSchema).and(
    type('unknown').describe(
      'The type of client authentication to enable. Currently only the value <code>SmartCard</code> is supported. Smart card authentication in AD Connector requires that you enable Kerberos Constrained Delegation for the Service User to the LDAP service in your self-managed AD. ',
    ),
  ),
})

export type EnableClientAuthenticationRequestSchema =
  typeof EnableClientAuthenticationRequestSchema.infer

export const NoAvailableCertificateExceptionSchema = type('unknown')

export type NoAvailableCertificateExceptionSchema =
  typeof NoAvailableCertificateExceptionSchema.infer

export const EnableLDAPSResultSchema = type({})

export type EnableLDAPSResultSchema = typeof EnableLDAPSResultSchema.infer

export const EnableLDAPSRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  Type: type(LDAPSTypeSchema).and(
    type('unknown').describe(
      'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
    ),
  ),
})

export type EnableLDAPSRequestSchema = typeof EnableLDAPSRequestSchema.infer

export const EnableRadiusResultSchema = type({}).describe(
  'Contains the results of the <a>EnableRadius</a> operation.',
)

export type EnableRadiusResultSchema = typeof EnableRadiusResultSchema.infer

export const EnableRadiusRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory for which to enable MFA.'),
  ),
  RadiusSettings: type(RadiusSettingsSchema).and(
    type('unknown').describe(
      'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
    ),
  ),
}).describe('Contains the inputs for the <a>EnableRadius</a> operation.')

export type EnableRadiusRequestSchema = typeof EnableRadiusRequestSchema.infer

export const EnableSsoResultSchema = type({}).describe(
  'Contains the results of the <a>EnableSso</a> operation.',
)

export type EnableSsoResultSchema = typeof EnableSsoResultSchema.infer

export const EnableSsoRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory for which to enable single-sign on.'),
  ),
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      '<p>The username of an alternate account to use to enable single-sign on. This is only used for AD Connector directories. This account must have privileges to add a service principal name.</p> <p>If the AD Connector service account does not have privileges to add a service principal name, you can specify an alternate account with the <i>UserName</i> and <i>Password</i> parameters. These credentials are only used to enable single sign-on and are not stored by the service. The AD Connector service account is not changed.</p>',
    ),
  ),
  'Password?': type(ConnectPasswordSchema).and(
    type('unknown').describe(
      'The password of an alternate account to use to enable single-sign on. This is only used for AD Connector directories. For more information, see the <i>UserName</i> parameter.',
    ),
  ),
}).describe('Contains the inputs for the <a>EnableSso</a> operation.')

export type EnableSsoRequestSchema = typeof EnableSsoRequestSchema.infer

export const CloudOnlyDirectoriesLimitReachedSchema = type('boolean')

export type CloudOnlyDirectoriesLimitReachedSchema =
  typeof CloudOnlyDirectoriesLimitReachedSchema.infer

export const ConnectedDirectoriesLimitReachedSchema = type('boolean')

export type ConnectedDirectoriesLimitReachedSchema =
  typeof ConnectedDirectoriesLimitReachedSchema.infer

export const DirectoryLimitsSchema = type({
  'CloudOnlyDirectoriesLimit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of cloud directories allowed in the Region.'),
  ),
  'CloudOnlyDirectoriesCurrentCount?': type(LimitSchema).and(
    type('unknown').describe('The current number of cloud directories in the Region.'),
  ),
  'CloudOnlyDirectoriesLimitReached?': type(CloudOnlyDirectoriesLimitReachedSchema).and(
    type('unknown').describe('Indicates if the cloud directory limit has been reached.'),
  ),
  'CloudOnlyMicrosoftADLimit?': type(LimitSchema).and(
    type('unknown').describe(
      'The maximum number of Managed Microsoft AD directories allowed in the region.',
    ),
  ),
  'CloudOnlyMicrosoftADCurrentCount?': type(LimitSchema).and(
    type('unknown').describe(
      'The current number of Managed Microsoft AD directories in the region.',
    ),
  ),
  'CloudOnlyMicrosoftADLimitReached?': type(CloudOnlyDirectoriesLimitReachedSchema).and(
    type('unknown').describe(
      'Indicates if the Managed Microsoft AD directory limit has been reached.',
    ),
  ),
  'ConnectedDirectoriesLimit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of connected directories allowed in the Region.'),
  ),
  'ConnectedDirectoriesCurrentCount?': type(LimitSchema).and(
    type('unknown').describe('The current number of connected directories in the Region.'),
  ),
  'ConnectedDirectoriesLimitReached?': type(ConnectedDirectoriesLimitReachedSchema).and(
    type('unknown').describe('Indicates if the connected directory limit has been reached.'),
  ),
}).describe('Contains directory limit information for a Region.')

export type DirectoryLimitsSchema = typeof DirectoryLimitsSchema.infer

export const GetDirectoryLimitsResultSchema = type({
  'DirectoryLimits?': type(DirectoryLimitsSchema).and(
    type('unknown').describe(
      'A <a>DirectoryLimits</a> object that contains the directory limits for the current Region.',
    ),
  ),
}).describe('Contains the results of the <a>GetDirectoryLimits</a> operation.')

export type GetDirectoryLimitsResultSchema = typeof GetDirectoryLimitsResultSchema.infer

export const GetDirectoryLimitsRequestSchema = type({}).describe(
  'Contains the inputs for the <a>GetDirectoryLimits</a> operation.',
)

export type GetDirectoryLimitsRequestSchema = typeof GetDirectoryLimitsRequestSchema.infer

export const ManualSnapshotsLimitReachedSchema = type('boolean')

export type ManualSnapshotsLimitReachedSchema = typeof ManualSnapshotsLimitReachedSchema.infer

export const SnapshotLimitsSchema = type({
  'ManualSnapshotsLimit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of manual snapshots allowed.'),
  ),
  'ManualSnapshotsCurrentCount?': type(LimitSchema).and(
    type('unknown').describe('The current number of manual snapshots of the directory.'),
  ),
  'ManualSnapshotsLimitReached?': type(ManualSnapshotsLimitReachedSchema).and(
    type('unknown').describe('Indicates if the manual snapshot limit has been reached.'),
  ),
}).describe('Contains manual snapshot limit information for a directory.')

export type SnapshotLimitsSchema = typeof SnapshotLimitsSchema.infer

export const GetSnapshotLimitsResultSchema = type({
  'SnapshotLimits?': type(SnapshotLimitsSchema).and(
    type('unknown').describe(
      'A <a>SnapshotLimits</a> object that contains the manual snapshot limits for the specified directory.',
    ),
  ),
}).describe('Contains the results of the <a>GetSnapshotLimits</a> operation.')

export type GetSnapshotLimitsResultSchema = typeof GetSnapshotLimitsResultSchema.infer

export const GetSnapshotLimitsRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('Contains the identifier of the directory to obtain the limits for.'),
  ),
}).describe('Contains the inputs for the <a>GetSnapshotLimits</a> operation.')

export type GetSnapshotLimitsRequestSchema = typeof GetSnapshotLimitsRequestSchema.infer

export const CertificateInfoSchema = type({
  'CertificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The identifier of the certificate.'),
  ),
  'CommonName?': type(CertificateCNSchema).and(
    type('unknown').describe('The common name for the certificate.'),
  ),
  'State?': type(CertificateStateSchema).and(
    type('unknown').describe('The state of the certificate.'),
  ),
  'ExpiryDateTime?': type(CertificateExpiryDateTimeSchema).and(
    type('unknown').describe('The date and time when the certificate will expire.'),
  ),
  'Type?': type(CertificateTypeSchema).and(
    type('unknown').describe(
      'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
    ),
  ),
}).describe('Contains general information about a certificate.')

export type CertificateInfoSchema = typeof CertificateInfoSchema.infer

export const CertificatesInfoSchema = type(CertificateInfoSchema).array()

export type CertificatesInfoSchema = typeof CertificatesInfoSchema.infer

export const ListCertificatesResultSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Indicates whether another page of certificates is available when the number of available certificates exceeds the page limit.',
    ),
  ),
  'CertificatesInfo?': type(CertificatesInfoSchema).and(
    type('unknown').describe(
      'A list of certificates with basic details including certificate ID, certificate common name, certificate state.',
    ),
  ),
})

export type ListCertificatesResultSchema = typeof ListCertificatesResultSchema.infer

export const ListCertificatesRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token for requesting another page of certificates if the <code>NextToken</code> response element indicates that more certificates are available. Use the value of the returned <code>NextToken</code> element in your request until the token comes back as <code>null</code>. Pass <code>null</code> if this is the first call.',
    ),
  ),
  'Limit?': type(PageLimitSchema).and(
    type('unknown').describe('The number of items that should show up on one page'),
  ),
})

export type ListCertificatesRequestSchema = typeof ListCertificatesRequestSchema.infer

export const IpRouteStatusMsgSchema = type(
  "'Adding' | 'Added' | 'Removing' | 'Removed' | 'AddFailed' | 'RemoveFailed'",
)

export type IpRouteStatusMsgSchema = typeof IpRouteStatusMsgSchema.infer

export const AddedDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type AddedDateTimeSchema = typeof AddedDateTimeSchema.infer

export const IpRouteStatusReasonSchema = type('string')

export type IpRouteStatusReasonSchema = typeof IpRouteStatusReasonSchema.infer

export const IpRouteInfoSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('Identifier (ID) of the directory associated with the IP addresses.'),
  ),
  'CidrIp?': type(CidrIpSchema).and(
    type('unknown').describe('IP address block in the <a>IpRoute</a>.'),
  ),
  'IpRouteStatusMsg?': type(IpRouteStatusMsgSchema).and(
    type('unknown').describe('The status of the IP address block.'),
  ),
  'AddedDateTime?': type(AddedDateTimeSchema).and(
    type('unknown').describe('The date and time the address block was added to the directory.'),
  ),
  'IpRouteStatusReason?': type(IpRouteStatusReasonSchema).and(
    type('unknown').describe('The reason for the IpRouteStatusMsg.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('Description of the <a>IpRouteInfo</a>.'),
  ),
}).describe('Information about one or more IP address blocks.')

export type IpRouteInfoSchema = typeof IpRouteInfoSchema.infer

export const IpRoutesInfoSchema = type(IpRouteInfoSchema).array()

export type IpRoutesInfoSchema = typeof IpRoutesInfoSchema.infer

export const ListIpRoutesResultSchema = type({
  'IpRoutesInfo?': type(IpRoutesInfoSchema).and(
    type('unknown').describe('A list of <a>IpRoute</a>s.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If not null, more results are available. Pass this value for the <i>NextToken</i> parameter in a subsequent call to <a>ListIpRoutes</a> to retrieve the next set of items.',
    ),
  ),
})

export type ListIpRoutesResultSchema = typeof ListIpRoutesResultSchema.infer

export const ListIpRoutesRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier (ID) of the directory for which you want to retrieve the IP addresses.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <i>ListIpRoutes.NextToken</i> value from a previous call to <a>ListIpRoutes</a>. Pass null if this is the first call.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe(
      'Maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation.',
    ),
  ),
})

export type ListIpRoutesRequestSchema = typeof ListIpRoutesRequestSchema.infer

export const SubscriptionCreatedDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type SubscriptionCreatedDateTimeSchema = typeof SubscriptionCreatedDateTimeSchema.infer

export const LogSubscriptionSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier (ID) of the directory that you want to associate with the log subscription.',
    ),
  ),
  'LogGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe('The name of the log group.'),
  ),
  'SubscriptionCreatedDateTime?': type(SubscriptionCreatedDateTimeSchema).and(
    type('unknown').describe('The date and time that the log subscription was created.'),
  ),
}).describe(
  'Represents a log subscription, which tracks real-time data from a chosen log group to a specified destination.',
)

export type LogSubscriptionSchema = typeof LogSubscriptionSchema.infer

export const LogSubscriptionsSchema = type(LogSubscriptionSchema).array()

export type LogSubscriptionsSchema = typeof LogSubscriptionsSchema.infer

export const ListLogSubscriptionsResultSchema = type({
  'LogSubscriptions?': type(LogSubscriptionsSchema).and(
    type('unknown').describe(
      'A list of active <a>LogSubscription</a> objects for calling the Amazon Web Services account.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of items to return.'),
  ),
})

export type ListLogSubscriptionsResultSchema = typeof ListLogSubscriptionsResultSchema.infer

export const ListLogSubscriptionsRequestSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'If a <i>DirectoryID</i> is provided, lists only the log subscription associated with that directory. If no <i>DirectoryId</i> is provided, lists all log subscriptions associated with your Amazon Web Services account. If there are no log subscriptions for the Amazon Web Services account or the directory, an empty list will be returned.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe('The token for the next set of items to return.'),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of items returned.'),
  ),
})

export type ListLogSubscriptionsRequestSchema = typeof ListLogSubscriptionsRequestSchema.infer

export const SchemaExtensionStatusSchema = type(
  "'Initializing' | 'CreatingSnapshot' | 'UpdatingSchema' | 'Replicating' | 'CancelInProgress' | 'RollbackInProgress' | 'Cancelled' | 'Failed' | 'Completed'",
)

export type SchemaExtensionStatusSchema = typeof SchemaExtensionStatusSchema.infer

export const SchemaExtensionStatusReasonSchema = type('string')

export type SchemaExtensionStatusReasonSchema = typeof SchemaExtensionStatusReasonSchema.infer

export const EndDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type EndDateTimeSchema = typeof EndDateTimeSchema.infer

export const SchemaExtensionInfoSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory to which the schema extension is applied.',
    ),
  ),
  'SchemaExtensionId?': type(SchemaExtensionIdSchema).and(
    type('unknown').describe('The identifier of the schema extension.'),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A description of the schema extension.'),
  ),
  'SchemaExtensionStatus?': type(SchemaExtensionStatusSchema).and(
    type('unknown').describe('The current status of the schema extension.'),
  ),
  'SchemaExtensionStatusReason?': type(SchemaExtensionStatusReasonSchema).and(
    type('unknown').describe('The reason for the <code>SchemaExtensionStatus</code>.'),
  ),
  'StartDateTime?': type(StartDateTimeSchema).and(
    type('unknown').describe(
      'The date and time that the schema extension started being applied to the directory.',
    ),
  ),
  'EndDateTime?': type(EndDateTimeSchema).and(
    type('unknown').describe('The date and time that the schema extension was completed.'),
  ),
}).describe('Information about a schema extension.')

export type SchemaExtensionInfoSchema = typeof SchemaExtensionInfoSchema.infer

export const SchemaExtensionsInfoSchema = type(SchemaExtensionInfoSchema).array()

export type SchemaExtensionsInfoSchema = typeof SchemaExtensionsInfoSchema.infer

export const ListSchemaExtensionsResultSchema = type({
  'SchemaExtensionsInfo?': type(SchemaExtensionsInfoSchema).and(
    type('unknown').describe('Information about the schema extensions applied to the directory.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <code>ListSchemaExtensions</code> to retrieve the next set of items.',
    ),
  ),
})

export type ListSchemaExtensionsResultSchema = typeof ListSchemaExtensionsResultSchema.infer

export const ListSchemaExtensionsRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory from which to retrieve the schema extension information.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The <code>ListSchemaExtensions.NextToken</code> value from a previous call to <code>ListSchemaExtensions</code>. Pass null if this is the first call.',
    ),
  ),
  'Limit?': type(LimitSchema).and(
    type('unknown').describe('The maximum number of items to return.'),
  ),
})

export type ListSchemaExtensionsRequestSchema = typeof ListSchemaExtensionsRequestSchema.infer

export const ListTagsForResourceResultSchema = type({
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('List of tags returned by the ListTagsForResource operation.'),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('Reserved for future use.')),
})

export type ListTagsForResourceResultSchema = typeof ListTagsForResourceResultSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'Identifier (ID) of the directory for which you want to retrieve tags.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(type('unknown').describe('Reserved for future use.')),
  'Limit?': type(LimitSchema).and(type('unknown').describe('Reserved for future use.')),
})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const RegisterCertificateResultSchema = type({
  'CertificateId?': type(CertificateIdSchema).and(
    type('unknown').describe('The identifier of the certificate.'),
  ),
})

export type RegisterCertificateResultSchema = typeof RegisterCertificateResultSchema.infer

export const CertificateDataSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type CertificateDataSchema = typeof CertificateDataSchema.infer

export const RegisterCertificateRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
  CertificateData: type(CertificateDataSchema).and(
    type('unknown').describe('The certificate PEM string that needs to be registered.'),
  ),
  'Type?': type(CertificateTypeSchema).and(
    type('unknown').describe(
      'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
    ),
  ),
  'ClientCertAuthSettings?': type(ClientCertAuthSettingsSchema).and(
    type('unknown').describe(
      'A <code>ClientCertAuthSettings</code> object that contains client certificate authentication settings.',
    ),
  ),
})

export type RegisterCertificateRequestSchema = typeof RegisterCertificateRequestSchema.infer

export const InvalidCertificateExceptionSchema = type('unknown')

export type InvalidCertificateExceptionSchema = typeof InvalidCertificateExceptionSchema.infer

export const CertificateLimitExceededExceptionSchema = type('unknown')

export type CertificateLimitExceededExceptionSchema =
  typeof CertificateLimitExceededExceptionSchema.infer

export const CertificateAlreadyExistsExceptionSchema = type('unknown')

export type CertificateAlreadyExistsExceptionSchema =
  typeof CertificateAlreadyExistsExceptionSchema.infer

export const RegisterEventTopicResultSchema = type({}).describe(
  'The result of a RegisterEventTopic request.',
)

export type RegisterEventTopicResultSchema = typeof RegisterEventTopicResultSchema.infer

export const RegisterEventTopicRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The Directory ID that will publish status messages to the Amazon SNS topic.',
    ),
  ),
  TopicName: type(TopicNameSchema).and(
    type('unknown').describe(
      'The Amazon SNS topic name to which the directory will publish status messages. This Amazon SNS topic must be in the same region as the specified Directory ID.',
    ),
  ),
}).describe('Registers a new event topic.')

export type RegisterEventTopicRequestSchema = typeof RegisterEventTopicRequestSchema.infer

export const RejectSharedDirectoryResultSchema = type({
  'SharedDirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the shared directory in the directory consumer account.',
    ),
  ),
})

export type RejectSharedDirectoryResultSchema = typeof RejectSharedDirectoryResultSchema.infer

export const RejectSharedDirectoryRequestSchema = type({
  SharedDirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account.',
    ),
  ),
})

export type RejectSharedDirectoryRequestSchema = typeof RejectSharedDirectoryRequestSchema.infer

export const RemoveIpRoutesResultSchema = type({})

export type RemoveIpRoutesResultSchema = typeof RemoveIpRoutesResultSchema.infer

export const CidrIpsSchema = type(CidrIpSchema).array()

export type CidrIpsSchema = typeof CidrIpsSchema.infer

export const RemoveIpRoutesRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier (ID) of the directory from which you want to remove the IP addresses.',
    ),
  ),
  CidrIps: type(CidrIpsSchema).and(
    type('unknown').describe('IP address blocks that you want to remove.'),
  ),
})

export type RemoveIpRoutesRequestSchema = typeof RemoveIpRoutesRequestSchema.infer

export const RemoveRegionResultSchema = type({})

export type RemoveRegionResultSchema = typeof RemoveRegionResultSchema.infer

export const RemoveRegionRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory for which you want to remove Region replication.',
    ),
  ),
})

export type RemoveRegionRequestSchema = typeof RemoveRegionRequestSchema.infer

export const RemoveTagsFromResourceResultSchema = type({})

export type RemoveTagsFromResourceResultSchema = typeof RemoveTagsFromResourceResultSchema.infer

export const TagKeysSchema = type(TagKeySchema).array()

export type TagKeysSchema = typeof TagKeysSchema.infer

export const RemoveTagsFromResourceRequestSchema = type({
  ResourceId: type(ResourceIdSchema).and(
    type('unknown').describe('Identifier (ID) of the directory from which to remove the tag.'),
  ),
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe('The tag key (name) of the tag to be removed.'),
  ),
})

export type RemoveTagsFromResourceRequestSchema = typeof RemoveTagsFromResourceRequestSchema.infer

export const ResetUserPasswordResultSchema = type({})

export type ResetUserPasswordResultSchema = typeof ResetUserPasswordResultSchema.infer

export const CustomerUserNameSchema = type('string')
  .and(/^(?!.*\\|.*"|.*\/|.*\[|.*\]|.*:|.*;|.*\||.*=|.*,|.*\+|.*\*|.*\?|.*<|.*>|.*@).*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type CustomerUserNameSchema = typeof CustomerUserNameSchema.infer

export const UserPasswordSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type UserPasswordSchema = typeof UserPasswordSchema.infer

export const ResetUserPasswordRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the Managed Microsoft AD or Simple AD directory in which the user resides.',
    ),
  ),
  UserName: type(CustomerUserNameSchema).and(
    type('unknown').describe('The user name of the user whose password will be reset.'),
  ),
  NewPassword: type(UserPasswordSchema).and(
    type('unknown').describe('The new password that will be reset.'),
  ),
})

export type ResetUserPasswordRequestSchema = typeof ResetUserPasswordRequestSchema.infer

export const UserDoesNotExistExceptionSchema = type('unknown')

export type UserDoesNotExistExceptionSchema = typeof UserDoesNotExistExceptionSchema.infer

export const InvalidPasswordExceptionSchema = type('unknown')

export type InvalidPasswordExceptionSchema = typeof InvalidPasswordExceptionSchema.infer

export const RestoreFromSnapshotResultSchema = type({}).describe(
  'Contains the results of the <a>RestoreFromSnapshot</a> operation.',
)

export type RestoreFromSnapshotResultSchema = typeof RestoreFromSnapshotResultSchema.infer

export const RestoreFromSnapshotRequestSchema = type({
  SnapshotId: type(SnapshotIdSchema).and(
    type('unknown').describe('The identifier of the snapshot to restore from.'),
  ),
}).describe('An object representing the inputs for the <a>RestoreFromSnapshot</a> operation.')

export type RestoreFromSnapshotRequestSchema = typeof RestoreFromSnapshotRequestSchema.infer

export const ShareDirectoryResultSchema = type({
  'SharedDirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the directory that is stored in the directory consumer account that is shared from the specified directory (<code>DirectoryId</code>).',
    ),
  ),
})

export type ShareDirectoryResultSchema = typeof ShareDirectoryResultSchema.infer

export const TargetIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type TargetIdSchema = typeof TargetIdSchema.infer

export const TargetTypeSchema = type("'ACCOUNT'")

export type TargetTypeSchema = typeof TargetTypeSchema.infer

export const ShareTargetSchema = type({
  Id: type(TargetIdSchema).and(
    type('unknown').describe('Identifier of the directory consumer account.'),
  ),
  Type: type(TargetTypeSchema).and(
    type('unknown').describe('Type of identifier to be used in the <code>Id</code> field.'),
  ),
}).describe('Identifier that contains details about the directory consumer account.')

export type ShareTargetSchema = typeof ShareTargetSchema.infer

export const ShareDirectoryRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the Managed Microsoft AD directory that you want to share with other Amazon Web Services accounts.',
    ),
  ),
  'ShareNotes?': type(NotesSchema).and(
    type('unknown').describe(
      'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
    ),
  ),
  ShareTarget: type(ShareTargetSchema).and(
    type('unknown').describe(
      'Identifier for the directory consumer account with whom the directory is to be shared.',
    ),
  ),
  ShareMethod: type(ShareMethodSchema).and(
    type('unknown').describe(
      'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a directory sharing request (<code>HANDSHAKE</code>).',
    ),
  ),
})

export type ShareDirectoryRequestSchema = typeof ShareDirectoryRequestSchema.infer

export const InvalidTargetExceptionSchema = type('unknown')

export type InvalidTargetExceptionSchema = typeof InvalidTargetExceptionSchema.infer

export const ShareLimitExceededExceptionSchema = type('unknown')

export type ShareLimitExceededExceptionSchema = typeof ShareLimitExceededExceptionSchema.infer

export const OrganizationsExceptionSchema = type('unknown')

export type OrganizationsExceptionSchema = typeof OrganizationsExceptionSchema.infer

export const StartSchemaExtensionResultSchema = type({
  'SchemaExtensionId?': type(SchemaExtensionIdSchema).and(
    type('unknown').describe('The identifier of the schema extension that will be applied.'),
  ),
})

export type StartSchemaExtensionResultSchema = typeof StartSchemaExtensionResultSchema.infer

export const CreateSnapshotBeforeSchemaExtensionSchema = type('boolean')

export type CreateSnapshotBeforeSchemaExtensionSchema =
  typeof CreateSnapshotBeforeSchemaExtensionSchema.infer

export const LdifContentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 500000 || ctx.mustBe('at most 500000 characters'))

export type LdifContentSchema = typeof LdifContentSchema.infer

export const StartSchemaExtensionRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory for which the schema extension will be applied to.',
    ),
  ),
  CreateSnapshotBeforeSchemaExtension: type(CreateSnapshotBeforeSchemaExtensionSchema).and(
    type('unknown').describe(
      'If true, creates a snapshot of the directory before applying the schema extension.',
    ),
  ),
  LdifContent: type(LdifContentSchema).and(
    type('unknown').describe(
      'The LDIF file represented as a string. To construct the LdifContent string, precede each line as it would be formatted in an ldif file with \\n. See the example request below for more details. The file size can be no larger than 1MB.',
    ),
  ),
  Description: type(DescriptionSchema).and(
    type('unknown').describe('A description of the schema extension.'),
  ),
})

export type StartSchemaExtensionRequestSchema = typeof StartSchemaExtensionRequestSchema.infer

export const UnshareDirectoryResultSchema = type({
  'SharedDirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the directory stored in the directory consumer account that is to be unshared from the specified directory (<code>DirectoryId</code>).',
    ),
  ),
})

export type UnshareDirectoryResultSchema = typeof UnshareDirectoryResultSchema.infer

export const UnshareTargetSchema = type({
  Id: type(TargetIdSchema).and(
    type('unknown').describe('Identifier of the directory consumer account.'),
  ),
  Type: type(TargetTypeSchema).and(
    type('unknown').describe('Type of identifier to be used in the <i>Id</i> field.'),
  ),
}).describe(
  'Identifier that contains details about the directory consumer account with whom the directory is being unshared.',
)

export type UnshareTargetSchema = typeof UnshareTargetSchema.infer

export const UnshareDirectoryRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the Managed Microsoft AD directory that you want to stop sharing.',
    ),
  ),
  UnshareTarget: type(UnshareTargetSchema).and(
    type('unknown').describe(
      'Identifier for the directory consumer account with whom the directory has to be unshared.',
    ),
  ),
})

export type UnshareDirectoryRequestSchema = typeof UnshareDirectoryRequestSchema.infer

export const DirectoryNotSharedExceptionSchema = type('unknown')

export type DirectoryNotSharedExceptionSchema = typeof DirectoryNotSharedExceptionSchema.infer

export const UpdateConditionalForwarderResultSchema = type({}).describe(
  'The result of an UpdateConditionalForwarder request.',
)

export type UpdateConditionalForwarderResultSchema =
  typeof UpdateConditionalForwarderResultSchema.infer

export const UpdateConditionalForwarderRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The directory ID of the Amazon Web Services directory for which to update the conditional forwarder.',
    ),
  ),
  RemoteDomainName: type(RemoteDomainNameSchema).and(
    type('unknown').describe(
      'The fully qualified domain name (FQDN) of the remote domain with which you will set up a trust relationship.',
    ),
  ),
  DnsIpAddrs: type(DnsIpAddrsSchema).and(
    type('unknown').describe(
      'The updated IP addresses of the remote DNS server associated with the conditional forwarder.',
    ),
  ),
}).describe('Updates a conditional forwarder.')

export type UpdateConditionalForwarderRequestSchema =
  typeof UpdateConditionalForwarderRequestSchema.infer

export const UpdateDirectorySetupResultSchema = type({})

export type UpdateDirectorySetupResultSchema = typeof UpdateDirectorySetupResultSchema.infer

export const CreateSnapshotBeforeUpdateSchema = type('boolean')

export type CreateSnapshotBeforeUpdateSchema = typeof CreateSnapshotBeforeUpdateSchema.infer

export const UpdateDirectorySetupRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      ' The identifier of the directory on which you want to perform the update. ',
    ),
  ),
  UpdateType: type(UpdateTypeSchema).and(
    type('unknown').describe(
      ' The type of update that needs to be performed on the directory. For example, OS. ',
    ),
  ),
  'OSUpdateSettings?': type(OSUpdateSettingsSchema).and(
    type('unknown').describe(
      ' The settings for the OS update that needs to be performed on the directory. ',
    ),
  ),
  'CreateSnapshotBeforeUpdate?': type(CreateSnapshotBeforeUpdateSchema).and(
    type('unknown').describe(
      ' The boolean that specifies if a snapshot for the directory needs to be taken before updating the directory. ',
    ),
  ),
})

export type UpdateDirectorySetupRequestSchema = typeof UpdateDirectorySetupRequestSchema.infer

export const DirectoryInDesiredStateExceptionSchema = type('unknown')

export type DirectoryInDesiredStateExceptionSchema =
  typeof DirectoryInDesiredStateExceptionSchema.infer

export const UpdateNumberOfDomainControllersResultSchema = type({})

export type UpdateNumberOfDomainControllersResultSchema =
  typeof UpdateNumberOfDomainControllersResultSchema.infer

export const UpdateNumberOfDomainControllersRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'Identifier of the directory to which the domain controllers will be added or removed.',
    ),
  ),
  DesiredNumber: type(DesiredNumberOfDomainControllersSchema).and(
    type('unknown').describe('The number of domain controllers desired in the directory.'),
  ),
})

export type UpdateNumberOfDomainControllersRequestSchema =
  typeof UpdateNumberOfDomainControllersRequestSchema.infer

export const DomainControllerLimitExceededExceptionSchema = type('unknown')

export type DomainControllerLimitExceededExceptionSchema =
  typeof DomainControllerLimitExceededExceptionSchema.infer

export const UpdateRadiusResultSchema = type({}).describe(
  'Contains the results of the <a>UpdateRadius</a> operation.',
)

export type UpdateRadiusResultSchema = typeof UpdateRadiusResultSchema.infer

export const UpdateRadiusRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the directory for which to update the RADIUS server information.',
    ),
  ),
  RadiusSettings: type(RadiusSettingsSchema).and(
    type('unknown').describe(
      'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
    ),
  ),
}).describe('Contains the inputs for the <a>UpdateRadius</a> operation.')

export type UpdateRadiusRequestSchema = typeof UpdateRadiusRequestSchema.infer

export const UpdateSettingsResultSchema = type({
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory.'),
  ),
})

export type UpdateSettingsResultSchema = typeof UpdateSettingsResultSchema.infer

export const SettingSchema = type({
  Name: type(DirectoryConfigurationSettingNameSchema).and(
    type('unknown').describe(
      '<p>The name of the directory setting. For example:</p> <p> <code>TLS_1_0</code> </p>',
    ),
  ),
  Value: type(DirectoryConfigurationSettingValueSchema).and(
    type('unknown').describe(
      'The value of the directory setting for which to retrieve information. For example, for <code>TLS_1_0</code>, the valid values are: <code>Enable</code> and <code>Disable</code>.',
    ),
  ),
}).describe('Contains information about the configurable settings for a directory.')

export type SettingSchema = typeof SettingSchema.infer

export const SettingsSchema = type(SettingSchema).array()

export type SettingsSchema = typeof SettingsSchema.infer

export const UpdateSettingsRequestSchema = type({
  DirectoryId: type(DirectoryIdSchema).and(
    type('unknown').describe('The identifier of the directory for which to update settings.'),
  ),
  Settings: type(SettingsSchema).and(
    type('unknown').describe('The list of <a>Setting</a> objects.'),
  ),
})

export type UpdateSettingsRequestSchema = typeof UpdateSettingsRequestSchema.infer

export const IncompatibleSettingsExceptionSchema = type('unknown')

export type IncompatibleSettingsExceptionSchema = typeof IncompatibleSettingsExceptionSchema.infer

export const UnsupportedSettingsExceptionSchema = type('unknown')

export type UnsupportedSettingsExceptionSchema = typeof UnsupportedSettingsExceptionSchema.infer

export const RequestIdSchema = type('string')
  .and(/^([A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12})$/)
  .describe('The Amazon Web Services request identifier.')

export type RequestIdSchema = typeof RequestIdSchema.infer

export const UpdateTrustResultSchema = type({
  'RequestId?': RequestIdSchema,
  'TrustId?': type(TrustIdSchema).and(
    type('unknown').describe('Identifier of the trust relationship.'),
  ),
})

export type UpdateTrustResultSchema = typeof UpdateTrustResultSchema.infer

export const UpdateTrustRequestSchema = type({
  TrustId: type(TrustIdSchema).and(
    type('unknown').describe('Identifier of the trust relationship.'),
  ),
  'SelectiveAuth?': type(SelectiveAuthSchema).and(
    type('unknown').describe('Updates selective authentication for the trust.'),
  ),
})

export type UpdateTrustRequestSchema = typeof UpdateTrustRequestSchema.infer

export const VerifyTrustResultSchema = type({
  'TrustId?': type(TrustIdSchema).and(
    type('unknown').describe('The unique Trust ID of the trust relationship that was verified.'),
  ),
}).describe('Result of a VerifyTrust request.')

export type VerifyTrustResultSchema = typeof VerifyTrustResultSchema.infer

export const VerifyTrustRequestSchema = type({
  TrustId: type(TrustIdSchema).and(
    type('unknown').describe('The unique Trust ID of the trust relationship to verify.'),
  ),
}).describe(
  'Initiates the verification of an existing trust relationship between an Managed Microsoft AD directory and an external domain.',
)

export type VerifyTrustRequestSchema = typeof VerifyTrustRequestSchema.infer
