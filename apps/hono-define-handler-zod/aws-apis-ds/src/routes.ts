import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CustomerIdSchema = z.string().regex(/^(\d{12})$/)

export type CustomerId = z.infer<typeof CustomerIdSchema>

export const DirectoryIdSchema = z.string().regex(/^d-[0-9a-f]{10}$/)

export type DirectoryId = z.infer<typeof DirectoryIdSchema>

export const ShareMethodSchema = z.enum(['ORGANIZATIONS', 'HANDSHAKE'])

export type ShareMethod = z.infer<typeof ShareMethodSchema>

export const ShareStatusSchema = z.enum([
  'Shared',
  'PendingAcceptance',
  'Rejected',
  'Rejecting',
  'RejectFailed',
  'Sharing',
  'ShareFailed',
  'Deleted',
  'Deleting',
])

export type ShareStatus = z.infer<typeof ShareStatusSchema>

export const NotesSchema = z.string().max(1024)

export type Notes = z.infer<typeof NotesSchema>

export const CreatedDateTimeSchema = z.iso.datetime({ offset: true })

export type CreatedDateTime = z.infer<typeof CreatedDateTimeSchema>

export const LastUpdatedDateTimeSchema = z.iso.datetime({ offset: true })

export type LastUpdatedDateTime = z.infer<typeof LastUpdatedDateTimeSchema>

export const SharedDirectorySchema = z
  .object({
    OwnerAccountId: z
      .intersection(
        CustomerIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier of the directory owner account, which contains the directory that has been shared to the consumer account.',
          }),
      )
      .exactOptional(),
    OwnerDirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({ description: 'Identifier of the directory in the directory owner account. ' }),
      )
      .exactOptional(),
    ShareMethod: z
      .intersection(
        ShareMethodSchema,
        z
          .any()
          .meta({
            description:
              'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a shared directory request (<code>HANDSHAKE</code>).',
          }),
      )
      .exactOptional(),
    SharedAccountId: z
      .intersection(
        CustomerIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier of the directory consumer account that has access to the shared directory (<code>OwnerDirectoryId</code>) in the directory owner account.',
          }),
      )
      .exactOptional(),
    SharedDirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account.',
          }),
      )
      .exactOptional(),
    ShareStatus: z
      .intersection(
        ShareStatusSchema,
        z
          .any()
          .meta({
            description: 'Current directory status of the shared Managed Microsoft AD directory.',
          }),
      )
      .exactOptional(),
    ShareNotes: z
      .intersection(
        NotesSchema,
        z
          .any()
          .meta({
            description:
              'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
          }),
      )
      .exactOptional(),
    CreatedDateTime: z
      .intersection(
        CreatedDateTimeSchema,
        z.any().meta({ description: 'The date and time that the shared directory was created.' }),
      )
      .exactOptional(),
    LastUpdatedDateTime: z
      .intersection(
        LastUpdatedDateTimeSchema,
        z
          .any()
          .meta({ description: 'The date and time that the shared directory was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Details about the shared directory in the directory owner account for which the share request in the directory consumer account has been accepted.',
  })

export type SharedDirectory = z.infer<typeof SharedDirectorySchema>

export const AcceptSharedDirectoryResultSchema = z.object({
  SharedDirectory: z
    .intersection(
      SharedDirectorySchema,
      z.any().meta({ description: 'The shared directory in the directory consumer account.' }),
    )
    .exactOptional(),
})

export type AcceptSharedDirectoryResult = z.infer<typeof AcceptSharedDirectoryResultSchema>

export const AcceptSharedDirectoryRequestSchema = z.object({
  SharedDirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account. ',
      }),
  ),
})

export type AcceptSharedDirectoryRequest = z.infer<typeof AcceptSharedDirectoryRequestSchema>

export const InvalidParameterExceptionSchema = z.any()

export type InvalidParameterException = z.infer<typeof InvalidParameterExceptionSchema>

export const EntityDoesNotExistExceptionSchema = z.any()

export type EntityDoesNotExistException = z.infer<typeof EntityDoesNotExistExceptionSchema>

export const DirectoryAlreadySharedExceptionSchema = z.any()

export type DirectoryAlreadySharedException = z.infer<typeof DirectoryAlreadySharedExceptionSchema>

export const ClientExceptionSchema = z.any()

export type ClientException = z.infer<typeof ClientExceptionSchema>

export const ServiceExceptionSchema = z.any()

export type ServiceException = z.infer<typeof ServiceExceptionSchema>

export const AddIpRoutesResultSchema = z.object({})

export type AddIpRoutesResult = z.infer<typeof AddIpRoutesResultSchema>

export const CidrIpSchema = z
  .string()
  .regex(
    /^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\/([1-9]|[1-2][0-9]|3[0-2]))$/,
  )

export type CidrIp = z.infer<typeof CidrIpSchema>

export const DescriptionSchema = z
  .string()
  .regex(/^([a-zA-Z0-9_])[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/)
  .min(0)
  .max(128)

export type Description = z.infer<typeof DescriptionSchema>

export const IpRouteSchema = z
  .object({
    CidrIp: z
      .intersection(
        CidrIpSchema,
        z
          .any()
          .meta({
            description:
              'IP address block using CIDR format, for example 10.0.0.0/24. This is often the address block of the DNS server used for your self-managed domain. For a single IP address use a CIDR address block with /32. For example 10.0.0.0/32.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Description of the address block.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'IP address block. This is often the address block of the DNS server used for your self-managed domain. ',
  })

export type IpRoute = z.infer<typeof IpRouteSchema>

export const IpRoutesSchema = z.array(IpRouteSchema)

export type IpRoutes = z.infer<typeof IpRoutesSchema>

export const UpdateSecurityGroupForDirectoryControllersSchema = z.boolean()

export type UpdateSecurityGroupForDirectoryControllers = z.infer<
  typeof UpdateSecurityGroupForDirectoryControllersSchema
>

export const AddIpRoutesRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({ description: 'Identifier (ID) of the directory to which to add the address block.' }),
  ),
  IpRoutes: z.intersection(
    IpRoutesSchema,
    z
      .any()
      .meta({
        description:
          'IP address blocks, using CIDR format, of the traffic to route. This is often the IP address block of the DNS server used for your self-managed domain.',
      }),
  ),
  UpdateSecurityGroupForDirectoryControllers: z
    .intersection(
      UpdateSecurityGroupForDirectoryControllersSchema,
      z
        .any()
        .meta({
          description:
            '<p>If set to true, updates the inbound and outbound rules of the security group that has the description: "Amazon Web Services created security group for <i>directory ID</i> directory controllers." Following are the new rules: </p> <p>Inbound:</p> <ul> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 88, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 123, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 138, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 389, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 464, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom UDP Rule, Protocol: UDP, Range: 445, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 88, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 135, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 445, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 464, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 636, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 1024-65535, Source: 0.0.0.0/0</p> </li> <li> <p>Type: Custom TCP Rule, Protocol: TCP, Range: 3268-33269, Source: 0.0.0.0/0</p> </li> <li> <p>Type: DNS (UDP), Protocol: UDP, Range: 53, Source: 0.0.0.0/0</p> </li> <li> <p>Type: DNS (TCP), Protocol: TCP, Range: 53, Source: 0.0.0.0/0</p> </li> <li> <p>Type: LDAP, Protocol: TCP, Range: 389, Source: 0.0.0.0/0</p> </li> <li> <p>Type: All ICMP, Protocol: All, Range: N/A, Source: 0.0.0.0/0</p> </li> </ul> <p/> <p>Outbound:</p> <ul> <li> <p>Type: All traffic, Protocol: All, Range: All, Destination: 0.0.0.0/0</p> </li> </ul> <p>These security rules impact an internal network interface that is not exposed publicly.</p>',
        }),
    )
    .exactOptional(),
})

export type AddIpRoutesRequest = z.infer<typeof AddIpRoutesRequestSchema>

export const EntityAlreadyExistsExceptionSchema = z.any()

export type EntityAlreadyExistsException = z.infer<typeof EntityAlreadyExistsExceptionSchema>

export const DirectoryUnavailableExceptionSchema = z.any()

export type DirectoryUnavailableException = z.infer<typeof DirectoryUnavailableExceptionSchema>

export const IpRouteLimitExceededExceptionSchema = z.any()

export type IpRouteLimitExceededException = z.infer<typeof IpRouteLimitExceededExceptionSchema>

export const AddRegionResultSchema = z.object({})

export type AddRegionResult = z.infer<typeof AddRegionResultSchema>

export const RegionNameSchema = z.string().min(8).max(32)

export type RegionName = z.infer<typeof RegionNameSchema>

export const VpcIdSchema = z.string().regex(/^(vpc-[0-9a-f]{8}|vpc-[0-9a-f]{17})$/)

export type VpcId = z.infer<typeof VpcIdSchema>

export const SubnetIdSchema = z.string().regex(/^(subnet-[0-9a-f]{8}|subnet-[0-9a-f]{17})$/)

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetIdsSchema = z.array(SubnetIdSchema)

export type SubnetIds = z.infer<typeof SubnetIdsSchema>

export const DirectoryVpcSettingsSchema = z
  .object({
    VpcId: z.intersection(
      VpcIdSchema,
      z.any().meta({ description: 'The identifier of the VPC in which to create the directory.' }),
    ),
    SubnetIds: z.intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            'The identifiers of the subnets for the directory servers. The two subnets must be in different Availability Zones. Directory Service creates a directory server and a DNS server in each of these subnets.',
        }),
    ),
  })
  .meta({
    description:
      'Contains VPC information for the <a>CreateDirectory</a> or <a>CreateMicrosoftAD</a> operation.',
  })

export type DirectoryVpcSettings = z.infer<typeof DirectoryVpcSettingsSchema>

export const AddRegionRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the directory to which you want to add Region replication.',
      }),
  ),
  RegionName: z.intersection(
    RegionNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the Region where you want to add domain controllers for replication. For example, <code>us-east-1</code>.',
      }),
  ),
  VPCSettings: DirectoryVpcSettingsSchema,
})

export type AddRegionRequest = z.infer<typeof AddRegionRequestSchema>

export const DirectoryAlreadyInRegionExceptionSchema = z.any()

export type DirectoryAlreadyInRegionException = z.infer<
  typeof DirectoryAlreadyInRegionExceptionSchema
>

export const UnsupportedOperationExceptionSchema = z.any()

export type UnsupportedOperationException = z.infer<typeof UnsupportedOperationExceptionSchema>

export const DirectoryDoesNotExistExceptionSchema = z.any()

export type DirectoryDoesNotExistException = z.infer<typeof DirectoryDoesNotExistExceptionSchema>

export const RegionLimitExceededExceptionSchema = z.any()

export type RegionLimitExceededException = z.infer<typeof RegionLimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const AddTagsToResourceResultSchema = z.object({})

export type AddTagsToResourceResult = z.infer<typeof AddTagsToResourceResultSchema>

export const ResourceIdSchema = z.string().regex(/^[d]-[0-9a-f]{10}$/)

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            "Required name of the tag. The string value can be Unicode characters and cannot be prefixed with \"aws:\". The string can contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            "The optional value of the tag. The string value can be Unicode characters. The string can contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-' (Java regex: \"^([\\\\p{L}\\\\p{Z}\\\\p{N}_.:/=+\\\\-]*)$\").",
        }),
    ),
  })
  .meta({ description: 'Metadata assigned to a directory consisting of a key-value pair.' })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema)

export type Tags = z.infer<typeof TagsSchema>

export const AddTagsToResourceRequestSchema = z.object({
  ResourceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'Identifier (ID) for the directory to which to add the tag.' }),
  ),
  Tags: z.intersection(
    TagsSchema,
    z.any().meta({ description: 'The tags to be assigned to the directory.' }),
  ),
})

export type AddTagsToResourceRequest = z.infer<typeof AddTagsToResourceRequestSchema>

export const TagLimitExceededExceptionSchema = z.any()

export type TagLimitExceededException = z.infer<typeof TagLimitExceededExceptionSchema>

export const CancelSchemaExtensionResultSchema = z.object({})

export type CancelSchemaExtensionResult = z.infer<typeof CancelSchemaExtensionResultSchema>

export const SchemaExtensionIdSchema = z.string().regex(/^e-[0-9a-f]{10}$/)

export type SchemaExtensionId = z.infer<typeof SchemaExtensionIdSchema>

export const CancelSchemaExtensionRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the directory whose schema extension will be canceled.',
      }),
  ),
  SchemaExtensionId: z.intersection(
    SchemaExtensionIdSchema,
    z.any().meta({ description: 'The identifier of the schema extension that will be canceled.' }),
  ),
})

export type CancelSchemaExtensionRequest = z.infer<typeof CancelSchemaExtensionRequestSchema>

export const ConnectDirectoryResultSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z.any().meta({ description: 'The identifier of the new directory.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the results of the <a>ConnectDirectory</a> operation.' })

export type ConnectDirectoryResult = z.infer<typeof ConnectDirectoryResultSchema>

export const DirectoryNameSchema = z.string().regex(/^([a-zA-Z0-9]+[\\.-])+([a-zA-Z0-9])+$/)

export type DirectoryName = z.infer<typeof DirectoryNameSchema>

export const DirectoryShortNameSchema = z.string().regex(/^[^\\/:*?"<>|.]+[^\\/:*?"<>|]*$/)

export type DirectoryShortName = z.infer<typeof DirectoryShortNameSchema>

export const ConnectPasswordSchema = z.string().min(1).max(128)

export type ConnectPassword = z.infer<typeof ConnectPasswordSchema>

export const DirectorySizeSchema = z.enum(['Small', 'Large'])

export type DirectorySize = z.infer<typeof DirectorySizeSchema>

export const IpAddrSchema = z
  .string()
  .regex(
    /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/,
  )

export type IpAddr = z.infer<typeof IpAddrSchema>

export const DnsIpAddrsSchema = z.array(IpAddrSchema)

export type DnsIpAddrs = z.infer<typeof DnsIpAddrsSchema>

export const UserNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9._-]+/)
  .min(1)

export type UserName = z.infer<typeof UserNameSchema>

export const DirectoryConnectSettingsSchema = z
  .object({
    VpcId: z.intersection(
      VpcIdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the VPC in which the AD Connector is created.' }),
    ),
    SubnetIds: z.intersection(
      SubnetIdsSchema,
      z
        .any()
        .meta({
          description:
            'A list of subnet identifiers in the VPC in which the AD Connector is created.',
        }),
    ),
    CustomerDnsIps: z.intersection(
      DnsIpAddrsSchema,
      z
        .any()
        .meta({
          description:
            'A list of one or more IP addresses of DNS servers or domain controllers in your self-managed directory.',
        }),
    ),
    CustomerUserName: z.intersection(
      UserNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The user name of an account in your self-managed directory that is used to connect to the directory. This account must have the following permissions:</p> <ul> <li> <p>Read users and groups</p> </li> <li> <p>Create computer objects</p> </li> <li> <p>Join computers to the domain</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      'Contains information for the <a>ConnectDirectory</a> operation when an AD Connector directory is being created.',
  })

export type DirectoryConnectSettings = z.infer<typeof DirectoryConnectSettingsSchema>

export const ConnectDirectoryRequestSchema = z
  .object({
    Name: z.intersection(
      DirectoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified name of your self-managed directory, such as <code>corp.example.com</code>.',
        }),
    ),
    ShortName: z
      .intersection(
        DirectoryShortNameSchema,
        z
          .any()
          .meta({
            description:
              'The NetBIOS name of your self-managed directory, such as <code>CORP</code>.',
          }),
      )
      .exactOptional(),
    Password: z.intersection(
      ConnectPasswordSchema,
      z.any().meta({ description: 'The password for your self-managed user account.' }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description for the directory.' }),
      )
      .exactOptional(),
    Size: z.intersection(
      DirectorySizeSchema,
      z.any().meta({ description: 'The size of the directory.' }),
    ),
    ConnectSettings: z.intersection(
      DirectoryConnectSettingsSchema,
      z
        .any()
        .meta({
          description:
            'A <a>DirectoryConnectSettings</a> object that contains additional information for the operation.',
        }),
    ),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The tags to be assigned to AD Connector.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the inputs for the <a>ConnectDirectory</a> operation.' })

export type ConnectDirectoryRequest = z.infer<typeof ConnectDirectoryRequestSchema>

export const DirectoryLimitExceededExceptionSchema = z.any()

export type DirectoryLimitExceededException = z.infer<typeof DirectoryLimitExceededExceptionSchema>

export const AliasNameSchema = z
  .string()
  .regex(/^(?!D-|d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*/)
  .min(1)
  .max(62)

export type AliasName = z.infer<typeof AliasNameSchema>

export const CreateAliasResultSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z.any().meta({ description: 'The identifier of the directory.' }),
      )
      .exactOptional(),
    Alias: z
      .intersection(AliasNameSchema, z.any().meta({ description: 'The alias for the directory.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the results of the <a>CreateAlias</a> operation.' })

export type CreateAliasResult = z.infer<typeof CreateAliasResultSchema>

export const CreateAliasRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({ description: 'The identifier of the directory for which to create the alias.' }),
    ),
    Alias: z.intersection(
      AliasNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The requested alias.</p> <p>The alias must be unique amongst all aliases in Amazon Web Services. This operation throws an <code>EntityAlreadyExistsException</code> error if the alias already exists.</p>',
        }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>CreateAlias</a> operation.' })

export type CreateAliasRequest = z.infer<typeof CreateAliasRequestSchema>

export const SIDSchema = z
  .string()
  .regex(/[&\w+-.@]+/)
  .min(1)
  .max(256)

export type SID = z.infer<typeof SIDSchema>

export const ComputerNameSchema = z.string().min(1).max(15)

export type ComputerName = z.infer<typeof ComputerNameSchema>

export const AttributeNameSchema = z.string().min(1)

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const AttributeValueSchema = z.string()

export type AttributeValue = z.infer<typeof AttributeValueSchema>

export const AttributeSchema = z
  .object({
    Name: z
      .intersection(
        AttributeNameSchema,
        z.any().meta({ description: 'The name of the attribute.' }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        AttributeValueSchema,
        z.any().meta({ description: 'The value of the attribute.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a named directory attribute.' })

export type Attribute = z.infer<typeof AttributeSchema>

export const AttributesSchema = z.array(AttributeSchema)

export type Attributes = z.infer<typeof AttributesSchema>

export const ComputerSchema = z
  .object({
    ComputerId: z
      .intersection(SIDSchema, z.any().meta({ description: 'The identifier of the computer.' }))
      .exactOptional(),
    ComputerName: z
      .intersection(ComputerNameSchema, z.any().meta({ description: 'The computer name.' }))
      .exactOptional(),
    ComputerAttributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description:
              'An array of <a>Attribute</a> objects containing the LDAP attributes that belong to the computer account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a computer account in a directory.' })

export type Computer = z.infer<typeof ComputerSchema>

export const CreateComputerResultSchema = z
  .object({
    Computer: z
      .intersection(
        ComputerSchema,
        z
          .any()
          .meta({ description: 'A <a>Computer</a> object that represents the computer account.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the results for the <a>CreateComputer</a> operation.' })

export type CreateComputerResult = z.infer<typeof CreateComputerResultSchema>

export const ComputerPasswordSchema = z
  .string()
  .regex(/[\u0020-\u00FF]+/)
  .min(8)
  .max(64)

export type ComputerPassword = z.infer<typeof ComputerPasswordSchema>

export const OrganizationalUnitDNSchema = z.string().min(1).max(2000)

export type OrganizationalUnitDN = z.infer<typeof OrganizationalUnitDNSchema>

export const CreateComputerRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the directory in which to create the computer account.',
        }),
    ),
    ComputerName: z.intersection(
      ComputerNameSchema,
      z.any().meta({ description: 'The name of the computer account.' }),
    ),
    Password: z.intersection(
      ComputerPasswordSchema,
      z
        .any()
        .meta({
          description:
            'A one-time password that is used to join the computer to the directory. You should generate a random, strong password to use for this parameter.',
        }),
    ),
    OrganizationalUnitDistinguishedName: z
      .intersection(
        OrganizationalUnitDNSchema,
        z
          .any()
          .meta({
            description:
              'The fully-qualified distinguished name of the organizational unit to place the computer account in.',
          }),
      )
      .exactOptional(),
    ComputerAttributes: z
      .intersection(
        AttributesSchema,
        z
          .any()
          .meta({
            description:
              'An array of <a>Attribute</a> objects that contain any LDAP attributes to apply to the computer account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the inputs for the <a>CreateComputer</a> operation.' })

export type CreateComputerRequest = z.infer<typeof CreateComputerRequestSchema>

export const AuthenticationFailedExceptionSchema = z.any()

export type AuthenticationFailedException = z.infer<typeof AuthenticationFailedExceptionSchema>

export const CreateConditionalForwarderResultSchema = z
  .object({})
  .meta({ description: 'The result of a CreateConditinalForwarder request.' })

export type CreateConditionalForwarderResult = z.infer<
  typeof CreateConditionalForwarderResultSchema
>

export const RemoteDomainNameSchema = z.string().regex(/^([a-zA-Z0-9]+[\\.-])+([a-zA-Z0-9])+[.]?$/)

export type RemoteDomainName = z.infer<typeof RemoteDomainNameSchema>

export const CreateConditionalForwarderRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'The directory ID of the Amazon Web Services directory for which you are creating the conditional forwarder.',
        }),
    ),
    RemoteDomainName: z.intersection(
      RemoteDomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified domain name (FQDN) of the remote domain with which you will set up a trust relationship.',
        }),
    ),
    DnsIpAddrs: z.intersection(
      DnsIpAddrsSchema,
      z
        .any()
        .meta({
          description:
            'The IP addresses of the remote DNS server associated with RemoteDomainName.',
        }),
    ),
  })
  .meta({
    description:
      'Initiates the creation of a conditional forwarder for your Directory Service for Microsoft Active Directory. Conditional forwarders are required in order to set up a trust relationship with another domain.',
  })

export type CreateConditionalForwarderRequest = z.infer<
  typeof CreateConditionalForwarderRequestSchema
>

export const CreateDirectoryResultSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z.any().meta({ description: 'The identifier of the directory that was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the results of the <a>CreateDirectory</a> operation.' })

export type CreateDirectoryResult = z.infer<typeof CreateDirectoryResultSchema>

export const PasswordSchema = z
  .string()
  .regex(
    /(?=^.{8,64}$)((?=.*\d)(?=.*[A-Z])(?=.*[a-z])|(?=.*\d)(?=.*[^A-Za-z0-9\s])(?=.*[a-z])|(?=.*[^A-Za-z0-9\s])(?=.*[A-Z])(?=.*[a-z])|(?=.*\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9\s]))^.*/,
  )

export type Password = z.infer<typeof PasswordSchema>

export const CreateDirectoryRequestSchema = z
  .object({
    Name: z.intersection(
      DirectoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified name for the directory, such as <code>corp.example.com</code>.',
        }),
    ),
    ShortName: z
      .intersection(
        DirectoryShortNameSchema,
        z
          .any()
          .meta({ description: 'The NetBIOS name of the directory, such as <code>CORP</code>.' }),
      )
      .exactOptional(),
    Password: z.intersection(
      PasswordSchema,
      z
        .any()
        .meta({
          description:
            '<p>The password for the directory administrator. The directory creation process creates a directory administrator account with the user name <code>Administrator</code> and this password.</p> <p>If you need to change the password for the administrator account, you can use the <a>ResetUserPassword</a> API call.</p> <p>The regex pattern for this string is made up of the following conditions:</p> <ul> <li> <p>Length (?=^.{8,64}$) – Must be between 8 and 64 characters</p> </li> </ul> <p>AND any 3 of the following password complexity rules required by Active Directory:</p> <ul> <li> <p>Numbers and upper case and lowercase (?=.*\\d)(?=.*[A-Z])(?=.*[a-z])</p> </li> <li> <p>Numbers and special characters and lower case (?=.*\\d)(?=.*[^A-Za-z0-9\\s])(?=.*[a-z])</p> </li> <li> <p>Special characters and upper case and lower case (?=.*[^A-Za-z0-9\\s])(?=.*[A-Z])(?=.*[a-z])</p> </li> <li> <p>Numbers and upper case and special characters (?=.*\\d)(?=.*[A-Z])(?=.*[^A-Za-z0-9\\s])</p> </li> </ul> <p>For additional information about how Active Directory passwords are enforced, see <a href="https://docs.microsoft.com/en-us/windows/security/threat-protection/security-policy-settings/password-must-meet-complexity-requirements">Password must meet complexity requirements</a> on the Microsoft website.</p>',
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description for the directory.' }),
      )
      .exactOptional(),
    Size: z.intersection(
      DirectorySizeSchema,
      z.any().meta({ description: 'The size of the directory.' }),
    ),
    VpcSettings: z
      .intersection(
        DirectoryVpcSettingsSchema,
        z
          .any()
          .meta({
            description:
              'A <a>DirectoryVpcSettings</a> object that contains additional information for the operation.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z.any().meta({ description: 'The tags to be assigned to the Simple AD directory.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the inputs for the <a>CreateDirectory</a> operation. ' })

export type CreateDirectoryRequest = z.infer<typeof CreateDirectoryRequestSchema>

export const CreateLogSubscriptionResultSchema = z.object({})

export type CreateLogSubscriptionResult = z.infer<typeof CreateLogSubscriptionResultSchema>

export const LogGroupNameSchema = z
  .string()
  .regex(/[-._\/#A-Za-z0-9]+/)
  .min(1)
  .max(512)

export type LogGroupName = z.infer<typeof LogGroupNameSchema>

export const CreateLogSubscriptionRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'Identifier of the directory to which you want to subscribe and receive real-time logs to your specified CloudWatch log group.',
      }),
  ),
  LogGroupName: z.intersection(
    LogGroupNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the CloudWatch log group where the real-time domain controller logs are forwarded.',
      }),
  ),
})

export type CreateLogSubscriptionRequest = z.infer<typeof CreateLogSubscriptionRequestSchema>

export const InsufficientPermissionsExceptionSchema = z.any()

export type InsufficientPermissionsException = z.infer<
  typeof InsufficientPermissionsExceptionSchema
>

export const CreateMicrosoftADResultSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z.any().meta({ description: 'The identifier of the directory that was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Result of a CreateMicrosoftAD request.' })

export type CreateMicrosoftADResult = z.infer<typeof CreateMicrosoftADResultSchema>

export const DirectoryEditionSchema = z.enum(['Enterprise', 'Standard'])

export type DirectoryEdition = z.infer<typeof DirectoryEditionSchema>

export const CreateMicrosoftADRequestSchema = z
  .object({
    Name: z.intersection(
      DirectoryNameSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified domain name for the Managed Microsoft AD directory, such as <code>corp.example.com</code>. This name will resolve inside your VPC only. It does not need to be publicly resolvable.',
        }),
    ),
    ShortName: z
      .intersection(
        DirectoryShortNameSchema,
        z
          .any()
          .meta({
            description:
              "The NetBIOS name for your domain, such as <code>CORP</code>. If you don't specify a NetBIOS name, it will default to the first part of your directory DNS. For example, <code>CORP</code> for the directory DNS <code>corp.example.com</code>. ",
          }),
      )
      .exactOptional(),
    Password: z.intersection(
      PasswordSchema,
      z
        .any()
        .meta({
          description:
            '<p>The password for the default administrative user named <code>Admin</code>.</p> <p>If you need to change the password for the administrator account, you can use the <a>ResetUserPassword</a> API call.</p>',
        }),
    ),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A description for the directory. This label will appear on the Amazon Web Services console <code>Directory Details</code> page after the directory is created.',
          }),
      )
      .exactOptional(),
    VpcSettings: z.intersection(
      DirectoryVpcSettingsSchema,
      z
        .any()
        .meta({
          description:
            'Contains VPC information for the <a>CreateDirectory</a> or <a>CreateMicrosoftAD</a> operation.',
        }),
    ),
    Edition: z
      .intersection(
        DirectoryEditionSchema,
        z
          .any()
          .meta({
            description:
              'Managed Microsoft AD is available in two editions: <code>Standard</code> and <code>Enterprise</code>. <code>Enterprise</code> is the default.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({ description: 'The tags to be assigned to the Managed Microsoft AD directory.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Creates an Managed Microsoft AD directory.' })

export type CreateMicrosoftADRequest = z.infer<typeof CreateMicrosoftADRequestSchema>

export const SnapshotIdSchema = z.string().regex(/^s-[0-9a-f]{10}$/)

export type SnapshotId = z.infer<typeof SnapshotIdSchema>

export const CreateSnapshotResultSchema = z
  .object({
    SnapshotId: z
      .intersection(
        SnapshotIdSchema,
        z.any().meta({ description: 'The identifier of the snapshot that was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the results of the <a>CreateSnapshot</a> operation.' })

export type CreateSnapshotResult = z.infer<typeof CreateSnapshotResultSchema>

export const SnapshotNameSchema = z
  .string()
  .regex(/^([a-zA-Z0-9_])[\\a-zA-Z0-9_@#%*+=:?.\/!\s-]*$/)
  .min(0)
  .max(128)

export type SnapshotName = z.infer<typeof SnapshotNameSchema>

export const CreateSnapshotRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z.any().meta({ description: 'The identifier of the directory of which to take a snapshot.' }),
    ),
    Name: z
      .intersection(
        SnapshotNameSchema,
        z.any().meta({ description: 'The descriptive name to apply to the snapshot.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the inputs for the <a>CreateSnapshot</a> operation.' })

export type CreateSnapshotRequest = z.infer<typeof CreateSnapshotRequestSchema>

export const SnapshotLimitExceededExceptionSchema = z.any()

export type SnapshotLimitExceededException = z.infer<typeof SnapshotLimitExceededExceptionSchema>

export const TrustIdSchema = z.string().regex(/^t-[0-9a-f]{10}$/)

export type TrustId = z.infer<typeof TrustIdSchema>

export const CreateTrustResultSchema = z
  .object({
    TrustId: z
      .intersection(
        TrustIdSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the trust relationship that was created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result of a CreateTrust request.' })

export type CreateTrustResult = z.infer<typeof CreateTrustResultSchema>

export const TrustPasswordSchema = z
  .string()
  .regex(/^(\p{LD}|\p{Punct}| )+$/u)
  .min(1)
  .max(128)

export type TrustPassword = z.infer<typeof TrustPasswordSchema>

export const TrustDirectionSchema = z.enum(['One-Way: Outgoing', 'One-Way: Incoming', 'Two-Way'])

export type TrustDirection = z.infer<typeof TrustDirectionSchema>

export const TrustTypeSchema = z.enum(['Forest', 'External'])

export type TrustType = z.infer<typeof TrustTypeSchema>

export const SelectiveAuthSchema = z.enum(['Enabled', 'Disabled'])

export type SelectiveAuth = z.infer<typeof SelectiveAuthSchema>

export const CreateTrustRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Directory ID of the Managed Microsoft AD directory for which to establish the trust relationship.',
        }),
    ),
    RemoteDomainName: z.intersection(
      RemoteDomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The Fully Qualified Domain Name (FQDN) of the external domain for which to create the trust relationship.',
        }),
    ),
    TrustPassword: z.intersection(
      TrustPasswordSchema,
      z
        .any()
        .meta({
          description:
            'The trust password. The must be the same password that was used when creating the trust relationship on the external domain.',
        }),
    ),
    TrustDirection: z.intersection(
      TrustDirectionSchema,
      z.any().meta({ description: 'The direction of the trust relationship.' }),
    ),
    TrustType: z
      .intersection(
        TrustTypeSchema,
        z
          .any()
          .meta({
            description: 'The trust relationship type. <code>Forest</code> is the default.',
          }),
      )
      .exactOptional(),
    ConditionalForwarderIpAddrs: z
      .intersection(
        DnsIpAddrsSchema,
        z
          .any()
          .meta({
            description:
              'The IP addresses of the remote DNS server associated with RemoteDomainName.',
          }),
      )
      .exactOptional(),
    SelectiveAuth: z
      .intersection(
        SelectiveAuthSchema,
        z
          .any()
          .meta({
            description: 'Optional parameter to enable selective authentication for the trust.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Directory Service for Microsoft Active Directory allows you to configure trust relationships. For example, you can establish a trust between your Managed Microsoft AD directory, and your existing self-managed Microsoft Active Directory. This would allow you to provide users and groups access to resources in either domain, with a single set of credentials.</p> <p>This action initiates the creation of the Amazon Web Services side of a trust relationship between an Managed Microsoft AD directory and an external domain.</p>',
  })

export type CreateTrustRequest = z.infer<typeof CreateTrustRequestSchema>

export const DeleteConditionalForwarderResultSchema = z
  .object({})
  .meta({ description: 'The result of a DeleteConditionalForwarder request.' })

export type DeleteConditionalForwarderResult = z.infer<
  typeof DeleteConditionalForwarderResultSchema
>

export const DeleteConditionalForwarderRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description: 'The directory ID for which you are deleting the conditional forwarder.',
        }),
    ),
    RemoteDomainName: z.intersection(
      RemoteDomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified domain name (FQDN) of the remote domain with which you are deleting the conditional forwarder.',
        }),
    ),
  })
  .meta({ description: 'Deletes a conditional forwarder.' })

export type DeleteConditionalForwarderRequest = z.infer<
  typeof DeleteConditionalForwarderRequestSchema
>

export const DeleteDirectoryResultSchema = z
  .object({
    DirectoryId: z
      .intersection(DirectoryIdSchema, z.any().meta({ description: 'The directory identifier.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains the results of the <a>DeleteDirectory</a> operation.' })

export type DeleteDirectoryResult = z.infer<typeof DeleteDirectoryResultSchema>

export const DeleteDirectoryRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z.any().meta({ description: 'The identifier of the directory to delete.' }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>DeleteDirectory</a> operation.' })

export type DeleteDirectoryRequest = z.infer<typeof DeleteDirectoryRequestSchema>

export const DeleteLogSubscriptionResultSchema = z.object({})

export type DeleteLogSubscriptionResult = z.infer<typeof DeleteLogSubscriptionResultSchema>

export const DeleteLogSubscriptionRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description: 'Identifier of the directory whose log subscription you want to delete.',
      }),
  ),
})

export type DeleteLogSubscriptionRequest = z.infer<typeof DeleteLogSubscriptionRequestSchema>

export const DeleteSnapshotResultSchema = z
  .object({
    SnapshotId: z
      .intersection(
        SnapshotIdSchema,
        z.any().meta({ description: 'The identifier of the directory snapshot that was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the results of the <a>DeleteSnapshot</a> operation.' })

export type DeleteSnapshotResult = z.infer<typeof DeleteSnapshotResultSchema>

export const DeleteSnapshotRequestSchema = z
  .object({
    SnapshotId: z.intersection(
      SnapshotIdSchema,
      z.any().meta({ description: 'The identifier of the directory snapshot to be deleted.' }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>DeleteSnapshot</a> operation.' })

export type DeleteSnapshotRequest = z.infer<typeof DeleteSnapshotRequestSchema>

export const DeleteTrustResultSchema = z
  .object({
    TrustId: z
      .intersection(
        TrustIdSchema,
        z.any().meta({ description: 'The Trust ID of the trust relationship that was deleted.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result of a DeleteTrust request.' })

export type DeleteTrustResult = z.infer<typeof DeleteTrustResultSchema>

export const DeleteAssociatedConditionalForwarderSchema = z.boolean()

export type DeleteAssociatedConditionalForwarder = z.infer<
  typeof DeleteAssociatedConditionalForwarderSchema
>

export const DeleteTrustRequestSchema = z
  .object({
    TrustId: z.intersection(
      TrustIdSchema,
      z.any().meta({ description: 'The Trust ID of the trust relationship to be deleted.' }),
    ),
    DeleteAssociatedConditionalForwarder: z
      .intersection(
        DeleteAssociatedConditionalForwarderSchema,
        z
          .any()
          .meta({ description: 'Delete a conditional forwarder as part of a DeleteTrustRequest.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Deletes the local side of an existing trust relationship between the Managed Microsoft AD directory and the external domain.',
  })

export type DeleteTrustRequest = z.infer<typeof DeleteTrustRequestSchema>

export const DeregisterCertificateResultSchema = z.object({})

export type DeregisterCertificateResult = z.infer<typeof DeregisterCertificateResultSchema>

export const CertificateIdSchema = z.string().regex(/^c-[0-9a-f]{10}$/)

export type CertificateId = z.infer<typeof CertificateIdSchema>

export const DeregisterCertificateRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  CertificateId: z.intersection(
    CertificateIdSchema,
    z.any().meta({ description: 'The identifier of the certificate.' }),
  ),
})

export type DeregisterCertificateRequest = z.infer<typeof DeregisterCertificateRequestSchema>

export const CertificateDoesNotExistExceptionSchema = z.any()

export type CertificateDoesNotExistException = z.infer<
  typeof CertificateDoesNotExistExceptionSchema
>

export const CertificateInUseExceptionSchema = z.any()

export type CertificateInUseException = z.infer<typeof CertificateInUseExceptionSchema>

export const DeregisterEventTopicResultSchema = z
  .object({})
  .meta({ description: 'The result of a DeregisterEventTopic request.' })

export type DeregisterEventTopicResult = z.infer<typeof DeregisterEventTopicResultSchema>

export const TopicNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_-]+/)
  .min(1)
  .max(256)

export type TopicName = z.infer<typeof TopicNameSchema>

export const DeregisterEventTopicRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Directory ID to remove as a publisher. This directory will no longer send messages to the specified Amazon SNS topic.',
        }),
    ),
    TopicName: z.intersection(
      TopicNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon SNS topic from which to remove the directory as a publisher.',
        }),
    ),
  })
  .meta({
    description:
      'Removes the specified directory as a publisher to the specified Amazon SNS topic.',
  })

export type DeregisterEventTopicRequest = z.infer<typeof DeregisterEventTopicRequestSchema>

export const CertificateStateSchema = z.enum([
  'Registering',
  'Registered',
  'RegisterFailed',
  'Deregistering',
  'Deregistered',
  'DeregisterFailed',
])

export type CertificateState = z.infer<typeof CertificateStateSchema>

export const CertificateStateReasonSchema = z.string()

export type CertificateStateReason = z.infer<typeof CertificateStateReasonSchema>

export const CertificateCNSchema = z.string()

export type CertificateCN = z.infer<typeof CertificateCNSchema>

export const CertificateRegisteredDateTimeSchema = z.iso.datetime({ offset: true })

export type CertificateRegisteredDateTime = z.infer<typeof CertificateRegisteredDateTimeSchema>

export const CertificateExpiryDateTimeSchema = z.iso.datetime({ offset: true })

export type CertificateExpiryDateTime = z.infer<typeof CertificateExpiryDateTimeSchema>

export const CertificateTypeSchema = z.enum(['ClientCertAuth', 'ClientLDAPS'])

export type CertificateType = z.infer<typeof CertificateTypeSchema>

export const OCSPUrlSchema = z
  .string()
  .regex(/^(https?|ftp|file|ldaps?):\/\/[-a-zA-Z0-9+&@#\/%?=~_|!:,.;()]*[-a-zA-Z0-9+&@#\/%=~_|()]/)
  .min(1)
  .max(1024)

export type OCSPUrl = z.infer<typeof OCSPUrlSchema>

export const ClientCertAuthSettingsSchema = z
  .object({
    OCSPUrl: z
      .intersection(
        OCSPUrlSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the URL of the default OCSP server used to check for revocation status. A secondary value to any OCSP address found in the AIA extension of the user certificate.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the client certificate authentication settings for the <code>RegisterCertificate</code> and <code>DescribeCertificate</code> operations. ',
  })

export type ClientCertAuthSettings = z.infer<typeof ClientCertAuthSettingsSchema>

export const CertificateSchema = z
  .object({
    CertificateId: z
      .intersection(
        CertificateIdSchema,
        z.any().meta({ description: 'The identifier of the certificate.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        CertificateStateSchema,
        z.any().meta({ description: 'The state of the certificate.' }),
      )
      .exactOptional(),
    StateReason: z
      .intersection(
        CertificateStateReasonSchema,
        z.any().meta({ description: 'Describes a state change for the certificate.' }),
      )
      .exactOptional(),
    CommonName: z
      .intersection(
        CertificateCNSchema,
        z.any().meta({ description: 'The common name for the certificate.' }),
      )
      .exactOptional(),
    RegisteredDateTime: z
      .intersection(
        CertificateRegisteredDateTimeSchema,
        z.any().meta({ description: 'The date and time that the certificate was registered.' }),
      )
      .exactOptional(),
    ExpiryDateTime: z
      .intersection(
        CertificateExpiryDateTimeSchema,
        z.any().meta({ description: 'The date and time when the certificate will expire.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        CertificateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
          }),
      )
      .exactOptional(),
    ClientCertAuthSettings: z
      .intersection(
        ClientCertAuthSettingsSchema,
        z
          .any()
          .meta({
            description:
              'A <code>ClientCertAuthSettings</code> object that contains client certificate authentication settings.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the certificate.' })

export type Certificate = z.infer<typeof CertificateSchema>

export const DescribeCertificateResultSchema = z.object({
  Certificate: z
    .intersection(
      CertificateSchema,
      z
        .any()
        .meta({
          description:
            'Information about the certificate, including registered date time, certificate state, the reason for the state, expiration date time, and certificate common name.',
        }),
    )
    .exactOptional(),
})

export type DescribeCertificateResult = z.infer<typeof DescribeCertificateResultSchema>

export const DescribeCertificateRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  CertificateId: z.intersection(
    CertificateIdSchema,
    z.any().meta({ description: 'The identifier of the certificate.' }),
  ),
})

export type DescribeCertificateRequest = z.infer<typeof DescribeCertificateRequestSchema>

export const ClientAuthenticationTypeSchema = z.enum(['SmartCard', 'SmartCardOrPassword'])

export type ClientAuthenticationType = z.infer<typeof ClientAuthenticationTypeSchema>

export const ClientAuthenticationStatusSchema = z.enum(['Enabled', 'Disabled'])

export type ClientAuthenticationStatus = z.infer<typeof ClientAuthenticationStatusSchema>

export const ClientAuthenticationSettingInfoSchema = z
  .object({
    Type: z
      .intersection(
        ClientAuthenticationTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of client authentication for the specified directory. If no type is specified, a list of all client authentication types that are supported for the directory is retrieved. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ClientAuthenticationStatusSchema,
        z
          .any()
          .meta({
            description:
              'Whether the client authentication type is enabled or disabled for the specified directory.',
          }),
      )
      .exactOptional(),
    LastUpdatedDateTime: z
      .intersection(
        LastUpdatedDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the status of the client authentication type was last updated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about a client authentication method for a directory.',
  })

export type ClientAuthenticationSettingInfo = z.infer<typeof ClientAuthenticationSettingInfoSchema>

export const ClientAuthenticationSettingsInfoSchema = z.array(ClientAuthenticationSettingInfoSchema)

export type ClientAuthenticationSettingsInfo = z.infer<
  typeof ClientAuthenticationSettingsInfoSchema
>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeClientAuthenticationSettingsResultSchema = z.object({
  ClientAuthenticationSettingsInfo: z
    .intersection(
      ClientAuthenticationSettingsInfoSchema,
      z
        .any()
        .meta({
          description:
            'Information about the type of client authentication for the specified directory. The following information is retrieved: The date and time when the status of the client authentication type was last updated, whether the client authentication type is enabled or disabled, and the type of client authentication.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next token used to retrieve the client authentication settings if the number of setting types exceeds page limit and there is another page.',
        }),
    )
    .exactOptional(),
})

export type DescribeClientAuthenticationSettingsResult = z.infer<
  typeof DescribeClientAuthenticationSettingsResultSchema
>

export const PageLimitSchema = z.int().min(1).max(50)

export type PageLimit = z.infer<typeof PageLimitSchema>

export const DescribeClientAuthenticationSettingsRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the directory for which to retrieve information.' }),
  ),
  Type: z
    .intersection(
      ClientAuthenticationTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of client authentication for which to retrieve information. If no type is specified, a list of all client authentication types that are supported for the specified directory is retrieved.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <i>DescribeClientAuthenticationSettingsResult.NextToken</i> value from a previous call to <a>DescribeClientAuthenticationSettings</a>. Pass null if this is the first call.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PageLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation. ',
        }),
    )
    .exactOptional(),
})

export type DescribeClientAuthenticationSettingsRequest = z.infer<
  typeof DescribeClientAuthenticationSettingsRequestSchema
>

export const ReplicationScopeSchema = z.literal('Domain')

export type ReplicationScope = z.infer<typeof ReplicationScopeSchema>

export const ConditionalForwarderSchema = z
  .object({
    RemoteDomainName: z
      .intersection(
        RemoteDomainNameSchema,
        z
          .any()
          .meta({
            description:
              'The fully qualified domain name (FQDN) of the remote domains pointed to by the conditional forwarder.',
          }),
      )
      .exactOptional(),
    DnsIpAddrs: z
      .intersection(
        DnsIpAddrsSchema,
        z
          .any()
          .meta({
            description:
              'The IP addresses of the remote DNS server associated with RemoteDomainName. This is the IP address of the DNS server that your conditional forwarder points to.',
          }),
      )
      .exactOptional(),
    ReplicationScope: z
      .intersection(
        ReplicationScopeSchema,
        z
          .any()
          .meta({
            description:
              'The replication scope of the conditional forwarder. The only allowed value is <code>Domain</code>, which will replicate the conditional forwarder to all of the domain controllers for your Amazon Web Services directory.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Points to a remote domain with which you are setting up a trust relationship. Conditional forwarders are required in order to set up a trust relationship with another domain.',
  })

export type ConditionalForwarder = z.infer<typeof ConditionalForwarderSchema>

export const ConditionalForwardersSchema = z.array(ConditionalForwarderSchema)

export type ConditionalForwarders = z.infer<typeof ConditionalForwardersSchema>

export const DescribeConditionalForwardersResultSchema = z
  .object({
    ConditionalForwarders: z
      .intersection(
        ConditionalForwardersSchema,
        z.any().meta({ description: 'The list of conditional forwarders that have been created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result of a DescribeConditionalForwarder request.' })

export type DescribeConditionalForwardersResult = z.infer<
  typeof DescribeConditionalForwardersResultSchema
>

export const RemoteDomainNamesSchema = z.array(RemoteDomainNameSchema)

export type RemoteDomainNames = z.infer<typeof RemoteDomainNamesSchema>

export const DescribeConditionalForwardersRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'The directory ID for which to get the list of associated conditional forwarders.',
        }),
    ),
    RemoteDomainNames: z
      .intersection(
        RemoteDomainNamesSchema,
        z
          .any()
          .meta({
            description:
              'The fully qualified domain names (FQDN) of the remote domains for which to get the list of associated conditional forwarders. If this member is null, all conditional forwarders are returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a conditional forwarder.' })

export type DescribeConditionalForwardersRequest = z.infer<
  typeof DescribeConditionalForwardersRequestSchema
>

export const AccessUrlSchema = z.string().min(1).max(128)

export type AccessUrl = z.infer<typeof AccessUrlSchema>

export const DirectoryStageSchema = z.enum([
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
])

export type DirectoryStage = z.infer<typeof DirectoryStageSchema>

export const LaunchTimeSchema = z.iso.datetime({ offset: true })

export type LaunchTime = z.infer<typeof LaunchTimeSchema>

export const DirectoryTypeSchema = z.enum([
  'SimpleAD',
  'ADConnector',
  'MicrosoftAD',
  'SharedMicrosoftAD',
])

export type DirectoryType = z.infer<typeof DirectoryTypeSchema>

export const SecurityGroupIdSchema = z.string().regex(/^(sg-[0-9a-f]{8}|sg-[0-9a-f]{17})$/)

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const AvailabilityZoneSchema = z.string()

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const AvailabilityZonesSchema = z.array(AvailabilityZoneSchema)

export type AvailabilityZones = z.infer<typeof AvailabilityZonesSchema>

export const DirectoryVpcSettingsDescriptionSchema = z
  .object({
    VpcId: z
      .intersection(
        VpcIdSchema,
        z.any().meta({ description: 'The identifier of the VPC that the directory is in.' }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        SubnetIdsSchema,
        z.any().meta({ description: 'The identifiers of the subnets for the directory servers.' }),
      )
      .exactOptional(),
    SecurityGroupId: z
      .intersection(
        SecurityGroupIdSchema,
        z
          .any()
          .meta({
            description: 'The domain controller security group identifier for the directory.',
          }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z.any().meta({ description: 'The list of Availability Zones that the directory is in.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the directory.' })

export type DirectoryVpcSettingsDescription = z.infer<typeof DirectoryVpcSettingsDescriptionSchema>

export const IpAddrsSchema = z.array(IpAddrSchema)

export type IpAddrs = z.infer<typeof IpAddrsSchema>

export const DirectoryConnectSettingsDescriptionSchema = z
  .object({
    VpcId: z
      .intersection(
        VpcIdSchema,
        z.any().meta({ description: 'The identifier of the VPC that the AD Connector is in.' }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        SubnetIdsSchema,
        z
          .any()
          .meta({
            description: 'A list of subnet identifiers in the VPC that the AD Connector is in.',
          }),
      )
      .exactOptional(),
    CustomerUserName: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description: 'The user name of the service account in your self-managed directory.',
          }),
      )
      .exactOptional(),
    SecurityGroupId: z
      .intersection(
        SecurityGroupIdSchema,
        z
          .any()
          .meta({ description: 'The security group identifier for the AD Connector directory.' }),
      )
      .exactOptional(),
    AvailabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z.any().meta({ description: 'A list of the Availability Zones that the directory is in.' }),
      )
      .exactOptional(),
    ConnectIps: z
      .intersection(
        IpAddrsSchema,
        z.any().meta({ description: 'The IP addresses of the AD Connector servers.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an AD Connector directory.' })

export type DirectoryConnectSettingsDescription = z.infer<
  typeof DirectoryConnectSettingsDescriptionSchema
>

export const ServerSchema = z.string().min(1).max(256)

export type Server = z.infer<typeof ServerSchema>

export const ServersSchema = z.array(ServerSchema)

export type Servers = z.infer<typeof ServersSchema>

export const PortNumberSchema = z.int().min(1025).max(65535)

export type PortNumber = z.infer<typeof PortNumberSchema>

export const RadiusTimeoutSchema = z.int().min(1).max(20)

export type RadiusTimeout = z.infer<typeof RadiusTimeoutSchema>

export const RadiusRetriesSchema = z.int().min(0).max(10)

export type RadiusRetries = z.infer<typeof RadiusRetriesSchema>

export const RadiusSharedSecretSchema = z
  .string()
  .regex(/^(\p{LD}|\p{Punct}| )+$/u)
  .min(8)
  .max(512)

export type RadiusSharedSecret = z.infer<typeof RadiusSharedSecretSchema>

export const RadiusAuthenticationProtocolSchema = z.enum(['PAP', 'CHAP', 'MS-CHAPv1', 'MS-CHAPv2'])

export type RadiusAuthenticationProtocol = z.infer<typeof RadiusAuthenticationProtocolSchema>

export const RadiusDisplayLabelSchema = z.string().min(1).max(64)

export type RadiusDisplayLabel = z.infer<typeof RadiusDisplayLabelSchema>

export const UseSameUsernameSchema = z.boolean()

export type UseSameUsername = z.infer<typeof UseSameUsernameSchema>

export const RadiusSettingsSchema = z
  .object({
    RadiusServers: z
      .intersection(
        ServersSchema,
        z
          .any()
          .meta({
            description:
              'An array of strings that contains the fully qualified domain name (FQDN) or IP addresses of the RADIUS server endpoints, or the FQDN or IP addresses of your RADIUS server load balancer.',
          }),
      )
      .exactOptional(),
    RadiusPort: z
      .intersection(
        PortNumberSchema,
        z
          .any()
          .meta({
            description:
              'The port that your RADIUS server is using for communications. Your self-managed network must allow inbound traffic over this port from the Directory Service servers.',
          }),
      )
      .exactOptional(),
    RadiusTimeout: z
      .intersection(
        RadiusTimeoutSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, to wait for the RADIUS server to respond.',
          }),
      )
      .exactOptional(),
    RadiusRetries: z
      .intersection(
        RadiusRetriesSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of times that communication with the RADIUS server is attempted.',
          }),
      )
      .exactOptional(),
    SharedSecret: z
      .intersection(
        RadiusSharedSecretSchema,
        z.any().meta({ description: 'Required for enabling RADIUS on the directory.' }),
      )
      .exactOptional(),
    AuthenticationProtocol: z
      .intersection(
        RadiusAuthenticationProtocolSchema,
        z.any().meta({ description: 'The protocol specified for your RADIUS endpoints.' }),
      )
      .exactOptional(),
    DisplayLabel: z
      .intersection(RadiusDisplayLabelSchema, z.any().meta({ description: 'Not currently used.' }))
      .exactOptional(),
    UseSameUsername: z
      .intersection(UseSameUsernameSchema, z.any().meta({ description: 'Not currently used.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about a Remote Authentication Dial In User Service (RADIUS) server.',
  })

export type RadiusSettings = z.infer<typeof RadiusSettingsSchema>

export const RadiusStatusSchema = z.enum(['Creating', 'Completed', 'Failed'])

export type RadiusStatus = z.infer<typeof RadiusStatusSchema>

export const StageReasonSchema = z.string()

export type StageReason = z.infer<typeof StageReasonSchema>

export const SsoEnabledSchema = z.boolean()

export type SsoEnabled = z.infer<typeof SsoEnabledSchema>

export const DesiredNumberOfDomainControllersSchema = z.int().min(2)

export type DesiredNumberOfDomainControllers = z.infer<
  typeof DesiredNumberOfDomainControllersSchema
>

export const OwnerDirectoryDescriptionSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier of the Managed Microsoft AD directory in the directory owner account.',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        CustomerIdSchema,
        z.any().meta({ description: 'Identifier of the directory owner account.' }),
      )
      .exactOptional(),
    DnsIpAddrs: z
      .intersection(
        DnsIpAddrsSchema,
        z.any().meta({ description: 'IP address of the directory’s domain controllers.' }),
      )
      .exactOptional(),
    VpcSettings: z
      .intersection(
        DirectoryVpcSettingsDescriptionSchema,
        z.any().meta({ description: 'Information about the VPC settings for the directory.' }),
      )
      .exactOptional(),
    RadiusSettings: z
      .intersection(
        RadiusSettingsSchema,
        z
          .any()
          .meta({
            description:
              'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
          }),
      )
      .exactOptional(),
    RadiusStatus: z
      .intersection(
        RadiusStatusSchema,
        z.any().meta({ description: 'Information about the status of the RADIUS server.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the directory owner account details that have been shared to the directory consumer account.',
  })

export type OwnerDirectoryDescription = z.infer<typeof OwnerDirectoryDescriptionSchema>

export const AdditionalRegionsSchema = z.array(RegionNameSchema)

export type AdditionalRegions = z.infer<typeof AdditionalRegionsSchema>

export const RegionsInfoSchema = z
  .object({
    PrimaryRegion: z
      .intersection(
        RegionNameSchema,
        z
          .any()
          .meta({
            description:
              'The Region where the Managed Microsoft AD directory was originally created.',
          }),
      )
      .exactOptional(),
    AdditionalRegions: z
      .intersection(
        AdditionalRegionsSchema,
        z
          .any()
          .meta({
            description:
              'Lists the Regions where the directory has been replicated, excluding the primary Region.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Provides information about the Regions that are configured for multi-Region replication.',
  })

export type RegionsInfo = z.infer<typeof RegionsInfoSchema>

export const OSVersionSchema = z.enum(['SERVER_2012', 'SERVER_2019'])

export type OSVersion = z.infer<typeof OSVersionSchema>

export const DirectoryDescriptionSchema = z
  .object({
    DirectoryId: z
      .intersection(DirectoryIdSchema, z.any().meta({ description: 'The directory identifier.' }))
      .exactOptional(),
    Name: z
      .intersection(
        DirectoryNameSchema,
        z.any().meta({ description: 'The fully qualified name of the directory.' }),
      )
      .exactOptional(),
    ShortName: z
      .intersection(
        DirectoryShortNameSchema,
        z.any().meta({ description: 'The short name of the directory.' }),
      )
      .exactOptional(),
    Size: z
      .intersection(DirectorySizeSchema, z.any().meta({ description: 'The directory size.' }))
      .exactOptional(),
    Edition: z
      .intersection(
        DirectoryEditionSchema,
        z.any().meta({ description: 'The edition associated with this directory.' }),
      )
      .exactOptional(),
    Alias: z
      .intersection(
        AliasNameSchema,
        z
          .any()
          .meta({
            description:
              'The alias for the directory. If no alias has been created for the directory, the alias is the directory identifier, such as <code>d-XXXXXXXXXX</code>.',
          }),
      )
      .exactOptional(),
    AccessUrl: z
      .intersection(
        AccessUrlSchema,
        z
          .any()
          .meta({
            description:
              'The access URL for the directory, such as <code>http://&lt;alias&gt;.awsapps.com</code>. If no alias has been created for the directory, <code>&lt;alias&gt;</code> is the directory identifier, such as <code>d-XXXXXXXXXX</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'The description for the directory.' }),
      )
      .exactOptional(),
    DnsIpAddrs: z
      .intersection(
        DnsIpAddrsSchema,
        z
          .any()
          .meta({
            description:
              'The IP addresses of the DNS servers for the directory. For a Simple AD or Microsoft AD directory, these are the IP addresses of the Simple AD or Microsoft AD directory servers. For an AD Connector directory, these are the IP addresses of the DNS servers or domain controllers in your self-managed directory to which the AD Connector is connected.',
          }),
      )
      .exactOptional(),
    Stage: z
      .intersection(
        DirectoryStageSchema,
        z.any().meta({ description: 'The current stage of the directory.' }),
      )
      .exactOptional(),
    ShareStatus: z
      .intersection(
        ShareStatusSchema,
        z
          .any()
          .meta({
            description: 'Current directory status of the shared Managed Microsoft AD directory.',
          }),
      )
      .exactOptional(),
    ShareMethod: z
      .intersection(
        ShareMethodSchema,
        z
          .any()
          .meta({
            description:
              'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a shared directory request (<code>HANDSHAKE</code>).',
          }),
      )
      .exactOptional(),
    ShareNotes: z
      .intersection(
        NotesSchema,
        z
          .any()
          .meta({
            description:
              'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
          }),
      )
      .exactOptional(),
    LaunchTime: z
      .intersection(
        LaunchTimeSchema,
        z.any().meta({ description: 'Specifies when the directory was created.' }),
      )
      .exactOptional(),
    StageLastUpdatedDateTime: z
      .intersection(
        LastUpdatedDateTimeSchema,
        z.any().meta({ description: 'The date and time that the stage was last updated.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(DirectoryTypeSchema, z.any().meta({ description: 'The directory size.' }))
      .exactOptional(),
    VpcSettings: z
      .intersection(
        DirectoryVpcSettingsDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A <a>DirectoryVpcSettingsDescription</a> object that contains additional information about a directory. This member is only present if the directory is a Simple AD or Managed Microsoft AD directory.',
          }),
      )
      .exactOptional(),
    ConnectSettings: z
      .intersection(
        DirectoryConnectSettingsDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A <a>DirectoryConnectSettingsDescription</a> object that contains additional information about an AD Connector directory. This member is only present if the directory is an AD Connector directory.',
          }),
      )
      .exactOptional(),
    RadiusSettings: z
      .intersection(
        RadiusSettingsSchema,
        z
          .any()
          .meta({
            description:
              'A <a>RadiusSettings</a> object that contains information about the RADIUS server configured for this directory.',
          }),
      )
      .exactOptional(),
    RadiusStatus: z
      .intersection(
        RadiusStatusSchema,
        z.any().meta({ description: 'The status of the RADIUS MFA server connection.' }),
      )
      .exactOptional(),
    StageReason: z
      .intersection(
        StageReasonSchema,
        z.any().meta({ description: 'Additional information about the directory stage.' }),
      )
      .exactOptional(),
    SsoEnabled: z
      .intersection(
        SsoEnabledSchema,
        z
          .any()
          .meta({
            description:
              'Indicates if single sign-on is enabled for the directory. For more information, see <a>EnableSso</a> and <a>DisableSso</a>.',
          }),
      )
      .exactOptional(),
    DesiredNumberOfDomainControllers: z
      .intersection(
        DesiredNumberOfDomainControllersSchema,
        z
          .any()
          .meta({
            description:
              'The desired number of domain controllers in the directory if the directory is Microsoft AD.',
          }),
      )
      .exactOptional(),
    OwnerDirectoryDescription: z
      .intersection(
        OwnerDirectoryDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'Describes the Managed Microsoft AD directory in the directory owner account.',
          }),
      )
      .exactOptional(),
    RegionsInfo: z
      .intersection(
        RegionsInfoSchema,
        z.any().meta({ description: 'Lists the Regions where the directory has replicated.' }),
      )
      .exactOptional(),
    OsVersion: z
      .intersection(
        OSVersionSchema,
        z.any().meta({ description: 'The operating system (OS) version of the directory.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about an Directory Service directory.' })

export type DirectoryDescription = z.infer<typeof DirectoryDescriptionSchema>

export const DirectoryDescriptionsSchema = z
  .array(DirectoryDescriptionSchema)
  .meta({ description: 'A list of directory descriptions.' })

export type DirectoryDescriptions = z.infer<typeof DirectoryDescriptionsSchema>

export const DescribeDirectoriesResultSchema = z
  .object({
    DirectoryDescriptions: z
      .intersection(
        DirectoryDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The list of <a>DirectoryDescription</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <code>Limit</code> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeDirectories</a> to retrieve the next set of items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the results of the <a>DescribeDirectories</a> operation.' })

export type DescribeDirectoriesResult = z.infer<typeof DescribeDirectoriesResultSchema>

export const DirectoryIdsSchema = z
  .array(DirectoryIdSchema)
  .meta({ description: 'A list of directory identifiers.' })

export type DirectoryIds = z.infer<typeof DirectoryIdsSchema>

export const LimitSchema = z.int().min(0)

export type Limit = z.infer<typeof LimitSchema>

export const DescribeDirectoriesRequestSchema = z
  .object({
    DirectoryIds: z
      .intersection(
        DirectoryIdsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of identifiers of the directories for which to obtain the information. If this member is null, all directories that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <code>DescribeDirectoriesResult.NextToken</code> value from a previous call to <a>DescribeDirectories</a>. Pass null if this is the first call.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        LimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the inputs for the <a>DescribeDirectories</a> operation.' })

export type DescribeDirectoriesRequest = z.infer<typeof DescribeDirectoriesRequestSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const DomainControllerIdSchema = z.string().regex(/^dc-[0-9a-f]{10}$/)

export type DomainControllerId = z.infer<typeof DomainControllerIdSchema>

export const DomainControllerStatusSchema = z.enum([
  'Creating',
  'Active',
  'Impaired',
  'Restoring',
  'Deleting',
  'Deleted',
  'Failed',
])

export type DomainControllerStatus = z.infer<typeof DomainControllerStatusSchema>

export const DomainControllerStatusReasonSchema = z.string()

export type DomainControllerStatusReason = z.infer<typeof DomainControllerStatusReasonSchema>

export const DomainControllerSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description: 'Identifier of the directory where the domain controller resides.',
          }),
      )
      .exactOptional(),
    DomainControllerId: z
      .intersection(
        DomainControllerIdSchema,
        z.any().meta({ description: 'Identifies a specific domain controller in the directory.' }),
      )
      .exactOptional(),
    DnsIpAddr: z
      .intersection(
        IpAddrSchema,
        z.any().meta({ description: 'The IP address of the domain controller.' }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        VpcIdSchema,
        z
          .any()
          .meta({ description: 'The identifier of the VPC that contains the domain controller.' }),
      )
      .exactOptional(),
    SubnetId: z
      .intersection(
        SubnetIdSchema,
        z
          .any()
          .meta({
            description: 'Identifier of the subnet in the VPC that contains the domain controller.',
          }),
      )
      .exactOptional(),
    AvailabilityZone: z
      .intersection(
        AvailabilityZoneSchema,
        z
          .any()
          .meta({ description: 'The Availability Zone where the domain controller is located.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DomainControllerStatusSchema,
        z.any().meta({ description: 'The status of the domain controller.' }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        DomainControllerStatusReasonSchema,
        z.any().meta({ description: 'A description of the domain controller state.' }),
      )
      .exactOptional(),
    LaunchTime: z
      .intersection(
        LaunchTimeSchema,
        z.any().meta({ description: 'Specifies when the domain controller was created.' }),
      )
      .exactOptional(),
    StatusLastUpdatedDateTime: z
      .intersection(
        LastUpdatedDateTimeSchema,
        z.any().meta({ description: 'The date and time that the status was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the domain controllers for a specified directory.',
  })

export type DomainController = z.infer<typeof DomainControllerSchema>

export const DomainControllersSchema = z.array(DomainControllerSchema)

export type DomainControllers = z.infer<typeof DomainControllersSchema>

export const DescribeDomainControllersResultSchema = z.object({
  DomainControllers: z
    .intersection(
      DomainControllersSchema,
      z
        .any()
        .meta({ description: 'List of the <a>DomainController</a> objects that were retrieved.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeDomainControllers</a> retrieve the next set of items.',
        }),
    )
    .exactOptional(),
})

export type DescribeDomainControllersResult = z.infer<typeof DescribeDomainControllersResultSchema>

export const DomainControllerIdsSchema = z.array(DomainControllerIdSchema)

export type DomainControllerIds = z.infer<typeof DomainControllerIdsSchema>

export const DescribeDomainControllersRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'Identifier of the directory for which to retrieve the domain controller information.',
      }),
  ),
  DomainControllerIds: z
    .intersection(
      DomainControllerIdsSchema,
      z
        .any()
        .meta({
          description:
            'A list of identifiers for the domain controllers whose information will be provided.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <i>DescribeDomainControllers.NextToken</i> value from a previous call to <a>DescribeDomainControllers</a>. Pass null if this is the first call. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
})

export type DescribeDomainControllersRequest = z.infer<
  typeof DescribeDomainControllersRequestSchema
>

export const TopicArnSchema = z.string()

export type TopicArn = z.infer<typeof TopicArnSchema>

export const TopicStatusSchema = z.enum(['Registered', 'Topic not found', 'Failed', 'Deleted'])

export type TopicStatus = z.infer<typeof TopicStatusSchema>

export const EventTopicSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The Directory ID of an Directory Service directory that will publish status messages to an Amazon SNS topic.',
          }),
      )
      .exactOptional(),
    TopicName: z
      .intersection(
        TopicNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of an Amazon SNS topic the receives status messages from the directory.',
          }),
      )
      .exactOptional(),
    TopicArn: z
      .intersection(
        TopicArnSchema,
        z.any().meta({ description: 'The Amazon SNS topic ARN (Amazon Resource Name).' }),
      )
      .exactOptional(),
    CreatedDateTime: z
      .intersection(
        CreatedDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time of when you associated your directory with the Amazon SNS topic.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TopicStatusSchema,
        z.any().meta({ description: 'The topic registration status.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Information about Amazon SNS topic and Directory Service directory associations.',
  })

export type EventTopic = z.infer<typeof EventTopicSchema>

export const EventTopicsSchema = z.array(EventTopicSchema)

export type EventTopics = z.infer<typeof EventTopicsSchema>

export const DescribeEventTopicsResultSchema = z
  .object({
    EventTopics: z
      .intersection(
        EventTopicsSchema,
        z
          .any()
          .meta({
            description:
              'A list of Amazon SNS topic names that receive status messages from the specified Directory ID.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result of a DescribeEventTopic request.' })

export type DescribeEventTopicsResult = z.infer<typeof DescribeEventTopicsResultSchema>

export const TopicNamesSchema = z.array(TopicNameSchema)

export type TopicNames = z.infer<typeof TopicNamesSchema>

export const DescribeEventTopicsRequestSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The Directory ID for which to get the list of associated Amazon SNS topics. If this member is null, associations for all Directory IDs are returned.',
          }),
      )
      .exactOptional(),
    TopicNames: z
      .intersection(
        TopicNamesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of Amazon SNS topic names for which to obtain the information. If this member is null, all associations for the specified Directory ID are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes event topics.' })

export type DescribeEventTopicsRequest = z.infer<typeof DescribeEventTopicsRequestSchema>

export const LDAPSStatusSchema = z.enum(['Enabling', 'Enabled', 'EnableFailed', 'Disabled'])

export type LDAPSStatus = z.infer<typeof LDAPSStatusSchema>

export const LDAPSStatusReasonSchema = z.string()

export type LDAPSStatusReason = z.infer<typeof LDAPSStatusReasonSchema>

export const LDAPSSettingInfoSchema = z
  .object({
    LDAPSStatus: z
      .intersection(
        LDAPSStatusSchema,
        z.any().meta({ description: 'The state of the LDAPS settings.' }),
      )
      .exactOptional(),
    LDAPSStatusReason: z
      .intersection(
        LDAPSStatusReasonSchema,
        z.any().meta({ description: 'Describes a state change for LDAPS.' }),
      )
      .exactOptional(),
    LastUpdatedDateTime: z
      .intersection(
        LastUpdatedDateTimeSchema,
        z
          .any()
          .meta({ description: 'The date and time when the LDAPS settings were last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains general information about the LDAPS settings.' })

export type LDAPSSettingInfo = z.infer<typeof LDAPSSettingInfoSchema>

export const LDAPSSettingsInfoSchema = z.array(LDAPSSettingInfoSchema)

export type LDAPSSettingsInfo = z.infer<typeof LDAPSSettingsInfoSchema>

export const DescribeLDAPSSettingsResultSchema = z.object({
  LDAPSSettingsInfo: z
    .intersection(
      LDAPSSettingsInfoSchema,
      z
        .any()
        .meta({
          description:
            'Information about LDAP security for the specified directory, including status of enablement, state last updated date time, and the reason for the state.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The next token used to retrieve the LDAPS settings if the number of setting types exceeds page limit and there is another page.',
        }),
    )
    .exactOptional(),
})

export type DescribeLDAPSSettingsResult = z.infer<typeof DescribeLDAPSSettingsResultSchema>

export const LDAPSTypeSchema = z.literal('Client')

export type LDAPSType = z.infer<typeof LDAPSTypeSchema>

export const DescribeLDAPSSettingsRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  Type: z
    .intersection(
      LDAPSTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The type of next token used for pagination.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PageLimitSchema,
      z
        .any()
        .meta({
          description: 'Specifies the number of items that should be displayed on one page.',
        }),
    )
    .exactOptional(),
})

export type DescribeLDAPSSettingsRequest = z.infer<typeof DescribeLDAPSSettingsRequestSchema>

export const RegionTypeSchema = z.enum(['Primary', 'Additional'])

export type RegionType = z.infer<typeof RegionTypeSchema>

export const StateLastUpdatedDateTimeSchema = z.iso.datetime({ offset: true })

export type StateLastUpdatedDateTime = z.infer<typeof StateLastUpdatedDateTimeSchema>

export const RegionDescriptionSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z.any().meta({ description: 'The identifier of the directory.' }),
      )
      .exactOptional(),
    RegionName: z
      .intersection(
        RegionNameSchema,
        z
          .any()
          .meta({ description: 'The name of the Region. For example, <code>us-east-1</code>.' }),
      )
      .exactOptional(),
    RegionType: z
      .intersection(
        RegionTypeSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether the Region is the primary Region or an additional Region.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        DirectoryStageSchema,
        z
          .any()
          .meta({ description: 'The status of the replication process for the specified Region.' }),
      )
      .exactOptional(),
    VpcSettings: DirectoryVpcSettingsSchema.exactOptional(),
    DesiredNumberOfDomainControllers: z
      .intersection(
        DesiredNumberOfDomainControllersSchema,
        z
          .any()
          .meta({
            description:
              'The desired number of domain controllers in the specified Region for the specified directory.',
          }),
      )
      .exactOptional(),
    LaunchTime: z
      .intersection(
        LaunchTimeSchema,
        z.any().meta({ description: 'Specifies when the Region replication began.' }),
      )
      .exactOptional(),
    StatusLastUpdatedDateTime: z
      .intersection(
        StateLastUpdatedDateTimeSchema,
        z.any().meta({ description: 'The date and time that the Region status was last updated.' }),
      )
      .exactOptional(),
    LastUpdatedDateTime: z
      .intersection(
        LastUpdatedDateTimeSchema,
        z
          .any()
          .meta({ description: 'The date and time that the Region description was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The replicated Region information for a directory.' })

export type RegionDescription = z.infer<typeof RegionDescriptionSchema>

export const RegionsDescriptionSchema = z.array(RegionDescriptionSchema)

export type RegionsDescription = z.infer<typeof RegionsDescriptionSchema>

export const DescribeRegionsResultSchema = z.object({
  RegionsDescription: z
    .intersection(
      RegionsDescriptionSchema,
      z
        .any()
        .meta({
          description:
            'List of Region information related to the directory for each replicated Region.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeRegions</a> to retrieve the next set of items.',
        }),
    )
    .exactOptional(),
})

export type DescribeRegionsResult = z.infer<typeof DescribeRegionsResultSchema>

export const DescribeRegionsRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  RegionName: z
    .intersection(
      RegionNameSchema,
      z.any().meta({ description: 'The name of the Region. For example, <code>us-east-1</code>.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>DescribeRegionsResult.NextToken</code> value from a previous call to <a>DescribeRegions</a>. Pass null if this is the first call.',
        }),
    )
    .exactOptional(),
})

export type DescribeRegionsRequest = z.infer<typeof DescribeRegionsRequestSchema>

export const DirectoryConfigurationSettingTypeSchema = z.string()

export type DirectoryConfigurationSettingType = z.infer<
  typeof DirectoryConfigurationSettingTypeSchema
>

export const DirectoryConfigurationSettingNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-\/. _]*$/)
  .min(1)
  .max(255)

export type DirectoryConfigurationSettingName = z.infer<
  typeof DirectoryConfigurationSettingNameSchema
>

export const DirectoryConfigurationSettingAllowedValuesSchema = z.string()

export type DirectoryConfigurationSettingAllowedValues = z.infer<
  typeof DirectoryConfigurationSettingAllowedValuesSchema
>

export const DirectoryConfigurationSettingValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]*$/)
  .min(1)
  .max(255)

export type DirectoryConfigurationSettingValue = z.infer<
  typeof DirectoryConfigurationSettingValueSchema
>

export const DirectoryConfigurationStatusSchema = z.enum([
  'Requested',
  'Updating',
  'Updated',
  'Failed',
  'Default',
])

export type DirectoryConfigurationStatus = z.infer<typeof DirectoryConfigurationStatusSchema>

export const DirectoryConfigurationSettingRequestDetailedStatusSchema = z.record(
  z.string(),
  DirectoryConfigurationStatusSchema,
)

export type DirectoryConfigurationSettingRequestDetailedStatus = z.infer<
  typeof DirectoryConfigurationSettingRequestDetailedStatusSchema
>

export const DirectoryConfigurationSettingRequestStatusMessageSchema = z.string()

export type DirectoryConfigurationSettingRequestStatusMessage = z.infer<
  typeof DirectoryConfigurationSettingRequestStatusMessageSchema
>

export const DirectoryConfigurationSettingLastUpdatedDateTimeSchema = z.iso.datetime({
  offset: true,
})

export type DirectoryConfigurationSettingLastUpdatedDateTime = z.infer<
  typeof DirectoryConfigurationSettingLastUpdatedDateTimeSchema
>

export const DirectoryConfigurationSettingLastRequestedDateTimeSchema = z.iso.datetime({
  offset: true,
})

export type DirectoryConfigurationSettingLastRequestedDateTime = z.infer<
  typeof DirectoryConfigurationSettingLastRequestedDateTimeSchema
>

export const SettingEntrySchema = z
  .object({
    Type: z
      .intersection(
        DirectoryConfigurationSettingTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of directory setting. For example, <code>Protocol</code> or <code>Cipher</code>.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        DirectoryConfigurationSettingNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The name of the directory setting. For example:</p> <p> <code>TLS_1_0</code> </p>',
          }),
      )
      .exactOptional(),
    AllowedValues: z
      .intersection(
        DirectoryConfigurationSettingAllowedValuesSchema,
        z.any().meta({ description: 'The valid range of values for the directory setting.' }),
      )
      .exactOptional(),
    AppliedValue: z
      .intersection(
        DirectoryConfigurationSettingValueSchema,
        z
          .any()
          .meta({
            description: 'The value of the directory setting that is applied to the directory.',
          }),
      )
      .exactOptional(),
    RequestedValue: z
      .intersection(
        DirectoryConfigurationSettingValueSchema,
        z
          .any()
          .meta({ description: 'The value that was last requested for the directory setting.' }),
      )
      .exactOptional(),
    RequestStatus: z
      .intersection(
        DirectoryConfigurationStatusSchema,
        z
          .any()
          .meta({
            description:
              'The overall status of the request to update the directory setting request. If the directory setting is deployed in more than one region, and the request fails in any region, the overall status is <code>Failed</code>.',
          }),
      )
      .exactOptional(),
    RequestDetailedStatus: z
      .intersection(
        DirectoryConfigurationSettingRequestDetailedStatusSchema,
        z
          .any()
          .meta({
            description:
              'Details about the status of the request to update the directory setting. If the directory setting is deployed in more than one region, status is returned for the request in each region where the setting is deployed.',
          }),
      )
      .exactOptional(),
    RequestStatusMessage: z
      .intersection(
        DirectoryConfigurationSettingRequestStatusMessageSchema,
        z.any().meta({ description: 'The last status message for the directory status request.' }),
      )
      .exactOptional(),
    LastUpdatedDateTime: z
      .intersection(
        DirectoryConfigurationSettingLastUpdatedDateTimeSchema,
        z
          .any()
          .meta({ description: 'The date and time when the directory setting was last updated.' }),
      )
      .exactOptional(),
    LastRequestedDateTime: z
      .intersection(
        DirectoryConfigurationSettingLastRequestedDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time when the request to update a directory setting was last submitted.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Contains information about the specified configurable setting for a directory.',
  })

export type SettingEntry = z.infer<typeof SettingEntrySchema>

export const SettingEntriesSchema = z.array(SettingEntrySchema)

export type SettingEntries = z.infer<typeof SettingEntriesSchema>

export const DescribeSettingsResultSchema = z.object({
  DirectoryId: z
    .intersection(
      DirectoryIdSchema,
      z.any().meta({ description: 'The identifier of the directory.' }),
    )
    .exactOptional(),
  SettingEntries: z
    .intersection(
      SettingEntriesSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of <a>SettingEntry</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <code>Limit</code> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If not null, token that indicates that more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <code>DescribeSettings</code> to retrieve the next set of items. ',
        }),
    )
    .exactOptional(),
})

export type DescribeSettingsResult = z.infer<typeof DescribeSettingsResultSchema>

export const DescribeSettingsRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the directory for which to retrieve information.' }),
  ),
  Status: z
    .intersection(
      DirectoryConfigurationStatusSchema,
      z
        .any()
        .meta({
          description: 'The status of the directory settings for which to retrieve information.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>DescribeSettingsResult.NextToken</code> value from a previous call to <a>DescribeSettings</a>. Pass null if this is the first call.',
        }),
    )
    .exactOptional(),
})

export type DescribeSettingsRequest = z.infer<typeof DescribeSettingsRequestSchema>

export const SharedDirectoriesSchema = z.array(SharedDirectorySchema)

export type SharedDirectories = z.infer<typeof SharedDirectoriesSchema>

export const DescribeSharedDirectoriesResultSchema = z.object({
  SharedDirectories: z
    .intersection(
      SharedDirectoriesSchema,
      z.any().meta({ description: 'A list of all shared directories in your account.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If not null, token that indicates that more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <a>DescribeSharedDirectories</a> to retrieve the next set of items.',
        }),
    )
    .exactOptional(),
})

export type DescribeSharedDirectoriesResult = z.infer<typeof DescribeSharedDirectoriesResultSchema>

export const DescribeSharedDirectoriesRequestSchema = z.object({
  OwnerDirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description: 'Returns the identifier of the directory in the directory owner account. ',
      }),
  ),
  SharedDirectoryIds: z
    .intersection(
      DirectoryIdsSchema,
      z
        .any()
        .meta({ description: 'A list of identifiers of all shared directories in your account. ' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>DescribeSharedDirectoriesResult.NextToken</code> value from a previous call to <a>DescribeSharedDirectories</a>. Pass null if this is the first call. ',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description: 'The number of shared directories to return in the response object.',
        }),
    )
    .exactOptional(),
})

export type DescribeSharedDirectoriesRequest = z.infer<
  typeof DescribeSharedDirectoriesRequestSchema
>

export const SnapshotTypeSchema = z.enum(['Auto', 'Manual'])

export type SnapshotType = z.infer<typeof SnapshotTypeSchema>

export const SnapshotStatusSchema = z.enum(['Creating', 'Completed', 'Failed'])

export type SnapshotStatus = z.infer<typeof SnapshotStatusSchema>

export const StartTimeSchema = z.iso.datetime({ offset: true })

export type StartTime = z.infer<typeof StartTimeSchema>

export const SnapshotSchema = z
  .object({
    DirectoryId: z
      .intersection(DirectoryIdSchema, z.any().meta({ description: 'The directory identifier.' }))
      .exactOptional(),
    SnapshotId: z
      .intersection(SnapshotIdSchema, z.any().meta({ description: 'The snapshot identifier.' }))
      .exactOptional(),
    Type: z
      .intersection(SnapshotTypeSchema, z.any().meta({ description: 'The snapshot type.' }))
      .exactOptional(),
    Name: z
      .intersection(
        SnapshotNameSchema,
        z.any().meta({ description: 'The descriptive name of the snapshot.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(SnapshotStatusSchema, z.any().meta({ description: 'The snapshot status.' }))
      .exactOptional(),
    StartTime: z
      .intersection(
        StartTimeSchema,
        z.any().meta({ description: 'The date and time that the snapshot was taken.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes a directory snapshot.' })

export type Snapshot = z.infer<typeof SnapshotSchema>

export const SnapshotsSchema = z
  .array(SnapshotSchema)
  .meta({ description: 'A list of descriptions of directory snapshots.' })

export type Snapshots = z.infer<typeof SnapshotsSchema>

export const DescribeSnapshotsResultSchema = z
  .object({
    Snapshots: z
      .intersection(
        SnapshotsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The list of <a>Snapshot</a> objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <i>Limit</i> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If not null, more results are available. Pass this value in the <i>NextToken</i> member of a subsequent call to <a>DescribeSnapshots</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the results of the <a>DescribeSnapshots</a> operation.' })

export type DescribeSnapshotsResult = z.infer<typeof DescribeSnapshotsResultSchema>

export const SnapshotIdsSchema = z
  .array(SnapshotIdSchema)
  .meta({ description: 'A list of directory snapshot identifiers.' })

export type SnapshotIds = z.infer<typeof SnapshotIdsSchema>

export const DescribeSnapshotsRequestSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the directory for which to retrieve snapshot information.',
          }),
      )
      .exactOptional(),
    SnapshotIds: z
      .intersection(
        SnapshotIdsSchema,
        z
          .any()
          .meta({
            description:
              'A list of identifiers of the snapshots to obtain the information for. If this member is null or empty, all snapshots are returned using the <i>Limit</i> and <i>NextToken</i> members.',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <i>DescribeSnapshotsResult.NextToken</i> value from a previous call to <a>DescribeSnapshots</a>. Pass null if this is the first call.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        LimitSchema,
        z.any().meta({ description: 'The maximum number of objects to return.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the inputs for the <a>DescribeSnapshots</a> operation.' })

export type DescribeSnapshotsRequest = z.infer<typeof DescribeSnapshotsRequestSchema>

export const TrustStateSchema = z.enum([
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
])

export type TrustState = z.infer<typeof TrustStateSchema>

export const TrustStateReasonSchema = z.string()

export type TrustStateReason = z.infer<typeof TrustStateReasonSchema>

export const TrustSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The Directory ID of the Amazon Web Services directory involved in the trust relationship.',
          }),
      )
      .exactOptional(),
    TrustId: z
      .intersection(
        TrustIdSchema,
        z.any().meta({ description: 'The unique ID of the trust relationship.' }),
      )
      .exactOptional(),
    RemoteDomainName: z
      .intersection(
        RemoteDomainNameSchema,
        z
          .any()
          .meta({
            description:
              'The Fully Qualified Domain Name (FQDN) of the external domain involved in the trust relationship.',
          }),
      )
      .exactOptional(),
    TrustType: z
      .intersection(
        TrustTypeSchema,
        z
          .any()
          .meta({
            description: 'The trust relationship type. <code>Forest</code> is the default.',
          }),
      )
      .exactOptional(),
    TrustDirection: z
      .intersection(
        TrustDirectionSchema,
        z.any().meta({ description: 'The trust relationship direction.' }),
      )
      .exactOptional(),
    TrustState: z
      .intersection(
        TrustStateSchema,
        z.any().meta({ description: 'The trust relationship state.' }),
      )
      .exactOptional(),
    CreatedDateTime: z
      .intersection(
        CreatedDateTimeSchema,
        z.any().meta({ description: 'The date and time that the trust relationship was created.' }),
      )
      .exactOptional(),
    LastUpdatedDateTime: z
      .intersection(
        LastUpdatedDateTimeSchema,
        z
          .any()
          .meta({ description: 'The date and time that the trust relationship was last updated.' }),
      )
      .exactOptional(),
    StateLastUpdatedDateTime: z
      .intersection(
        StateLastUpdatedDateTimeSchema,
        z.any().meta({ description: 'The date and time that the TrustState was last updated.' }),
      )
      .exactOptional(),
    TrustStateReason: z
      .intersection(
        TrustStateReasonSchema,
        z.any().meta({ description: 'The reason for the TrustState.' }),
      )
      .exactOptional(),
    SelectiveAuth: z
      .intersection(
        SelectiveAuthSchema,
        z.any().meta({ description: 'Current state of selective authentication for the trust.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes a trust relationship between an Managed Microsoft AD directory and an external domain.',
  })

export type Trust = z.infer<typeof TrustSchema>

export const TrustsSchema = z.array(TrustSchema)

export type Trusts = z.infer<typeof TrustsSchema>

export const DescribeTrustsResultSchema = z
  .object({
    Trusts: z
      .intersection(
        TrustsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The list of Trust objects that were retrieved.</p> <p>It is possible that this list contains less than the number of items specified in the <i>Limit</i> member of the request. This occurs if there are less than the requested number of items left to retrieve, or if the limitations of the operation have been exceeded.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'If not null, more results are available. Pass this value for the <i>NextToken</i> parameter in a subsequent call to <a>DescribeTrusts</a> to retrieve the next set of items.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The result of a DescribeTrust request.' })

export type DescribeTrustsResult = z.infer<typeof DescribeTrustsResultSchema>

export const TrustIdsSchema = z.array(TrustIdSchema)

export type TrustIds = z.infer<typeof TrustIdsSchema>

export const DescribeTrustsRequestSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The Directory ID of the Amazon Web Services directory that is a part of the requested trust relationship.',
          }),
      )
      .exactOptional(),
    TrustIds: z
      .intersection(
        TrustIdsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of identifiers of the trust relationships for which to obtain the information. If this member is null, all trust relationships that belong to the current account are returned.</p> <p>An empty list results in an <code>InvalidParameterException</code> being thrown.</p>',
          }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The <i>DescribeTrustsResult.NextToken</i> value from a previous call to <a>DescribeTrusts</a>. Pass null if this is the first call.',
          }),
      )
      .exactOptional(),
    Limit: z
      .intersection(
        LimitSchema,
        z.any().meta({ description: 'The maximum number of objects to return.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the trust relationships for a particular Managed Microsoft AD directory. If no input parameters are provided, such as directory ID or trust ID, this request describes all the trust relationships.',
  })

export type DescribeTrustsRequest = z.infer<typeof DescribeTrustsRequestSchema>

export const UpdateStatusSchema = z.enum(['Updated', 'Updating', 'UpdateFailed'])

export type UpdateStatus = z.infer<typeof UpdateStatusSchema>

export const UpdateStatusReasonSchema = z.string()

export type UpdateStatusReason = z.infer<typeof UpdateStatusReasonSchema>

export const InitiatedBySchema = z.string()

export type InitiatedBy = z.infer<typeof InitiatedBySchema>

export const OSUpdateSettingsSchema = z
  .object({
    OSVersion: z
      .intersection(
        OSVersionSchema,
        z.any().meta({ description: ' OS version that the directory needs to be updated to. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' OS version that the directory needs to be updated to. ' })

export type OSUpdateSettings = z.infer<typeof OSUpdateSettingsSchema>

export const UpdateValueSchema = z
  .object({
    OSUpdateSettings: z
      .intersection(
        OSUpdateSettingsSchema,
        z.any().meta({ description: ' The OS update related settings. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The value for a given type of <code>UpdateSettings</code>. ' })

export type UpdateValue = z.infer<typeof UpdateValueSchema>

export const StartDateTimeSchema = z.iso.datetime({ offset: true })

export type StartDateTime = z.infer<typeof StartDateTimeSchema>

export const UpdateInfoEntrySchema = z
  .object({
    Region: z
      .intersection(RegionNameSchema, z.any().meta({ description: ' The name of the Region. ' }))
      .exactOptional(),
    Status: z
      .intersection(
        UpdateStatusSchema,
        z.any().meta({ description: ' The status of the update performed on the directory. ' }),
      )
      .exactOptional(),
    StatusReason: z
      .intersection(
        UpdateStatusReasonSchema,
        z
          .any()
          .meta({
            description: ' The reason for the current status of the update type activity. ',
          }),
      )
      .exactOptional(),
    InitiatedBy: z
      .intersection(
        InitiatedBySchema,
        z
          .any()
          .meta({
            description:
              ' This specifies if the update was initiated by the customer or by the service team. ',
          }),
      )
      .exactOptional(),
    NewValue: z
      .intersection(
        UpdateValueSchema,
        z.any().meta({ description: ' The new value of the target setting. ' }),
      )
      .exactOptional(),
    PreviousValue: z
      .intersection(
        UpdateValueSchema,
        z.any().meta({ description: ' The old value of the target setting. ' }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        StartDateTimeSchema,
        z
          .any()
          .meta({
            description:
              ' The start time of the <code>UpdateDirectorySetup</code> for the particular type. ',
          }),
      )
      .exactOptional(),
    LastUpdatedDateTime: z
      .intersection(
        LastUpdatedDateTimeSchema,
        z
          .any()
          .meta({
            description: ' The last updated date and time of a particular directory setting. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' An entry of update information related to a requested update type. ' })

export type UpdateInfoEntry = z.infer<typeof UpdateInfoEntrySchema>

export const UpdateActivitiesSchema = z.array(UpdateInfoEntrySchema)

export type UpdateActivities = z.infer<typeof UpdateActivitiesSchema>

export const DescribeUpdateDirectoryResultSchema = z.object({
  UpdateActivities: z
    .intersection(
      UpdateActivitiesSchema,
      z
        .any()
        .meta({
          description:
            ' The list of update activities on a directory for the requested update type. ',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' If not null, more results are available. Pass this value for the <code>NextToken</code> parameter. ',
        }),
    )
    .exactOptional(),
})

export type DescribeUpdateDirectoryResult = z.infer<typeof DescribeUpdateDirectoryResultSchema>

export const UpdateTypeSchema = z.literal('OS')

export type UpdateType = z.infer<typeof UpdateTypeSchema>

export const DescribeUpdateDirectoryRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: ' The unique identifier of the directory. ' }),
  ),
  UpdateType: z.intersection(
    UpdateTypeSchema,
    z.any().meta({ description: ' The type of updates you want to describe for the directory. ' }),
  ),
  RegionName: z
    .intersection(RegionNameSchema, z.any().meta({ description: ' The name of the Region. ' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' The <code>DescribeUpdateDirectoryResult</code>. NextToken value from a previous call to <a>DescribeUpdateDirectory</a>. Pass null if this is the first call. ',
        }),
    )
    .exactOptional(),
})

export type DescribeUpdateDirectoryRequest = z.infer<typeof DescribeUpdateDirectoryRequestSchema>

export const DisableClientAuthenticationResultSchema = z.object({})

export type DisableClientAuthenticationResult = z.infer<
  typeof DisableClientAuthenticationResultSchema
>

export const DisableClientAuthenticationRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory ' }),
  ),
  Type: z.intersection(
    ClientAuthenticationTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of client authentication to disable. Currently, only the parameter, <code>SmartCard</code> is supported.',
      }),
  ),
})

export type DisableClientAuthenticationRequest = z.infer<
  typeof DisableClientAuthenticationRequestSchema
>

export const InvalidClientAuthStatusExceptionSchema = z.any()

export type InvalidClientAuthStatusException = z.infer<
  typeof InvalidClientAuthStatusExceptionSchema
>

export const DisableLDAPSResultSchema = z.object({})

export type DisableLDAPSResult = z.infer<typeof DisableLDAPSResultSchema>

export const DisableLDAPSRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  Type: z.intersection(
    LDAPSTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
      }),
  ),
})

export type DisableLDAPSRequest = z.infer<typeof DisableLDAPSRequestSchema>

export const InvalidLDAPSStatusExceptionSchema = z.any()

export type InvalidLDAPSStatusException = z.infer<typeof InvalidLDAPSStatusExceptionSchema>

export const DisableRadiusResultSchema = z
  .object({})
  .meta({ description: 'Contains the results of the <a>DisableRadius</a> operation.' })

export type DisableRadiusResult = z.infer<typeof DisableRadiusResultSchema>

export const DisableRadiusRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z.any().meta({ description: 'The identifier of the directory for which to disable MFA.' }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>DisableRadius</a> operation.' })

export type DisableRadiusRequest = z.infer<typeof DisableRadiusRequestSchema>

export const DisableSsoResultSchema = z
  .object({})
  .meta({ description: 'Contains the results of the <a>DisableSso</a> operation.' })

export type DisableSsoResult = z.infer<typeof DisableSsoResultSchema>

export const DisableSsoRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the directory for which to disable single-sign on.',
        }),
    ),
    UserName: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The username of an alternate account to use to disable single-sign on. This is only used for AD Connector directories. This account must have privileges to remove a service principal name.</p> <p>If the AD Connector service account does not have privileges to remove a service principal name, you can specify an alternate account with the <i>UserName</i> and <i>Password</i> parameters. These credentials are only used to disable single sign-on and are not stored by the service. The AD Connector service account is not changed.</p>',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        ConnectPasswordSchema,
        z
          .any()
          .meta({
            description:
              'The password of an alternate account to use to disable single-sign on. This is only used for AD Connector directories. For more information, see the <i>UserName</i> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the inputs for the <a>DisableSso</a> operation.' })

export type DisableSsoRequest = z.infer<typeof DisableSsoRequestSchema>

export const EnableClientAuthenticationResultSchema = z.object({})

export type EnableClientAuthenticationResult = z.infer<
  typeof EnableClientAuthenticationResultSchema
>

export const EnableClientAuthenticationRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the specified directory. ' }),
  ),
  Type: z.intersection(
    ClientAuthenticationTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of client authentication to enable. Currently only the value <code>SmartCard</code> is supported. Smart card authentication in AD Connector requires that you enable Kerberos Constrained Delegation for the Service User to the LDAP service in your self-managed AD. ',
      }),
  ),
})

export type EnableClientAuthenticationRequest = z.infer<
  typeof EnableClientAuthenticationRequestSchema
>

export const NoAvailableCertificateExceptionSchema = z.any()

export type NoAvailableCertificateException = z.infer<typeof NoAvailableCertificateExceptionSchema>

export const EnableLDAPSResultSchema = z.object({})

export type EnableLDAPSResult = z.infer<typeof EnableLDAPSResultSchema>

export const EnableLDAPSRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  Type: z.intersection(
    LDAPSTypeSchema,
    z
      .any()
      .meta({
        description:
          'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
      }),
  ),
})

export type EnableLDAPSRequest = z.infer<typeof EnableLDAPSRequestSchema>

export const EnableRadiusResultSchema = z
  .object({})
  .meta({ description: 'Contains the results of the <a>EnableRadius</a> operation.' })

export type EnableRadiusResult = z.infer<typeof EnableRadiusResultSchema>

export const EnableRadiusRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z.any().meta({ description: 'The identifier of the directory for which to enable MFA.' }),
    ),
    RadiusSettings: z.intersection(
      RadiusSettingsSchema,
      z
        .any()
        .meta({
          description:
            'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
        }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>EnableRadius</a> operation.' })

export type EnableRadiusRequest = z.infer<typeof EnableRadiusRequestSchema>

export const EnableSsoResultSchema = z
  .object({})
  .meta({ description: 'Contains the results of the <a>EnableSso</a> operation.' })

export type EnableSsoResult = z.infer<typeof EnableSsoResultSchema>

export const EnableSsoRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description: 'The identifier of the directory for which to enable single-sign on.',
        }),
    ),
    UserName: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>The username of an alternate account to use to enable single-sign on. This is only used for AD Connector directories. This account must have privileges to add a service principal name.</p> <p>If the AD Connector service account does not have privileges to add a service principal name, you can specify an alternate account with the <i>UserName</i> and <i>Password</i> parameters. These credentials are only used to enable single sign-on and are not stored by the service. The AD Connector service account is not changed.</p>',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        ConnectPasswordSchema,
        z
          .any()
          .meta({
            description:
              'The password of an alternate account to use to enable single-sign on. This is only used for AD Connector directories. For more information, see the <i>UserName</i> parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the inputs for the <a>EnableSso</a> operation.' })

export type EnableSsoRequest = z.infer<typeof EnableSsoRequestSchema>

export const CloudOnlyDirectoriesLimitReachedSchema = z.boolean()

export type CloudOnlyDirectoriesLimitReached = z.infer<
  typeof CloudOnlyDirectoriesLimitReachedSchema
>

export const ConnectedDirectoriesLimitReachedSchema = z.boolean()

export type ConnectedDirectoriesLimitReached = z.infer<
  typeof ConnectedDirectoriesLimitReachedSchema
>

export const DirectoryLimitsSchema = z
  .object({
    CloudOnlyDirectoriesLimit: z
      .intersection(
        LimitSchema,
        z
          .any()
          .meta({ description: 'The maximum number of cloud directories allowed in the Region.' }),
      )
      .exactOptional(),
    CloudOnlyDirectoriesCurrentCount: z
      .intersection(
        LimitSchema,
        z.any().meta({ description: 'The current number of cloud directories in the Region.' }),
      )
      .exactOptional(),
    CloudOnlyDirectoriesLimitReached: z
      .intersection(
        CloudOnlyDirectoriesLimitReachedSchema,
        z.any().meta({ description: 'Indicates if the cloud directory limit has been reached.' }),
      )
      .exactOptional(),
    CloudOnlyMicrosoftADLimit: z
      .intersection(
        LimitSchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of Managed Microsoft AD directories allowed in the region.',
          }),
      )
      .exactOptional(),
    CloudOnlyMicrosoftADCurrentCount: z
      .intersection(
        LimitSchema,
        z
          .any()
          .meta({
            description: 'The current number of Managed Microsoft AD directories in the region.',
          }),
      )
      .exactOptional(),
    CloudOnlyMicrosoftADLimitReached: z
      .intersection(
        CloudOnlyDirectoriesLimitReachedSchema,
        z
          .any()
          .meta({
            description: 'Indicates if the Managed Microsoft AD directory limit has been reached.',
          }),
      )
      .exactOptional(),
    ConnectedDirectoriesLimit: z
      .intersection(
        LimitSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of connected directories allowed in the Region.',
          }),
      )
      .exactOptional(),
    ConnectedDirectoriesCurrentCount: z
      .intersection(
        LimitSchema,
        z.any().meta({ description: 'The current number of connected directories in the Region.' }),
      )
      .exactOptional(),
    ConnectedDirectoriesLimitReached: z
      .intersection(
        ConnectedDirectoriesLimitReachedSchema,
        z
          .any()
          .meta({ description: 'Indicates if the connected directory limit has been reached.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains directory limit information for a Region.' })

export type DirectoryLimits = z.infer<typeof DirectoryLimitsSchema>

export const GetDirectoryLimitsResultSchema = z
  .object({
    DirectoryLimits: z
      .intersection(
        DirectoryLimitsSchema,
        z
          .any()
          .meta({
            description:
              'A <a>DirectoryLimits</a> object that contains the directory limits for the current Region.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the results of the <a>GetDirectoryLimits</a> operation.' })

export type GetDirectoryLimitsResult = z.infer<typeof GetDirectoryLimitsResultSchema>

export const GetDirectoryLimitsRequestSchema = z
  .object({})
  .meta({ description: 'Contains the inputs for the <a>GetDirectoryLimits</a> operation.' })

export type GetDirectoryLimitsRequest = z.infer<typeof GetDirectoryLimitsRequestSchema>

export const ManualSnapshotsLimitReachedSchema = z.boolean()

export type ManualSnapshotsLimitReached = z.infer<typeof ManualSnapshotsLimitReachedSchema>

export const SnapshotLimitsSchema = z
  .object({
    ManualSnapshotsLimit: z
      .intersection(
        LimitSchema,
        z.any().meta({ description: 'The maximum number of manual snapshots allowed.' }),
      )
      .exactOptional(),
    ManualSnapshotsCurrentCount: z
      .intersection(
        LimitSchema,
        z.any().meta({ description: 'The current number of manual snapshots of the directory.' }),
      )
      .exactOptional(),
    ManualSnapshotsLimitReached: z
      .intersection(
        ManualSnapshotsLimitReachedSchema,
        z.any().meta({ description: 'Indicates if the manual snapshot limit has been reached.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains manual snapshot limit information for a directory.' })

export type SnapshotLimits = z.infer<typeof SnapshotLimitsSchema>

export const GetSnapshotLimitsResultSchema = z
  .object({
    SnapshotLimits: z
      .intersection(
        SnapshotLimitsSchema,
        z
          .any()
          .meta({
            description:
              'A <a>SnapshotLimits</a> object that contains the manual snapshot limits for the specified directory.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the results of the <a>GetSnapshotLimits</a> operation.' })

export type GetSnapshotLimitsResult = z.infer<typeof GetSnapshotLimitsResultSchema>

export const GetSnapshotLimitsRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description: 'Contains the identifier of the directory to obtain the limits for.',
        }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>GetSnapshotLimits</a> operation.' })

export type GetSnapshotLimitsRequest = z.infer<typeof GetSnapshotLimitsRequestSchema>

export const CertificateInfoSchema = z
  .object({
    CertificateId: z
      .intersection(
        CertificateIdSchema,
        z.any().meta({ description: 'The identifier of the certificate.' }),
      )
      .exactOptional(),
    CommonName: z
      .intersection(
        CertificateCNSchema,
        z.any().meta({ description: 'The common name for the certificate.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        CertificateStateSchema,
        z.any().meta({ description: 'The state of the certificate.' }),
      )
      .exactOptional(),
    ExpiryDateTime: z
      .intersection(
        CertificateExpiryDateTimeSchema,
        z.any().meta({ description: 'The date and time when the certificate will expire.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        CertificateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains general information about a certificate.' })

export type CertificateInfo = z.infer<typeof CertificateInfoSchema>

export const CertificatesInfoSchema = z.array(CertificateInfoSchema)

export type CertificatesInfo = z.infer<typeof CertificatesInfoSchema>

export const ListCertificatesResultSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether another page of certificates is available when the number of available certificates exceeds the page limit.',
        }),
    )
    .exactOptional(),
  CertificatesInfo: z
    .intersection(
      CertificatesInfoSchema,
      z
        .any()
        .meta({
          description:
            'A list of certificates with basic details including certificate ID, certificate common name, certificate state.',
        }),
    )
    .exactOptional(),
})

export type ListCertificatesResult = z.infer<typeof ListCertificatesResultSchema>

export const ListCertificatesRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'A token for requesting another page of certificates if the <code>NextToken</code> response element indicates that more certificates are available. Use the value of the returned <code>NextToken</code> element in your request until the token comes back as <code>null</code>. Pass <code>null</code> if this is the first call.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      PageLimitSchema,
      z.any().meta({ description: 'The number of items that should show up on one page' }),
    )
    .exactOptional(),
})

export type ListCertificatesRequest = z.infer<typeof ListCertificatesRequestSchema>

export const IpRouteStatusMsgSchema = z.enum([
  'Adding',
  'Added',
  'Removing',
  'Removed',
  'AddFailed',
  'RemoveFailed',
])

export type IpRouteStatusMsg = z.infer<typeof IpRouteStatusMsgSchema>

export const AddedDateTimeSchema = z.iso.datetime({ offset: true })

export type AddedDateTime = z.infer<typeof AddedDateTimeSchema>

export const IpRouteStatusReasonSchema = z.string()

export type IpRouteStatusReason = z.infer<typeof IpRouteStatusReasonSchema>

export const IpRouteInfoSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description: 'Identifier (ID) of the directory associated with the IP addresses.',
          }),
      )
      .exactOptional(),
    CidrIp: z
      .intersection(
        CidrIpSchema,
        z.any().meta({ description: 'IP address block in the <a>IpRoute</a>.' }),
      )
      .exactOptional(),
    IpRouteStatusMsg: z
      .intersection(
        IpRouteStatusMsgSchema,
        z.any().meta({ description: 'The status of the IP address block.' }),
      )
      .exactOptional(),
    AddedDateTime: z
      .intersection(
        AddedDateTimeSchema,
        z
          .any()
          .meta({ description: 'The date and time the address block was added to the directory.' }),
      )
      .exactOptional(),
    IpRouteStatusReason: z
      .intersection(
        IpRouteStatusReasonSchema,
        z.any().meta({ description: 'The reason for the IpRouteStatusMsg.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'Description of the <a>IpRouteInfo</a>.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about one or more IP address blocks.' })

export type IpRouteInfo = z.infer<typeof IpRouteInfoSchema>

export const IpRoutesInfoSchema = z.array(IpRouteInfoSchema)

export type IpRoutesInfo = z.infer<typeof IpRoutesInfoSchema>

export const ListIpRoutesResultSchema = z.object({
  IpRoutesInfo: z
    .intersection(IpRoutesInfoSchema, z.any().meta({ description: 'A list of <a>IpRoute</a>s.' }))
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If not null, more results are available. Pass this value for the <i>NextToken</i> parameter in a subsequent call to <a>ListIpRoutes</a> to retrieve the next set of items.',
        }),
    )
    .exactOptional(),
})

export type ListIpRoutesResult = z.infer<typeof ListIpRoutesResultSchema>

export const ListIpRoutesRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'Identifier (ID) of the directory for which you want to retrieve the IP addresses.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <i>ListIpRoutes.NextToken</i> value from a previous call to <a>ListIpRoutes</a>. Pass null if this is the first call.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z
        .any()
        .meta({
          description:
            'Maximum number of items to return. If this value is zero, the maximum number of items is specified by the limitations of the operation.',
        }),
    )
    .exactOptional(),
})

export type ListIpRoutesRequest = z.infer<typeof ListIpRoutesRequestSchema>

export const SubscriptionCreatedDateTimeSchema = z.iso.datetime({ offset: true })

export type SubscriptionCreatedDateTime = z.infer<typeof SubscriptionCreatedDateTimeSchema>

export const LogSubscriptionSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier (ID) of the directory that you want to associate with the log subscription.',
          }),
      )
      .exactOptional(),
    LogGroupName: z
      .intersection(LogGroupNameSchema, z.any().meta({ description: 'The name of the log group.' }))
      .exactOptional(),
    SubscriptionCreatedDateTime: z
      .intersection(
        SubscriptionCreatedDateTimeSchema,
        z.any().meta({ description: 'The date and time that the log subscription was created.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a log subscription, which tracks real-time data from a chosen log group to a specified destination.',
  })

export type LogSubscription = z.infer<typeof LogSubscriptionSchema>

export const LogSubscriptionsSchema = z.array(LogSubscriptionSchema)

export type LogSubscriptions = z.infer<typeof LogSubscriptionsSchema>

export const ListLogSubscriptionsResultSchema = z.object({
  LogSubscriptions: z
    .intersection(
      LogSubscriptionsSchema,
      z
        .any()
        .meta({
          description:
            'A list of active <a>LogSubscription</a> objects for calling the Amazon Web Services account.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next set of items to return.' }),
    )
    .exactOptional(),
})

export type ListLogSubscriptionsResult = z.infer<typeof ListLogSubscriptionsResultSchema>

export const ListLogSubscriptionsRequestSchema = z.object({
  DirectoryId: z
    .intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'If a <i>DirectoryID</i> is provided, lists only the log subscription associated with that directory. If no <i>DirectoryId</i> is provided, lists all log subscriptions associated with your Amazon Web Services account. If there are no log subscriptions for the Amazon Web Services account or the directory, an empty list will be returned.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z.any().meta({ description: 'The token for the next set of items to return.' }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items returned.' }),
    )
    .exactOptional(),
})

export type ListLogSubscriptionsRequest = z.infer<typeof ListLogSubscriptionsRequestSchema>

export const SchemaExtensionStatusSchema = z.enum([
  'Initializing',
  'CreatingSnapshot',
  'UpdatingSchema',
  'Replicating',
  'CancelInProgress',
  'RollbackInProgress',
  'Cancelled',
  'Failed',
  'Completed',
])

export type SchemaExtensionStatus = z.infer<typeof SchemaExtensionStatusSchema>

export const SchemaExtensionStatusReasonSchema = z.string()

export type SchemaExtensionStatusReason = z.infer<typeof SchemaExtensionStatusReasonSchema>

export const EndDateTimeSchema = z.iso.datetime({ offset: true })

export type EndDateTime = z.infer<typeof EndDateTimeSchema>

export const SchemaExtensionInfoSchema = z
  .object({
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the directory to which the schema extension is applied.',
          }),
      )
      .exactOptional(),
    SchemaExtensionId: z
      .intersection(
        SchemaExtensionIdSchema,
        z.any().meta({ description: 'The identifier of the schema extension.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z.any().meta({ description: 'A description of the schema extension.' }),
      )
      .exactOptional(),
    SchemaExtensionStatus: z
      .intersection(
        SchemaExtensionStatusSchema,
        z.any().meta({ description: 'The current status of the schema extension.' }),
      )
      .exactOptional(),
    SchemaExtensionStatusReason: z
      .intersection(
        SchemaExtensionStatusReasonSchema,
        z.any().meta({ description: 'The reason for the <code>SchemaExtensionStatus</code>.' }),
      )
      .exactOptional(),
    StartDateTime: z
      .intersection(
        StartDateTimeSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the schema extension started being applied to the directory.',
          }),
      )
      .exactOptional(),
    EndDateTime: z
      .intersection(
        EndDateTimeSchema,
        z.any().meta({ description: 'The date and time that the schema extension was completed.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a schema extension.' })

export type SchemaExtensionInfo = z.infer<typeof SchemaExtensionInfoSchema>

export const SchemaExtensionsInfoSchema = z.array(SchemaExtensionInfoSchema)

export type SchemaExtensionsInfo = z.infer<typeof SchemaExtensionsInfoSchema>

export const ListSchemaExtensionsResultSchema = z.object({
  SchemaExtensionsInfo: z
    .intersection(
      SchemaExtensionsInfoSchema,
      z
        .any()
        .meta({ description: 'Information about the schema extensions applied to the directory.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If not null, more results are available. Pass this value for the <code>NextToken</code> parameter in a subsequent call to <code>ListSchemaExtensions</code> to retrieve the next set of items.',
        }),
    )
    .exactOptional(),
})

export type ListSchemaExtensionsResult = z.infer<typeof ListSchemaExtensionsResultSchema>

export const ListSchemaExtensionsRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the directory from which to retrieve the schema extension information.',
      }),
  ),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The <code>ListSchemaExtensions.NextToken</code> value from a previous call to <code>ListSchemaExtensions</code>. Pass null if this is the first call.',
        }),
    )
    .exactOptional(),
  Limit: z
    .intersection(
      LimitSchema,
      z.any().meta({ description: 'The maximum number of items to return.' }),
    )
    .exactOptional(),
})

export type ListSchemaExtensionsRequest = z.infer<typeof ListSchemaExtensionsRequestSchema>

export const ListTagsForResourceResultSchema = z.object({
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'List of tags returned by the ListTagsForResource operation.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'Reserved for future use.' }))
    .exactOptional(),
})

export type ListTagsForResourceResult = z.infer<typeof ListTagsForResourceResultSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description: 'Identifier (ID) of the directory for which you want to retrieve tags.',
      }),
  ),
  NextToken: z
    .intersection(NextTokenSchema, z.any().meta({ description: 'Reserved for future use.' }))
    .exactOptional(),
  Limit: z
    .intersection(LimitSchema, z.any().meta({ description: 'Reserved for future use.' }))
    .exactOptional(),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const RegisterCertificateResultSchema = z.object({
  CertificateId: z
    .intersection(
      CertificateIdSchema,
      z.any().meta({ description: 'The identifier of the certificate.' }),
    )
    .exactOptional(),
})

export type RegisterCertificateResult = z.infer<typeof RegisterCertificateResultSchema>

export const CertificateDataSchema = z.string().min(1).max(8192)

export type CertificateData = z.infer<typeof CertificateDataSchema>

export const RegisterCertificateRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory.' }),
  ),
  CertificateData: z.intersection(
    CertificateDataSchema,
    z.any().meta({ description: 'The certificate PEM string that needs to be registered.' }),
  ),
  Type: z
    .intersection(
      CertificateTypeSchema,
      z
        .any()
        .meta({
          description:
            'The function that the registered certificate performs. Valid values include <code>ClientLDAPS</code> or <code>ClientCertAuth</code>. The default value is <code>ClientLDAPS</code>.',
        }),
    )
    .exactOptional(),
  ClientCertAuthSettings: z
    .intersection(
      ClientCertAuthSettingsSchema,
      z
        .any()
        .meta({
          description:
            'A <code>ClientCertAuthSettings</code> object that contains client certificate authentication settings.',
        }),
    )
    .exactOptional(),
})

export type RegisterCertificateRequest = z.infer<typeof RegisterCertificateRequestSchema>

export const InvalidCertificateExceptionSchema = z.any()

export type InvalidCertificateException = z.infer<typeof InvalidCertificateExceptionSchema>

export const CertificateLimitExceededExceptionSchema = z.any()

export type CertificateLimitExceededException = z.infer<
  typeof CertificateLimitExceededExceptionSchema
>

export const CertificateAlreadyExistsExceptionSchema = z.any()

export type CertificateAlreadyExistsException = z.infer<
  typeof CertificateAlreadyExistsExceptionSchema
>

export const RegisterEventTopicResultSchema = z
  .object({})
  .meta({ description: 'The result of a RegisterEventTopic request.' })

export type RegisterEventTopicResult = z.infer<typeof RegisterEventTopicResultSchema>

export const RegisterEventTopicRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'The Directory ID that will publish status messages to the Amazon SNS topic.',
        }),
    ),
    TopicName: z.intersection(
      TopicNameSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon SNS topic name to which the directory will publish status messages. This Amazon SNS topic must be in the same region as the specified Directory ID.',
        }),
    ),
  })
  .meta({ description: 'Registers a new event topic.' })

export type RegisterEventTopicRequest = z.infer<typeof RegisterEventTopicRequestSchema>

export const RejectSharedDirectoryResultSchema = z.object({
  SharedDirectoryId: z
    .intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description: 'Identifier of the shared directory in the directory consumer account.',
        }),
    )
    .exactOptional(),
})

export type RejectSharedDirectoryResult = z.infer<typeof RejectSharedDirectoryResultSchema>

export const RejectSharedDirectoryRequestSchema = z.object({
  SharedDirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'Identifier of the shared directory in the directory consumer account. This identifier is different for each directory owner account.',
      }),
  ),
})

export type RejectSharedDirectoryRequest = z.infer<typeof RejectSharedDirectoryRequestSchema>

export const RemoveIpRoutesResultSchema = z.object({})

export type RemoveIpRoutesResult = z.infer<typeof RemoveIpRoutesResultSchema>

export const CidrIpsSchema = z.array(CidrIpSchema)

export type CidrIps = z.infer<typeof CidrIpsSchema>

export const RemoveIpRoutesRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'Identifier (ID) of the directory from which you want to remove the IP addresses.',
      }),
  ),
  CidrIps: z.intersection(
    CidrIpsSchema,
    z.any().meta({ description: 'IP address blocks that you want to remove.' }),
  ),
})

export type RemoveIpRoutesRequest = z.infer<typeof RemoveIpRoutesRequestSchema>

export const RemoveRegionResultSchema = z.object({})

export type RemoveRegionResult = z.infer<typeof RemoveRegionResultSchema>

export const RemoveRegionRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the directory for which you want to remove Region replication.',
      }),
  ),
})

export type RemoveRegionRequest = z.infer<typeof RemoveRegionRequestSchema>

export const RemoveTagsFromResourceResultSchema = z.object({})

export type RemoveTagsFromResourceResult = z.infer<typeof RemoveTagsFromResourceResultSchema>

export const TagKeysSchema = z.array(TagKeySchema)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const RemoveTagsFromResourceRequestSchema = z.object({
  ResourceId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'Identifier (ID) of the directory from which to remove the tag.' }),
  ),
  TagKeys: z.intersection(
    TagKeysSchema,
    z.any().meta({ description: 'The tag key (name) of the tag to be removed.' }),
  ),
})

export type RemoveTagsFromResourceRequest = z.infer<typeof RemoveTagsFromResourceRequestSchema>

export const ResetUserPasswordResultSchema = z.object({})

export type ResetUserPasswordResult = z.infer<typeof ResetUserPasswordResultSchema>

export const CustomerUserNameSchema = z
  .string()
  .regex(/^(?!.*\\|.*"|.*\/|.*\[|.*\]|.*:|.*;|.*\||.*=|.*,|.*\+|.*\*|.*\?|.*<|.*>|.*@).*$/)
  .min(1)
  .max(64)

export type CustomerUserName = z.infer<typeof CustomerUserNameSchema>

export const UserPasswordSchema = z.string().min(1).max(127)

export type UserPassword = z.infer<typeof UserPasswordSchema>

export const ResetUserPasswordRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'Identifier of the Managed Microsoft AD or Simple AD directory in which the user resides.',
      }),
  ),
  UserName: z.intersection(
    CustomerUserNameSchema,
    z.any().meta({ description: 'The user name of the user whose password will be reset.' }),
  ),
  NewPassword: z.intersection(
    UserPasswordSchema,
    z.any().meta({ description: 'The new password that will be reset.' }),
  ),
})

export type ResetUserPasswordRequest = z.infer<typeof ResetUserPasswordRequestSchema>

export const UserDoesNotExistExceptionSchema = z.any()

export type UserDoesNotExistException = z.infer<typeof UserDoesNotExistExceptionSchema>

export const InvalidPasswordExceptionSchema = z.any()

export type InvalidPasswordException = z.infer<typeof InvalidPasswordExceptionSchema>

export const RestoreFromSnapshotResultSchema = z
  .object({})
  .meta({ description: 'Contains the results of the <a>RestoreFromSnapshot</a> operation.' })

export type RestoreFromSnapshotResult = z.infer<typeof RestoreFromSnapshotResultSchema>

export const RestoreFromSnapshotRequestSchema = z
  .object({
    SnapshotId: z.intersection(
      SnapshotIdSchema,
      z.any().meta({ description: 'The identifier of the snapshot to restore from.' }),
    ),
  })
  .meta({
    description: 'An object representing the inputs for the <a>RestoreFromSnapshot</a> operation.',
  })

export type RestoreFromSnapshotRequest = z.infer<typeof RestoreFromSnapshotRequestSchema>

export const ShareDirectoryResultSchema = z.object({
  SharedDirectoryId: z
    .intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'Identifier of the directory that is stored in the directory consumer account that is shared from the specified directory (<code>DirectoryId</code>).',
        }),
    )
    .exactOptional(),
})

export type ShareDirectoryResult = z.infer<typeof ShareDirectoryResultSchema>

export const TargetIdSchema = z.string().min(1).max(64)

export type TargetId = z.infer<typeof TargetIdSchema>

export const TargetTypeSchema = z.literal('ACCOUNT')

export type TargetType = z.infer<typeof TargetTypeSchema>

export const ShareTargetSchema = z
  .object({
    Id: z.intersection(
      TargetIdSchema,
      z.any().meta({ description: 'Identifier of the directory consumer account.' }),
    ),
    Type: z.intersection(
      TargetTypeSchema,
      z.any().meta({ description: 'Type of identifier to be used in the <code>Id</code> field.' }),
    ),
  })
  .meta({ description: 'Identifier that contains details about the directory consumer account.' })

export type ShareTarget = z.infer<typeof ShareTargetSchema>

export const ShareDirectoryRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'Identifier of the Managed Microsoft AD directory that you want to share with other Amazon Web Services accounts.',
      }),
  ),
  ShareNotes: z
    .intersection(
      NotesSchema,
      z
        .any()
        .meta({
          description:
            'A directory share request that is sent by the directory owner to the directory consumer. The request includes a typed message to help the directory consumer administrator determine whether to approve or reject the share invitation.',
        }),
    )
    .exactOptional(),
  ShareTarget: z.intersection(
    ShareTargetSchema,
    z
      .any()
      .meta({
        description:
          'Identifier for the directory consumer account with whom the directory is to be shared.',
      }),
  ),
  ShareMethod: z.intersection(
    ShareMethodSchema,
    z
      .any()
      .meta({
        description:
          'The method used when sharing a directory to determine whether the directory should be shared within your Amazon Web Services organization (<code>ORGANIZATIONS</code>) or with any Amazon Web Services account by sending a directory sharing request (<code>HANDSHAKE</code>).',
      }),
  ),
})

export type ShareDirectoryRequest = z.infer<typeof ShareDirectoryRequestSchema>

export const InvalidTargetExceptionSchema = z.any()

export type InvalidTargetException = z.infer<typeof InvalidTargetExceptionSchema>

export const ShareLimitExceededExceptionSchema = z.any()

export type ShareLimitExceededException = z.infer<typeof ShareLimitExceededExceptionSchema>

export const OrganizationsExceptionSchema = z.any()

export type OrganizationsException = z.infer<typeof OrganizationsExceptionSchema>

export const StartSchemaExtensionResultSchema = z.object({
  SchemaExtensionId: z
    .intersection(
      SchemaExtensionIdSchema,
      z.any().meta({ description: 'The identifier of the schema extension that will be applied.' }),
    )
    .exactOptional(),
})

export type StartSchemaExtensionResult = z.infer<typeof StartSchemaExtensionResultSchema>

export const CreateSnapshotBeforeSchemaExtensionSchema = z.boolean()

export type CreateSnapshotBeforeSchemaExtension = z.infer<
  typeof CreateSnapshotBeforeSchemaExtensionSchema
>

export const LdifContentSchema = z.string().min(1).max(500000)

export type LdifContent = z.infer<typeof LdifContentSchema>

export const StartSchemaExtensionRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the directory for which the schema extension will be applied to.',
      }),
  ),
  CreateSnapshotBeforeSchemaExtension: z.intersection(
    CreateSnapshotBeforeSchemaExtensionSchema,
    z
      .any()
      .meta({
        description:
          'If true, creates a snapshot of the directory before applying the schema extension.',
      }),
  ),
  LdifContent: z.intersection(
    LdifContentSchema,
    z
      .any()
      .meta({
        description:
          'The LDIF file represented as a string. To construct the LdifContent string, precede each line as it would be formatted in an ldif file with \\n. See the example request below for more details. The file size can be no larger than 1MB.',
      }),
  ),
  Description: z.intersection(
    DescriptionSchema,
    z.any().meta({ description: 'A description of the schema extension.' }),
  ),
})

export type StartSchemaExtensionRequest = z.infer<typeof StartSchemaExtensionRequestSchema>

export const UnshareDirectoryResultSchema = z.object({
  SharedDirectoryId: z
    .intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'Identifier of the directory stored in the directory consumer account that is to be unshared from the specified directory (<code>DirectoryId</code>).',
        }),
    )
    .exactOptional(),
})

export type UnshareDirectoryResult = z.infer<typeof UnshareDirectoryResultSchema>

export const UnshareTargetSchema = z
  .object({
    Id: z.intersection(
      TargetIdSchema,
      z.any().meta({ description: 'Identifier of the directory consumer account.' }),
    ),
    Type: z.intersection(
      TargetTypeSchema,
      z.any().meta({ description: 'Type of identifier to be used in the <i>Id</i> field.' }),
    ),
  })
  .meta({
    description:
      'Identifier that contains details about the directory consumer account with whom the directory is being unshared.',
  })

export type UnshareTarget = z.infer<typeof UnshareTargetSchema>

export const UnshareDirectoryRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the Managed Microsoft AD directory that you want to stop sharing.',
      }),
  ),
  UnshareTarget: z.intersection(
    UnshareTargetSchema,
    z
      .any()
      .meta({
        description:
          'Identifier for the directory consumer account with whom the directory has to be unshared.',
      }),
  ),
})

export type UnshareDirectoryRequest = z.infer<typeof UnshareDirectoryRequestSchema>

export const DirectoryNotSharedExceptionSchema = z.any()

export type DirectoryNotSharedException = z.infer<typeof DirectoryNotSharedExceptionSchema>

export const UpdateConditionalForwarderResultSchema = z
  .object({})
  .meta({ description: 'The result of an UpdateConditionalForwarder request.' })

export type UpdateConditionalForwarderResult = z.infer<
  typeof UpdateConditionalForwarderResultSchema
>

export const UpdateConditionalForwarderRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'The directory ID of the Amazon Web Services directory for which to update the conditional forwarder.',
        }),
    ),
    RemoteDomainName: z.intersection(
      RemoteDomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The fully qualified domain name (FQDN) of the remote domain with which you will set up a trust relationship.',
        }),
    ),
    DnsIpAddrs: z.intersection(
      DnsIpAddrsSchema,
      z
        .any()
        .meta({
          description:
            'The updated IP addresses of the remote DNS server associated with the conditional forwarder.',
        }),
    ),
  })
  .meta({ description: 'Updates a conditional forwarder.' })

export type UpdateConditionalForwarderRequest = z.infer<
  typeof UpdateConditionalForwarderRequestSchema
>

export const UpdateDirectorySetupResultSchema = z.object({})

export type UpdateDirectorySetupResult = z.infer<typeof UpdateDirectorySetupResultSchema>

export const CreateSnapshotBeforeUpdateSchema = z.boolean()

export type CreateSnapshotBeforeUpdate = z.infer<typeof CreateSnapshotBeforeUpdateSchema>

export const UpdateDirectorySetupRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description: ' The identifier of the directory on which you want to perform the update. ',
      }),
  ),
  UpdateType: z.intersection(
    UpdateTypeSchema,
    z
      .any()
      .meta({
        description:
          ' The type of update that needs to be performed on the directory. For example, OS. ',
      }),
  ),
  OSUpdateSettings: z
    .intersection(
      OSUpdateSettingsSchema,
      z
        .any()
        .meta({
          description:
            ' The settings for the OS update that needs to be performed on the directory. ',
        }),
    )
    .exactOptional(),
  CreateSnapshotBeforeUpdate: z
    .intersection(
      CreateSnapshotBeforeUpdateSchema,
      z
        .any()
        .meta({
          description:
            ' The boolean that specifies if a snapshot for the directory needs to be taken before updating the directory. ',
        }),
    )
    .exactOptional(),
})

export type UpdateDirectorySetupRequest = z.infer<typeof UpdateDirectorySetupRequestSchema>

export const DirectoryInDesiredStateExceptionSchema = z.any()

export type DirectoryInDesiredStateException = z.infer<
  typeof DirectoryInDesiredStateExceptionSchema
>

export const UpdateNumberOfDomainControllersResultSchema = z.object({})

export type UpdateNumberOfDomainControllersResult = z.infer<
  typeof UpdateNumberOfDomainControllersResultSchema
>

export const UpdateNumberOfDomainControllersRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z
      .any()
      .meta({
        description:
          'Identifier of the directory to which the domain controllers will be added or removed.',
      }),
  ),
  DesiredNumber: z.intersection(
    DesiredNumberOfDomainControllersSchema,
    z.any().meta({ description: 'The number of domain controllers desired in the directory.' }),
  ),
})

export type UpdateNumberOfDomainControllersRequest = z.infer<
  typeof UpdateNumberOfDomainControllersRequestSchema
>

export const DomainControllerLimitExceededExceptionSchema = z.any()

export type DomainControllerLimitExceededException = z.infer<
  typeof DomainControllerLimitExceededExceptionSchema
>

export const UpdateRadiusResultSchema = z
  .object({})
  .meta({ description: 'Contains the results of the <a>UpdateRadius</a> operation.' })

export type UpdateRadiusResult = z.infer<typeof UpdateRadiusResultSchema>

export const UpdateRadiusRequestSchema = z
  .object({
    DirectoryId: z.intersection(
      DirectoryIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier of the directory for which to update the RADIUS server information.',
        }),
    ),
    RadiusSettings: z.intersection(
      RadiusSettingsSchema,
      z
        .any()
        .meta({
          description:
            'A <a>RadiusSettings</a> object that contains information about the RADIUS server.',
        }),
    ),
  })
  .meta({ description: 'Contains the inputs for the <a>UpdateRadius</a> operation.' })

export type UpdateRadiusRequest = z.infer<typeof UpdateRadiusRequestSchema>

export const UpdateSettingsResultSchema = z.object({
  DirectoryId: z
    .intersection(
      DirectoryIdSchema,
      z.any().meta({ description: 'The identifier of the directory.' }),
    )
    .exactOptional(),
})

export type UpdateSettingsResult = z.infer<typeof UpdateSettingsResultSchema>

export const SettingSchema = z
  .object({
    Name: z.intersection(
      DirectoryConfigurationSettingNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the directory setting. For example:</p> <p> <code>TLS_1_0</code> </p>',
        }),
    ),
    Value: z.intersection(
      DirectoryConfigurationSettingValueSchema,
      z
        .any()
        .meta({
          description:
            'The value of the directory setting for which to retrieve information. For example, for <code>TLS_1_0</code>, the valid values are: <code>Enable</code> and <code>Disable</code>.',
        }),
    ),
  })
  .meta({ description: 'Contains information about the configurable settings for a directory.' })

export type Setting = z.infer<typeof SettingSchema>

export const SettingsSchema = z.array(SettingSchema)

export type Settings = z.infer<typeof SettingsSchema>

export const UpdateSettingsRequestSchema = z.object({
  DirectoryId: z.intersection(
    DirectoryIdSchema,
    z.any().meta({ description: 'The identifier of the directory for which to update settings.' }),
  ),
  Settings: z.intersection(
    SettingsSchema,
    z.any().meta({ description: 'The list of <a>Setting</a> objects.' }),
  ),
})

export type UpdateSettingsRequest = z.infer<typeof UpdateSettingsRequestSchema>

export const IncompatibleSettingsExceptionSchema = z.any()

export type IncompatibleSettingsException = z.infer<typeof IncompatibleSettingsExceptionSchema>

export const UnsupportedSettingsExceptionSchema = z.any()

export type UnsupportedSettingsException = z.infer<typeof UnsupportedSettingsExceptionSchema>

export const RequestIdSchema = z
  .string()
  .regex(/^([A-Fa-f0-9]{8}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{4}-[A-Fa-f0-9]{12})$/)
  .meta({ description: 'The Amazon Web Services request identifier.' })

export type RequestId = z.infer<typeof RequestIdSchema>

export const UpdateTrustResultSchema = z.object({
  RequestId: RequestIdSchema.exactOptional(),
  TrustId: z
    .intersection(
      TrustIdSchema,
      z.any().meta({ description: 'Identifier of the trust relationship.' }),
    )
    .exactOptional(),
})

export type UpdateTrustResult = z.infer<typeof UpdateTrustResultSchema>

export const UpdateTrustRequestSchema = z.object({
  TrustId: z.intersection(
    TrustIdSchema,
    z.any().meta({ description: 'Identifier of the trust relationship.' }),
  ),
  SelectiveAuth: z
    .intersection(
      SelectiveAuthSchema,
      z.any().meta({ description: 'Updates selective authentication for the trust.' }),
    )
    .exactOptional(),
})

export type UpdateTrustRequest = z.infer<typeof UpdateTrustRequestSchema>

export const VerifyTrustResultSchema = z
  .object({
    TrustId: z
      .intersection(
        TrustIdSchema,
        z
          .any()
          .meta({
            description: 'The unique Trust ID of the trust relationship that was verified.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Result of a VerifyTrust request.' })

export type VerifyTrustResult = z.infer<typeof VerifyTrustResultSchema>

export const VerifyTrustRequestSchema = z
  .object({
    TrustId: z.intersection(
      TrustIdSchema,
      z.any().meta({ description: 'The unique Trust ID of the trust relationship to verify.' }),
    ),
  })
  .meta({
    description:
      'Initiates the verification of an existing trust relationship between an Managed Microsoft AD directory and an external domain.',
  })

export type VerifyTrustRequest = z.infer<typeof VerifyTrustRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetDirectoryService20150416AcceptSharedDirectoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.AcceptSharedDirectory'),
  }),
  json: AcceptSharedDirectoryRequestSchema,
  response: AcceptSharedDirectoryResultSchema,
})

export const postXAmzTargetDirectoryService20150416AddIpRoutesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.AddIpRoutes'),
  }),
  json: AddIpRoutesRequestSchema,
  response: AddIpRoutesResultSchema,
})

export const postXAmzTargetDirectoryService20150416AddRegionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.AddRegion'),
  }),
  json: AddRegionRequestSchema,
  response: AddRegionResultSchema,
})

export const postXAmzTargetDirectoryService20150416AddTagsToResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.AddTagsToResource'),
  }),
  json: AddTagsToResourceRequestSchema,
  response: AddTagsToResourceResultSchema,
})

export const postXAmzTargetDirectoryService20150416CancelSchemaExtensionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.CancelSchemaExtension'),
  }),
  json: CancelSchemaExtensionRequestSchema,
  response: CancelSchemaExtensionResultSchema,
})

export const postXAmzTargetDirectoryService20150416ConnectDirectoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.ConnectDirectory'),
  }),
  json: ConnectDirectoryRequestSchema,
  response: ConnectDirectoryResultSchema,
})

export const postXAmzTargetDirectoryService20150416CreateAliasHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.CreateAlias'),
  }),
  json: CreateAliasRequestSchema,
  response: CreateAliasResultSchema,
})

export const postXAmzTargetDirectoryService20150416CreateComputerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.CreateComputer'),
  }),
  json: CreateComputerRequestSchema,
  response: CreateComputerResultSchema,
})

export const postXAmzTargetDirectoryService20150416CreateConditionalForwarderHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.CreateConditionalForwarder'),
    }),
    json: CreateConditionalForwarderRequestSchema,
    response: CreateConditionalForwarderResultSchema,
  })

export const postXAmzTargetDirectoryService20150416CreateDirectoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.CreateDirectory'),
  }),
  json: CreateDirectoryRequestSchema,
  response: CreateDirectoryResultSchema,
})

export const postXAmzTargetDirectoryService20150416CreateLogSubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.CreateLogSubscription'),
  }),
  json: CreateLogSubscriptionRequestSchema,
  response: CreateLogSubscriptionResultSchema,
})

export const postXAmzTargetDirectoryService20150416CreateMicrosoftADHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.CreateMicrosoftAD'),
  }),
  json: CreateMicrosoftADRequestSchema,
  response: CreateMicrosoftADResultSchema,
})

export const postXAmzTargetDirectoryService20150416CreateSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.CreateSnapshot'),
  }),
  json: CreateSnapshotRequestSchema,
  response: CreateSnapshotResultSchema,
})

export const postXAmzTargetDirectoryService20150416CreateTrustHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.CreateTrust'),
  }),
  json: CreateTrustRequestSchema,
  response: CreateTrustResultSchema,
})

export const postXAmzTargetDirectoryService20150416DeleteConditionalForwarderHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.DeleteConditionalForwarder'),
    }),
    json: DeleteConditionalForwarderRequestSchema,
    response: DeleteConditionalForwarderResultSchema,
  })

export const postXAmzTargetDirectoryService20150416DeleteDirectoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DeleteDirectory'),
  }),
  json: DeleteDirectoryRequestSchema,
  response: DeleteDirectoryResultSchema,
})

export const postXAmzTargetDirectoryService20150416DeleteLogSubscriptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DeleteLogSubscription'),
  }),
  json: DeleteLogSubscriptionRequestSchema,
  response: DeleteLogSubscriptionResultSchema,
})

export const postXAmzTargetDirectoryService20150416DeleteSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DeleteSnapshot'),
  }),
  json: DeleteSnapshotRequestSchema,
  response: DeleteSnapshotResultSchema,
})

export const postXAmzTargetDirectoryService20150416DeleteTrustHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DeleteTrust'),
  }),
  json: DeleteTrustRequestSchema,
  response: DeleteTrustResultSchema,
})

export const postXAmzTargetDirectoryService20150416DeregisterCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DeregisterCertificate'),
  }),
  json: DeregisterCertificateRequestSchema,
  response: DeregisterCertificateResultSchema,
})

export const postXAmzTargetDirectoryService20150416DeregisterEventTopicHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DeregisterEventTopic'),
  }),
  json: DeregisterEventTopicRequestSchema,
  response: DeregisterEventTopicResultSchema,
})

export const postXAmzTargetDirectoryService20150416DescribeCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DescribeCertificate'),
  }),
  json: DescribeCertificateRequestSchema,
  response: DescribeCertificateResultSchema,
})

export const postXAmzTargetDirectoryService20150416DescribeClientAuthenticationSettingsHandler =
  defineHandler({
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.DescribeClientAuthenticationSettings'),
    }),
    json: DescribeClientAuthenticationSettingsRequestSchema,
    response: DescribeClientAuthenticationSettingsResultSchema,
  })

export const postXAmzTargetDirectoryService20150416DescribeConditionalForwardersHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.DescribeConditionalForwarders'),
    }),
    json: DescribeConditionalForwardersRequestSchema,
    response: DescribeConditionalForwardersResultSchema,
  })

export const postXAmzTargetDirectoryService20150416DescribeDirectoriesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DescribeDirectories'),
  }),
  json: DescribeDirectoriesRequestSchema,
  response: DescribeDirectoriesResultSchema,
})

export const postXAmzTargetDirectoryService20150416DescribeDomainControllersHandler = defineHandler(
  {
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.DescribeDomainControllers'),
    }),
    json: DescribeDomainControllersRequestSchema,
    response: DescribeDomainControllersResultSchema,
  },
)

export const postXAmzTargetDirectoryService20150416DescribeEventTopicsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DescribeEventTopics'),
  }),
  json: DescribeEventTopicsRequestSchema,
  response: DescribeEventTopicsResultSchema,
})

export const postXAmzTargetDirectoryService20150416DescribeLDAPSSettingsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DescribeLDAPSSettings'),
  }),
  json: DescribeLDAPSSettingsRequestSchema,
  response: DescribeLDAPSSettingsResultSchema,
})

export const postXAmzTargetDirectoryService20150416DescribeRegionsHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DescribeRegions'),
  }),
  json: DescribeRegionsRequestSchema,
  response: DescribeRegionsResultSchema,
})

export const postXAmzTargetDirectoryService20150416DescribeSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DescribeSettings'),
  }),
  json: DescribeSettingsRequestSchema,
  response: DescribeSettingsResultSchema,
})

export const postXAmzTargetDirectoryService20150416DescribeSharedDirectoriesHandler = defineHandler(
  {
    query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.DescribeSharedDirectories'),
    }),
    json: DescribeSharedDirectoriesRequestSchema,
    response: DescribeSharedDirectoriesResultSchema,
  },
)

export const postXAmzTargetDirectoryService20150416DescribeSnapshotsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DescribeSnapshots'),
  }),
  json: DescribeSnapshotsRequestSchema,
  response: DescribeSnapshotsResultSchema,
})

export const postXAmzTargetDirectoryService20150416DescribeTrustsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DescribeTrusts'),
  }),
  json: DescribeTrustsRequestSchema,
  response: DescribeTrustsResultSchema,
})

export const postXAmzTargetDirectoryService20150416DescribeUpdateDirectoryHandler = defineHandler({
  query: z.object({ NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DescribeUpdateDirectory'),
  }),
  json: DescribeUpdateDirectoryRequestSchema,
  response: DescribeUpdateDirectoryResultSchema,
})

export const postXAmzTargetDirectoryService20150416DisableClientAuthenticationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.DisableClientAuthentication'),
    }),
    json: DisableClientAuthenticationRequestSchema,
    response: DisableClientAuthenticationResultSchema,
  })

export const postXAmzTargetDirectoryService20150416DisableLDAPSHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DisableLDAPS'),
  }),
  json: DisableLDAPSRequestSchema,
  response: DisableLDAPSResultSchema,
})

export const postXAmzTargetDirectoryService20150416DisableRadiusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DisableRadius'),
  }),
  json: DisableRadiusRequestSchema,
  response: DisableRadiusResultSchema,
})

export const postXAmzTargetDirectoryService20150416DisableSsoHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.DisableSso'),
  }),
  json: DisableSsoRequestSchema,
  response: DisableSsoResultSchema,
})

export const postXAmzTargetDirectoryService20150416EnableClientAuthenticationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.EnableClientAuthentication'),
    }),
    json: EnableClientAuthenticationRequestSchema,
    response: EnableClientAuthenticationResultSchema,
  })

export const postXAmzTargetDirectoryService20150416EnableLDAPSHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.EnableLDAPS'),
  }),
  json: EnableLDAPSRequestSchema,
  response: EnableLDAPSResultSchema,
})

export const postXAmzTargetDirectoryService20150416EnableRadiusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.EnableRadius'),
  }),
  json: EnableRadiusRequestSchema,
  response: EnableRadiusResultSchema,
})

export const postXAmzTargetDirectoryService20150416EnableSsoHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.EnableSso'),
  }),
  json: EnableSsoRequestSchema,
  response: EnableSsoResultSchema,
})

export const postXAmzTargetDirectoryService20150416GetDirectoryLimitsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.GetDirectoryLimits'),
  }),
  json: GetDirectoryLimitsRequestSchema,
  response: GetDirectoryLimitsResultSchema,
})

export const postXAmzTargetDirectoryService20150416GetSnapshotLimitsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.GetSnapshotLimits'),
  }),
  json: GetSnapshotLimitsRequestSchema,
  response: GetSnapshotLimitsResultSchema,
})

export const postXAmzTargetDirectoryService20150416ListCertificatesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.ListCertificates'),
  }),
  json: ListCertificatesRequestSchema,
  response: ListCertificatesResultSchema,
})

export const postXAmzTargetDirectoryService20150416ListIpRoutesHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.ListIpRoutes'),
  }),
  json: ListIpRoutesRequestSchema,
  response: ListIpRoutesResultSchema,
})

export const postXAmzTargetDirectoryService20150416ListLogSubscriptionsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.ListLogSubscriptions'),
  }),
  json: ListLogSubscriptionsRequestSchema,
  response: ListLogSubscriptionsResultSchema,
})

export const postXAmzTargetDirectoryService20150416ListSchemaExtensionsHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.ListSchemaExtensions'),
  }),
  json: ListSchemaExtensionsRequestSchema,
  response: ListSchemaExtensionsResultSchema,
})

export const postXAmzTargetDirectoryService20150416ListTagsForResourceHandler = defineHandler({
  query: z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResultSchema,
})

export const postXAmzTargetDirectoryService20150416RegisterCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.RegisterCertificate'),
  }),
  json: RegisterCertificateRequestSchema,
  response: RegisterCertificateResultSchema,
})

export const postXAmzTargetDirectoryService20150416RegisterEventTopicHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.RegisterEventTopic'),
  }),
  json: RegisterEventTopicRequestSchema,
  response: RegisterEventTopicResultSchema,
})

export const postXAmzTargetDirectoryService20150416RejectSharedDirectoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.RejectSharedDirectory'),
  }),
  json: RejectSharedDirectoryRequestSchema,
  response: RejectSharedDirectoryResultSchema,
})

export const postXAmzTargetDirectoryService20150416RemoveIpRoutesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.RemoveIpRoutes'),
  }),
  json: RemoveIpRoutesRequestSchema,
  response: RemoveIpRoutesResultSchema,
})

export const postXAmzTargetDirectoryService20150416RemoveRegionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.RemoveRegion'),
  }),
  json: RemoveRegionRequestSchema,
  response: RemoveRegionResultSchema,
})

export const postXAmzTargetDirectoryService20150416RemoveTagsFromResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.RemoveTagsFromResource'),
  }),
  json: RemoveTagsFromResourceRequestSchema,
  response: RemoveTagsFromResourceResultSchema,
})

export const postXAmzTargetDirectoryService20150416ResetUserPasswordHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.ResetUserPassword'),
  }),
  json: ResetUserPasswordRequestSchema,
  response: ResetUserPasswordResultSchema,
})

export const postXAmzTargetDirectoryService20150416RestoreFromSnapshotHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.RestoreFromSnapshot'),
  }),
  json: RestoreFromSnapshotRequestSchema,
  response: RestoreFromSnapshotResultSchema,
})

export const postXAmzTargetDirectoryService20150416ShareDirectoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.ShareDirectory'),
  }),
  json: ShareDirectoryRequestSchema,
  response: ShareDirectoryResultSchema,
})

export const postXAmzTargetDirectoryService20150416StartSchemaExtensionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.StartSchemaExtension'),
  }),
  json: StartSchemaExtensionRequestSchema,
  response: StartSchemaExtensionResultSchema,
})

export const postXAmzTargetDirectoryService20150416UnshareDirectoryHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.UnshareDirectory'),
  }),
  json: UnshareDirectoryRequestSchema,
  response: UnshareDirectoryResultSchema,
})

export const postXAmzTargetDirectoryService20150416UpdateConditionalForwarderHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.UpdateConditionalForwarder'),
    }),
    json: UpdateConditionalForwarderRequestSchema,
    response: UpdateConditionalForwarderResultSchema,
  })

export const postXAmzTargetDirectoryService20150416UpdateDirectorySetupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.UpdateDirectorySetup'),
  }),
  json: UpdateDirectorySetupRequestSchema,
  response: UpdateDirectorySetupResultSchema,
})

export const postXAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('DirectoryService_20150416.UpdateNumberOfDomainControllers'),
    }),
    json: UpdateNumberOfDomainControllersRequestSchema,
    response: UpdateNumberOfDomainControllersResultSchema,
  })

export const postXAmzTargetDirectoryService20150416UpdateRadiusHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.UpdateRadius'),
  }),
  json: UpdateRadiusRequestSchema,
  response: UpdateRadiusResultSchema,
})

export const postXAmzTargetDirectoryService20150416UpdateSettingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.UpdateSettings'),
  }),
  json: UpdateSettingsRequestSchema,
  response: UpdateSettingsResultSchema,
})

export const postXAmzTargetDirectoryService20150416UpdateTrustHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.UpdateTrust'),
  }),
  json: UpdateTrustRequestSchema,
  response: UpdateTrustResultSchema,
})

export const postXAmzTargetDirectoryService20150416VerifyTrustHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('DirectoryService_20150416.VerifyTrust'),
  }),
  json: VerifyTrustRequestSchema,
  response: VerifyTrustResultSchema,
})
