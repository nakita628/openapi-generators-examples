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

export const CustomerIdSchema = Type.String({ ref: 'CustomerId', pattern: '^(\\d{12})$' })

export type CustomerId = Static<typeof CustomerIdSchema>

export const DirectoryIdSchema = Type.String({ ref: 'DirectoryId', pattern: '^d-[0-9a-f]{10}$' })

export type DirectoryId = Static<typeof DirectoryIdSchema>

export const ShareMethodSchema = Type.Union(
  [Type.Literal('ORGANIZATIONS'), Type.Literal('HANDSHAKE')],
  { ref: 'ShareMethod' },
)

export type ShareMethod = Static<typeof ShareMethodSchema>

export const ShareStatusSchema = Type.Union(
  [
    Type.Literal('Shared'),
    Type.Literal('PendingAcceptance'),
    Type.Literal('Rejected'),
    Type.Literal('Rejecting'),
    Type.Literal('RejectFailed'),
    Type.Literal('Sharing'),
    Type.Literal('ShareFailed'),
    Type.Literal('Deleted'),
    Type.Literal('Deleting'),
  ],
  { ref: 'ShareStatus' },
)

export type ShareStatus = Static<typeof ShareStatusSchema>

export const NotesSchema = Type.String({ ref: 'Notes', maxLength: 1024 })

export type Notes = Static<typeof NotesSchema>

export const CreatedDateTimeSchema = Type.String({ ref: 'CreatedDateTime', format: 'date-time' })

export type CreatedDateTime = Static<typeof CreatedDateTimeSchema>

export const LastUpdatedDateTimeSchema = Type.String({
  ref: 'LastUpdatedDateTime',
  format: 'date-time',
})

export type LastUpdatedDateTime = Static<typeof LastUpdatedDateTimeSchema>

export const SharedDirectorySchema = Type.Object(
  {
    OwnerAccountId: Type.Optional(
      Type.Intersect([
        CustomerIdSchema,
        Type.Any({
          description:
            'Identifier of the directory owner account, which contains the directory that has been shared to the consumer account.',
        }),
      ]),
    ),
    OwnerDirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({ description: 'Identifier of the directory in the directory owner account. ' }),
      ]),
    ),
    ShareMethod: Type.Optional(
      Type.Intersect([
        ShareMethodSchema,
        Type.Any({
          description:
            'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a shared directory request (<code>HANDSHAKE</code>).',
        }),
      ]),
    ),
    SharedAccountId: Type.Optional(
      Type.Intersect([
        CustomerIdSchema,
        Type.Any({
          description:
            'Identifier of the directory consumer account that has access to the shared directory (<code>OwnerDirectoryId</code>) in the directory owner account.',
        }),
      ]),
    ),
    SharedDirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account.',
        }),
      ]),
    ),
    ShareStatus: Type.Optional(
      Type.Intersect([
        ShareStatusSchema,
        Type.Any({
          description: 'Current directory status of the shared Managed Microsoft AD directory.',
        }),
      ]),
    ),
    ShareNotes: Type.Optional(
      Type.Intersect([
        NotesSchema,
        Type.Any({
          description:
            'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
        }),
      ]),
    ),
    CreatedDateTime: Type.Optional(
      Type.Intersect([
        CreatedDateTimeSchema,
        Type.Any({ description: 'The date and time that the shared directory was created.' }),
      ]),
    ),
    LastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        LastUpdatedDateTimeSchema,
        Type.Any({ description: 'The date and time that the shared directory was last updated.' }),
      ]),
    ),
  },
  {
    ref: 'SharedDirectory',
    description:
      'Details about the shared directory in the directory owner account for which the share request in the directory consumer account has been accepted.',
  },
)

export type SharedDirectory = Static<typeof SharedDirectorySchema>

export const AcceptSharedDirectoryResultSchema = Type.Object(
  {
    SharedDirectory: Type.Optional(
      Type.Intersect([
        SharedDirectorySchema,
        Type.Any({ description: 'The shared directory in the directory consumer account.' }),
      ]),
    ),
  },
  { ref: 'AcceptSharedDirectoryResult' },
)

export type AcceptSharedDirectoryResult = Static<typeof AcceptSharedDirectoryResultSchema>

export const AcceptSharedDirectoryRequestSchema = Type.Object(
  {
    SharedDirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account. ',
      }),
    ]),
  },
  { ref: 'AcceptSharedDirectoryRequest' },
)

export type AcceptSharedDirectoryRequest = Static<typeof AcceptSharedDirectoryRequestSchema>

export const InvalidParameterExceptionSchema = Type.Any({ ref: 'InvalidParameterException' })

export type InvalidParameterException = Static<typeof InvalidParameterExceptionSchema>

export const EntityDoesNotExistExceptionSchema = Type.Any({ ref: 'EntityDoesNotExistException' })

export type EntityDoesNotExistException = Static<typeof EntityDoesNotExistExceptionSchema>

export const DirectoryAlreadySharedExceptionSchema = Type.Any({
  ref: 'DirectoryAlreadySharedException',
})

export type DirectoryAlreadySharedException = Static<typeof DirectoryAlreadySharedExceptionSchema>

export const ClientExceptionSchema = Type.Any({ ref: 'ClientException' })

export type ClientException = Static<typeof ClientExceptionSchema>

export const ServiceExceptionSchema = Type.Any({ ref: 'ServiceException' })

export type ServiceException = Static<typeof ServiceExceptionSchema>

export const AddIpRoutesResultSchema = Type.Object({}, { ref: 'AddIpRoutesResult' })

export type AddIpRoutesResult = Static<typeof AddIpRoutesResultSchema>

export const CidrIpSchema = Type.String({
  ref: 'CidrIp',
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/([1-9]|[1-2][0-9]|3[0-2]))$',
})

export type CidrIp = Static<typeof CidrIpSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '^([a-zA-Z0-9_])[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]*$',
  minLength: 0,
  maxLength: 128,
})

export type Description = Static<typeof DescriptionSchema>

export const IpRouteSchema = Type.Object(
  {
    CidrIp: Type.Optional(
      Type.Intersect([
        CidrIpSchema,
        Type.Any({
          description:
            'IP address block using CIDR format, for example 10.0.0.0/24. This is often the address block of the DNS server used for your self-managed domain. For a single IP address use a CIDR address block with /32. For example 10.0.0.0/32.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Description of the address block.' }),
      ]),
    ),
  },
  {
    ref: 'IpRoute',
    description:
      'IP address block. This is often the address block of the DNS server used for your self-managed domain. ',
  },
)

export type IpRoute = Static<typeof IpRouteSchema>

export const IpRoutesSchema = Type.Array(IpRouteSchema, { ref: 'IpRoutes' })

export type IpRoutes = Static<typeof IpRoutesSchema>

export const UpdateSecurityGroupForDirectoryControllersSchema = Type.Boolean({
  ref: 'UpdateSecurityGroupForDirectoryControllers',
})

export type UpdateSecurityGroupForDirectoryControllers = Static<
  typeof UpdateSecurityGroupForDirectoryControllersSchema
>

export const AddIpRoutesRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'Identifier (ID) of the directory to which to add the address block.',
      }),
    ]),
    IpRoutes: Type.Intersect([
      IpRoutesSchema,
      Type.Any({
        description:
          'IP address blocks, using CIDR format, of the traffic to route. This is often the IP address block of the DNS server used for your self-managed domain.',
      }),
    ]),
    UpdateSecurityGroupForDirectoryControllers: Type.Optional(
      Type.Intersect([
        UpdateSecurityGroupForDirectoryControllersSchema,
        Type.Any({
          description:
            '<p>If set to true, updates the inbound and outbound rules of the security group that has the description: "Amazon Web Services created security group for <i>directory ID</i> directory controllers." Following are the new rules: </p> <p>Inbound:</p> <ul> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 88, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 123, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 138, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 389, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 464, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 445, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 88, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 135, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 445, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 464, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 636, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 1024-65535, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 3268-33269, Source: 0.0.0.0/0</p> </li> <li> <p>Type: DNS (UDP), Protocol: UDP, Range: 53, Source: 0.0.0.0/0</p> </li> <li> <p>Type: DNS (TCP), Protocol: TCP, Range: 53, Source: 0.0.0.0/0</p> </li> <li> <p>Type: LDAP, Protocol: TCP, Range: 389, Source: 0.0.0.0/0</p> </li> <li> <p>Type: All ICMP, Protocol: All, Range: N/A, Source: 0.0.0.0/0</p> </li> </ul> <p/> <p>Outbound:</p> <ul> <li> <p>Type: All traffic, Protocol: All, Range: All, Destination: 0.0.0.0/0</p> </li> </ul> <p>These security rules impact an internal network interface that is not exposed publicly.</p>',
        }),
      ]),
    ),
  },
  { ref: 'AddIpRoutesRequest' },
)

export type AddIpRoutesRequest = Static<typeof AddIpRoutesRequestSchema>

export const EntityAlreadyExistsExceptionSchema = Type.Any({ ref: 'EntityAlreadyExistsException' })

export type EntityAlreadyExistsException = Static<typeof EntityAlreadyExistsExceptionSchema>

export const DirectoryUnavailableExceptionSchema = Type.Any({
  ref: 'DirectoryUnavailableException',
})

export type DirectoryUnavailableException = Static<typeof DirectoryUnavailableExceptionSchema>

export const IpRouteLimitExceededExceptionSchema = Type.Any({
  ref: 'IpRouteLimitExceededException',
})

export type IpRouteLimitExceededException = Static<typeof IpRouteLimitExceededExceptionSchema>

export const AddRegionResultSchema = Type.Object({}, { ref: 'AddRegionResult' })

export type AddRegionResult = Static<typeof AddRegionResultSchema>

export const RegionNameSchema = Type.String({ ref: 'RegionName', minLength: 8, maxLength: 32 })

export type RegionName = Static<typeof RegionNameSchema>

export const VpcIdSchema = Type.String({
  ref: 'VpcId',
  pattern: '^(vpc-[0-9a-f]{8}|vpc-[0-9a-f]{17})$',
})

export type VpcId = Static<typeof VpcIdSchema>

export const SubnetIdSchema = Type.String({
  ref: 'SubnetId',
  pattern: '^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$',
})

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdsSchema = Type.Array(SubnetIdSchema, { ref: 'SubnetIds' })

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const DirectoryVpcSettingsSchema = Type.Object(
  {
    VpcId: Type.Intersect([
      VpcIdSchema,
      Type.Any({ description: 'The identifier of the VPC in which to create the directory.' }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdsSchema,
      Type.Any({
        description:
          'The identifiers of the subnets for the directory servers. The two subnets must be in different Availability Zones. Directory Service creates a directory server and a DNS server in each of these subnets.',
      }),
    ]),
  },
  {
    ref: 'DirectoryVpcSettings',
    description:
      'Contains VPC information for the <a>CreateDirectory</a> or <a>CreateMicrosoftAD</a> operation.',
  },
)

export type DirectoryVpcSettings = Static<typeof DirectoryVpcSettingsSchema>

export const AddRegionRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The identifier of the directory to which you want to add Region replication.',
      }),
    ]),
    RegionName: Type.Intersect([
      RegionNameSchema,
      Type.Any({
        description:
          'The name of the Region where you want to add domain controllers for replication. For example, <code>us-east-1</code>.',
      }),
    ]),
    VPCSettings: DirectoryVpcSettingsSchema,
  },
  { ref: 'AddRegionRequest' },
)

export type AddRegionRequest = Static<typeof AddRegionRequestSchema>

export const DirectoryAlreadyInRegionExceptionSchema = Type.Any({
  ref: 'DirectoryAlreadyInRegionException',
})

export type DirectoryAlreadyInRegionException = Static<
  typeof DirectoryAlreadyInRegionExceptionSchema
>

export const UnsupportedOperationExceptionSchema = Type.Any({
  ref: 'UnsupportedOperationException',
})

export type UnsupportedOperationException = Static<typeof UnsupportedOperationExceptionSchema>

export const DirectoryDoesNotExistExceptionSchema = Type.Any({
  ref: 'DirectoryDoesNotExistException',
})

export type DirectoryDoesNotExistException = Static<typeof DirectoryDoesNotExistExceptionSchema>

export const RegionLimitExceededExceptionSchema = Type.Any({ ref: 'RegionLimitExceededException' })

export type RegionLimitExceededException = Static<typeof RegionLimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const AddTagsToResourceResultSchema = Type.Object({}, { ref: 'AddTagsToResourceResult' })

export type AddTagsToResourceResult = Static<typeof AddTagsToResourceResultSchema>

export const ResourceIdSchema = Type.String({ ref: 'ResourceId', pattern: '^[d]-[0-9a-f]{10}$' })

export type ResourceId = Static<typeof ResourceIdSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          "Required name of the tag. The string value can be Unicode characters and cannot be prefixed with \"aws:\". The string can contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          "The optional value of the tag. The string value can be Unicode characters. The string can contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
      }),
    ]),
  },
  { ref: 'Tag', description: 'Metadata assigned to a directory consisting of a key-value pair.' },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const AddTagsToResourceRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'Identifier (ID) for the directory to which to add the tag.' }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({ description: 'The tags to be assigned to the directory.' }),
    ]),
  },
  { ref: 'AddTagsToResourceRequest' },
)

export type AddTagsToResourceRequest = Static<typeof AddTagsToResourceRequestSchema>

export const TagLimitExceededExceptionSchema = Type.Any({ ref: 'TagLimitExceededException' })

export type TagLimitExceededException = Static<typeof TagLimitExceededExceptionSchema>

export const CancelSchemaExtensionResultSchema = Type.Object(
  {},
  { ref: 'CancelSchemaExtensionResult' },
)

export type CancelSchemaExtensionResult = Static<typeof CancelSchemaExtensionResultSchema>

export const SchemaExtensionIdSchema = Type.String({
  ref: 'SchemaExtensionId',
  pattern: '^e-[0-9a-f]{10}$',
})

export type SchemaExtensionId = Static<typeof SchemaExtensionIdSchema>

export const CancelSchemaExtensionRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The identifier of the directory whose schema extension will be canceled.',
      }),
    ]),
    SchemaExtensionId: Type.Intersect([
      SchemaExtensionIdSchema,
      Type.Any({ description: 'The identifier of the schema extension that will be canceled.' }),
    ]),
  },
  { ref: 'CancelSchemaExtensionRequest' },
)

export type CancelSchemaExtensionRequest = Static<typeof CancelSchemaExtensionRequestSchema>

export const ConnectDirectoryResultSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({ description: 'The identifier of the new directory.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectDirectoryResult',
    description: 'Contains the results of the <a>ConnectDirectory</a> operation.',
  },
)

export type ConnectDirectoryResult = Static<typeof ConnectDirectoryResultSchema>

export const DirectoryNameSchema = Type.String({
  ref: 'DirectoryName',
  pattern: '^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+$',
})

export type DirectoryName = Static<typeof DirectoryNameSchema>

export const DirectoryShortNameSchema = Type.String({
  ref: 'DirectoryShortName',
  pattern: '^[^\\\\/:*?"<>|.]+[^\\\\/:*?"<>|]*$',
})

export type DirectoryShortName = Static<typeof DirectoryShortNameSchema>

export const ConnectPasswordSchema = Type.String({
  ref: 'ConnectPassword',
  minLength: 1,
  maxLength: 128,
})

export type ConnectPassword = Static<typeof ConnectPasswordSchema>

export const DirectorySizeSchema = Type.Union([Type.Literal('Small'), Type.Literal('Large')], {
  ref: 'DirectorySize',
})

export type DirectorySize = Static<typeof DirectorySizeSchema>

export const IpAddrSchema = Type.String({
  ref: 'IpAddr',
  pattern:
    '^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$',
})

export type IpAddr = Static<typeof IpAddrSchema>

export const DnsIpAddrsSchema = Type.Array(IpAddrSchema, { ref: 'DnsIpAddrs' })

export type DnsIpAddrs = Static<typeof DnsIpAddrsSchema>

export const UserNameSchema = Type.String({
  ref: 'UserName',
  pattern: '[a-zA-Z0-9._-]+',
  minLength: 1,
})

export type UserName = Static<typeof UserNameSchema>

export const DirectoryConnectSettingsSchema = Type.Object(
  {
    VpcId: Type.Intersect([
      VpcIdSchema,
      Type.Any({ description: 'The identifier of the VPC in which the AD Connector is created.' }),
    ]),
    SubnetIds: Type.Intersect([
      SubnetIdsSchema,
      Type.Any({
        description:
          'A list of subnet identifiers in the VPC in which the AD Connector is created.',
      }),
    ]),
    CustomerDnsIps: Type.Intersect([
      DnsIpAddrsSchema,
      Type.Any({
        description:
          'A list of one or more IP addresses of DNS servers or domain controllers in your self-managed directory.',
      }),
    ]),
    CustomerUserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description:
          '<p>The user name of an account in your self-managed directory that is used to connect to the directory. This account must have the following permissions:</p> <ul> <li> <p>Read users and groups</p> </li> <li> <p>Create computer objects</p> </li> <li> <p>Join computers to the domain</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'DirectoryConnectSettings',
    description:
      'Contains information for the <a>ConnectDirectory</a> operation when an AD Connector directory is being created.',
  },
)

export type DirectoryConnectSettings = Static<typeof DirectoryConnectSettingsSchema>

export const ConnectDirectoryRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DirectoryNameSchema,
      Type.Any({
        description:
          'The fully qualified name of your self-managed directory, such as <code>corp.example.com</code>.',
      }),
    ]),
    ShortName: Type.Optional(
      Type.Intersect([
        DirectoryShortNameSchema,
        Type.Any({
          description:
            'The NetBIOS name of your self-managed directory, such as <code>CORP</code>.',
        }),
      ]),
    ),
    Password: Type.Intersect([
      ConnectPasswordSchema,
      Type.Any({ description: 'The password for your self-managed user account.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the directory.' }),
      ]),
    ),
    Size: Type.Intersect([
      DirectorySizeSchema,
      Type.Any({ description: 'The size of the directory.' }),
    ]),
    ConnectSettings: Type.Intersect([
      DirectoryConnectSettingsSchema,
      Type.Any({
        description:
          'A <a>DirectoryConnectSettings</a> object that contains additional information for the operation.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags to be assigned to AD Connector.' }),
      ]),
    ),
  },
  {
    ref: 'ConnectDirectoryRequest',
    description: 'Contains the inputs for the <a>ConnectDirectory</a> operation.',
  },
)

export type ConnectDirectoryRequest = Static<typeof ConnectDirectoryRequestSchema>

export const DirectoryLimitExceededExceptionSchema = Type.Any({
  ref: 'DirectoryLimitExceededException',
})

export type DirectoryLimitExceededException = Static<typeof DirectoryLimitExceededExceptionSchema>

export const AliasNameSchema = Type.String({
  ref: 'AliasName',
  pattern: '^(?!D-|d-)([\\da-zA-Z]+)([-]*[\\da-zA-Z])*',
  minLength: 1,
  maxLength: 62,
})

export type AliasName = Static<typeof AliasNameSchema>

export const CreateAliasResultSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({ description: 'The identifier of the directory.' }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([AliasNameSchema, Type.Any({ description: 'The alias for the directory.' })]),
    ),
  },
  {
    ref: 'CreateAliasResult',
    description: 'Contains the results of the <a>CreateAlias</a> operation.',
  },
)

export type CreateAliasResult = Static<typeof CreateAliasResultSchema>

export const CreateAliasRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory for which to create the alias.' }),
    ]),
    Alias: Type.Intersect([
      AliasNameSchema,
      Type.Any({
        description:
          '<p>The requested alias.</p> <p>The alias must be unique amongst all aliases in Amazon Web Services. This operation throws an <code>EntityAlreadyExistsException</code> error if the alias already exists.</p>',
      }),
    ]),
  },
  {
    ref: 'CreateAliasRequest',
    description: 'Contains the inputs for the <a>CreateAlias</a> operation.',
  },
)

export type CreateAliasRequest = Static<typeof CreateAliasRequestSchema>

export const SIDSchema = Type.String({
  ref: 'SID',
  pattern: '[&\\w+-.@]+',
  minLength: 1,
  maxLength: 256,
})

export type SID = Static<typeof SIDSchema>

export const ComputerNameSchema = Type.String({ ref: 'ComputerName', minLength: 1, maxLength: 15 })

export type ComputerName = Static<typeof ComputerNameSchema>

export const AttributeNameSchema = Type.String({ ref: 'AttributeName', minLength: 1 })

export type AttributeName = Static<typeof AttributeNameSchema>

export const AttributeValueSchema = Type.String({ ref: 'AttributeValue' })

export type AttributeValue = Static<typeof AttributeValueSchema>

export const AttributeSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        AttributeNameSchema,
        Type.Any({ description: 'The name of the attribute.' }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        AttributeValueSchema,
        Type.Any({ description: 'The value of the attribute.' }),
      ]),
    ),
  },
  { ref: 'Attribute', description: 'Represents a named directory attribute.' },
)

export type Attribute = Static<typeof AttributeSchema>

export const AttributesSchema = Type.Array(AttributeSchema, { ref: 'Attributes' })

export type Attributes = Static<typeof AttributesSchema>

export const ComputerSchema = Type.Object(
  {
    ComputerId: Type.Optional(
      Type.Intersect([SIDSchema, Type.Any({ description: 'The identifier of the computer.' })]),
    ),
    ComputerName: Type.Optional(
      Type.Intersect([ComputerNameSchema, Type.Any({ description: 'The computer name.' })]),
    ),
    ComputerAttributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            'An array of <a>Attribute</a> objects containing the LDAP attributes that belong to the computer account.',
        }),
      ]),
    ),
  },
  { ref: 'Computer', description: 'Contains information about a computer account in a directory.' },
)

export type Computer = Static<typeof ComputerSchema>

export const CreateComputerResultSchema = Type.Object(
  {
    Computer: Type.Optional(
      Type.Intersect([
        ComputerSchema,
        Type.Any({ description: 'A <a>Computer</a> object that represents the computer account.' }),
      ]),
    ),
  },
  {
    ref: 'CreateComputerResult',
    description: 'Contains the results for the <a>CreateComputer</a> operation.',
  },
)

export type CreateComputerResult = Static<typeof CreateComputerResultSchema>

export const ComputerPasswordSchema = Type.String({
  ref: 'ComputerPassword',
  pattern: '[\\u0020-\\u00FF]+',
  minLength: 8,
  maxLength: 64,
})

export type ComputerPassword = Static<typeof ComputerPasswordSchema>

export const OrganizationalUnitDNSchema = Type.String({
  ref: 'OrganizationalUnitDN',
  minLength: 1,
  maxLength: 2000,
})

export type OrganizationalUnitDN = Static<typeof OrganizationalUnitDNSchema>

export const CreateComputerRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The identifier of the directory in which to create the computer account.',
      }),
    ]),
    ComputerName: Type.Intersect([
      ComputerNameSchema,
      Type.Any({ description: 'The name of the computer account.' }),
    ]),
    Password: Type.Intersect([
      ComputerPasswordSchema,
      Type.Any({
        description:
          'A one-time password that is used to join the computer to the directory. You should generate a random, strong password to use for this parameter.',
      }),
    ]),
    OrganizationalUnitDistinguishedName: Type.Optional(
      Type.Intersect([
        OrganizationalUnitDNSchema,
        Type.Any({
          description:
            'The fully-qualified distinguished name of the organizational unit to place the computer account in.',
        }),
      ]),
    ),
    ComputerAttributes: Type.Optional(
      Type.Intersect([
        AttributesSchema,
        Type.Any({
          description:
            'An array of <a>Attribute</a> objects that contain any LDAP attributes to apply to the computer account.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateComputerRequest',
    description: 'Contains the inputs for the <a>CreateComputer</a> operation.',
  },
)

export type CreateComputerRequest = Static<typeof CreateComputerRequestSchema>

export const AuthenticationFailedExceptionSchema = Type.Any({
  ref: 'AuthenticationFailedException',
})

export type AuthenticationFailedException = Static<typeof AuthenticationFailedExceptionSchema>

export const CreateConditionalForwarderResultSchema = Type.Object(
  {},
  {
    ref: 'CreateConditionalForwarderResult',
    description: 'The result of a CreateConditinalForwarder request.',
  },
)

export type CreateConditionalForwarderResult = Static<typeof CreateConditionalForwarderResultSchema>

export const RemoteDomainNameSchema = Type.String({
  ref: 'RemoteDomainName',
  pattern: '^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+[.]?$',
})

export type RemoteDomainName = Static<typeof RemoteDomainNameSchema>

export const CreateConditionalForwarderRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The directory ID of the Amazon Web Services directory for which you are creating the conditional forwarder.',
      }),
    ]),
    RemoteDomainName: Type.Intersect([
      RemoteDomainNameSchema,
      Type.Any({
        description:
          'The fully qualified domain name (FQDN) of the remote domain with which you will set up a trust relationship.',
      }),
    ]),
    DnsIpAddrs: Type.Intersect([
      DnsIpAddrsSchema,
      Type.Any({
        description: 'The IP addresses of the remote DNS server associated with RemoteDomainName.',
      }),
    ]),
  },
  {
    ref: 'CreateConditionalForwarderRequest',
    description:
      'Initiates the creation of a conditional forwarder for your Directory Service for Microsoft Active Directory. Conditional forwarders are required in order to set up a trust relationship with another domain.',
  },
)

export type CreateConditionalForwarderRequest = Static<
  typeof CreateConditionalForwarderRequestSchema
>

export const CreateDirectoryResultSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({ description: 'The identifier of the directory that was created.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDirectoryResult',
    description: 'Contains the results of the <a>CreateDirectory</a> operation.',
  },
)

export type CreateDirectoryResult = Static<typeof CreateDirectoryResultSchema>

export const PasswordSchema = Type.String({
  ref: 'Password',
  pattern:
    '(?=^.{8,64}$)((?=.*\\d)(?=.*[A-Z])(?=.*[a-z])|(?=.*\\d)(?=.*[^A-Za-z0-9\\s])(?=.*[a-z])|(?=.*[^A-Za-z0-9\\s])(?=.*[A-Z])(?=.*[a-z])|(?=.*\\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9\\s]))^.*',
})

export type Password = Static<typeof PasswordSchema>

export const CreateDirectoryRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DirectoryNameSchema,
      Type.Any({
        description:
          'The fully qualified name for the directory, such as <code>corp.example.com</code>.',
      }),
    ]),
    ShortName: Type.Optional(
      Type.Intersect([
        DirectoryShortNameSchema,
        Type.Any({ description: 'The NetBIOS name of the directory, such as <code>CORP</code>.' }),
      ]),
    ),
    Password: Type.Intersect([
      PasswordSchema,
      Type.Any({
        description:
          '<p>The password for the directory administrator. The directory creation process creates a directory administrator account with the user name <code>Administrator</code> and this password.</p> <p>If you need to change the password for the administrator account, you can use the <a>ResetUserPassword</a> API call.</p> <p>The regex pattern for this string is made up of the following conditions:</p> <ul> <li> <p>Length (?=^.{8,64}$) – Must be between 8 and 64 characters</p> </li> </ul> <p>AND any 3 of the following password complexity rules required by Active Directory:</p> <ul> <li> <p>Numbers and upper case and lowercase (?=.*\\d)(?=.*[A-Z])(?=.*[a-z])</p> </li> <li> <p>Numbers and special characters and lower case (?=.*\\d)(?=.*[^A-Za-z0-9\\s])(?=.*[a-z])</p> </li> <li> <p>Special characters and upper case and lower case (?=.*[^A-Za-z0-9\\s])(?=.*[A-Z])(?=.*[a-z])</p> </li> <li> <p>Numbers and upper case and special characters (?=.*\\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9\\s])</p> </li> </ul> <p>For additional information about how Active Directory passwords are enforced, see <a href="https://docs.microsoft.com/en-us/windows/security/threat-protection/security-policy-settings/password-must-meet-complexity-requirements">Password must meet complexity requirements</a> on the Microsoft website.</p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description for the directory.' }),
      ]),
    ),
    Size: Type.Intersect([
      DirectorySizeSchema,
      Type.Any({ description: 'The size of the directory.' }),
    ]),
    VpcSettings: Type.Optional(
      Type.Intersect([
        DirectoryVpcSettingsSchema,
        Type.Any({
          description:
            'A <a>DirectoryVpcSettings</a> object that contains additional information for the operation.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags to be assigned to the Simple AD directory.' }),
      ]),
    ),
  },
  {
    ref: 'CreateDirectoryRequest',
    description: 'Contains the inputs for the <a>CreateDirectory</a> operation. ',
  },
)

export type CreateDirectoryRequest = Static<typeof CreateDirectoryRequestSchema>

export const CreateLogSubscriptionResultSchema = Type.Object(
  {},
  { ref: 'CreateLogSubscriptionResult' },
)

export type CreateLogSubscriptionResult = Static<typeof CreateLogSubscriptionResultSchema>

export const LogGroupNameSchema = Type.String({
  ref: 'LogGroupName',
  pattern: '[-._/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export type LogGroupName = Static<typeof LogGroupNameSchema>

export const CreateLogSubscriptionRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'Identifier of the directory to which you want to subscribe and receive real-time logs to your specified CloudWatch log group.',
      }),
    ]),
    LogGroupName: Type.Intersect([
      LogGroupNameSchema,
      Type.Any({
        description:
          'The name of the CloudWatch log group where the real-time domain controller logs are forwarded.',
      }),
    ]),
  },
  { ref: 'CreateLogSubscriptionRequest' },
)

export type CreateLogSubscriptionRequest = Static<typeof CreateLogSubscriptionRequestSchema>

export const InsufficientPermissionsExceptionSchema = Type.Any({
  ref: 'InsufficientPermissionsException',
})

export type InsufficientPermissionsException = Static<typeof InsufficientPermissionsExceptionSchema>

export const CreateMicrosoftADResultSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({ description: 'The identifier of the directory that was created.' }),
      ]),
    ),
  },
  { ref: 'CreateMicrosoftADResult', description: 'Result of a CreateMicrosoftAD request.' },
)

export type CreateMicrosoftADResult = Static<typeof CreateMicrosoftADResultSchema>

export const DirectoryEditionSchema = Type.Union(
  [Type.Literal('Enterprise'), Type.Literal('Standard')],
  { ref: 'DirectoryEdition' },
)

export type DirectoryEdition = Static<typeof DirectoryEditionSchema>

export const CreateMicrosoftADRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DirectoryNameSchema,
      Type.Any({
        description:
          'The fully qualified domain name for the Managed Microsoft AD directory, such as <code>corp.example.com</code>. This name will resolve inside your VPC only. It does not need to be publicly resolvable.',
      }),
    ]),
    ShortName: Type.Optional(
      Type.Intersect([
        DirectoryShortNameSchema,
        Type.Any({
          description:
            "The NetBIOS name for your domain, such as <code>CORP</code>. If you don't specify a NetBIOS name, it will default to the first part of your directory DNS. For example, <code>CORP</code> for the directory DNS <code>corp.example.com</code>. ",
        }),
      ]),
    ),
    Password: Type.Intersect([
      PasswordSchema,
      Type.Any({
        description:
          '<p>The password for the default administrative user named <code>Admin</code>.</p> <p>If you need to change the password for the administrator account, you can use the <a>ResetUserPassword</a> API call.</p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'A description for the directory. This label will appear on the Amazon Web Services console <code>Directory Details</code> page after the directory is created.',
        }),
      ]),
    ),
    VpcSettings: Type.Intersect([
      DirectoryVpcSettingsSchema,
      Type.Any({
        description:
          'Contains VPC information for the <a>CreateDirectory</a> or <a>CreateMicrosoftAD</a> operation.',
      }),
    ]),
    Edition: Type.Optional(
      Type.Intersect([
        DirectoryEditionSchema,
        Type.Any({
          description:
            'Managed Microsoft AD is available in two editions: <code>Standard</code> and <code>Enterprise</code>. <code>Enterprise</code> is the default.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'The tags to be assigned to the Managed Microsoft AD directory.' }),
      ]),
    ),
  },
  { ref: 'CreateMicrosoftADRequest', description: 'Creates an Managed Microsoft AD directory.' },
)

export type CreateMicrosoftADRequest = Static<typeof CreateMicrosoftADRequestSchema>

export const SnapshotIdSchema = Type.String({ ref: 'SnapshotId', pattern: '^s-[0-9a-f]{10}$' })

export type SnapshotId = Static<typeof SnapshotIdSchema>

export const CreateSnapshotResultSchema = Type.Object(
  {
    SnapshotId: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({ description: 'The identifier of the snapshot that was created.' }),
      ]),
    ),
  },
  {
    ref: 'CreateSnapshotResult',
    description: 'Contains the results of the <a>CreateSnapshot</a> operation.',
  },
)

export type CreateSnapshotResult = Static<typeof CreateSnapshotResultSchema>

export const SnapshotNameSchema = Type.String({
  ref: 'SnapshotName',
  pattern: '^([a-zA-Z0-9_])[\\\\a-zA-Z0-9_@#%*+=:?./!\\s-]*$',
  minLength: 0,
  maxLength: 128,
})

export type SnapshotName = Static<typeof SnapshotNameSchema>

export const CreateSnapshotRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory of which to take a snapshot.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        SnapshotNameSchema,
        Type.Any({ description: 'The descriptive name to apply to the snapshot.' }),
      ]),
    ),
  },
  {
    ref: 'CreateSnapshotRequest',
    description: 'Contains the inputs for the <a>CreateSnapshot</a> operation.',
  },
)

export type CreateSnapshotRequest = Static<typeof CreateSnapshotRequestSchema>

export const SnapshotLimitExceededExceptionSchema = Type.Any({
  ref: 'SnapshotLimitExceededException',
})

export type SnapshotLimitExceededException = Static<typeof SnapshotLimitExceededExceptionSchema>

export const TrustIdSchema = Type.String({ ref: 'TrustId', pattern: '^t-[0-9a-f]{10}$' })

export type TrustId = Static<typeof TrustIdSchema>

export const CreateTrustResultSchema = Type.Object(
  {
    TrustId: Type.Optional(
      Type.Intersect([
        TrustIdSchema,
        Type.Any({
          description: 'A unique identifier for the trust relationship that was created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTrustResult', description: 'The result of a CreateTrust request.' },
)

export type CreateTrustResult = Static<typeof CreateTrustResultSchema>

export const TrustPasswordSchema = Type.String({
  ref: 'TrustPassword',
  pattern: '^(\\p{LD}|\\p{Punct}| )+$',
  minLength: 1,
  maxLength: 128,
})

export type TrustPassword = Static<typeof TrustPasswordSchema>

export const TrustDirectionSchema = Type.Union(
  [Type.Literal('One-Way: Outgoing'), Type.Literal('One-Way: Incoming'), Type.Literal('Two-Way')],
  { ref: 'TrustDirection' },
)

export type TrustDirection = Static<typeof TrustDirectionSchema>

export const TrustTypeSchema = Type.Union([Type.Literal('Forest'), Type.Literal('External')], {
  ref: 'TrustType',
})

export type TrustType = Static<typeof TrustTypeSchema>

export const SelectiveAuthSchema = Type.Union([Type.Literal('Enabled'), Type.Literal('Disabled')], {
  ref: 'SelectiveAuth',
})

export type SelectiveAuth = Static<typeof SelectiveAuthSchema>

export const CreateTrustRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The Directory ID of the Managed Microsoft AD directory for which to establish the trust relationship.',
      }),
    ]),
    RemoteDomainName: Type.Intersect([
      RemoteDomainNameSchema,
      Type.Any({
        description:
          'The Fully Qualified Domain Name (FQDN) of the external domain for which to create the trust relationship.',
      }),
    ]),
    TrustPassword: Type.Intersect([
      TrustPasswordSchema,
      Type.Any({
        description:
          'The trust password. The must be the same password that was used when creating the trust relationship on the external domain.',
      }),
    ]),
    TrustDirection: Type.Intersect([
      TrustDirectionSchema,
      Type.Any({ description: 'The direction of the trust relationship.' }),
    ]),
    TrustType: Type.Optional(
      Type.Intersect([
        TrustTypeSchema,
        Type.Any({
          description: 'The trust relationship type. <code>Forest</code> is the default.',
        }),
      ]),
    ),
    ConditionalForwarderIpAddrs: Type.Optional(
      Type.Intersect([
        DnsIpAddrsSchema,
        Type.Any({
          description:
            'The IP addresses of the remote DNS server associated with RemoteDomainName.',
        }),
      ]),
    ),
    SelectiveAuth: Type.Optional(
      Type.Intersect([
        SelectiveAuthSchema,
        Type.Any({
          description: 'Optional parameter to enable selective authentication for the trust.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateTrustRequest',
    description:
      '<p>Directory Service for Microsoft Active Directory allows you to configure trust relationships. For example, you can establish a trust between your Managed Microsoft AD directory, and your existing self-managed Microsoft Active Directory. This would allow you to provide users and groups access to resources in either domain, with a single set of credentials.</p> <p>This action initiates the creation of the Amazon Web Services side of a trust relationship between an Managed Microsoft AD directory and an external domain.</p>',
  },
)

export type CreateTrustRequest = Static<typeof CreateTrustRequestSchema>

export const DeleteConditionalForwarderResultSchema = Type.Object(
  {},
  {
    ref: 'DeleteConditionalForwarderResult',
    description: 'The result of a DeleteConditionalForwarder request.',
  },
)

export type DeleteConditionalForwarderResult = Static<typeof DeleteConditionalForwarderResultSchema>

export const DeleteConditionalForwarderRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The directory ID for which you are deleting the conditional forwarder.',
      }),
    ]),
    RemoteDomainName: Type.Intersect([
      RemoteDomainNameSchema,
      Type.Any({
        description:
          'The fully qualified domain name (FQDN) of the remote domain with which you are deleting the conditional forwarder.',
      }),
    ]),
  },
  { ref: 'DeleteConditionalForwarderRequest', description: 'Deletes a conditional forwarder.' },
)

export type DeleteConditionalForwarderRequest = Static<
  typeof DeleteConditionalForwarderRequestSchema
>

export const DeleteDirectoryResultSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([DirectoryIdSchema, Type.Any({ description: 'The directory identifier.' })]),
    ),
  },
  {
    ref: 'DeleteDirectoryResult',
    description: 'Contains the results of the <a>DeleteDirectory</a> operation.',
  },
)

export type DeleteDirectoryResult = Static<typeof DeleteDirectoryResultSchema>

export const DeleteDirectoryRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory to delete.' }),
    ]),
  },
  {
    ref: 'DeleteDirectoryRequest',
    description: 'Contains the inputs for the <a>DeleteDirectory</a> operation.',
  },
)

export type DeleteDirectoryRequest = Static<typeof DeleteDirectoryRequestSchema>

export const DeleteLogSubscriptionResultSchema = Type.Object(
  {},
  { ref: 'DeleteLogSubscriptionResult' },
)

export type DeleteLogSubscriptionResult = Static<typeof DeleteLogSubscriptionResultSchema>

export const DeleteLogSubscriptionRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'Identifier of the directory whose log subscription you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteLogSubscriptionRequest' },
)

export type DeleteLogSubscriptionRequest = Static<typeof DeleteLogSubscriptionRequestSchema>

export const DeleteSnapshotResultSchema = Type.Object(
  {
    SnapshotId: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({ description: 'The identifier of the directory snapshot that was deleted.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteSnapshotResult',
    description: 'Contains the results of the <a>DeleteSnapshot</a> operation.',
  },
)

export type DeleteSnapshotResult = Static<typeof DeleteSnapshotResultSchema>

export const DeleteSnapshotRequestSchema = Type.Object(
  {
    SnapshotId: Type.Intersect([
      SnapshotIdSchema,
      Type.Any({ description: 'The identifier of the directory snapshot to be deleted.' }),
    ]),
  },
  {
    ref: 'DeleteSnapshotRequest',
    description: 'Contains the inputs for the <a>DeleteSnapshot</a> operation.',
  },
)

export type DeleteSnapshotRequest = Static<typeof DeleteSnapshotRequestSchema>

export const DeleteTrustResultSchema = Type.Object(
  {
    TrustId: Type.Optional(
      Type.Intersect([
        TrustIdSchema,
        Type.Any({ description: 'The Trust ID of the trust relationship that was deleted.' }),
      ]),
    ),
  },
  { ref: 'DeleteTrustResult', description: 'The result of a DeleteTrust request.' },
)

export type DeleteTrustResult = Static<typeof DeleteTrustResultSchema>

export const DeleteAssociatedConditionalForwarderSchema = Type.Boolean({
  ref: 'DeleteAssociatedConditionalForwarder',
})

export type DeleteAssociatedConditionalForwarder = Static<
  typeof DeleteAssociatedConditionalForwarderSchema
>

export const DeleteTrustRequestSchema = Type.Object(
  {
    TrustId: Type.Intersect([
      TrustIdSchema,
      Type.Any({ description: 'The Trust ID of the trust relationship to be deleted.' }),
    ]),
    DeleteAssociatedConditionalForwarder: Type.Optional(
      Type.Intersect([
        DeleteAssociatedConditionalForwarderSchema,
        Type.Any({
          description: 'Delete a conditional forwarder as part of a DeleteTrustRequest.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteTrustRequest',
    description:
      'Deletes the local side of an existing trust relationship between the Managed Microsoft AD directory and the external domain.',
  },
)

export type DeleteTrustRequest = Static<typeof DeleteTrustRequestSchema>

export const DeregisterCertificateResultSchema = Type.Object(
  {},
  { ref: 'DeregisterCertificateResult' },
)

export type DeregisterCertificateResult = Static<typeof DeregisterCertificateResultSchema>

export const CertificateIdSchema = Type.String({
  ref: 'CertificateId',
  pattern: '^c-[0-9a-f]{10}$',
})

export type CertificateId = Static<typeof CertificateIdSchema>

export const DeregisterCertificateRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    CertificateId: Type.Intersect([
      CertificateIdSchema,
      Type.Any({ description: 'The identifier of the certificate.' }),
    ]),
  },
  { ref: 'DeregisterCertificateRequest' },
)

export type DeregisterCertificateRequest = Static<typeof DeregisterCertificateRequestSchema>

export const CertificateDoesNotExistExceptionSchema = Type.Any({
  ref: 'CertificateDoesNotExistException',
})

export type CertificateDoesNotExistException = Static<typeof CertificateDoesNotExistExceptionSchema>

export const CertificateInUseExceptionSchema = Type.Any({ ref: 'CertificateInUseException' })

export type CertificateInUseException = Static<typeof CertificateInUseExceptionSchema>

export const DeregisterEventTopicResultSchema = Type.Object(
  {},
  {
    ref: 'DeregisterEventTopicResult',
    description: 'The result of a DeregisterEventTopic request.',
  },
)

export type DeregisterEventTopicResult = Static<typeof DeregisterEventTopicResultSchema>

export const TopicNameSchema = Type.String({
  ref: 'TopicName',
  pattern: '[a-zA-Z0-9_-]+',
  minLength: 1,
  maxLength: 256,
})

export type TopicName = Static<typeof TopicNameSchema>

export const DeregisterEventTopicRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The Directory ID to remove as a publisher. This directory will no longer send messages to the specified Amazon SNS topic.',
      }),
    ]),
    TopicName: Type.Intersect([
      TopicNameSchema,
      Type.Any({
        description:
          'The name of the Amazon SNS topic from which to remove the directory as a publisher.',
      }),
    ]),
  },
  {
    ref: 'DeregisterEventTopicRequest',
    description:
      'Removes the specified directory as a publisher to the specified Amazon SNS topic.',
  },
)

export type DeregisterEventTopicRequest = Static<typeof DeregisterEventTopicRequestSchema>

export const CertificateStateSchema = Type.Union(
  [
    Type.Literal('Registering'),
    Type.Literal('Registered'),
    Type.Literal('RegisterFailed'),
    Type.Literal('Deregistering'),
    Type.Literal('Deregistered'),
    Type.Literal('DeregisterFailed'),
  ],
  { ref: 'CertificateState' },
)

export type CertificateState = Static<typeof CertificateStateSchema>

export const CertificateStateReasonSchema = Type.String({ ref: 'CertificateStateReason' })

export type CertificateStateReason = Static<typeof CertificateStateReasonSchema>

export const CertificateCNSchema = Type.String({ ref: 'CertificateCN' })

export type CertificateCN = Static<typeof CertificateCNSchema>

export const CertificateRegisteredDateTimeSchema = Type.String({
  ref: 'CertificateRegisteredDateTime',
  format: 'date-time',
})

export type CertificateRegisteredDateTime = Static<typeof CertificateRegisteredDateTimeSchema>

export const CertificateExpiryDateTimeSchema = Type.String({
  ref: 'CertificateExpiryDateTime',
  format: 'date-time',
})

export type CertificateExpiryDateTime = Static<typeof CertificateExpiryDateTimeSchema>

export const CertificateTypeSchema = Type.Union(
  [Type.Literal('ClientCertAuth'), Type.Literal('ClientLDAPS')],
  { ref: 'CertificateType' },
)

export type CertificateType = Static<typeof CertificateTypeSchema>

export const OCSPUrlSchema = Type.String({
  ref: 'OCSPUrl',
  pattern: '^(https?|ftp|file|ldaps?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;()]*[-a-zA-Z0-9+&@#/%=~_|()]',
  minLength: 1,
  maxLength: 1024,
})

export type OCSPUrl = Static<typeof OCSPUrlSchema>

export const ClientCertAuthSettingsSchema = Type.Object(
  {
    OCSPUrl: Type.Optional(
      Type.Intersect([
        OCSPUrlSchema,
        Type.Any({
          description:
            'Specifies the URL of the default OCSP server used to check for revocation status. A secondary value to any OCSP address found in the AIA extension of the user certificate.',
        }),
      ]),
    ),
  },
  {
    ref: 'ClientCertAuthSettings',
    description:
      'Contains information about the client certificate authentication settings for the <code>RegisterCertificate</code> and <code>DescribeCertificate</code> operations. ',
  },
)

export type ClientCertAuthSettings = Static<typeof ClientCertAuthSettingsSchema>

export const CertificateSchema = Type.Object(
  {
    CertificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({ description: 'The identifier of the certificate.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CertificateStateSchema,
        Type.Any({ description: 'The state of the certificate.' }),
      ]),
    ),
    StateReason: Type.Optional(
      Type.Intersect([
        CertificateStateReasonSchema,
        Type.Any({ description: 'Describes a state change for the certificate.' }),
      ]),
    ),
    CommonName: Type.Optional(
      Type.Intersect([
        CertificateCNSchema,
        Type.Any({ description: 'The common name for the certificate.' }),
      ]),
    ),
    RegisteredDateTime: Type.Optional(
      Type.Intersect([
        CertificateRegisteredDateTimeSchema,
        Type.Any({ description: 'The date and time that the certificate was registered.' }),
      ]),
    ),
    ExpiryDateTime: Type.Optional(
      Type.Intersect([
        CertificateExpiryDateTimeSchema,
        Type.Any({ description: 'The date and time when the certificate will expire.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        CertificateTypeSchema,
        Type.Any({
          description:
            'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
        }),
      ]),
    ),
    ClientCertAuthSettings: Type.Optional(
      Type.Intersect([
        ClientCertAuthSettingsSchema,
        Type.Any({
          description:
            'A <code>ClientCertAuthSettings</code> object that contains client certificate authentication settings.',
        }),
      ]),
    ),
  },
  { ref: 'Certificate', description: 'Information about the certificate.' },
)

export type Certificate = Static<typeof CertificateSchema>

export const DescribeCertificateResultSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateSchema,
        Type.Any({
          description:
            'Information about the certificate, including registered date time, certificate state, the reason for the state, expiration date time, and certificate common name.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCertificateResult' },
)

export type DescribeCertificateResult = Static<typeof DescribeCertificateResultSchema>

export const DescribeCertificateRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    CertificateId: Type.Intersect([
      CertificateIdSchema,
      Type.Any({ description: 'The identifier of the certificate.' }),
    ]),
  },
  { ref: 'DescribeCertificateRequest' },
)

export type DescribeCertificateRequest = Static<typeof DescribeCertificateRequestSchema>

export const ClientAuthenticationTypeSchema = Type.Union(
  [Type.Literal('SmartCard'), Type.Literal('SmartCardOrPassword')],
  { ref: 'ClientAuthenticationType' },
)

export type ClientAuthenticationType = Static<typeof ClientAuthenticationTypeSchema>

export const ClientAuthenticationStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'ClientAuthenticationStatus' },
)

export type ClientAuthenticationStatus = Static<typeof ClientAuthenticationStatusSchema>

export const ClientAuthenticationSettingInfoSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        ClientAuthenticationTypeSchema,
        Type.Any({
          description:
            'The type of client authentication for the specified directory. If no type is specified, a list of all client authentication types that are supported for the directory is retrieved. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ClientAuthenticationStatusSchema,
        Type.Any({
          description:
            'Whether the client authentication type is enabled or disabled for the specified directory.',
        }),
      ]),
    ),
    LastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        LastUpdatedDateTimeSchema,
        Type.Any({
          description:
            'The date and time when the status of the client authentication type was last updated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ClientAuthenticationSettingInfo',
    description: 'Contains information about a client authentication method for a directory.',
  },
)

export type ClientAuthenticationSettingInfo = Static<typeof ClientAuthenticationSettingInfoSchema>

export const ClientAuthenticationSettingsInfoSchema = Type.Array(
  ClientAuthenticationSettingInfoSchema,
  { ref: 'ClientAuthenticationSettingsInfo' },
)

export type ClientAuthenticationSettingsInfo = Static<typeof ClientAuthenticationSettingsInfoSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken' })

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeClientAuthenticationSettingsResultSchema = Type.Object(
  {
    ClientAuthenticationSettingsInfo: Type.Optional(
      Type.Intersect([
        ClientAuthenticationSettingsInfoSchema,
        Type.Any({
          description:
            'Information about the type of client authentication for the specified directory. The following information is retrieved: The date and time when the status of the client authentication type was last updated, whether the client authentication type is enabled or disabled, and the type of client authentication.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next token used to retrieve the client authentication settings if the number of setting types exceeds page limit and there is another page.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClientAuthenticationSettingsResult' },
)

export type DescribeClientAuthenticationSettingsResult = Static<
  typeof DescribeClientAuthenticationSettingsResultSchema
>

export const PageLimitSchema = Type.Integer({ ref: 'PageLimit', minimum: 1, maximum: 50 })

export type PageLimit = Static<typeof PageLimitSchema>

export const DescribeClientAuthenticationSettingsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The identifier of the directory for which to retrieve information.',
      }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        ClientAuthenticationTypeSchema,
        Type.Any({
          description:
            'The type of client authentication for which to retrieve information. If no type is specified, a list of all client authentication types that are supported for the specified directory is retrieved.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <i>DescribeClientAuthenticationSettingsResult.NextToken</i> value from a previous call to <a>DescribeClientAuthenticationSettings</a>. Pass null if this is the first call.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PageLimitSchema,
        Type.Any({
          description:
            'The maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeClientAuthenticationSettingsRequest' },
)

export type DescribeClientAuthenticationSettingsRequest = Static<
  typeof DescribeClientAuthenticationSettingsRequestSchema
>

export const ReplicationScopeSchema = Type.Literal('Domain', { ref: 'ReplicationScope' })

export type ReplicationScope = Static<typeof ReplicationScopeSchema>

export const ConditionalForwarderSchema = Type.Object(
  {
    RemoteDomainName: Type.Optional(
      Type.Intersect([
        RemoteDomainNameSchema,
        Type.Any({
          description:
            'The fully qualified domain name (FQDN) of the remote domains pointed to by the conditional forwarder.',
        }),
      ]),
    ),
    DnsIpAddrs: Type.Optional(
      Type.Intersect([
        DnsIpAddrsSchema,
        Type.Any({
          description:
            'The IP addresses of the remote DNS server associated with RemoteDomainName. This is the IP address of the DNS server that your conditional forwarder points to.',
        }),
      ]),
    ),
    ReplicationScope: Type.Optional(
      Type.Intersect([
        ReplicationScopeSchema,
        Type.Any({
          description:
            'The replication scope of the conditional forwarder. The only allowed value is <code>Domain</code>, which will replicate the conditional forwarder to all of the domain controllers for your Amazon Web Services directory.',
        }),
      ]),
    ),
  },
  {
    ref: 'ConditionalForwarder',
    description:
      'Points to a remote domain with which you are setting up a trust relationship. Conditional forwarders are required in order to set up a trust relationship with another domain.',
  },
)

export type ConditionalForwarder = Static<typeof ConditionalForwarderSchema>

export const ConditionalForwardersSchema = Type.Array(ConditionalForwarderSchema, {
  ref: 'ConditionalForwarders',
})

export type ConditionalForwarders = Static<typeof ConditionalForwardersSchema>

export const DescribeConditionalForwardersResultSchema = Type.Object(
  {
    ConditionalForwarders: Type.Optional(
      Type.Intersect([
        ConditionalForwardersSchema,
        Type.Any({ description: 'The list of conditional forwarders that have been created.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeConditionalForwardersResult',
    description: 'The result of a DescribeConditionalForwarder request.',
  },
)

export type DescribeConditionalForwardersResult = Static<
  typeof DescribeConditionalForwardersResultSchema
>

export const RemoteDomainNamesSchema = Type.Array(RemoteDomainNameSchema, {
  ref: 'RemoteDomainNames',
})

export type RemoteDomainNames = Static<typeof RemoteDomainNamesSchema>

export const DescribeConditionalForwardersRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The directory ID for which to get the list of associated conditional forwarders.',
      }),
    ]),
    RemoteDomainNames: Type.Optional(
      Type.Intersect([
        RemoteDomainNamesSchema,
        Type.Any({
          description:
            'The fully qualified domain names (FQDN) of the remote domains for which to get the list of associated conditional forwarders. If this member is null, all conditional forwarders are returned.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeConditionalForwardersRequest',
    description: 'Describes a conditional forwarder.',
  },
)

export type DescribeConditionalForwardersRequest = Static<
  typeof DescribeConditionalForwardersRequestSchema
>

export const AccessUrlSchema = Type.String({ ref: 'AccessUrl', minLength: 1, maxLength: 128 })

export type AccessUrl = Static<typeof AccessUrlSchema>

export const DirectoryStageSchema = Type.Union(
  [
    Type.Literal('Requested'),
    Type.Literal('Creating'),
    Type.Literal('Created'),
    Type.Literal('Active'),
    Type.Literal('Inoperable'),
    Type.Literal('Impaired'),
    Type.Literal('Restoring'),
    Type.Literal('RestoreFailed'),
    Type.Literal('Deleting'),
    Type.Literal('Deleted'),
    Type.Literal('Failed'),
  ],
  { ref: 'DirectoryStage' },
)

export type DirectoryStage = Static<typeof DirectoryStageSchema>

export const LaunchTimeSchema = Type.String({ ref: 'LaunchTime', format: 'date-time' })

export type LaunchTime = Static<typeof LaunchTimeSchema>

export const DirectoryTypeSchema = Type.Union(
  [
    Type.Literal('SimpleAD'),
    Type.Literal('ADConnector'),
    Type.Literal('MicrosoftAD'),
    Type.Literal('SharedMicrosoftAD'),
  ],
  { ref: 'DirectoryType' },
)

export type DirectoryType = Static<typeof DirectoryTypeSchema>

export const SecurityGroupIdSchema = Type.String({
  ref: 'SecurityGroupId',
  pattern: '^(sg-[0-9a-f]{8}|sg-[0-9a-f]{17})$',
})

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const AvailabilityZoneSchema = Type.String({ ref: 'AvailabilityZone' })

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const AvailabilityZonesSchema = Type.Array(AvailabilityZoneSchema, {
  ref: 'AvailabilityZones',
})

export type AvailabilityZones = Static<typeof AvailabilityZonesSchema>

export const DirectoryVpcSettingsDescriptionSchema = Type.Object(
  {
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({ description: 'The identifier of the VPC that the directory is in.' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdsSchema,
        Type.Any({ description: 'The identifiers of the subnets for the directory servers.' }),
      ]),
    ),
    SecurityGroupId: Type.Optional(
      Type.Intersect([
        SecurityGroupIdSchema,
        Type.Any({
          description: 'The domain controller security group identifier for the directory.',
        }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({ description: 'The list of Availability Zones that the directory is in.' }),
      ]),
    ),
  },
  {
    ref: 'DirectoryVpcSettingsDescription',
    description: 'Contains information about the directory.',
  },
)

export type DirectoryVpcSettingsDescription = Static<typeof DirectoryVpcSettingsDescriptionSchema>

export const IpAddrsSchema = Type.Array(IpAddrSchema, { ref: 'IpAddrs' })

export type IpAddrs = Static<typeof IpAddrsSchema>

export const DirectoryConnectSettingsDescriptionSchema = Type.Object(
  {
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({ description: 'The identifier of the VPC that the AD Connector is in.' }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdsSchema,
        Type.Any({
          description: 'A list of subnet identifiers in the VPC that the AD Connector is in.',
        }),
      ]),
    ),
    CustomerUserName: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({
          description: 'The user name of the service account in your self-managed directory.',
        }),
      ]),
    ),
    SecurityGroupId: Type.Optional(
      Type.Intersect([
        SecurityGroupIdSchema,
        Type.Any({ description: 'The security group identifier for the AD Connector directory.' }),
      ]),
    ),
    AvailabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({ description: 'A list of the Availability Zones that the directory is in.' }),
      ]),
    ),
    ConnectIps: Type.Optional(
      Type.Intersect([
        IpAddrsSchema,
        Type.Any({ description: 'The IP addresses of the AD Connector servers.' }),
      ]),
    ),
  },
  {
    ref: 'DirectoryConnectSettingsDescription',
    description: 'Contains information about an AD Connector directory.',
  },
)

export type DirectoryConnectSettingsDescription = Static<
  typeof DirectoryConnectSettingsDescriptionSchema
>

export const ServerSchema = Type.String({ ref: 'Server', minLength: 1, maxLength: 256 })

export type Server = Static<typeof ServerSchema>

export const ServersSchema = Type.Array(ServerSchema, { ref: 'Servers' })

export type Servers = Static<typeof ServersSchema>

export const PortNumberSchema = Type.Integer({ ref: 'PortNumber', minimum: 1025, maximum: 65535 })

export type PortNumber = Static<typeof PortNumberSchema>

export const RadiusTimeoutSchema = Type.Integer({ ref: 'RadiusTimeout', minimum: 1, maximum: 20 })

export type RadiusTimeout = Static<typeof RadiusTimeoutSchema>

export const RadiusRetriesSchema = Type.Integer({ ref: 'RadiusRetries', minimum: 0, maximum: 10 })

export type RadiusRetries = Static<typeof RadiusRetriesSchema>

export const RadiusSharedSecretSchema = Type.String({
  ref: 'RadiusSharedSecret',
  pattern: '^(\\p{LD}|\\p{Punct}| )+$',
  minLength: 8,
  maxLength: 512,
})

export type RadiusSharedSecret = Static<typeof RadiusSharedSecretSchema>

export const RadiusAuthenticationProtocolSchema = Type.Union(
  [Type.Literal('PAP'), Type.Literal('CHAP'), Type.Literal('MS-CHAPv1'), Type.Literal('MS-CHAPv2')],
  { ref: 'RadiusAuthenticationProtocol' },
)

export type RadiusAuthenticationProtocol = Static<typeof RadiusAuthenticationProtocolSchema>

export const RadiusDisplayLabelSchema = Type.String({
  ref: 'RadiusDisplayLabel',
  minLength: 1,
  maxLength: 64,
})

export type RadiusDisplayLabel = Static<typeof RadiusDisplayLabelSchema>

export const UseSameUsernameSchema = Type.Boolean({ ref: 'UseSameUsername' })

export type UseSameUsername = Static<typeof UseSameUsernameSchema>

export const RadiusSettingsSchema = Type.Object(
  {
    RadiusServers: Type.Optional(
      Type.Intersect([
        ServersSchema,
        Type.Any({
          description:
            'An array of strings that contains the fully qualified domain name (FQDN) or IP addresses of the RADIUS server endpoints, or the FQDN or IP addresses of your RADIUS server load balancer.',
        }),
      ]),
    ),
    RadiusPort: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({
          description:
            'The port that your RADIUS server is using for communications. Your self-managed network must allow inbound traffic over this port from the Directory Service servers.',
        }),
      ]),
    ),
    RadiusTimeout: Type.Optional(
      Type.Intersect([
        RadiusTimeoutSchema,
        Type.Any({
          description: 'The amount of time, in seconds, to wait for the RADIUS server to respond.',
        }),
      ]),
    ),
    RadiusRetries: Type.Optional(
      Type.Intersect([
        RadiusRetriesSchema,
        Type.Any({
          description:
            'The maximum number of times that communication with the RADIUS server is attempted.',
        }),
      ]),
    ),
    SharedSecret: Type.Optional(
      Type.Intersect([
        RadiusSharedSecretSchema,
        Type.Any({ description: 'Required for enabling RADIUS on the directory.' }),
      ]),
    ),
    AuthenticationProtocol: Type.Optional(
      Type.Intersect([
        RadiusAuthenticationProtocolSchema,
        Type.Any({ description: 'The protocol specified for your RADIUS endpoints.' }),
      ]),
    ),
    DisplayLabel: Type.Optional(
      Type.Intersect([RadiusDisplayLabelSchema, Type.Any({ description: 'Not currently used.' })]),
    ),
    UseSameUsername: Type.Optional(
      Type.Intersect([UseSameUsernameSchema, Type.Any({ description: 'Not currently used.' })]),
    ),
  },
  {
    ref: 'RadiusSettings',
    description:
      'Contains information about a Remote Authentication Dial In User Service (RADIUS) server.',
  },
)

export type RadiusSettings = Static<typeof RadiusSettingsSchema>

export const RadiusStatusSchema = Type.Union(
  [Type.Literal('Creating'), Type.Literal('Completed'), Type.Literal('Failed')],
  { ref: 'RadiusStatus' },
)

export type RadiusStatus = Static<typeof RadiusStatusSchema>

export const StageReasonSchema = Type.String({ ref: 'StageReason' })

export type StageReason = Static<typeof StageReasonSchema>

export const SsoEnabledSchema = Type.Boolean({ ref: 'SsoEnabled' })

export type SsoEnabled = Static<typeof SsoEnabledSchema>

export const DesiredNumberOfDomainControllersSchema = Type.Integer({
  ref: 'DesiredNumberOfDomainControllers',
  minimum: 2,
})

export type DesiredNumberOfDomainControllers = Static<typeof DesiredNumberOfDomainControllersSchema>

export const OwnerDirectoryDescriptionSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'Identifier of the Managed Microsoft AD directory in the directory owner account.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        CustomerIdSchema,
        Type.Any({ description: 'Identifier of the directory owner account.' }),
      ]),
    ),
    DnsIpAddrs: Type.Optional(
      Type.Intersect([
        DnsIpAddrsSchema,
        Type.Any({ description: 'IP address of the directory’s domain controllers.' }),
      ]),
    ),
    VpcSettings: Type.Optional(
      Type.Intersect([
        DirectoryVpcSettingsDescriptionSchema,
        Type.Any({ description: 'Information about the VPC settings for the directory.' }),
      ]),
    ),
    RadiusSettings: Type.Optional(
      Type.Intersect([
        RadiusSettingsSchema,
        Type.Any({
          description:
            'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
        }),
      ]),
    ),
    RadiusStatus: Type.Optional(
      Type.Intersect([
        RadiusStatusSchema,
        Type.Any({ description: 'Information about the status of the RADIUS server.' }),
      ]),
    ),
  },
  {
    ref: 'OwnerDirectoryDescription',
    description:
      'Describes the directory owner account details that have been shared to the directory consumer account.',
  },
)

export type OwnerDirectoryDescription = Static<typeof OwnerDirectoryDescriptionSchema>

export const AdditionalRegionsSchema = Type.Array(RegionNameSchema, { ref: 'AdditionalRegions' })

export type AdditionalRegions = Static<typeof AdditionalRegionsSchema>

export const RegionsInfoSchema = Type.Object(
  {
    PrimaryRegion: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({
          description:
            'The Region where the Managed Microsoft AD directory was originally created.',
        }),
      ]),
    ),
    AdditionalRegions: Type.Optional(
      Type.Intersect([
        AdditionalRegionsSchema,
        Type.Any({
          description:
            'Lists the Regions where the directory has been replicated, excluding the primary Region.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegionsInfo',
    description:
      'Provides information about the Regions that are configured for multi-Region replication.',
  },
)

export type RegionsInfo = Static<typeof RegionsInfoSchema>

export const OSVersionSchema = Type.Union(
  [Type.Literal('SERVER_2012'), Type.Literal('SERVER_2019')],
  { ref: 'OSVersion' },
)

export type OSVersion = Static<typeof OSVersionSchema>

export const DirectoryDescriptionSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([DirectoryIdSchema, Type.Any({ description: 'The directory identifier.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DirectoryNameSchema,
        Type.Any({ description: 'The fully qualified name of the directory.' }),
      ]),
    ),
    ShortName: Type.Optional(
      Type.Intersect([
        DirectoryShortNameSchema,
        Type.Any({ description: 'The short name of the directory.' }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([DirectorySizeSchema, Type.Any({ description: 'The directory size.' })]),
    ),
    Edition: Type.Optional(
      Type.Intersect([
        DirectoryEditionSchema,
        Type.Any({ description: 'The edition associated with this directory.' }),
      ]),
    ),
    Alias: Type.Optional(
      Type.Intersect([
        AliasNameSchema,
        Type.Any({
          description:
            'The alias for the directory. If no alias has been created for the directory, the alias is the directory identifier, such as <code>d-XXXXXXXXXX</code>.',
        }),
      ]),
    ),
    AccessUrl: Type.Optional(
      Type.Intersect([
        AccessUrlSchema,
        Type.Any({
          description:
            'The access URL for the directory, such as <code>http://&lt;alias&gt;.awsapps.com</code>. If no alias has been created for the directory, <code>&lt;alias&gt;</code> is the directory identifier, such as <code>d-XXXXXXXXXX</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'The description for the directory.' }),
      ]),
    ),
    DnsIpAddrs: Type.Optional(
      Type.Intersect([
        DnsIpAddrsSchema,
        Type.Any({
          description:
            'The IP addresses of the DNS servers for the directory. For a Simple AD or Microsoft AD directory, these are the IP addresses of the Simple AD or Microsoft AD directory servers. For an AD Connector directory, these are the IP addresses of the DNS servers or domain controllers in your self-managed directory to which the AD Connector is connected.',
        }),
      ]),
    ),
    Stage: Type.Optional(
      Type.Intersect([
        DirectoryStageSchema,
        Type.Any({ description: 'The current stage of the directory.' }),
      ]),
    ),
    ShareStatus: Type.Optional(
      Type.Intersect([
        ShareStatusSchema,
        Type.Any({
          description: 'Current directory status of the shared Managed Microsoft AD directory.',
        }),
      ]),
    ),
    ShareMethod: Type.Optional(
      Type.Intersect([
        ShareMethodSchema,
        Type.Any({
          description:
            'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a shared directory request (<code>HANDSHAKE</code>).',
        }),
      ]),
    ),
    ShareNotes: Type.Optional(
      Type.Intersect([
        NotesSchema,
        Type.Any({
          description:
            'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
        }),
      ]),
    ),
    LaunchTime: Type.Optional(
      Type.Intersect([
        LaunchTimeSchema,
        Type.Any({ description: 'Specifies when the directory was created.' }),
      ]),
    ),
    StageLastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        LastUpdatedDateTimeSchema,
        Type.Any({ description: 'The date and time that the stage was last updated.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([DirectoryTypeSchema, Type.Any({ description: 'The directory size.' })]),
    ),
    VpcSettings: Type.Optional(
      Type.Intersect([
        DirectoryVpcSettingsDescriptionSchema,
        Type.Any({
          description:
            'A <a>DirectoryVpcSettingsDescription</a> object that contains additional information about a directory. This member is only present if the directory is a Simple AD or Managed Microsoft AD directory.',
        }),
      ]),
    ),
    ConnectSettings: Type.Optional(
      Type.Intersect([
        DirectoryConnectSettingsDescriptionSchema,
        Type.Any({
          description:
            'A <a>DirectoryConnectSettingsDescription</a> object that contains additional information about an AD Connector directory. This member is only present if the directory is an AD Connector directory.',
        }),
      ]),
    ),
    RadiusSettings: Type.Optional(
      Type.Intersect([
        RadiusSettingsSchema,
        Type.Any({
          description:
            'A <a>RadiusSettings</a> object that contains information about the RADIUS server configured for this directory.',
        }),
      ]),
    ),
    RadiusStatus: Type.Optional(
      Type.Intersect([
        RadiusStatusSchema,
        Type.Any({ description: 'The status of the RADIUS MFA server connection.' }),
      ]),
    ),
    StageReason: Type.Optional(
      Type.Intersect([
        StageReasonSchema,
        Type.Any({ description: 'Additional information about the directory stage.' }),
      ]),
    ),
    SsoEnabled: Type.Optional(
      Type.Intersect([
        SsoEnabledSchema,
        Type.Any({
          description:
            'Indicates if single sign-on is enabled for the directory. For more information, see <a>EnableSso</a> and <a>DisableSso</a>.',
        }),
      ]),
    ),
    DesiredNumberOfDomainControllers: Type.Optional(
      Type.Intersect([
        DesiredNumberOfDomainControllersSchema,
        Type.Any({
          description:
            'The desired number of domain controllers in the directory if the directory is Microsoft AD.',
        }),
      ]),
    ),
    OwnerDirectoryDescription: Type.Optional(
      Type.Intersect([
        OwnerDirectoryDescriptionSchema,
        Type.Any({
          description:
            'Describes the Managed Microsoft AD directory in the directory owner account.',
        }),
      ]),
    ),
    RegionsInfo: Type.Optional(
      Type.Intersect([
        RegionsInfoSchema,
        Type.Any({ description: 'Lists the Regions where the directory has replicated.' }),
      ]),
    ),
    OsVersion: Type.Optional(
      Type.Intersect([
        OSVersionSchema,
        Type.Any({ description: 'The operating system (OS) version of the directory.' }),
      ]),
    ),
  },
  {
    ref: 'DirectoryDescription',
    description: 'Contains information about an Directory Service directory.',
  },
)

export type DirectoryDescription = Static<typeof DirectoryDescriptionSchema>

export const DirectoryDescriptionsSchema = Type.Array(DirectoryDescriptionSchema, {
  ref: 'DirectoryDescriptions',
  description: 'A list of directory descriptions.',
})

export type DirectoryDescriptions = Static<typeof DirectoryDescriptionsSchema>

export const DescribeDirectoriesResultSchema = Type.Object(
  {
    DirectoryDescriptions: Type.Optional(
      Type.Intersect([
        DirectoryDescriptionsSchema,
        Type.Any({
          description:
            '<p>The list of <a>DirectoryDescription</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <code>Limit</code> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeDirectories</a> to retrieve the next set of items.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDirectoriesResult',
    description: 'Contains the results of the <a>DescribeDirectories</a> operation.',
  },
)

export type DescribeDirectoriesResult = Static<typeof DescribeDirectoriesResultSchema>

export const DirectoryIdsSchema = Type.Array(DirectoryIdSchema, {
  ref: 'DirectoryIds',
  description: 'A list of directory identifiers.',
})

export type DirectoryIds = Static<typeof DirectoryIdsSchema>

export const LimitSchema = Type.Integer({ ref: 'Limit', minimum: 0 })

export type Limit = Static<typeof LimitSchema>

export const DescribeDirectoriesRequestSchema = Type.Object(
  {
    DirectoryIds: Type.Optional(
      Type.Intersect([
        DirectoryIdsSchema,
        Type.Any({
          description:
            '<p>A list of identifiers of the directories for which to obtain the information. If this member is null, all directories that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>DescribeDirectoriesResult.NextToken</code> value from a previous call to <a>DescribeDirectories</a>. Pass null if this is the first call.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeDirectoriesRequest',
    description: 'Contains the inputs for the <a>DescribeDirectories</a> operation.',
  },
)

export type DescribeDirectoriesRequest = Static<typeof DescribeDirectoriesRequestSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const DomainControllerIdSchema = Type.String({
  ref: 'DomainControllerId',
  pattern: '^dc-[0-9a-f]{10}$',
})

export type DomainControllerId = Static<typeof DomainControllerIdSchema>

export const DomainControllerStatusSchema = Type.Union(
  [
    Type.Literal('Creating'),
    Type.Literal('Active'),
    Type.Literal('Impaired'),
    Type.Literal('Restoring'),
    Type.Literal('Deleting'),
    Type.Literal('Deleted'),
    Type.Literal('Failed'),
  ],
  { ref: 'DomainControllerStatus' },
)

export type DomainControllerStatus = Static<typeof DomainControllerStatusSchema>

export const DomainControllerStatusReasonSchema = Type.String({
  ref: 'DomainControllerStatusReason',
})

export type DomainControllerStatusReason = Static<typeof DomainControllerStatusReasonSchema>

export const DomainControllerSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description: 'Identifier of the directory where the domain controller resides.',
        }),
      ]),
    ),
    DomainControllerId: Type.Optional(
      Type.Intersect([
        DomainControllerIdSchema,
        Type.Any({ description: 'Identifies a specific domain controller in the directory.' }),
      ]),
    ),
    DnsIpAddr: Type.Optional(
      Type.Intersect([
        IpAddrSchema,
        Type.Any({ description: 'The IP address of the domain controller.' }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({ description: 'The identifier of the VPC that contains the domain controller.' }),
      ]),
    ),
    SubnetId: Type.Optional(
      Type.Intersect([
        SubnetIdSchema,
        Type.Any({
          description: 'Identifier of the subnet in the VPC that contains the domain controller.',
        }),
      ]),
    ),
    AvailabilityZone: Type.Optional(
      Type.Intersect([
        AvailabilityZoneSchema,
        Type.Any({ description: 'The Availability Zone where the domain controller is located.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DomainControllerStatusSchema,
        Type.Any({ description: 'The status of the domain controller.' }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        DomainControllerStatusReasonSchema,
        Type.Any({ description: 'A description of the domain controller state.' }),
      ]),
    ),
    LaunchTime: Type.Optional(
      Type.Intersect([
        LaunchTimeSchema,
        Type.Any({ description: 'Specifies when the domain controller was created.' }),
      ]),
    ),
    StatusLastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        LastUpdatedDateTimeSchema,
        Type.Any({ description: 'The date and time that the status was last updated.' }),
      ]),
    ),
  },
  {
    ref: 'DomainController',
    description: 'Contains information about the domain controllers for a specified directory.',
  },
)

export type DomainController = Static<typeof DomainControllerSchema>

export const DomainControllersSchema = Type.Array(DomainControllerSchema, {
  ref: 'DomainControllers',
})

export type DomainControllers = Static<typeof DomainControllersSchema>

export const DescribeDomainControllersResultSchema = Type.Object(
  {
    DomainControllers: Type.Optional(
      Type.Intersect([
        DomainControllersSchema,
        Type.Any({
          description: 'List of the <a>DomainController</a> objects that were retrieved.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeDomainControllers</a> retrieve the next set of items.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeDomainControllersResult' },
)

export type DescribeDomainControllersResult = Static<typeof DescribeDomainControllersResultSchema>

export const DomainControllerIdsSchema = Type.Array(DomainControllerIdSchema, {
  ref: 'DomainControllerIds',
})

export type DomainControllerIds = Static<typeof DomainControllerIdsSchema>

export const DescribeDomainControllersRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'Identifier of the directory for which to retrieve the domain controller information.',
      }),
    ]),
    DomainControllerIds: Type.Optional(
      Type.Intersect([
        DomainControllerIdsSchema,
        Type.Any({
          description:
            'A list of identifiers for the domain controllers whose information will be provided.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <i>DescribeDomainControllers.NextToken</i> value from a previous call to <a>DescribeDomainControllers</a>. Pass null if this is the first call. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of items to return.' }),
      ]),
    ),
  },
  { ref: 'DescribeDomainControllersRequest' },
)

export type DescribeDomainControllersRequest = Static<typeof DescribeDomainControllersRequestSchema>

export const TopicArnSchema = Type.String({ ref: 'TopicArn' })

export type TopicArn = Static<typeof TopicArnSchema>

export const TopicStatusSchema = Type.Union(
  [
    Type.Literal('Registered'),
    Type.Literal('Topic not found'),
    Type.Literal('Failed'),
    Type.Literal('Deleted'),
  ],
  { ref: 'TopicStatus' },
)

export type TopicStatus = Static<typeof TopicStatusSchema>

export const EventTopicSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'The Directory ID of an Directory Service directory that will publish status messages to an Amazon SNS topic.',
        }),
      ]),
    ),
    TopicName: Type.Optional(
      Type.Intersect([
        TopicNameSchema,
        Type.Any({
          description:
            'The name of an Amazon SNS topic the receives status messages from the directory.',
        }),
      ]),
    ),
    TopicArn: Type.Optional(
      Type.Intersect([
        TopicArnSchema,
        Type.Any({ description: 'The Amazon SNS topic ARN (Amazon Resource Name).' }),
      ]),
    ),
    CreatedDateTime: Type.Optional(
      Type.Intersect([
        CreatedDateTimeSchema,
        Type.Any({
          description:
            'The date and time of when you associated your directory with the Amazon SNS topic.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TopicStatusSchema,
        Type.Any({ description: 'The topic registration status.' }),
      ]),
    ),
  },
  {
    ref: 'EventTopic',
    description: 'Information about Amazon SNS topic and Directory Service directory associations.',
  },
)

export type EventTopic = Static<typeof EventTopicSchema>

export const EventTopicsSchema = Type.Array(EventTopicSchema, { ref: 'EventTopics' })

export type EventTopics = Static<typeof EventTopicsSchema>

export const DescribeEventTopicsResultSchema = Type.Object(
  {
    EventTopics: Type.Optional(
      Type.Intersect([
        EventTopicsSchema,
        Type.Any({
          description:
            'A list of Amazon SNS topic names that receive status messages from the specified Directory ID.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventTopicsResult', description: 'The result of a DescribeEventTopic request.' },
)

export type DescribeEventTopicsResult = Static<typeof DescribeEventTopicsResultSchema>

export const TopicNamesSchema = Type.Array(TopicNameSchema, { ref: 'TopicNames' })

export type TopicNames = Static<typeof TopicNamesSchema>

export const DescribeEventTopicsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'The Directory ID for which to get the list of associated Amazon SNS topics. If this member is null, associations for all Directory IDs are returned.',
        }),
      ]),
    ),
    TopicNames: Type.Optional(
      Type.Intersect([
        TopicNamesSchema,
        Type.Any({
          description:
            '<p>A list of Amazon SNS topic names for which to obtain the information. If this member is null, all associations for the specified Directory ID are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventTopicsRequest', description: 'Describes event topics.' },
)

export type DescribeEventTopicsRequest = Static<typeof DescribeEventTopicsRequestSchema>

export const LDAPSStatusSchema = Type.Union(
  [
    Type.Literal('Enabling'),
    Type.Literal('Enabled'),
    Type.Literal('EnableFailed'),
    Type.Literal('Disabled'),
  ],
  { ref: 'LDAPSStatus' },
)

export type LDAPSStatus = Static<typeof LDAPSStatusSchema>

export const LDAPSStatusReasonSchema = Type.String({ ref: 'LDAPSStatusReason' })

export type LDAPSStatusReason = Static<typeof LDAPSStatusReasonSchema>

export const LDAPSSettingInfoSchema = Type.Object(
  {
    LDAPSStatus: Type.Optional(
      Type.Intersect([
        LDAPSStatusSchema,
        Type.Any({ description: 'The state of the LDAPS settings.' }),
      ]),
    ),
    LDAPSStatusReason: Type.Optional(
      Type.Intersect([
        LDAPSStatusReasonSchema,
        Type.Any({ description: 'Describes a state change for LDAPS.' }),
      ]),
    ),
    LastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        LastUpdatedDateTimeSchema,
        Type.Any({ description: 'The date and time when the LDAPS settings were last updated.' }),
      ]),
    ),
  },
  {
    ref: 'LDAPSSettingInfo',
    description: 'Contains general information about the LDAPS settings.',
  },
)

export type LDAPSSettingInfo = Static<typeof LDAPSSettingInfoSchema>

export const LDAPSSettingsInfoSchema = Type.Array(LDAPSSettingInfoSchema, {
  ref: 'LDAPSSettingsInfo',
})

export type LDAPSSettingsInfo = Static<typeof LDAPSSettingsInfoSchema>

export const DescribeLDAPSSettingsResultSchema = Type.Object(
  {
    LDAPSSettingsInfo: Type.Optional(
      Type.Intersect([
        LDAPSSettingsInfoSchema,
        Type.Any({
          description:
            'Information about LDAP security for the specified directory, including status of enablement, state last updated date time, and the reason for the state.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The next token used to retrieve the LDAPS settings if the number of setting types exceeds page limit and there is another page.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLDAPSSettingsResult' },
)

export type DescribeLDAPSSettingsResult = Static<typeof DescribeLDAPSSettingsResultSchema>

export const LDAPSTypeSchema = Type.Literal('Client', { ref: 'LDAPSType' })

export type LDAPSType = Static<typeof LDAPSTypeSchema>

export const DescribeLDAPSSettingsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        LDAPSTypeSchema,
        Type.Any({
          description:
            'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The type of next token used for pagination.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PageLimitSchema,
        Type.Any({
          description: 'Specifies the number of items that should be displayed on one page.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLDAPSSettingsRequest' },
)

export type DescribeLDAPSSettingsRequest = Static<typeof DescribeLDAPSSettingsRequestSchema>

export const RegionTypeSchema = Type.Union([Type.Literal('Primary'), Type.Literal('Additional')], {
  ref: 'RegionType',
})

export type RegionType = Static<typeof RegionTypeSchema>

export const StateLastUpdatedDateTimeSchema = Type.String({
  ref: 'StateLastUpdatedDateTime',
  format: 'date-time',
})

export type StateLastUpdatedDateTime = Static<typeof StateLastUpdatedDateTimeSchema>

export const RegionDescriptionSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({ description: 'The identifier of the directory.' }),
      ]),
    ),
    RegionName: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({ description: 'The name of the Region. For example, <code>us-east-1</code>.' }),
      ]),
    ),
    RegionType: Type.Optional(
      Type.Intersect([
        RegionTypeSchema,
        Type.Any({
          description:
            'Specifies whether the Region is the primary Region or an additional Region.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        DirectoryStageSchema,
        Type.Any({
          description: 'The status of the replication process for the specified Region.',
        }),
      ]),
    ),
    VpcSettings: Type.Optional(DirectoryVpcSettingsSchema),
    DesiredNumberOfDomainControllers: Type.Optional(
      Type.Intersect([
        DesiredNumberOfDomainControllersSchema,
        Type.Any({
          description:
            'The desired number of domain controllers in the specified Region for the specified directory.',
        }),
      ]),
    ),
    LaunchTime: Type.Optional(
      Type.Intersect([
        LaunchTimeSchema,
        Type.Any({ description: 'Specifies when the Region replication began.' }),
      ]),
    ),
    StatusLastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        StateLastUpdatedDateTimeSchema,
        Type.Any({ description: 'The date and time that the Region status was last updated.' }),
      ]),
    ),
    LastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        LastUpdatedDateTimeSchema,
        Type.Any({
          description: 'The date and time that the Region description was last updated.',
        }),
      ]),
    ),
  },
  { ref: 'RegionDescription', description: 'The replicated Region information for a directory.' },
)

export type RegionDescription = Static<typeof RegionDescriptionSchema>

export const RegionsDescriptionSchema = Type.Array(RegionDescriptionSchema, {
  ref: 'RegionsDescription',
})

export type RegionsDescription = Static<typeof RegionsDescriptionSchema>

export const DescribeRegionsResultSchema = Type.Object(
  {
    RegionsDescription: Type.Optional(
      Type.Intersect([
        RegionsDescriptionSchema,
        Type.Any({
          description:
            'List of Region information related to the directory for each replicated Region.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeRegions</a> to retrieve the next set of items.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRegionsResult' },
)

export type DescribeRegionsResult = Static<typeof DescribeRegionsResultSchema>

export const DescribeRegionsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    RegionName: Type.Optional(
      Type.Intersect([
        RegionNameSchema,
        Type.Any({ description: 'The name of the Region. For example, <code>us-east-1</code>.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>DescribeRegionsResult.NextToken</code> value from a previous call to <a>DescribeRegions</a>. Pass null if this is the first call.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeRegionsRequest' },
)

export type DescribeRegionsRequest = Static<typeof DescribeRegionsRequestSchema>

export const DirectoryConfigurationSettingTypeSchema = Type.String({
  ref: 'DirectoryConfigurationSettingType',
})

export type DirectoryConfigurationSettingType = Static<
  typeof DirectoryConfigurationSettingTypeSchema
>

export const DirectoryConfigurationSettingNameSchema = Type.String({
  ref: 'DirectoryConfigurationSettingName',
  pattern: '^[a-zA-Z0-9-/. _]*$',
  minLength: 1,
  maxLength: 255,
})

export type DirectoryConfigurationSettingName = Static<
  typeof DirectoryConfigurationSettingNameSchema
>

export const DirectoryConfigurationSettingAllowedValuesSchema = Type.String({
  ref: 'DirectoryConfigurationSettingAllowedValues',
})

export type DirectoryConfigurationSettingAllowedValues = Static<
  typeof DirectoryConfigurationSettingAllowedValuesSchema
>

export const DirectoryConfigurationSettingValueSchema = Type.String({
  ref: 'DirectoryConfigurationSettingValue',
  pattern: '^[a-zA-Z0-9]*$',
  minLength: 1,
  maxLength: 255,
})

export type DirectoryConfigurationSettingValue = Static<
  typeof DirectoryConfigurationSettingValueSchema
>

export const DirectoryConfigurationStatusSchema = Type.Union(
  [
    Type.Literal('Requested'),
    Type.Literal('Updating'),
    Type.Literal('Updated'),
    Type.Literal('Failed'),
    Type.Literal('Default'),
  ],
  { ref: 'DirectoryConfigurationStatus' },
)

export type DirectoryConfigurationStatus = Static<typeof DirectoryConfigurationStatusSchema>

export const DirectoryConfigurationSettingRequestDetailedStatusSchema = Type.Record(
  Type.String(),
  DirectoryConfigurationStatusSchema,
  { ref: 'DirectoryConfigurationSettingRequestDetailedStatus' },
)

export type DirectoryConfigurationSettingRequestDetailedStatus = Static<
  typeof DirectoryConfigurationSettingRequestDetailedStatusSchema
>

export const DirectoryConfigurationSettingRequestStatusMessageSchema = Type.String({
  ref: 'DirectoryConfigurationSettingRequestStatusMessage',
})

export type DirectoryConfigurationSettingRequestStatusMessage = Static<
  typeof DirectoryConfigurationSettingRequestStatusMessageSchema
>

export const DirectoryConfigurationSettingLastUpdatedDateTimeSchema = Type.String({
  ref: 'DirectoryConfigurationSettingLastUpdatedDateTime',
  format: 'date-time',
})

export type DirectoryConfigurationSettingLastUpdatedDateTime = Static<
  typeof DirectoryConfigurationSettingLastUpdatedDateTimeSchema
>

export const DirectoryConfigurationSettingLastRequestedDateTimeSchema = Type.String({
  ref: 'DirectoryConfigurationSettingLastRequestedDateTime',
  format: 'date-time',
})

export type DirectoryConfigurationSettingLastRequestedDateTime = Static<
  typeof DirectoryConfigurationSettingLastRequestedDateTimeSchema
>

export const SettingEntrySchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        DirectoryConfigurationSettingTypeSchema,
        Type.Any({
          description:
            'The type of directory setting. For example, <code>Protocol</code> or <code>Cipher</code>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        DirectoryConfigurationSettingNameSchema,
        Type.Any({
          description:
            '<p>The name of the directory setting. For example:</p> <p> <code>TLS_1_0</code> </p>',
        }),
      ]),
    ),
    AllowedValues: Type.Optional(
      Type.Intersect([
        DirectoryConfigurationSettingAllowedValuesSchema,
        Type.Any({ description: 'The valid range of values for the directory setting.' }),
      ]),
    ),
    AppliedValue: Type.Optional(
      Type.Intersect([
        DirectoryConfigurationSettingValueSchema,
        Type.Any({
          description: 'The value of the directory setting that is applied to the directory.',
        }),
      ]),
    ),
    RequestedValue: Type.Optional(
      Type.Intersect([
        DirectoryConfigurationSettingValueSchema,
        Type.Any({ description: 'The value that was last requested for the directory setting.' }),
      ]),
    ),
    RequestStatus: Type.Optional(
      Type.Intersect([
        DirectoryConfigurationStatusSchema,
        Type.Any({
          description:
            'The overall status of the request to update the directory setting request. If the directory setting is deployed in more than one region, and the request fails in any region, the overall status is <code>Failed</code>.',
        }),
      ]),
    ),
    RequestDetailedStatus: Type.Optional(
      Type.Intersect([
        DirectoryConfigurationSettingRequestDetailedStatusSchema,
        Type.Any({
          description:
            'Details about the status of the request to update the directory setting. If the directory setting is deployed in more than one region, status is returned for the request in each region where the setting is deployed.',
        }),
      ]),
    ),
    RequestStatusMessage: Type.Optional(
      Type.Intersect([
        DirectoryConfigurationSettingRequestStatusMessageSchema,
        Type.Any({ description: 'The last status message for the directory status request.' }),
      ]),
    ),
    LastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        DirectoryConfigurationSettingLastUpdatedDateTimeSchema,
        Type.Any({ description: 'The date and time when the directory setting was last updated.' }),
      ]),
    ),
    LastRequestedDateTime: Type.Optional(
      Type.Intersect([
        DirectoryConfigurationSettingLastRequestedDateTimeSchema,
        Type.Any({
          description:
            'The date and time when the request to update a directory setting was last submitted.',
        }),
      ]),
    ),
  },
  {
    ref: 'SettingEntry',
    description: 'Contains information about the specified configurable setting for a directory.',
  },
)

export type SettingEntry = Static<typeof SettingEntrySchema>

export const SettingEntriesSchema = Type.Array(SettingEntrySchema, { ref: 'SettingEntries' })

export type SettingEntries = Static<typeof SettingEntriesSchema>

export const DescribeSettingsResultSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({ description: 'The identifier of the directory.' }),
      ]),
    ),
    SettingEntries: Type.Optional(
      Type.Intersect([
        SettingEntriesSchema,
        Type.Any({
          description:
            '<p>The list of <a>SettingEntry</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <code>Limit</code> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If not null, token that indicates that more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <code>DescribeSettings</code> to retrieve the next set of items. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSettingsResult' },
)

export type DescribeSettingsResult = Static<typeof DescribeSettingsResultSchema>

export const DescribeSettingsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The identifier of the directory for which to retrieve information.',
      }),
    ]),
    Status: Type.Optional(
      Type.Intersect([
        DirectoryConfigurationStatusSchema,
        Type.Any({
          description: 'The status of the directory settings for which to retrieve information.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>DescribeSettingsResult.NextToken</code> value from a previous call to <a>DescribeSettings</a>. Pass null if this is the first call.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSettingsRequest' },
)

export type DescribeSettingsRequest = Static<typeof DescribeSettingsRequestSchema>

export const SharedDirectoriesSchema = Type.Array(SharedDirectorySchema, {
  ref: 'SharedDirectories',
})

export type SharedDirectories = Static<typeof SharedDirectoriesSchema>

export const DescribeSharedDirectoriesResultSchema = Type.Object(
  {
    SharedDirectories: Type.Optional(
      Type.Intersect([
        SharedDirectoriesSchema,
        Type.Any({ description: 'A list of all shared directories in your account.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If not null, token that indicates that more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeSharedDirectories</a> to retrieve the next set of items.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSharedDirectoriesResult' },
)

export type DescribeSharedDirectoriesResult = Static<typeof DescribeSharedDirectoriesResultSchema>

export const DescribeSharedDirectoriesRequestSchema = Type.Object(
  {
    OwnerDirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'Returns the identifier of the directory in the directory owner account. ',
      }),
    ]),
    SharedDirectoryIds: Type.Optional(
      Type.Intersect([
        DirectoryIdsSchema,
        Type.Any({
          description: 'A list of identifiers of all shared directories in your account. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>DescribeSharedDirectoriesResult.NextToken</code> value from a previous call to <a>DescribeSharedDirectories</a>. Pass null if this is the first call. ',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description: 'The number of shared directories to return in the response object.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSharedDirectoriesRequest' },
)

export type DescribeSharedDirectoriesRequest = Static<typeof DescribeSharedDirectoriesRequestSchema>

export const SnapshotTypeSchema = Type.Union([Type.Literal('Auto'), Type.Literal('Manual')], {
  ref: 'SnapshotType',
})

export type SnapshotType = Static<typeof SnapshotTypeSchema>

export const SnapshotStatusSchema = Type.Union(
  [Type.Literal('Creating'), Type.Literal('Completed'), Type.Literal('Failed')],
  { ref: 'SnapshotStatus' },
)

export type SnapshotStatus = Static<typeof SnapshotStatusSchema>

export const StartTimeSchema = Type.String({ ref: 'StartTime', format: 'date-time' })

export type StartTime = Static<typeof StartTimeSchema>

export const SnapshotSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([DirectoryIdSchema, Type.Any({ description: 'The directory identifier.' })]),
    ),
    SnapshotId: Type.Optional(
      Type.Intersect([SnapshotIdSchema, Type.Any({ description: 'The snapshot identifier.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([SnapshotTypeSchema, Type.Any({ description: 'The snapshot type.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        SnapshotNameSchema,
        Type.Any({ description: 'The descriptive name of the snapshot.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([SnapshotStatusSchema, Type.Any({ description: 'The snapshot status.' })]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        StartTimeSchema,
        Type.Any({ description: 'The date and time that the snapshot was taken.' }),
      ]),
    ),
  },
  { ref: 'Snapshot', description: 'Describes a directory snapshot.' },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const SnapshotsSchema = Type.Array(SnapshotSchema, {
  ref: 'Snapshots',
  description: 'A list of descriptions of directory snapshots.',
})

export type Snapshots = Static<typeof SnapshotsSchema>

export const DescribeSnapshotsResultSchema = Type.Object(
  {
    Snapshots: Type.Optional(
      Type.Intersect([
        SnapshotsSchema,
        Type.Any({
          description:
            '<p>The list of <a>Snapshot</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <i>Limit</i> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If not null, more results are available. Pass this value in the <i>NextToken</i> member of a subsequent call to <a>DescribeSnapshots</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeSnapshotsResult',
    description: 'Contains the results of the <a>DescribeSnapshots</a> operation.',
  },
)

export type DescribeSnapshotsResult = Static<typeof DescribeSnapshotsResultSchema>

export const SnapshotIdsSchema = Type.Array(SnapshotIdSchema, {
  ref: 'SnapshotIds',
  description: 'A list of directory snapshot identifiers.',
})

export type SnapshotIds = Static<typeof SnapshotIdsSchema>

export const DescribeSnapshotsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'The identifier of the directory for which to retrieve snapshot information.',
        }),
      ]),
    ),
    SnapshotIds: Type.Optional(
      Type.Intersect([
        SnapshotIdsSchema,
        Type.Any({
          description:
            'A list of identifiers of the snapshots to obtain the information for. If this member is null or empty, all snapshots are returned using the <i>Limit</i> and <i>NextToken</i> members.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <i>DescribeSnapshotsResult.NextToken</i> value from a previous call to <a>DescribeSnapshots</a>. Pass null if this is the first call.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of objects to return.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeSnapshotsRequest',
    description: 'Contains the inputs for the <a>DescribeSnapshots</a> operation.',
  },
)

export type DescribeSnapshotsRequest = Static<typeof DescribeSnapshotsRequestSchema>

export const TrustStateSchema = Type.Union(
  [
    Type.Literal('Creating'),
    Type.Literal('Created'),
    Type.Literal('Verifying'),
    Type.Literal('VerifyFailed'),
    Type.Literal('Verified'),
    Type.Literal('Updating'),
    Type.Literal('UpdateFailed'),
    Type.Literal('Updated'),
    Type.Literal('Deleting'),
    Type.Literal('Deleted'),
    Type.Literal('Failed'),
  ],
  { ref: 'TrustState' },
)

export type TrustState = Static<typeof TrustStateSchema>

export const TrustStateReasonSchema = Type.String({ ref: 'TrustStateReason' })

export type TrustStateReason = Static<typeof TrustStateReasonSchema>

export const TrustSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'The Directory ID of the Amazon Web Services directory involved in the trust relationship.',
        }),
      ]),
    ),
    TrustId: Type.Optional(
      Type.Intersect([
        TrustIdSchema,
        Type.Any({ description: 'The unique ID of the trust relationship.' }),
      ]),
    ),
    RemoteDomainName: Type.Optional(
      Type.Intersect([
        RemoteDomainNameSchema,
        Type.Any({
          description:
            'The Fully Qualified Domain Name (FQDN) of the external domain involved in the trust relationship.',
        }),
      ]),
    ),
    TrustType: Type.Optional(
      Type.Intersect([
        TrustTypeSchema,
        Type.Any({
          description: 'The trust relationship type. <code>Forest</code> is the default.',
        }),
      ]),
    ),
    TrustDirection: Type.Optional(
      Type.Intersect([
        TrustDirectionSchema,
        Type.Any({ description: 'The trust relationship direction.' }),
      ]),
    ),
    TrustState: Type.Optional(
      Type.Intersect([
        TrustStateSchema,
        Type.Any({ description: 'The trust relationship state.' }),
      ]),
    ),
    CreatedDateTime: Type.Optional(
      Type.Intersect([
        CreatedDateTimeSchema,
        Type.Any({ description: 'The date and time that the trust relationship was created.' }),
      ]),
    ),
    LastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        LastUpdatedDateTimeSchema,
        Type.Any({
          description: 'The date and time that the trust relationship was last updated.',
        }),
      ]),
    ),
    StateLastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        StateLastUpdatedDateTimeSchema,
        Type.Any({ description: 'The date and time that the TrustState was last updated.' }),
      ]),
    ),
    TrustStateReason: Type.Optional(
      Type.Intersect([
        TrustStateReasonSchema,
        Type.Any({ description: 'The reason for the TrustState.' }),
      ]),
    ),
    SelectiveAuth: Type.Optional(
      Type.Intersect([
        SelectiveAuthSchema,
        Type.Any({ description: 'Current state of selective authentication for the trust.' }),
      ]),
    ),
  },
  {
    ref: 'Trust',
    description:
      'Describes a trust relationship between an Managed Microsoft AD directory and an external domain.',
  },
)

export type Trust = Static<typeof TrustSchema>

export const TrustsSchema = Type.Array(TrustSchema, { ref: 'Trusts' })

export type Trusts = Static<typeof TrustsSchema>

export const DescribeTrustsResultSchema = Type.Object(
  {
    Trusts: Type.Optional(
      Type.Intersect([
        TrustsSchema,
        Type.Any({
          description:
            '<p>The list of Trust objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <i>Limit</i> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If not null, more results are available. Pass this value for the <i>NextToken</i> parameter in a subsequent call to <a>DescribeTrusts</a> to retrieve the next set of items.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTrustsResult', description: 'The result of a DescribeTrust request.' },
)

export type DescribeTrustsResult = Static<typeof DescribeTrustsResultSchema>

export const TrustIdsSchema = Type.Array(TrustIdSchema, { ref: 'TrustIds' })

export type TrustIds = Static<typeof TrustIdsSchema>

export const DescribeTrustsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'The Directory ID of the Amazon Web Services directory that is a part of the requested trust relationship.',
        }),
      ]),
    ),
    TrustIds: Type.Optional(
      Type.Intersect([
        TrustIdsSchema,
        Type.Any({
          description:
            '<p>A list of identifiers of the trust relationships for which to obtain the information. If this member is null, all trust relationships that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <i>DescribeTrustsResult.NextToken</i> value from a previous call to <a>DescribeTrusts</a>. Pass null if this is the first call.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of objects to return.' }),
      ]),
    ),
  },
  {
    ref: 'DescribeTrustsRequest',
    description:
      'Describes the trust relationships for a particular Managed Microsoft AD directory. If no input parameters are provided, such as directory ID or trust ID, this request describes all the trust relationships.',
  },
)

export type DescribeTrustsRequest = Static<typeof DescribeTrustsRequestSchema>

export const UpdateStatusSchema = Type.Union(
  [Type.Literal('Updated'), Type.Literal('Updating'), Type.Literal('UpdateFailed')],
  { ref: 'UpdateStatus' },
)

export type UpdateStatus = Static<typeof UpdateStatusSchema>

export const UpdateStatusReasonSchema = Type.String({ ref: 'UpdateStatusReason' })

export type UpdateStatusReason = Static<typeof UpdateStatusReasonSchema>

export const InitiatedBySchema = Type.String({ ref: 'InitiatedBy' })

export type InitiatedBy = Static<typeof InitiatedBySchema>

export const OSUpdateSettingsSchema = Type.Object(
  {
    OSVersion: Type.Optional(
      Type.Intersect([
        OSVersionSchema,
        Type.Any({ description: ' OS version that the directory needs to be updated to. ' }),
      ]),
    ),
  },
  {
    ref: 'OSUpdateSettings',
    description: ' OS version that the directory needs to be updated to. ',
  },
)

export type OSUpdateSettings = Static<typeof OSUpdateSettingsSchema>

export const UpdateValueSchema = Type.Object(
  {
    OSUpdateSettings: Type.Optional(
      Type.Intersect([
        OSUpdateSettingsSchema,
        Type.Any({ description: ' The OS update related settings. ' }),
      ]),
    ),
  },
  {
    ref: 'UpdateValue',
    description: ' The value for a given type of <code>UpdateSettings</code>. ',
  },
)

export type UpdateValue = Static<typeof UpdateValueSchema>

export const StartDateTimeSchema = Type.String({ ref: 'StartDateTime', format: 'date-time' })

export type StartDateTime = Static<typeof StartDateTimeSchema>

export const UpdateInfoEntrySchema = Type.Object(
  {
    Region: Type.Optional(
      Type.Intersect([RegionNameSchema, Type.Any({ description: ' The name of the Region. ' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        UpdateStatusSchema,
        Type.Any({ description: ' The status of the update performed on the directory. ' }),
      ]),
    ),
    StatusReason: Type.Optional(
      Type.Intersect([
        UpdateStatusReasonSchema,
        Type.Any({
          description: ' The reason for the current status of the update type activity. ',
        }),
      ]),
    ),
    InitiatedBy: Type.Optional(
      Type.Intersect([
        InitiatedBySchema,
        Type.Any({
          description:
            ' This specifies if the update was initiated by the customer or by the service team. ',
        }),
      ]),
    ),
    NewValue: Type.Optional(
      Type.Intersect([
        UpdateValueSchema,
        Type.Any({ description: ' The new value of the target setting. ' }),
      ]),
    ),
    PreviousValue: Type.Optional(
      Type.Intersect([
        UpdateValueSchema,
        Type.Any({ description: ' The old value of the target setting. ' }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        StartDateTimeSchema,
        Type.Any({
          description:
            ' The start time of the <code>UpdateDirectorySetup</code> for the particular type. ',
        }),
      ]),
    ),
    LastUpdatedDateTime: Type.Optional(
      Type.Intersect([
        LastUpdatedDateTimeSchema,
        Type.Any({
          description: ' The last updated date and time of a particular directory setting. ',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateInfoEntry',
    description: ' An entry of update information related to a requested update type. ',
  },
)

export type UpdateInfoEntry = Static<typeof UpdateInfoEntrySchema>

export const UpdateActivitiesSchema = Type.Array(UpdateInfoEntrySchema, { ref: 'UpdateActivities' })

export type UpdateActivities = Static<typeof UpdateActivitiesSchema>

export const DescribeUpdateDirectoryResultSchema = Type.Object(
  {
    UpdateActivities: Type.Optional(
      Type.Intersect([
        UpdateActivitiesSchema,
        Type.Any({
          description:
            ' The list of update activities on a directory for the requested update type. ',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' If not null, more results are available. Pass this value for the <code>NextToken</code> parameter. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUpdateDirectoryResult' },
)

export type DescribeUpdateDirectoryResult = Static<typeof DescribeUpdateDirectoryResultSchema>

export const UpdateTypeSchema = Type.Literal('OS', { ref: 'UpdateType' })

export type UpdateType = Static<typeof UpdateTypeSchema>

export const DescribeUpdateDirectoryRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: ' The unique identifier of the directory. ' }),
    ]),
    UpdateType: Type.Intersect([
      UpdateTypeSchema,
      Type.Any({ description: ' The type of updates you want to describe for the directory. ' }),
    ]),
    RegionName: Type.Optional(
      Type.Intersect([RegionNameSchema, Type.Any({ description: ' The name of the Region. ' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' The <code>DescribeUpdateDirectoryResult</code>. NextToken value from a previous call to <a>DescribeUpdateDirectory</a>. Pass null if this is the first call. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeUpdateDirectoryRequest' },
)

export type DescribeUpdateDirectoryRequest = Static<typeof DescribeUpdateDirectoryRequestSchema>

export const DisableClientAuthenticationResultSchema = Type.Object(
  {},
  { ref: 'DisableClientAuthenticationResult' },
)

export type DisableClientAuthenticationResult = Static<
  typeof DisableClientAuthenticationResultSchema
>

export const DisableClientAuthenticationRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory ' }),
    ]),
    Type: Type.Intersect([
      ClientAuthenticationTypeSchema,
      Type.Any({
        description:
          'The type of client authentication to disable. Currently, only the parameter, <code>SmartCard</code> is supported.',
      }),
    ]),
  },
  { ref: 'DisableClientAuthenticationRequest' },
)

export type DisableClientAuthenticationRequest = Static<
  typeof DisableClientAuthenticationRequestSchema
>

export const InvalidClientAuthStatusExceptionSchema = Type.Any({
  ref: 'InvalidClientAuthStatusException',
})

export type InvalidClientAuthStatusException = Static<typeof InvalidClientAuthStatusExceptionSchema>

export const DisableLDAPSResultSchema = Type.Object({}, { ref: 'DisableLDAPSResult' })

export type DisableLDAPSResult = Static<typeof DisableLDAPSResultSchema>

export const DisableLDAPSRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    Type: Type.Intersect([
      LDAPSTypeSchema,
      Type.Any({
        description:
          'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
      }),
    ]),
  },
  { ref: 'DisableLDAPSRequest' },
)

export type DisableLDAPSRequest = Static<typeof DisableLDAPSRequestSchema>

export const InvalidLDAPSStatusExceptionSchema = Type.Any({ ref: 'InvalidLDAPSStatusException' })

export type InvalidLDAPSStatusException = Static<typeof InvalidLDAPSStatusExceptionSchema>

export const DisableRadiusResultSchema = Type.Object(
  {},
  {
    ref: 'DisableRadiusResult',
    description: 'Contains the results of the <a>DisableRadius</a> operation.',
  },
)

export type DisableRadiusResult = Static<typeof DisableRadiusResultSchema>

export const DisableRadiusRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory for which to disable MFA.' }),
    ]),
  },
  {
    ref: 'DisableRadiusRequest',
    description: 'Contains the inputs for the <a>DisableRadius</a> operation.',
  },
)

export type DisableRadiusRequest = Static<typeof DisableRadiusRequestSchema>

export const DisableSsoResultSchema = Type.Object(
  {},
  {
    ref: 'DisableSsoResult',
    description: 'Contains the results of the <a>DisableSso</a> operation.',
  },
)

export type DisableSsoResult = Static<typeof DisableSsoResultSchema>

export const DisableSsoRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The identifier of the directory for which to disable single-sign on.',
      }),
    ]),
    UserName: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({
          description:
            '<p>The username of an alternate account to use to disable single-sign on. This is only used for AD Connector directories. This account must have privileges to remove a service principal name.</p> <p>If the AD Connector service account does not have privileges to remove a service principal name, you can specify an alternate account with the <i>UserName</i> and <i>Password</i> parameters. These credentials are only used to disable single sign-on and are not stored by the service. The AD Connector service account is not changed.</p>',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        ConnectPasswordSchema,
        Type.Any({
          description:
            'The password of an alternate account to use to disable single-sign on. This is only used for AD Connector directories. For more information, see the <i>UserName</i> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'DisableSsoRequest',
    description: 'Contains the inputs for the <a>DisableSso</a> operation.',
  },
)

export type DisableSsoRequest = Static<typeof DisableSsoRequestSchema>

export const EnableClientAuthenticationResultSchema = Type.Object(
  {},
  { ref: 'EnableClientAuthenticationResult' },
)

export type EnableClientAuthenticationResult = Static<typeof EnableClientAuthenticationResultSchema>

export const EnableClientAuthenticationRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the specified directory. ' }),
    ]),
    Type: Type.Intersect([
      ClientAuthenticationTypeSchema,
      Type.Any({
        description:
          'The type of client authentication to enable. Currently only the value <code>SmartCard</code> is supported. Smart card authentication in AD Connector requires that you enable Kerberos Constrained Delegation for the Service User to the LDAP service in your self-managed AD. ',
      }),
    ]),
  },
  { ref: 'EnableClientAuthenticationRequest' },
)

export type EnableClientAuthenticationRequest = Static<
  typeof EnableClientAuthenticationRequestSchema
>

export const NoAvailableCertificateExceptionSchema = Type.Any({
  ref: 'NoAvailableCertificateException',
})

export type NoAvailableCertificateException = Static<typeof NoAvailableCertificateExceptionSchema>

export const EnableLDAPSResultSchema = Type.Object({}, { ref: 'EnableLDAPSResult' })

export type EnableLDAPSResult = Static<typeof EnableLDAPSResultSchema>

export const EnableLDAPSRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    Type: Type.Intersect([
      LDAPSTypeSchema,
      Type.Any({
        description:
          'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
      }),
    ]),
  },
  { ref: 'EnableLDAPSRequest' },
)

export type EnableLDAPSRequest = Static<typeof EnableLDAPSRequestSchema>

export const EnableRadiusResultSchema = Type.Object(
  {},
  {
    ref: 'EnableRadiusResult',
    description: 'Contains the results of the <a>EnableRadius</a> operation.',
  },
)

export type EnableRadiusResult = Static<typeof EnableRadiusResultSchema>

export const EnableRadiusRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory for which to enable MFA.' }),
    ]),
    RadiusSettings: Type.Intersect([
      RadiusSettingsSchema,
      Type.Any({
        description:
          'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
      }),
    ]),
  },
  {
    ref: 'EnableRadiusRequest',
    description: 'Contains the inputs for the <a>EnableRadius</a> operation.',
  },
)

export type EnableRadiusRequest = Static<typeof EnableRadiusRequestSchema>

export const EnableSsoResultSchema = Type.Object(
  {},
  {
    ref: 'EnableSsoResult',
    description: 'Contains the results of the <a>EnableSso</a> operation.',
  },
)

export type EnableSsoResult = Static<typeof EnableSsoResultSchema>

export const EnableSsoRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The identifier of the directory for which to enable single-sign on.',
      }),
    ]),
    UserName: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({
          description:
            '<p>The username of an alternate account to use to enable single-sign on. This is only used for AD Connector directories. This account must have privileges to add a service principal name.</p> <p>If the AD Connector service account does not have privileges to add a service principal name, you can specify an alternate account with the <i>UserName</i> and <i>Password</i> parameters. These credentials are only used to enable single sign-on and are not stored by the service. The AD Connector service account is not changed.</p>',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        ConnectPasswordSchema,
        Type.Any({
          description:
            'The password of an alternate account to use to enable single-sign on. This is only used for AD Connector directories. For more information, see the <i>UserName</i> parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnableSsoRequest',
    description: 'Contains the inputs for the <a>EnableSso</a> operation.',
  },
)

export type EnableSsoRequest = Static<typeof EnableSsoRequestSchema>

export const CloudOnlyDirectoriesLimitReachedSchema = Type.Boolean({
  ref: 'CloudOnlyDirectoriesLimitReached',
})

export type CloudOnlyDirectoriesLimitReached = Static<typeof CloudOnlyDirectoriesLimitReachedSchema>

export const ConnectedDirectoriesLimitReachedSchema = Type.Boolean({
  ref: 'ConnectedDirectoriesLimitReached',
})

export type ConnectedDirectoriesLimitReached = Static<typeof ConnectedDirectoriesLimitReachedSchema>

export const DirectoryLimitsSchema = Type.Object(
  {
    CloudOnlyDirectoriesLimit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of cloud directories allowed in the Region.' }),
      ]),
    ),
    CloudOnlyDirectoriesCurrentCount: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The current number of cloud directories in the Region.' }),
      ]),
    ),
    CloudOnlyDirectoriesLimitReached: Type.Optional(
      Type.Intersect([
        CloudOnlyDirectoriesLimitReachedSchema,
        Type.Any({ description: 'Indicates if the cloud directory limit has been reached.' }),
      ]),
    ),
    CloudOnlyMicrosoftADLimit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'The maximum number of Managed Microsoft AD directories allowed in the region.',
        }),
      ]),
    ),
    CloudOnlyMicrosoftADCurrentCount: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description: 'The current number of Managed Microsoft AD directories in the region.',
        }),
      ]),
    ),
    CloudOnlyMicrosoftADLimitReached: Type.Optional(
      Type.Intersect([
        CloudOnlyDirectoriesLimitReachedSchema,
        Type.Any({
          description: 'Indicates if the Managed Microsoft AD directory limit has been reached.',
        }),
      ]),
    ),
    ConnectedDirectoriesLimit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description: 'The maximum number of connected directories allowed in the Region.',
        }),
      ]),
    ),
    ConnectedDirectoriesCurrentCount: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The current number of connected directories in the Region.' }),
      ]),
    ),
    ConnectedDirectoriesLimitReached: Type.Optional(
      Type.Intersect([
        ConnectedDirectoriesLimitReachedSchema,
        Type.Any({ description: 'Indicates if the connected directory limit has been reached.' }),
      ]),
    ),
  },
  { ref: 'DirectoryLimits', description: 'Contains directory limit information for a Region.' },
)

export type DirectoryLimits = Static<typeof DirectoryLimitsSchema>

export const GetDirectoryLimitsResultSchema = Type.Object(
  {
    DirectoryLimits: Type.Optional(
      Type.Intersect([
        DirectoryLimitsSchema,
        Type.Any({
          description:
            'A <a>DirectoryLimits</a> object that contains the directory limits for the current Region.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetDirectoryLimitsResult',
    description: 'Contains the results of the <a>GetDirectoryLimits</a> operation.',
  },
)

export type GetDirectoryLimitsResult = Static<typeof GetDirectoryLimitsResultSchema>

export const GetDirectoryLimitsRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDirectoryLimitsRequest',
    description: 'Contains the inputs for the <a>GetDirectoryLimits</a> operation.',
  },
)

export type GetDirectoryLimitsRequest = Static<typeof GetDirectoryLimitsRequestSchema>

export const ManualSnapshotsLimitReachedSchema = Type.Boolean({
  ref: 'ManualSnapshotsLimitReached',
})

export type ManualSnapshotsLimitReached = Static<typeof ManualSnapshotsLimitReachedSchema>

export const SnapshotLimitsSchema = Type.Object(
  {
    ManualSnapshotsLimit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of manual snapshots allowed.' }),
      ]),
    ),
    ManualSnapshotsCurrentCount: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The current number of manual snapshots of the directory.' }),
      ]),
    ),
    ManualSnapshotsLimitReached: Type.Optional(
      Type.Intersect([
        ManualSnapshotsLimitReachedSchema,
        Type.Any({ description: 'Indicates if the manual snapshot limit has been reached.' }),
      ]),
    ),
  },
  {
    ref: 'SnapshotLimits',
    description: 'Contains manual snapshot limit information for a directory.',
  },
)

export type SnapshotLimits = Static<typeof SnapshotLimitsSchema>

export const GetSnapshotLimitsResultSchema = Type.Object(
  {
    SnapshotLimits: Type.Optional(
      Type.Intersect([
        SnapshotLimitsSchema,
        Type.Any({
          description:
            'A <a>SnapshotLimits</a> object that contains the manual snapshot limits for the specified directory.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetSnapshotLimitsResult',
    description: 'Contains the results of the <a>GetSnapshotLimits</a> operation.',
  },
)

export type GetSnapshotLimitsResult = Static<typeof GetSnapshotLimitsResultSchema>

export const GetSnapshotLimitsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'Contains the identifier of the directory to obtain the limits for.',
      }),
    ]),
  },
  {
    ref: 'GetSnapshotLimitsRequest',
    description: 'Contains the inputs for the <a>GetSnapshotLimits</a> operation.',
  },
)

export type GetSnapshotLimitsRequest = Static<typeof GetSnapshotLimitsRequestSchema>

export const CertificateInfoSchema = Type.Object(
  {
    CertificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({ description: 'The identifier of the certificate.' }),
      ]),
    ),
    CommonName: Type.Optional(
      Type.Intersect([
        CertificateCNSchema,
        Type.Any({ description: 'The common name for the certificate.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        CertificateStateSchema,
        Type.Any({ description: 'The state of the certificate.' }),
      ]),
    ),
    ExpiryDateTime: Type.Optional(
      Type.Intersect([
        CertificateExpiryDateTimeSchema,
        Type.Any({ description: 'The date and time when the certificate will expire.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        CertificateTypeSchema,
        Type.Any({
          description:
            'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
        }),
      ]),
    ),
  },
  { ref: 'CertificateInfo', description: 'Contains general information about a certificate.' },
)

export type CertificateInfo = Static<typeof CertificateInfoSchema>

export const CertificatesInfoSchema = Type.Array(CertificateInfoSchema, { ref: 'CertificatesInfo' })

export type CertificatesInfo = Static<typeof CertificatesInfoSchema>

export const ListCertificatesResultSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Indicates whether another page of certificates is available when the number of available certificates exceeds the page limit.',
        }),
      ]),
    ),
    CertificatesInfo: Type.Optional(
      Type.Intersect([
        CertificatesInfoSchema,
        Type.Any({
          description:
            'A list of certificates with basic details including certificate ID, certificate common name, certificate state.',
        }),
      ]),
    ),
  },
  { ref: 'ListCertificatesResult' },
)

export type ListCertificatesResult = Static<typeof ListCertificatesResultSchema>

export const ListCertificatesRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token for requesting another page of certificates if the <code>NextToken</code> response element indicates that more certificates are available. Use the value of the returned <code>NextToken</code> element in your request until the token comes back as <code>null</code>. Pass <code>null</code> if this is the first call.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PageLimitSchema,
        Type.Any({ description: 'The number of items that should show up on one page' }),
      ]),
    ),
  },
  { ref: 'ListCertificatesRequest' },
)

export type ListCertificatesRequest = Static<typeof ListCertificatesRequestSchema>

export const IpRouteStatusMsgSchema = Type.Union(
  [
    Type.Literal('Adding'),
    Type.Literal('Added'),
    Type.Literal('Removing'),
    Type.Literal('Removed'),
    Type.Literal('AddFailed'),
    Type.Literal('RemoveFailed'),
  ],
  { ref: 'IpRouteStatusMsg' },
)

export type IpRouteStatusMsg = Static<typeof IpRouteStatusMsgSchema>

export const AddedDateTimeSchema = Type.String({ ref: 'AddedDateTime', format: 'date-time' })

export type AddedDateTime = Static<typeof AddedDateTimeSchema>

export const IpRouteStatusReasonSchema = Type.String({ ref: 'IpRouteStatusReason' })

export type IpRouteStatusReason = Static<typeof IpRouteStatusReasonSchema>

export const IpRouteInfoSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description: 'Identifier (ID) of the directory associated with the IP addresses.',
        }),
      ]),
    ),
    CidrIp: Type.Optional(
      Type.Intersect([
        CidrIpSchema,
        Type.Any({ description: 'IP address block in the <a>IpRoute</a>.' }),
      ]),
    ),
    IpRouteStatusMsg: Type.Optional(
      Type.Intersect([
        IpRouteStatusMsgSchema,
        Type.Any({ description: 'The status of the IP address block.' }),
      ]),
    ),
    AddedDateTime: Type.Optional(
      Type.Intersect([
        AddedDateTimeSchema,
        Type.Any({
          description: 'The date and time the address block was added to the directory.',
        }),
      ]),
    ),
    IpRouteStatusReason: Type.Optional(
      Type.Intersect([
        IpRouteStatusReasonSchema,
        Type.Any({ description: 'The reason for the IpRouteStatusMsg.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'Description of the <a>IpRouteInfo</a>.' }),
      ]),
    ),
  },
  { ref: 'IpRouteInfo', description: 'Information about one or more IP address blocks.' },
)

export type IpRouteInfo = Static<typeof IpRouteInfoSchema>

export const IpRoutesInfoSchema = Type.Array(IpRouteInfoSchema, { ref: 'IpRoutesInfo' })

export type IpRoutesInfo = Static<typeof IpRoutesInfoSchema>

export const ListIpRoutesResultSchema = Type.Object(
  {
    IpRoutesInfo: Type.Optional(
      Type.Intersect([IpRoutesInfoSchema, Type.Any({ description: 'A list of <a>IpRoute</a>s.' })]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If not null, more results are available. Pass this value for the <i>NextToken</i> parameter in a subsequent call to <a>ListIpRoutes</a> to retrieve the next set of items.',
        }),
      ]),
    ),
  },
  { ref: 'ListIpRoutesResult' },
)

export type ListIpRoutesResult = Static<typeof ListIpRoutesResultSchema>

export const ListIpRoutesRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'Identifier (ID) of the directory for which you want to retrieve the IP addresses.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <i>ListIpRoutes.NextToken</i> value from a previous call to <a>ListIpRoutes</a>. Pass null if this is the first call.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({
          description:
            'Maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation.',
        }),
      ]),
    ),
  },
  { ref: 'ListIpRoutesRequest' },
)

export type ListIpRoutesRequest = Static<typeof ListIpRoutesRequestSchema>

export const SubscriptionCreatedDateTimeSchema = Type.String({
  ref: 'SubscriptionCreatedDateTime',
  format: 'date-time',
})

export type SubscriptionCreatedDateTime = Static<typeof SubscriptionCreatedDateTimeSchema>

export const LogSubscriptionSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'Identifier (ID) of the directory that you want to associate with the log subscription.',
        }),
      ]),
    ),
    LogGroupName: Type.Optional(
      Type.Intersect([LogGroupNameSchema, Type.Any({ description: 'The name of the log group.' })]),
    ),
    SubscriptionCreatedDateTime: Type.Optional(
      Type.Intersect([
        SubscriptionCreatedDateTimeSchema,
        Type.Any({ description: 'The date and time that the log subscription was created.' }),
      ]),
    ),
  },
  {
    ref: 'LogSubscription',
    description:
      'Represents a log subscription, which tracks real-time data from a chosen log group to a specified destination.',
  },
)

export type LogSubscription = Static<typeof LogSubscriptionSchema>

export const LogSubscriptionsSchema = Type.Array(LogSubscriptionSchema, { ref: 'LogSubscriptions' })

export type LogSubscriptions = Static<typeof LogSubscriptionsSchema>

export const ListLogSubscriptionsResultSchema = Type.Object(
  {
    LogSubscriptions: Type.Optional(
      Type.Intersect([
        LogSubscriptionsSchema,
        Type.Any({
          description:
            'A list of active <a>LogSubscription</a> objects for calling the Amazon Web Services account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of items to return.' }),
      ]),
    ),
  },
  { ref: 'ListLogSubscriptionsResult' },
)

export type ListLogSubscriptionsResult = Static<typeof ListLogSubscriptionsResultSchema>

export const ListLogSubscriptionsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'If a <i>DirectoryID</i> is provided, lists only the log subscription associated with that directory. If no <i>DirectoryId</i> is provided, lists all log subscriptions associated with your Amazon Web Services account. If there are no log subscriptions for the Amazon Web Services account or the directory, an empty list will be returned.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({ description: 'The token for the next set of items to return.' }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of items returned.' }),
      ]),
    ),
  },
  { ref: 'ListLogSubscriptionsRequest' },
)

export type ListLogSubscriptionsRequest = Static<typeof ListLogSubscriptionsRequestSchema>

export const SchemaExtensionStatusSchema = Type.Union(
  [
    Type.Literal('Initializing'),
    Type.Literal('CreatingSnapshot'),
    Type.Literal('UpdatingSchema'),
    Type.Literal('Replicating'),
    Type.Literal('CancelInProgress'),
    Type.Literal('RollbackInProgress'),
    Type.Literal('Cancelled'),
    Type.Literal('Failed'),
    Type.Literal('Completed'),
  ],
  { ref: 'SchemaExtensionStatus' },
)

export type SchemaExtensionStatus = Static<typeof SchemaExtensionStatusSchema>

export const SchemaExtensionStatusReasonSchema = Type.String({ ref: 'SchemaExtensionStatusReason' })

export type SchemaExtensionStatusReason = Static<typeof SchemaExtensionStatusReasonSchema>

export const EndDateTimeSchema = Type.String({ ref: 'EndDateTime', format: 'date-time' })

export type EndDateTime = Static<typeof EndDateTimeSchema>

export const SchemaExtensionInfoSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description: 'The identifier of the directory to which the schema extension is applied.',
        }),
      ]),
    ),
    SchemaExtensionId: Type.Optional(
      Type.Intersect([
        SchemaExtensionIdSchema,
        Type.Any({ description: 'The identifier of the schema extension.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A description of the schema extension.' }),
      ]),
    ),
    SchemaExtensionStatus: Type.Optional(
      Type.Intersect([
        SchemaExtensionStatusSchema,
        Type.Any({ description: 'The current status of the schema extension.' }),
      ]),
    ),
    SchemaExtensionStatusReason: Type.Optional(
      Type.Intersect([
        SchemaExtensionStatusReasonSchema,
        Type.Any({ description: 'The reason for the <code>SchemaExtensionStatus</code>.' }),
      ]),
    ),
    StartDateTime: Type.Optional(
      Type.Intersect([
        StartDateTimeSchema,
        Type.Any({
          description:
            'The date and time that the schema extension started being applied to the directory.',
        }),
      ]),
    ),
    EndDateTime: Type.Optional(
      Type.Intersect([
        EndDateTimeSchema,
        Type.Any({ description: 'The date and time that the schema extension was completed.' }),
      ]),
    ),
  },
  { ref: 'SchemaExtensionInfo', description: 'Information about a schema extension.' },
)

export type SchemaExtensionInfo = Static<typeof SchemaExtensionInfoSchema>

export const SchemaExtensionsInfoSchema = Type.Array(SchemaExtensionInfoSchema, {
  ref: 'SchemaExtensionsInfo',
})

export type SchemaExtensionsInfo = Static<typeof SchemaExtensionsInfoSchema>

export const ListSchemaExtensionsResultSchema = Type.Object(
  {
    SchemaExtensionsInfo: Type.Optional(
      Type.Intersect([
        SchemaExtensionsInfoSchema,
        Type.Any({
          description: 'Information about the schema extensions applied to the directory.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <code>ListSchemaExtensions</code> to retrieve the next set of items.',
        }),
      ]),
    ),
  },
  { ref: 'ListSchemaExtensionsResult' },
)

export type ListSchemaExtensionsResult = Static<typeof ListSchemaExtensionsResultSchema>

export const ListSchemaExtensionsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The identifier of the directory from which to retrieve the schema extension information.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The <code>ListSchemaExtensions.NextToken</code> value from a previous call to <code>ListSchemaExtensions</code>. Pass null if this is the first call.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        LimitSchema,
        Type.Any({ description: 'The maximum number of items to return.' }),
      ]),
    ),
  },
  { ref: 'ListSchemaExtensionsRequest' },
)

export type ListSchemaExtensionsRequest = Static<typeof ListSchemaExtensionsRequestSchema>

export const ListTagsForResourceResultSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'List of tags returned by the ListTagsForResource operation.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResult' },
)

export type ListTagsForResourceResult = Static<typeof ListTagsForResourceResultSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'Identifier (ID) of the directory for which you want to retrieve tags.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([NextTokenSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
    Limit: Type.Optional(
      Type.Intersect([LimitSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const RegisterCertificateResultSchema = Type.Object(
  {
    CertificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({ description: 'The identifier of the certificate.' }),
      ]),
    ),
  },
  { ref: 'RegisterCertificateResult' },
)

export type RegisterCertificateResult = Static<typeof RegisterCertificateResultSchema>

export const CertificateDataSchema = Type.String({
  ref: 'CertificateData',
  minLength: 1,
  maxLength: 8192,
})

export type CertificateData = Static<typeof CertificateDataSchema>

export const RegisterCertificateRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory.' }),
    ]),
    CertificateData: Type.Intersect([
      CertificateDataSchema,
      Type.Any({ description: 'The certificate PEM string that needs to be registered.' }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        CertificateTypeSchema,
        Type.Any({
          description:
            'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
        }),
      ]),
    ),
    ClientCertAuthSettings: Type.Optional(
      Type.Intersect([
        ClientCertAuthSettingsSchema,
        Type.Any({
          description:
            'A <code>ClientCertAuthSettings</code> object that contains client certificate authentication settings.',
        }),
      ]),
    ),
  },
  { ref: 'RegisterCertificateRequest' },
)

export type RegisterCertificateRequest = Static<typeof RegisterCertificateRequestSchema>

export const InvalidCertificateExceptionSchema = Type.Any({ ref: 'InvalidCertificateException' })

export type InvalidCertificateException = Static<typeof InvalidCertificateExceptionSchema>

export const CertificateLimitExceededExceptionSchema = Type.Any({
  ref: 'CertificateLimitExceededException',
})

export type CertificateLimitExceededException = Static<
  typeof CertificateLimitExceededExceptionSchema
>

export const CertificateAlreadyExistsExceptionSchema = Type.Any({
  ref: 'CertificateAlreadyExistsException',
})

export type CertificateAlreadyExistsException = Static<
  typeof CertificateAlreadyExistsExceptionSchema
>

export const RegisterEventTopicResultSchema = Type.Object(
  {},
  { ref: 'RegisterEventTopicResult', description: 'The result of a RegisterEventTopic request.' },
)

export type RegisterEventTopicResult = Static<typeof RegisterEventTopicResultSchema>

export const RegisterEventTopicRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: 'The Directory ID that will publish status messages to the Amazon SNS topic.',
      }),
    ]),
    TopicName: Type.Intersect([
      TopicNameSchema,
      Type.Any({
        description:
          'The Amazon SNS topic name to which the directory will publish status messages. This Amazon SNS topic must be in the same region as the specified Directory ID.',
      }),
    ]),
  },
  { ref: 'RegisterEventTopicRequest', description: 'Registers a new event topic.' },
)

export type RegisterEventTopicRequest = Static<typeof RegisterEventTopicRequestSchema>

export const RejectSharedDirectoryResultSchema = Type.Object(
  {
    SharedDirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description: 'Identifier of the shared directory in the directory consumer account.',
        }),
      ]),
    ),
  },
  { ref: 'RejectSharedDirectoryResult' },
)

export type RejectSharedDirectoryResult = Static<typeof RejectSharedDirectoryResultSchema>

export const RejectSharedDirectoryRequestSchema = Type.Object(
  {
    SharedDirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account.',
      }),
    ]),
  },
  { ref: 'RejectSharedDirectoryRequest' },
)

export type RejectSharedDirectoryRequest = Static<typeof RejectSharedDirectoryRequestSchema>

export const RemoveIpRoutesResultSchema = Type.Object({}, { ref: 'RemoveIpRoutesResult' })

export type RemoveIpRoutesResult = Static<typeof RemoveIpRoutesResultSchema>

export const CidrIpsSchema = Type.Array(CidrIpSchema, { ref: 'CidrIps' })

export type CidrIps = Static<typeof CidrIpsSchema>

export const RemoveIpRoutesRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'Identifier (ID) of the directory from which you want to remove the IP addresses.',
      }),
    ]),
    CidrIps: Type.Intersect([
      CidrIpsSchema,
      Type.Any({ description: 'IP address blocks that you want to remove.' }),
    ]),
  },
  { ref: 'RemoveIpRoutesRequest' },
)

export type RemoveIpRoutesRequest = Static<typeof RemoveIpRoutesRequestSchema>

export const RemoveRegionResultSchema = Type.Object({}, { ref: 'RemoveRegionResult' })

export type RemoveRegionResult = Static<typeof RemoveRegionResultSchema>

export const RemoveRegionRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The identifier of the directory for which you want to remove Region replication.',
      }),
    ]),
  },
  { ref: 'RemoveRegionRequest' },
)

export type RemoveRegionRequest = Static<typeof RemoveRegionRequestSchema>

export const RemoveTagsFromResourceResultSchema = Type.Object(
  {},
  { ref: 'RemoveTagsFromResourceResult' },
)

export type RemoveTagsFromResourceResult = Static<typeof RemoveTagsFromResourceResultSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const RemoveTagsFromResourceRequestSchema = Type.Object(
  {
    ResourceId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'Identifier (ID) of the directory from which to remove the tag.' }),
    ]),
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({ description: 'The tag key (name) of the tag to be removed.' }),
    ]),
  },
  { ref: 'RemoveTagsFromResourceRequest' },
)

export type RemoveTagsFromResourceRequest = Static<typeof RemoveTagsFromResourceRequestSchema>

export const ResetUserPasswordResultSchema = Type.Object({}, { ref: 'ResetUserPasswordResult' })

export type ResetUserPasswordResult = Static<typeof ResetUserPasswordResultSchema>

export const CustomerUserNameSchema = Type.String({
  ref: 'CustomerUserName',
  pattern:
    '^(?!.*\\\\|.*"|.*\\/|.*\\[|.*\\]|.*:|.*;|.*\\||.*=|.*,|.*\\+|.*\\*|.*\\?|.*<|.*>|.*@).*$',
  minLength: 1,
  maxLength: 64,
})

export type CustomerUserName = Static<typeof CustomerUserNameSchema>

export const UserPasswordSchema = Type.String({ ref: 'UserPassword', minLength: 1, maxLength: 127 })

export type UserPassword = Static<typeof UserPasswordSchema>

export const ResetUserPasswordRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'Identifier of the Managed Microsoft AD or Simple AD directory in which the user resides.',
      }),
    ]),
    UserName: Type.Intersect([
      CustomerUserNameSchema,
      Type.Any({ description: 'The user name of the user whose password will be reset.' }),
    ]),
    NewPassword: Type.Intersect([
      UserPasswordSchema,
      Type.Any({ description: 'The new password that will be reset.' }),
    ]),
  },
  { ref: 'ResetUserPasswordRequest' },
)

export type ResetUserPasswordRequest = Static<typeof ResetUserPasswordRequestSchema>

export const UserDoesNotExistExceptionSchema = Type.Any({ ref: 'UserDoesNotExistException' })

export type UserDoesNotExistException = Static<typeof UserDoesNotExistExceptionSchema>

export const InvalidPasswordExceptionSchema = Type.Any({ ref: 'InvalidPasswordException' })

export type InvalidPasswordException = Static<typeof InvalidPasswordExceptionSchema>

export const RestoreFromSnapshotResultSchema = Type.Object(
  {},
  {
    ref: 'RestoreFromSnapshotResult',
    description: 'Contains the results of the <a>RestoreFromSnapshot</a> operation.',
  },
)

export type RestoreFromSnapshotResult = Static<typeof RestoreFromSnapshotResultSchema>

export const RestoreFromSnapshotRequestSchema = Type.Object(
  {
    SnapshotId: Type.Intersect([
      SnapshotIdSchema,
      Type.Any({ description: 'The identifier of the snapshot to restore from.' }),
    ]),
  },
  {
    ref: 'RestoreFromSnapshotRequest',
    description: 'An object representing the inputs for the <a>RestoreFromSnapshot</a> operation.',
  },
)

export type RestoreFromSnapshotRequest = Static<typeof RestoreFromSnapshotRequestSchema>

export const ShareDirectoryResultSchema = Type.Object(
  {
    SharedDirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'Identifier of the directory that is stored in the directory consumer account that is shared from the specified directory (<code>DirectoryId</code>).',
        }),
      ]),
    ),
  },
  { ref: 'ShareDirectoryResult' },
)

export type ShareDirectoryResult = Static<typeof ShareDirectoryResultSchema>

export const TargetIdSchema = Type.String({ ref: 'TargetId', minLength: 1, maxLength: 64 })

export type TargetId = Static<typeof TargetIdSchema>

export const TargetTypeSchema = Type.Literal('ACCOUNT', { ref: 'TargetType' })

export type TargetType = Static<typeof TargetTypeSchema>

export const ShareTargetSchema = Type.Object(
  {
    Id: Type.Intersect([
      TargetIdSchema,
      Type.Any({ description: 'Identifier of the directory consumer account.' }),
    ]),
    Type: Type.Intersect([
      TargetTypeSchema,
      Type.Any({ description: 'Type of identifier to be used in the <code>Id</code> field.' }),
    ]),
  },
  {
    ref: 'ShareTarget',
    description: 'Identifier that contains details about the directory consumer account.',
  },
)

export type ShareTarget = Static<typeof ShareTargetSchema>

export const ShareDirectoryRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'Identifier of the Managed Microsoft AD directory that you want to share with other Amazon Web Services accounts.',
      }),
    ]),
    ShareNotes: Type.Optional(
      Type.Intersect([
        NotesSchema,
        Type.Any({
          description:
            'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
        }),
      ]),
    ),
    ShareTarget: Type.Intersect([
      ShareTargetSchema,
      Type.Any({
        description:
          'Identifier for the directory consumer account with whom the directory is to be shared.',
      }),
    ]),
    ShareMethod: Type.Intersect([
      ShareMethodSchema,
      Type.Any({
        description:
          'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a directory sharing request (<code>HANDSHAKE</code>).',
      }),
    ]),
  },
  { ref: 'ShareDirectoryRequest' },
)

export type ShareDirectoryRequest = Static<typeof ShareDirectoryRequestSchema>

export const InvalidTargetExceptionSchema = Type.Any({ ref: 'InvalidTargetException' })

export type InvalidTargetException = Static<typeof InvalidTargetExceptionSchema>

export const ShareLimitExceededExceptionSchema = Type.Any({ ref: 'ShareLimitExceededException' })

export type ShareLimitExceededException = Static<typeof ShareLimitExceededExceptionSchema>

export const OrganizationsExceptionSchema = Type.Any({ ref: 'OrganizationsException' })

export type OrganizationsException = Static<typeof OrganizationsExceptionSchema>

export const StartSchemaExtensionResultSchema = Type.Object(
  {
    SchemaExtensionId: Type.Optional(
      Type.Intersect([
        SchemaExtensionIdSchema,
        Type.Any({ description: 'The identifier of the schema extension that will be applied.' }),
      ]),
    ),
  },
  { ref: 'StartSchemaExtensionResult' },
)

export type StartSchemaExtensionResult = Static<typeof StartSchemaExtensionResultSchema>

export const CreateSnapshotBeforeSchemaExtensionSchema = Type.Boolean({
  ref: 'CreateSnapshotBeforeSchemaExtension',
})

export type CreateSnapshotBeforeSchemaExtension = Static<
  typeof CreateSnapshotBeforeSchemaExtensionSchema
>

export const LdifContentSchema = Type.String({
  ref: 'LdifContent',
  minLength: 1,
  maxLength: 500000,
})

export type LdifContent = Static<typeof LdifContentSchema>

export const StartSchemaExtensionRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The identifier of the directory for which the schema extension will be applied to.',
      }),
    ]),
    CreateSnapshotBeforeSchemaExtension: Type.Intersect([
      CreateSnapshotBeforeSchemaExtensionSchema,
      Type.Any({
        description:
          'If true, creates a snapshot of the directory before applying the schema extension.',
      }),
    ]),
    LdifContent: Type.Intersect([
      LdifContentSchema,
      Type.Any({
        description:
          'The LDIF file represented as a string. To construct the LdifContent string, precede each line as it would be formatted in an ldif file with \\n. See the example request below for more details. The file size can be no larger than 1MB.',
      }),
    ]),
    Description: Type.Intersect([
      DescriptionSchema,
      Type.Any({ description: 'A description of the schema extension.' }),
    ]),
  },
  { ref: 'StartSchemaExtensionRequest' },
)

export type StartSchemaExtensionRequest = Static<typeof StartSchemaExtensionRequestSchema>

export const UnshareDirectoryResultSchema = Type.Object(
  {
    SharedDirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'Identifier of the directory stored in the directory consumer account that is to be unshared from the specified directory (<code>DirectoryId</code>).',
        }),
      ]),
    ),
  },
  { ref: 'UnshareDirectoryResult' },
)

export type UnshareDirectoryResult = Static<typeof UnshareDirectoryResultSchema>

export const UnshareTargetSchema = Type.Object(
  {
    Id: Type.Intersect([
      TargetIdSchema,
      Type.Any({ description: 'Identifier of the directory consumer account.' }),
    ]),
    Type: Type.Intersect([
      TargetTypeSchema,
      Type.Any({ description: 'Type of identifier to be used in the <i>Id</i> field.' }),
    ]),
  },
  {
    ref: 'UnshareTarget',
    description:
      'Identifier that contains details about the directory consumer account with whom the directory is being unshared.',
  },
)

export type UnshareTarget = Static<typeof UnshareTargetSchema>

export const UnshareDirectoryRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The identifier of the Managed Microsoft AD directory that you want to stop sharing.',
      }),
    ]),
    UnshareTarget: Type.Intersect([
      UnshareTargetSchema,
      Type.Any({
        description:
          'Identifier for the directory consumer account with whom the directory has to be unshared.',
      }),
    ]),
  },
  { ref: 'UnshareDirectoryRequest' },
)

export type UnshareDirectoryRequest = Static<typeof UnshareDirectoryRequestSchema>

export const DirectoryNotSharedExceptionSchema = Type.Any({ ref: 'DirectoryNotSharedException' })

export type DirectoryNotSharedException = Static<typeof DirectoryNotSharedExceptionSchema>

export const UpdateConditionalForwarderResultSchema = Type.Object(
  {},
  {
    ref: 'UpdateConditionalForwarderResult',
    description: 'The result of an UpdateConditionalForwarder request.',
  },
)

export type UpdateConditionalForwarderResult = Static<typeof UpdateConditionalForwarderResultSchema>

export const UpdateConditionalForwarderRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The directory ID of the Amazon Web Services directory for which to update the conditional forwarder.',
      }),
    ]),
    RemoteDomainName: Type.Intersect([
      RemoteDomainNameSchema,
      Type.Any({
        description:
          'The fully qualified domain name (FQDN) of the remote domain with which you will set up a trust relationship.',
      }),
    ]),
    DnsIpAddrs: Type.Intersect([
      DnsIpAddrsSchema,
      Type.Any({
        description:
          'The updated IP addresses of the remote DNS server associated with the conditional forwarder.',
      }),
    ]),
  },
  { ref: 'UpdateConditionalForwarderRequest', description: 'Updates a conditional forwarder.' },
)

export type UpdateConditionalForwarderRequest = Static<
  typeof UpdateConditionalForwarderRequestSchema
>

export const UpdateDirectorySetupResultSchema = Type.Object(
  {},
  { ref: 'UpdateDirectorySetupResult' },
)

export type UpdateDirectorySetupResult = Static<typeof UpdateDirectorySetupResultSchema>

export const CreateSnapshotBeforeUpdateSchema = Type.Boolean({ ref: 'CreateSnapshotBeforeUpdate' })

export type CreateSnapshotBeforeUpdate = Static<typeof CreateSnapshotBeforeUpdateSchema>

export const UpdateDirectorySetupRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description: ' The identifier of the directory on which you want to perform the update. ',
      }),
    ]),
    UpdateType: Type.Intersect([
      UpdateTypeSchema,
      Type.Any({
        description:
          ' The type of update that needs to be performed on the directory. For example, OS. ',
      }),
    ]),
    OSUpdateSettings: Type.Optional(
      Type.Intersect([
        OSUpdateSettingsSchema,
        Type.Any({
          description:
            ' The settings for the OS update that needs to be performed on the directory. ',
        }),
      ]),
    ),
    CreateSnapshotBeforeUpdate: Type.Optional(
      Type.Intersect([
        CreateSnapshotBeforeUpdateSchema,
        Type.Any({
          description:
            ' The boolean that specifies if a snapshot for the directory needs to be taken before updating the directory. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDirectorySetupRequest' },
)

export type UpdateDirectorySetupRequest = Static<typeof UpdateDirectorySetupRequestSchema>

export const DirectoryInDesiredStateExceptionSchema = Type.Any({
  ref: 'DirectoryInDesiredStateException',
})

export type DirectoryInDesiredStateException = Static<typeof DirectoryInDesiredStateExceptionSchema>

export const UpdateNumberOfDomainControllersResultSchema = Type.Object(
  {},
  { ref: 'UpdateNumberOfDomainControllersResult' },
)

export type UpdateNumberOfDomainControllersResult = Static<
  typeof UpdateNumberOfDomainControllersResultSchema
>

export const UpdateNumberOfDomainControllersRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'Identifier of the directory to which the domain controllers will be added or removed.',
      }),
    ]),
    DesiredNumber: Type.Intersect([
      DesiredNumberOfDomainControllersSchema,
      Type.Any({ description: 'The number of domain controllers desired in the directory.' }),
    ]),
  },
  { ref: 'UpdateNumberOfDomainControllersRequest' },
)

export type UpdateNumberOfDomainControllersRequest = Static<
  typeof UpdateNumberOfDomainControllersRequestSchema
>

export const DomainControllerLimitExceededExceptionSchema = Type.Any({
  ref: 'DomainControllerLimitExceededException',
})

export type DomainControllerLimitExceededException = Static<
  typeof DomainControllerLimitExceededExceptionSchema
>

export const UpdateRadiusResultSchema = Type.Object(
  {},
  {
    ref: 'UpdateRadiusResult',
    description: 'Contains the results of the <a>UpdateRadius</a> operation.',
  },
)

export type UpdateRadiusResult = Static<typeof UpdateRadiusResultSchema>

export const UpdateRadiusRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({
        description:
          'The identifier of the directory for which to update the RADIUS server information.',
      }),
    ]),
    RadiusSettings: Type.Intersect([
      RadiusSettingsSchema,
      Type.Any({
        description:
          'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
      }),
    ]),
  },
  {
    ref: 'UpdateRadiusRequest',
    description: 'Contains the inputs for the <a>UpdateRadius</a> operation.',
  },
)

export type UpdateRadiusRequest = Static<typeof UpdateRadiusRequestSchema>

export const UpdateSettingsResultSchema = Type.Object(
  {
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({ description: 'The identifier of the directory.' }),
      ]),
    ),
  },
  { ref: 'UpdateSettingsResult' },
)

export type UpdateSettingsResult = Static<typeof UpdateSettingsResultSchema>

export const SettingSchema = Type.Object(
  {
    Name: Type.Intersect([
      DirectoryConfigurationSettingNameSchema,
      Type.Any({
        description:
          '<p>The name of the directory setting. For example:</p> <p> <code>TLS_1_0</code> </p>',
      }),
    ]),
    Value: Type.Intersect([
      DirectoryConfigurationSettingValueSchema,
      Type.Any({
        description:
          'The value of the directory setting for which to retrieve information. For example, for <code>TLS_1_0</code>, the valid values are: <code>Enable</code> and <code>Disable</code>.',
      }),
    ]),
  },
  {
    ref: 'Setting',
    description: 'Contains information about the configurable settings for a directory.',
  },
)

export type Setting = Static<typeof SettingSchema>

export const SettingsSchema = Type.Array(SettingSchema, { ref: 'Settings' })

export type Settings = Static<typeof SettingsSchema>

export const UpdateSettingsRequestSchema = Type.Object(
  {
    DirectoryId: Type.Intersect([
      DirectoryIdSchema,
      Type.Any({ description: 'The identifier of the directory for which to update settings.' }),
    ]),
    Settings: Type.Intersect([
      SettingsSchema,
      Type.Any({ description: 'The list of <a>Setting</a> objects.' }),
    ]),
  },
  { ref: 'UpdateSettingsRequest' },
)

export type UpdateSettingsRequest = Static<typeof UpdateSettingsRequestSchema>

export const IncompatibleSettingsExceptionSchema = Type.Any({
  ref: 'IncompatibleSettingsException',
})

export type IncompatibleSettingsException = Static<typeof IncompatibleSettingsExceptionSchema>

export const UnsupportedSettingsExceptionSchema = Type.Any({ ref: 'UnsupportedSettingsException' })

export type UnsupportedSettingsException = Static<typeof UnsupportedSettingsExceptionSchema>

export const RequestIdSchema = Type.String({
  ref: 'RequestId',
  pattern: '^([A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12})$',
  description: 'The Amazon Web Services request identifier.',
})

export type RequestId = Static<typeof RequestIdSchema>

export const UpdateTrustResultSchema = Type.Object(
  {
    RequestId: Type.Optional(RequestIdSchema),
    TrustId: Type.Optional(
      Type.Intersect([
        TrustIdSchema,
        Type.Any({ description: 'Identifier of the trust relationship.' }),
      ]),
    ),
  },
  { ref: 'UpdateTrustResult' },
)

export type UpdateTrustResult = Static<typeof UpdateTrustResultSchema>

export const UpdateTrustRequestSchema = Type.Object(
  {
    TrustId: Type.Intersect([
      TrustIdSchema,
      Type.Any({ description: 'Identifier of the trust relationship.' }),
    ]),
    SelectiveAuth: Type.Optional(
      Type.Intersect([
        SelectiveAuthSchema,
        Type.Any({ description: 'Updates selective authentication for the trust.' }),
      ]),
    ),
  },
  { ref: 'UpdateTrustRequest' },
)

export type UpdateTrustRequest = Static<typeof UpdateTrustRequestSchema>

export const VerifyTrustResultSchema = Type.Object(
  {
    TrustId: Type.Optional(
      Type.Intersect([
        TrustIdSchema,
        Type.Any({
          description: 'The unique Trust ID of the trust relationship that was verified.',
        }),
      ]),
    ),
  },
  { ref: 'VerifyTrustResult', description: 'Result of a VerifyTrust request.' },
)

export type VerifyTrustResult = Static<typeof VerifyTrustResultSchema>

export const VerifyTrustRequestSchema = Type.Object(
  {
    TrustId: Type.Intersect([
      TrustIdSchema,
      Type.Any({ description: 'The unique Trust ID of the trust relationship to verify.' }),
    ]),
  },
  {
    ref: 'VerifyTrustRequest',
    description:
      'Initiates the verification of an existing trust relationship between an Managed Microsoft AD directory and an external domain.',
  },
)

export type VerifyTrustRequest = Static<typeof VerifyTrustRequestSchema>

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
