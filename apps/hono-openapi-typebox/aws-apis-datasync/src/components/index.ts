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

export const CancelTaskExecutionResponseSchema = Type.Object(
  {},
  { ref: 'CancelTaskExecutionResponse' },
)

export type CancelTaskExecutionResponse = Static<typeof CancelTaskExecutionResponseSchema>

export const TaskExecutionArnSchema = Type.String({
  ref: 'TaskExecutionArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]*:[0-9]{12}:task/task-[0-9a-f]{17}/execution/exec-[0-9a-f]{17}$',
  maxLength: 128,
})

export type TaskExecutionArn = Static<typeof TaskExecutionArnSchema>

export const CancelTaskExecutionRequestSchema = Type.Object(
  {
    TaskExecutionArn: Type.Intersect([
      TaskExecutionArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the task execution to stop.' }),
    ]),
  },
  { ref: 'CancelTaskExecutionRequest', description: 'CancelTaskExecutionRequest' },
)

export type CancelTaskExecutionRequest = Static<typeof CancelTaskExecutionRequestSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InternalExceptionSchema = Type.Any({ ref: 'InternalException' })

export type InternalException = Static<typeof InternalExceptionSchema>

export const AgentArnSchema = Type.String({
  ref: 'AgentArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent/agent-[0-9a-z]{17}$',
  maxLength: 128,
})

export type AgentArn = Static<typeof AgentArnSchema>

export const CreateAgentResponseSchema = Type.Object(
  {
    AgentArn: Type.Optional(
      Type.Intersect([
        AgentArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the agent. Use the <code>ListAgents</code> operation to return a list of agents for your account and Amazon Web Services Region.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAgentResponse', description: 'CreateAgentResponse' },
)

export type CreateAgentResponse = Static<typeof CreateAgentResponseSchema>

export const ActivationKeySchema = Type.String({
  ref: 'ActivationKey',
  pattern: '[A-Z0-9]{5}(-[A-Z0-9]{5}){4}',
  maxLength: 29,
})

export type ActivationKey = Static<typeof ActivationKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^[a-zA-Z0-9\\s+=._:@/-]+$',
  minLength: 1,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^[a-zA-Z0-9\\s+=._:/-]+$',
  minLength: 1,
  maxLength: 256,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagListEntrySchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The key for an Amazon Web Services resource tag.' }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({ description: 'The value for an Amazon Web Services resource tag.' }),
      ]),
    ),
  },
  {
    ref: 'TagListEntry',
    description:
      "A key-value pair representing a single tag that's been applied to an Amazon Web Services resource.",
  },
)

export type TagListEntry = Static<typeof TagListEntrySchema>

export const InputTagListSchema = Type.Array(TagListEntrySchema, {
  ref: 'InputTagList',
  minItems: 0,
  maxItems: 50,
})

export type InputTagList = Static<typeof InputTagListSchema>

export const VpcEndpointIdSchema = Type.String({
  ref: 'VpcEndpointId',
  pattern: '^vpce-[0-9a-f]{17}$',
})

export type VpcEndpointId = Static<typeof VpcEndpointIdSchema>

export const Ec2SubnetArnSchema = Type.String({
  ref: 'Ec2SubnetArn',
  pattern: '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet/.*$',
  maxLength: 128,
})

export type Ec2SubnetArn = Static<typeof Ec2SubnetArnSchema>

export const PLSubnetArnListSchema = Type.Array(Ec2SubnetArnSchema, {
  ref: 'PLSubnetArnList',
  minItems: 1,
  maxItems: 1,
})

export type PLSubnetArnList = Static<typeof PLSubnetArnListSchema>

export const Ec2SecurityGroupArnSchema = Type.String({
  ref: 'Ec2SecurityGroupArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group/.*$',
  maxLength: 128,
})

export type Ec2SecurityGroupArn = Static<typeof Ec2SecurityGroupArnSchema>

export const PLSecurityGroupArnListSchema = Type.Array(Ec2SecurityGroupArnSchema, {
  ref: 'PLSecurityGroupArnList',
  minItems: 1,
  maxItems: 1,
})

export type PLSecurityGroupArnList = Static<typeof PLSecurityGroupArnListSchema>

export const CreateAgentRequestSchema = Type.Object(
  {
    ActivationKey: Type.Intersect([
      ActivationKeySchema,
      Type.Any({
        description:
          '<p>Your agent activation key. You can get the activation key either by sending an HTTP GET request with redirects that enable you to get the agent IP address (port 80). Alternatively, you can get it from the DataSync console.</p> <p>The redirect URL returned in the response provides you the activation key for your agent in the query string parameter <code>activationKey</code>. It might also include other activation-related parameters; however, these are merely defaults. The arguments you pass to this API call determine the actual configuration of your agent.</p> <p>For more information, see Activating an Agent in the <i>DataSync User Guide.</i> </p>',
      }),
    ]),
    AgentName: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'The name you configured for your agent. This value is a text reference that is used to identify the agent in the console.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            '<p>The key-value pair that represents the tag that you want to associate with the agent. The value can be an empty string. This value helps you manage, filter, and search for your agents.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. </p> </note>',
        }),
      ]),
    ),
    VpcEndpointId: Type.Optional(
      Type.Intersect([
        VpcEndpointIdSchema,
        Type.Any({
          description:
            '<p>The ID of the VPC (virtual private cloud) endpoint that the agent has access to. This is the client-side VPC endpoint, also called a PrivateLink. If you don\'t have a PrivateLink VPC endpoint, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/endpoint-service.html#create-endpoint-service">Creating a VPC Endpoint Service Configuration</a> in the Amazon VPC User Guide.</p> <p>VPC endpoint ID looks like this: <code>vpce-01234d5aff67890e1</code>.</p>',
        }),
      ]),
    ),
    SubnetArns: Type.Optional(
      Type.Intersect([
        PLSubnetArnListSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the subnets in which DataSync will create elastic network interfaces for each data transfer task. The agent that runs a task must be private. When you start a task that is associated with an agent created in a VPC, or one that has access to an IP address in a VPC, then the task is also private. In this case, DataSync creates four network interfaces for each task in your subnet. For a data transfer to work, the agent must be able to route to all these four network interfaces.',
        }),
      ]),
    ),
    SecurityGroupArns: Type.Optional(
      Type.Intersect([
        PLSecurityGroupArnListSchema,
        Type.Any({
          description:
            'The ARNs of the security groups used to protect your data transfer task subnets. See <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_Ec2Config.html#DataSync-Type-Ec2Config-SecurityGroupArns">SecurityGroupArns</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAgentRequest', description: 'CreateAgentRequest' },
)

export type CreateAgentRequest = Static<typeof CreateAgentRequestSchema>

export const LocationArnSchema = Type.String({
  ref: 'LocationArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location/loc-[0-9a-z]{17}$',
  maxLength: 128,
})

export type LocationArn = Static<typeof LocationArnSchema>

export const CreateLocationEfsResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon EFS file system location that you create.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationEfsResponse', description: 'CreateLocationEfs' },
)

export type CreateLocationEfsResponse = Static<typeof CreateLocationEfsResponseSchema>

export const EfsSubdirectorySchema = Type.String({
  ref: 'EfsSubdirectory',
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$',
  maxLength: 4096,
})

export type EfsSubdirectory = Static<typeof EfsSubdirectorySchema>

export const EfsFilesystemArnSchema = Type.String({
  ref: 'EfsFilesystemArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]*:[0-9]{12}:file-system/fs-.*$',
  maxLength: 128,
})

export type EfsFilesystemArn = Static<typeof EfsFilesystemArnSchema>

export const Ec2SecurityGroupArnListSchema = Type.Array(Ec2SecurityGroupArnSchema, {
  ref: 'Ec2SecurityGroupArnList',
  minItems: 1,
  maxItems: 5,
})

export type Ec2SecurityGroupArnList = Static<typeof Ec2SecurityGroupArnListSchema>

export const Ec2ConfigSchema = Type.Object(
  {
    SubnetArn: Type.Intersect([
      Ec2SubnetArnSchema,
      Type.Any({
        description:
          '<p>Specifies the ARN of a subnet where DataSync creates the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">network interfaces</a> for managing traffic during your transfer.</p> <p>The subnet must be located:</p> <ul> <li> <p>In the same virtual private cloud (VPC) as the Amazon EFS file system.</p> </li> <li> <p>In the same Availability Zone as at least one mount target for the Amazon EFS file system.</p> </li> </ul> <note> <p>You don\'t need to specify a subnet that includes a file system mount target.</p> </note>',
      }),
    ]),
    SecurityGroupArns: Type.Intersect([
      Ec2SecurityGroupArnListSchema,
      Type.Any({
        description:
          "Specifies the Amazon Resource Names (ARNs) of the security groups associated with an Amazon EFS file system's mount target.",
      }),
    ]),
  },
  {
    ref: 'Ec2Config',
    description:
      'The subnet and security groups that DataSync uses to access your Amazon EFS file system.',
  },
)

export type Ec2Config = Static<typeof Ec2ConfigSchema>

export const EfsAccessPointArnSchema = Type.String({
  ref: 'EfsAccessPointArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point/fsap-[0-9a-f]{8,40}$',
  maxLength: 128,
})

export type EfsAccessPointArn = Static<typeof EfsAccessPointArnSchema>

export const IamRoleArnSchema = Type.String({
  ref: 'IamRoleArn',
  pattern: '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):iam::[0-9]{12}:role/.*$',
  maxLength: 2048,
})

export type IamRoleArn = Static<typeof IamRoleArnSchema>

export const EfsInTransitEncryptionSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('TLS1_2')],
  { ref: 'EfsInTransitEncryption' },
)

export type EfsInTransitEncryption = Static<typeof EfsInTransitEncryptionSchema>

export const CreateLocationEfsRequestSchema = Type.Object(
  {
    Subdirectory: Type.Optional(
      Type.Intersect([
        EfsSubdirectorySchema,
        Type.Any({
          description:
            '<p>Specifies a mount path for your Amazon EFS file system. This is where DataSync reads or writes data (depending on if this is a source or destination location). By default, DataSync uses the root directory, but you can also include subdirectories.</p> <note> <p>You must specify a value with forward slashes (for example, <code>/path/to/folder</code>).</p> </note>',
        }),
      ]),
    ),
    EfsFilesystemArn: Type.Intersect([
      EfsFilesystemArnSchema,
      Type.Any({ description: 'Specifies the ARN for the Amazon EFS file system.' }),
    ]),
    Ec2Config: Type.Intersect([
      Ec2ConfigSchema,
      Type.Any({
        description:
          'Specifies the subnet and security groups DataSync uses to access your Amazon EFS file system.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            'Specifies the key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
        }),
      ]),
    ),
    AccessPointArn: Type.Optional(
      Type.Intersect([
        EfsAccessPointArnSchema,
        Type.Any({
          description:
            'Specifies the Amazon Resource Name (ARN) of the access point that DataSync uses to access the Amazon EFS file system.',
        }),
      ]),
    ),
    FileSystemAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'Specifies an Identity and Access Management (IAM) role that DataSync assumes when mounting the Amazon EFS file system.',
        }),
      ]),
    ),
    InTransitEncryption: Type.Optional(
      Type.Intersect([
        EfsInTransitEncryptionSchema,
        Type.Any({
          description:
            '<p>Specifies whether you want DataSync to use Transport Layer Security (TLS) 1.2 encryption when it copies data to or from the Amazon EFS file system.</p> <p>If you specify an access point using <code>AccessPointArn</code> or an IAM role using <code>FileSystemAccessRoleArn</code>, you must set this parameter to <code>TLS1_2</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationEfsRequest', description: 'CreateLocationEfsRequest' },
)

export type CreateLocationEfsRequest = Static<typeof CreateLocationEfsRequestSchema>

export const CreateLocationFsxLustreResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the FSx for Lustre file system location that's created. ",
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationFsxLustreResponse' },
)

export type CreateLocationFsxLustreResponse = Static<typeof CreateLocationFsxLustreResponseSchema>

export const FsxFilesystemArnSchema = Type.String({
  ref: 'FsxFilesystemArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]*:[0-9]{12}:file-system/fs-.*$',
  maxLength: 128,
})

export type FsxFilesystemArn = Static<typeof FsxFilesystemArnSchema>

export const FsxLustreSubdirectorySchema = Type.String({
  ref: 'FsxLustreSubdirectory',
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$',
  maxLength: 4096,
})

export type FsxLustreSubdirectory = Static<typeof FsxLustreSubdirectorySchema>

export const CreateLocationFsxLustreRequestSchema = Type.Object(
  {
    FsxFilesystemArn: Type.Intersect([
      FsxFilesystemArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) for the FSx for Lustre file system.',
      }),
    ]),
    SecurityGroupArns: Type.Intersect([
      Ec2SecurityGroupArnListSchema,
      Type.Any({
        description:
          'The Amazon Resource Names (ARNs) of the security groups that are used to configure the FSx for Lustre file system.',
      }),
    ]),
    Subdirectory: Type.Optional(
      Type.Intersect([
        FsxLustreSubdirectorySchema,
        Type.Any({
          description:
            "A subdirectory in the location's path. This subdirectory in the FSx for Lustre file system is used to read data from the FSx for Lustre source location or write data to the FSx for Lustre destination.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            'The key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationFsxLustreRequest' },
)

export type CreateLocationFsxLustreRequest = Static<typeof CreateLocationFsxLustreRequestSchema>

export const CreateLocationFsxOntapResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description:
            'Specifies the ARN of the FSx for ONTAP file system location that you create.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationFsxOntapResponse' },
)

export type CreateLocationFsxOntapResponse = Static<typeof CreateLocationFsxOntapResponseSchema>

export const NfsVersionSchema = Type.Union(
  [Type.Literal('AUTOMATIC'), Type.Literal('NFS3'), Type.Literal('NFS4_0'), Type.Literal('NFS4_1')],
  { ref: 'NfsVersion' },
)

export type NfsVersion = Static<typeof NfsVersionSchema>

export const NfsMountOptionsSchema = Type.Object(
  {
    Version: Type.Optional(
      Type.Intersect([
        NfsVersionSchema,
        Type.Any({
          description:
            '<p>Specifies the NFS version that you want DataSync to use when mounting your NFS share. If the server refuses to use the version specified, the task fails.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>AUTOMATIC</code> (default): DataSync chooses NFS version 4.1.</p> </li> <li> <p> <code>NFS3</code>: Stateless protocol version that allows for asynchronous writes on the server.</p> </li> <li> <p> <code>NFSv4_0</code>: Stateful, firewall-friendly protocol version that supports delegations and pseudo file systems.</p> </li> <li> <p> <code>NFSv4_1</code>: Stateful protocol version that supports sessions, directory delegations, and parallel data processing. NFS version 4.1 also includes all features available in version 4.0.</p> </li> </ul> <note> <p>DataSync currently only supports NFS version 3 with Amazon FSx for NetApp ONTAP locations.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'NfsMountOptions',
    description: 'Specifies how DataSync can access a location using the NFS protocol.',
  },
)

export type NfsMountOptions = Static<typeof NfsMountOptionsSchema>

export const FsxProtocolNfsSchema = Type.Object(
  { MountOptions: Type.Optional(NfsMountOptionsSchema) },
  {
    ref: 'FsxProtocolNfs',
    description:
      'Specifies the Network File System (NFS) protocol configuration that DataSync uses to access your Amazon FSx for OpenZFS or Amazon FSx for NetApp ONTAP file system.',
  },
)

export type FsxProtocolNfs = Static<typeof FsxProtocolNfsSchema>

export const SmbDomainSchema = Type.String({
  ref: 'SmbDomain',
  pattern: '^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$',
  maxLength: 253,
})

export type SmbDomain = Static<typeof SmbDomainSchema>

export const SmbVersionSchema = Type.Union(
  [
    Type.Literal('AUTOMATIC'),
    Type.Literal('SMB2'),
    Type.Literal('SMB3'),
    Type.Literal('SMB1'),
    Type.Literal('SMB2_0'),
  ],
  { ref: 'SmbVersion' },
)

export type SmbVersion = Static<typeof SmbVersionSchema>

export const SmbMountOptionsSchema = Type.Object(
  {
    Version: Type.Optional(
      Type.Intersect([
        SmbVersionSchema,
        Type.Any({
          description:
            '<p>By default, DataSync automatically chooses an SMB protocol version based on negotiation with your SMB file server. You also can configure DataSync to use a specific SMB version, but we recommend doing this only if DataSync has trouble negotiating with the SMB file server automatically.</p> <p>These are the following options for configuring the SMB version:</p> <ul> <li> <p> <code>AUTOMATIC</code> (default): DataSync and the SMB file server negotiate a protocol version that they mutually support. (DataSync supports SMB versions 1.0 and later.)</p> <p>This is the recommended option. If you instead choose a specific version that your file server doesn\'t support, you may get an <code>Operation Not Supported</code> error.</p> </li> <li> <p> <code>SMB3</code>: Restricts the protocol negotiation to only SMB version 3.0.2.</p> </li> <li> <p> <code>SMB2</code>: Restricts the protocol negotiation to only SMB version 2.1.</p> </li> <li> <p> <code>SMB2_0</code>: Restricts the protocol negotiation to only SMB version 2.0.</p> </li> <li> <p> <code>SMB1</code>: Restricts the protocol negotiation to only SMB version 1.0.</p> <note> <p>The <code>SMB1</code> option isn\'t available when <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_CreateLocationFsxOntap.html">creating an Amazon FSx for NetApp ONTAP location</a>.</p> </note> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'SmbMountOptions',
    description:
      'Specifies the version of the Server Message Block (SMB) protocol that DataSync uses to access an SMB file server.',
  },
)

export type SmbMountOptions = Static<typeof SmbMountOptionsSchema>

export const SmbPasswordSchema = Type.String({
  ref: 'SmbPassword',
  pattern: '^.{0,104}$',
  maxLength: 104,
})

export type SmbPassword = Static<typeof SmbPasswordSchema>

export const SmbUserSchema = Type.String({
  ref: 'SmbUser',
  pattern: '^[^\\x5B\\x5D\\\\/:;|=,+*?]{1,104}$',
  maxLength: 104,
})

export type SmbUser = Static<typeof SmbUserSchema>

export const FsxProtocolSmbSchema = Type.Object(
  {
    Domain: Type.Optional(
      Type.Intersect([
        SmbDomainSchema,
        Type.Any({
          description:
            'Specifies the fully qualified domain name (FQDN) of the Microsoft Active Directory that your storage virtual machine (SVM) belongs to.',
        }),
      ]),
    ),
    MountOptions: Type.Optional(SmbMountOptionsSchema),
    Password: Type.Intersect([
      SmbPasswordSchema,
      Type.Any({
        description: 'Specifies the password of a user who has permission to access your SVM.',
      }),
    ]),
    User: Type.Intersect([
      SmbUserSchema,
      Type.Any({
        description:
          '<p>Specifies a user name that can mount the location and access the files, folders, and metadata that you need in the SVM.</p> <p>If you provide a user in your Active Directory, note the following:</p> <ul> <li> <p>If you\'re using Directory Service for Microsoft Active Directory, the user must be a member of the Amazon Web Services Delegated FSx Administrators group.</p> </li> <li> <p>If you\'re using a self-managed Active Directory, the user must be a member of either the Domain Admins group or a custom group that you specified for file system administration when you created your file system.</p> </li> </ul> <p>Make sure that the user has the permissions it needs to copy the data you want:</p> <ul> <li> <p> <code>SE_TCB_NAME</code>: Required to set object ownership and file metadata. With this privilege, you also can copy NTFS discretionary access lists (DACLs).</p> </li> <li> <p> <code>SE_SECURITY_NAME</code>: May be needed to copy NTFS system access control lists (SACLs). This operation specifically requires the Windows privilege, which is granted to members of the Domain Admins group. If you configure your task to copy SACLs, make sure that the user has the required privileges. For information about copying SACLs, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-task.html#configure-ownership-and-permissions">Ownership and permissions-related options</a>.</p> </li> </ul>',
      }),
    ]),
  },
  {
    ref: 'FsxProtocolSmb',
    description:
      'Specifies the Server Message Block (SMB) protocol configuration that DataSync uses to access your Amazon FSx for NetApp ONTAP file system. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-ontap-location.html#create-ontap-location-access">Accessing FSx for ONTAP file systems</a>.',
  },
)

export type FsxProtocolSmb = Static<typeof FsxProtocolSmbSchema>

export const FsxProtocolSchema = Type.Object(
  {
    NFS: Type.Optional(
      Type.Intersect([
        FsxProtocolNfsSchema,
        Type.Any({
          description:
            "Specifies the Network File System (NFS) protocol configuration that DataSync uses to access your FSx for OpenZFS file system or FSx for ONTAP file system's storage virtual machine (SVM).",
        }),
      ]),
    ),
    SMB: Type.Optional(
      Type.Intersect([
        FsxProtocolSmbSchema,
        Type.Any({
          description:
            "Specifies the Server Message Block (SMB) protocol configuration that DataSync uses to access your FSx for ONTAP file system's SVM.",
        }),
      ]),
    ),
  },
  {
    ref: 'FsxProtocol',
    description:
      'Specifies the data transfer protocol that DataSync uses to access your Amazon FSx file system.',
  },
)

export type FsxProtocol = Static<typeof FsxProtocolSchema>

export const StorageVirtualMachineArnSchema = Type.String({
  ref: 'StorageVirtualMachineArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:storage-virtual-machine/fs-[0-9a-f]+/svm-[0-9a-f]{17,}$',
  maxLength: 162,
})

export type StorageVirtualMachineArn = Static<typeof StorageVirtualMachineArnSchema>

export const FsxOntapSubdirectorySchema = Type.String({
  ref: 'FsxOntapSubdirectory',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$',
  maxLength: 255,
})

export type FsxOntapSubdirectory = Static<typeof FsxOntapSubdirectorySchema>

export const CreateLocationFsxOntapRequestSchema = Type.Object(
  {
    Protocol: FsxProtocolSchema,
    SecurityGroupArns: Type.Intersect([
      Ec2SecurityGroupArnListSchema,
      Type.Any({
        description:
          "<p>Specifies the Amazon EC2 security groups that provide access to your file system's preferred subnet.</p> <p>The security groups must allow outbound traffic on the following ports (depending on the protocol you use):</p> <ul> <li> <p> <b>Network File System (NFS)</b>: TCP ports 111, 635, and 2049</p> </li> <li> <p> <b>Server Message Block (SMB)</b>: TCP port 445</p> </li> </ul> <p>Your file system's security groups must also allow inbound traffic on the same ports.</p>",
      }),
    ]),
    StorageVirtualMachineArn: Type.Intersect([
      StorageVirtualMachineArnSchema,
      Type.Any({
        description:
          'Specifies the ARN of the storage virtual machine (SVM) in your file system where you want to copy data to or from.',
      }),
    ]),
    Subdirectory: Type.Optional(
      Type.Intersect([
        FsxOntapSubdirectorySchema,
        Type.Any({
          description:
            "<p>Specifies a path to the file share in the SVM where you'll copy your data.</p> <p>You can specify a junction path (also known as a mount point), qtree path (for NFS file shares), or share name (for SMB file shares). For example, your mount path might be <code>/vol1</code>, <code>/vol1/tree1</code>, or <code>/share1</code>.</p> <note> <p>Don't specify a junction path in the SVM's root volume. For more information, see <a href=\"https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-svms.html\">Managing FSx for ONTAP storage virtual machines</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p> </note>",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationFsxOntapRequest' },
)

export type CreateLocationFsxOntapRequest = Static<typeof CreateLocationFsxOntapRequestSchema>

export const CreateLocationFsxOpenZfsResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description: 'The ARN of the FSx for OpenZFS file system location that you created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationFsxOpenZfsResponse' },
)

export type CreateLocationFsxOpenZfsResponse = Static<typeof CreateLocationFsxOpenZfsResponseSchema>

export const FsxOpenZfsSubdirectorySchema = Type.String({
  ref: 'FsxOpenZfsSubdirectory',
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$',
  maxLength: 4096,
})

export type FsxOpenZfsSubdirectory = Static<typeof FsxOpenZfsSubdirectorySchema>

export const CreateLocationFsxOpenZfsRequestSchema = Type.Object(
  {
    FsxFilesystemArn: Type.Intersect([
      FsxFilesystemArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the FSx for OpenZFS file system.',
      }),
    ]),
    Protocol: Type.Intersect([
      FsxProtocolSchema,
      Type.Any({
        description: 'The type of protocol that DataSync uses to access your file system.',
      }),
    ]),
    SecurityGroupArns: Type.Intersect([
      Ec2SecurityGroupArnListSchema,
      Type.Any({
        description:
          'The ARNs of the security groups that are used to configure the FSx for OpenZFS file system.',
      }),
    ]),
    Subdirectory: Type.Optional(
      Type.Intersect([
        FsxOpenZfsSubdirectorySchema,
        Type.Any({
          description:
            "A subdirectory in the location's path that must begin with <code>/fsx</code>. DataSync uses this subdirectory to read or write data (depending on whether the file system is a source or destination location).",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            'The key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationFsxOpenZfsRequest' },
)

export type CreateLocationFsxOpenZfsRequest = Static<typeof CreateLocationFsxOpenZfsRequestSchema>

export const CreateLocationFsxWindowsResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description:
            'The ARN of the FSx for Windows File Server file system location you created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationFsxWindowsResponse' },
)

export type CreateLocationFsxWindowsResponse = Static<typeof CreateLocationFsxWindowsResponseSchema>

export const FsxWindowsSubdirectorySchema = Type.String({
  ref: 'FsxWindowsSubdirectory',
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$',
  maxLength: 4096,
})

export type FsxWindowsSubdirectory = Static<typeof FsxWindowsSubdirectorySchema>

export const CreateLocationFsxWindowsRequestSchema = Type.Object(
  {
    Subdirectory: Type.Optional(
      Type.Intersect([
        FsxWindowsSubdirectorySchema,
        Type.Any({
          description:
            'Specifies a mount path for your file system using forward slashes. This is where DataSync reads or writes data (depending on if this is a source or destination location).',
        }),
      ]),
    ),
    FsxFilesystemArn: Type.Intersect([
      FsxFilesystemArnSchema,
      Type.Any({
        description:
          'Specifies the Amazon Resource Name (ARN) for the FSx for Windows File Server file system.',
      }),
    ]),
    SecurityGroupArns: Type.Intersect([
      Ec2SecurityGroupArnListSchema,
      Type.Any({
        description:
          "<p>Specifies the ARNs of the security groups that provide access to your file system's preferred subnet.</p> <note> <p>If you choose a security group that doesn't allow connections from within itself, do one of the following:</p> <ul> <li> <p>Configure the security group to allow it to communicate within itself.</p> </li> <li> <p>Choose a different security group that can communicate with the mount target's security group.</p> </li> </ul> </note>",
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
        }),
      ]),
    ),
    User: Type.Intersect([
      SmbUserSchema,
      Type.Any({
        description:
          '<p>Specifies the user who has the permissions to access files and folders in the file system.</p> <p>For information about choosing a user name that ensures sufficient permissions to files, folders, and metadata, see <a href="create-fsx-location.html#FSxWuser">user</a>.</p>',
      }),
    ]),
    Domain: Type.Optional(
      Type.Intersect([
        SmbDomainSchema,
        Type.Any({
          description:
            'Specifies the name of the Windows domain that the FSx for Windows File Server belongs to.',
        }),
      ]),
    ),
    Password: Type.Intersect([
      SmbPasswordSchema,
      Type.Any({
        description:
          'Specifies the password of the user who has the permissions to access files and folders in the file system.',
      }),
    ]),
  },
  { ref: 'CreateLocationFsxWindowsRequest' },
)

export type CreateLocationFsxWindowsRequest = Static<typeof CreateLocationFsxWindowsRequestSchema>

export const CreateLocationHdfsResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({ description: "The ARN of the source HDFS cluster location that's created. " }),
      ]),
    ),
  },
  { ref: 'CreateLocationHdfsResponse' },
)

export type CreateLocationHdfsResponse = Static<typeof CreateLocationHdfsResponseSchema>

export const HdfsSubdirectorySchema = Type.String({
  ref: 'HdfsSubdirectory',
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$',
  maxLength: 4096,
})

export type HdfsSubdirectory = Static<typeof HdfsSubdirectorySchema>

export const HdfsServerHostnameSchema = Type.String({
  ref: 'HdfsServerHostname',
  pattern: '^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$',
  minLength: 1,
  maxLength: 255,
})

export type HdfsServerHostname = Static<typeof HdfsServerHostnameSchema>

export const HdfsServerPortSchema = Type.Integer({
  ref: 'HdfsServerPort',
  minimum: 1,
  maximum: 65536,
})

export type HdfsServerPort = Static<typeof HdfsServerPortSchema>

export const HdfsNameNodeSchema = Type.Object(
  {
    Hostname: Type.Intersect([
      HdfsServerHostnameSchema,
      Type.Any({
        description:
          "The hostname of the NameNode in the HDFS cluster. This value is the IP address or Domain Name Service (DNS) name of the NameNode. An agent that's installed on-premises uses this hostname to communicate with the NameNode in the network.",
      }),
    ]),
    Port: Type.Intersect([
      HdfsServerPortSchema,
      Type.Any({ description: 'The port that the NameNode uses to listen to client requests.' }),
    ]),
  },
  {
    ref: 'HdfsNameNode',
    description:
      "The NameNode of the Hadoop Distributed File System (HDFS). The NameNode manages the file system's namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes.",
  },
)

export type HdfsNameNode = Static<typeof HdfsNameNodeSchema>

export const HdfsNameNodeListSchema = Type.Array(HdfsNameNodeSchema, {
  ref: 'HdfsNameNodeList',
  minItems: 1,
})

export type HdfsNameNodeList = Static<typeof HdfsNameNodeListSchema>

export const HdfsBlockSizeSchema = Type.Integer({
  ref: 'HdfsBlockSize',
  minimum: 1048576,
  maximum: 1073741824,
})

export type HdfsBlockSize = Static<typeof HdfsBlockSizeSchema>

export const HdfsReplicationFactorSchema = Type.Integer({
  ref: 'HdfsReplicationFactor',
  minimum: 1,
  maximum: 512,
})

export type HdfsReplicationFactor = Static<typeof HdfsReplicationFactorSchema>

export const KmsKeyProviderUriSchema = Type.String({
  ref: 'KmsKeyProviderUri',
  pattern:
    '^kms:\\/\\/http[s]?@(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9]))*:[0-9]{1,5}\\/kms$',
  minLength: 1,
  maxLength: 255,
})

export type KmsKeyProviderUri = Static<typeof KmsKeyProviderUriSchema>

export const HdfsRpcProtectionSchema = Type.Union(
  [
    Type.Literal('DISABLED'),
    Type.Literal('AUTHENTICATION'),
    Type.Literal('INTEGRITY'),
    Type.Literal('PRIVACY'),
  ],
  { ref: 'HdfsRpcProtection' },
)

export type HdfsRpcProtection = Static<typeof HdfsRpcProtectionSchema>

export const HdfsDataTransferProtectionSchema = Type.Union(
  [
    Type.Literal('DISABLED'),
    Type.Literal('AUTHENTICATION'),
    Type.Literal('INTEGRITY'),
    Type.Literal('PRIVACY'),
  ],
  { ref: 'HdfsDataTransferProtection' },
)

export type HdfsDataTransferProtection = Static<typeof HdfsDataTransferProtectionSchema>

export const QopConfigurationSchema = Type.Object(
  {
    RpcProtection: Type.Optional(
      Type.Intersect([
        HdfsRpcProtectionSchema,
        Type.Any({
          description:
            'The RPC protection setting configured on the HDFS cluster. This setting corresponds to your <code>hadoop.rpc.protection</code> setting in your <code>core-site.xml</code> file on your Hadoop cluster.',
        }),
      ]),
    ),
    DataTransferProtection: Type.Optional(
      Type.Intersect([
        HdfsDataTransferProtectionSchema,
        Type.Any({
          description:
            'The data transfer protection setting configured on the HDFS cluster. This setting corresponds to your <code>dfs.data.transfer.protection</code> setting in the <code>hdfs-site.xml</code> file on your Hadoop cluster.',
        }),
      ]),
    ),
  },
  {
    ref: 'QopConfiguration',
    description:
      'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer privacy settings configured on the Hadoop Distributed File System (HDFS) cluster.',
  },
)

export type QopConfiguration = Static<typeof QopConfigurationSchema>

export const HdfsAuthenticationTypeSchema = Type.Union(
  [Type.Literal('SIMPLE'), Type.Literal('KERBEROS')],
  { ref: 'HdfsAuthenticationType' },
)

export type HdfsAuthenticationType = Static<typeof HdfsAuthenticationTypeSchema>

export const HdfsUserSchema = Type.String({
  ref: 'HdfsUser',
  pattern: '^[_.A-Za-z0-9][-_.A-Za-z0-9]*$',
  minLength: 1,
  maxLength: 256,
})

export type HdfsUser = Static<typeof HdfsUserSchema>

export const KerberosPrincipalSchema = Type.String({
  ref: 'KerberosPrincipal',
  pattern: '^.+$',
  minLength: 1,
  maxLength: 256,
})

export type KerberosPrincipal = Static<typeof KerberosPrincipalSchema>

export const KerberosKeytabFileSchema = Type.String({ ref: 'KerberosKeytabFile', maxLength: 65536 })

export type KerberosKeytabFile = Static<typeof KerberosKeytabFileSchema>

export const KerberosKrb5ConfFileSchema = Type.String({
  ref: 'KerberosKrb5ConfFile',
  maxLength: 131072,
})

export type KerberosKrb5ConfFile = Static<typeof KerberosKrb5ConfFileSchema>

export const AgentArnListSchema = Type.Array(AgentArnSchema, {
  ref: 'AgentArnList',
  minItems: 1,
  maxItems: 4,
})

export type AgentArnList = Static<typeof AgentArnListSchema>

export const CreateLocationHdfsRequestSchema = Type.Object(
  {
    Subdirectory: Type.Optional(
      Type.Intersect([
        HdfsSubdirectorySchema,
        Type.Any({
          description:
            "A subdirectory in the HDFS cluster. This subdirectory is used to read data from or write data to the HDFS cluster. If the subdirectory isn't specified, it will default to <code>/</code>.",
        }),
      ]),
    ),
    NameNodes: Type.Intersect([
      HdfsNameNodeListSchema,
      Type.Any({
        description:
          'The NameNode that manages the HDFS namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes. You can use only one NameNode.',
      }),
    ]),
    BlockSize: Type.Optional(
      Type.Intersect([
        HdfsBlockSizeSchema,
        Type.Any({
          description:
            'The size of data blocks to write into the HDFS cluster. The block size must be a multiple of 512 bytes. The default block size is 128 mebibytes (MiB).',
        }),
      ]),
    ),
    ReplicationFactor: Type.Optional(
      Type.Intersect([
        HdfsReplicationFactorSchema,
        Type.Any({
          description:
            'The number of DataNodes to replicate the data to when writing to the HDFS cluster. By default, data is replicated to three DataNodes.',
        }),
      ]),
    ),
    KmsKeyProviderUri: Type.Optional(
      Type.Intersect([
        KmsKeyProviderUriSchema,
        Type.Any({ description: "The URI of the HDFS cluster's Key Management Server (KMS). " }),
      ]),
    ),
    QopConfiguration: Type.Optional(
      Type.Intersect([
        QopConfigurationSchema,
        Type.Any({
          description:
            "The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer protection settings configured on the Hadoop Distributed File System (HDFS) cluster. If <code>QopConfiguration</code> isn't specified, <code>RpcProtection</code> and <code>DataTransferProtection</code> default to <code>PRIVACY</code>. If you set <code>RpcProtection</code> or <code>DataTransferProtection</code>, the other parameter assumes the same value. ",
        }),
      ]),
    ),
    AuthenticationType: Type.Intersect([
      HdfsAuthenticationTypeSchema,
      Type.Any({
        description: 'The type of authentication used to determine the identity of the user. ',
      }),
    ]),
    SimpleUser: Type.Optional(
      Type.Intersect([
        HdfsUserSchema,
        Type.Any({
          description:
            '<p>The user name used to identify the client on the host operating system. </p> <note> <p>If <code>SIMPLE</code> is specified for <code>AuthenticationType</code>, this parameter is required. </p> </note>',
        }),
      ]),
    ),
    KerberosPrincipal: Type.Optional(
      Type.Intersect([
        KerberosPrincipalSchema,
        Type.Any({
          description:
            '<p>The Kerberos principal with access to the files and folders on the HDFS cluster. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required.</p> </note>',
        }),
      ]),
    ),
    KerberosKeytab: Type.Optional(
      Type.Intersect([
        KerberosKeytabFileSchema,
        Type.Any({
          description:
            "<p>The Kerberos key table (keytab) that contains mappings between the defined Kerberos principal and the encrypted keys. You can load the keytab from a file by providing the file's address. If you're using the CLI, it performs base64 encoding for you. Otherwise, provide the base64-encoded text. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required. </p> </note>",
        }),
      ]),
    ),
    KerberosKrb5Conf: Type.Optional(
      Type.Intersect([
        KerberosKrb5ConfFileSchema,
        Type.Any({
          description:
            "<p>The <code>krb5.conf</code> file that contains the Kerberos configuration information. You can load the <code>krb5.conf</code> file by providing the file's address. If you're using the CLI, it performs the base64 encoding for you. Otherwise, provide the base64-encoded text. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required.</p> </note>",
        }),
      ]),
    ),
    AgentArns: Type.Intersect([
      AgentArnListSchema,
      Type.Any({
        description:
          'The Amazon Resource Names (ARNs) of the agents that are used to connect to the HDFS cluster.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources. ',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationHdfsRequest' },
)

export type CreateLocationHdfsRequest = Static<typeof CreateLocationHdfsRequestSchema>

export const CreateLocationNfsResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the source NFS file system location that is created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationNfsResponse', description: 'CreateLocationNfsResponse' },
)

export type CreateLocationNfsResponse = Static<typeof CreateLocationNfsResponseSchema>

export const NfsSubdirectorySchema = Type.String({
  ref: 'NfsSubdirectory',
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]+$',
  maxLength: 4096,
})

export type NfsSubdirectory = Static<typeof NfsSubdirectorySchema>

export const ServerHostnameSchema = Type.String({
  ref: 'ServerHostname',
  pattern: '^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$',
  maxLength: 255,
})

export type ServerHostname = Static<typeof ServerHostnameSchema>

export const OnPremConfigSchema = Type.Object(
  {
    AgentArns: Type.Intersect([
      AgentArnListSchema,
      Type.Any({ description: 'ARNs of the agents to use for an NFS location.' }),
    ]),
  },
  {
    ref: 'OnPremConfig',
    description:
      'A list of Amazon Resource Names (ARNs) of agents to use for a Network File System (NFS) location.',
  },
)

export type OnPremConfig = Static<typeof OnPremConfigSchema>

export const CreateLocationNfsRequestSchema = Type.Object(
  {
    Subdirectory: Type.Intersect([
      NfsSubdirectorySchema,
      Type.Any({
        description:
          '<p>The subdirectory in the NFS file system that is used to read data from the NFS source location or write data to the NFS destination. The NFS path should be a path that\'s exported by the NFS server, or a subdirectory of that path. The path should be such that it can be mounted by other NFS clients in your network. </p> <p>To see all the paths exported by your NFS server, run "<code>showmount -e nfs-server-name</code>" from an NFS client that has access to your server. You can specify any directory that appears in the results, and any subdirectory of that directory. Ensure that the NFS export is accessible without Kerberos authentication. </p> <p>To transfer all the data in the folder you specified, DataSync needs to have permissions to read all the data. To ensure this, either configure the NFS export with <code>no_root_squash,</code> or ensure that the permissions for all of the files that you want DataSync allow read access for all users. Doing either enables the agent to read the files. For the agent to access directories, you must additionally enable all execute access.</p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <p>For information about NFS export configuration, see 18.7. The /etc/exports Configuration File in the Red Hat Enterprise Linux documentation.</p>',
      }),
    ]),
    ServerHostname: Type.Intersect([
      ServerHostnameSchema,
      Type.Any({
        description:
          '<p>The name of the NFS server. This value is the IP address or Domain Name Service (DNS) name of the NFS server. An agent that is installed on-premises uses this hostname to mount the NFS server in a network. </p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <note> <p>This name must either be DNS-compliant or must be an IP version 4 (IPv4) address.</p> </note>',
      }),
    ]),
    OnPremConfig: Type.Intersect([
      OnPremConfigSchema,
      Type.Any({
        description:
          '<p>Contains a list of Amazon Resource Names (ARNs) of agents that are used to connect to an NFS server. </p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p>',
      }),
    ]),
    MountOptions: Type.Optional(
      Type.Intersect([
        NfsMountOptionsSchema,
        Type.Any({
          description: 'The NFS mount options that DataSync can use to mount your NFS share.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationNfsRequest', description: 'CreateLocationNfsRequest' },
)

export type CreateLocationNfsRequest = Static<typeof CreateLocationNfsRequestSchema>

export const CreateLocationObjectStorageResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description: 'Specifies the ARN of the object storage system location that you create.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateLocationObjectStorageResponse',
    description: 'CreateLocationObjectStorageResponse',
  },
)

export type CreateLocationObjectStorageResponse = Static<
  typeof CreateLocationObjectStorageResponseSchema
>

export const ObjectStorageServerPortSchema = Type.Integer({
  ref: 'ObjectStorageServerPort',
  minimum: 1,
  maximum: 65536,
})

export type ObjectStorageServerPort = Static<typeof ObjectStorageServerPortSchema>

export const ObjectStorageServerProtocolSchema = Type.Union(
  [Type.Literal('HTTPS'), Type.Literal('HTTP')],
  { ref: 'ObjectStorageServerProtocol' },
)

export type ObjectStorageServerProtocol = Static<typeof ObjectStorageServerProtocolSchema>

export const S3SubdirectorySchema = Type.String({
  ref: 'S3Subdirectory',
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$',
  maxLength: 4096,
})

export type S3Subdirectory = Static<typeof S3SubdirectorySchema>

export const ObjectStorageBucketNameSchema = Type.String({
  ref: 'ObjectStorageBucketName',
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$',
  minLength: 3,
  maxLength: 63,
})

export type ObjectStorageBucketName = Static<typeof ObjectStorageBucketNameSchema>

export const ObjectStorageAccessKeySchema = Type.String({
  ref: 'ObjectStorageAccessKey',
  pattern: '^.+$',
  minLength: 1,
  maxLength: 200,
})

export type ObjectStorageAccessKey = Static<typeof ObjectStorageAccessKeySchema>

export const ObjectStorageSecretKeySchema = Type.String({
  ref: 'ObjectStorageSecretKey',
  pattern: '^.+$',
  minLength: 1,
  maxLength: 200,
})

export type ObjectStorageSecretKey = Static<typeof ObjectStorageSecretKeySchema>

export const ObjectStorageCertificateSchema = Type.String({
  ref: 'ObjectStorageCertificate',
  maxLength: 32768,
})

export type ObjectStorageCertificate = Static<typeof ObjectStorageCertificateSchema>

export const CreateLocationObjectStorageRequestSchema = Type.Object(
  {
    ServerHostname: Type.Intersect([
      ServerHostnameSchema,
      Type.Any({
        description:
          'Specifies the domain name or IP address of the object storage server. A DataSync agent uses this hostname to mount the object storage server in a network.',
      }),
    ]),
    ServerPort: Type.Optional(
      Type.Intersect([
        ObjectStorageServerPortSchema,
        Type.Any({
          description:
            'Specifies the port that your object storage server accepts inbound network traffic on (for example, port 443).',
        }),
      ]),
    ),
    ServerProtocol: Type.Optional(
      Type.Intersect([
        ObjectStorageServerProtocolSchema,
        Type.Any({
          description:
            'Specifies the protocol that your object storage server uses to communicate.',
        }),
      ]),
    ),
    Subdirectory: Type.Optional(
      Type.Intersect([
        S3SubdirectorySchema,
        Type.Any({
          description:
            'Specifies the object prefix for your object storage server. If this is a source location, DataSync only copies objects with this prefix. If this is a destination location, DataSync writes all objects with this prefix. ',
        }),
      ]),
    ),
    BucketName: Type.Intersect([
      ObjectStorageBucketNameSchema,
      Type.Any({
        description: 'Specifies the name of the object storage bucket involved in the transfer.',
      }),
    ]),
    AccessKey: Type.Optional(
      Type.Intersect([
        ObjectStorageAccessKeySchema,
        Type.Any({
          description:
            'Specifies the access key (for example, a user name) if credentials are required to authenticate with the object storage server.',
        }),
      ]),
    ),
    SecretKey: Type.Optional(
      Type.Intersect([
        ObjectStorageSecretKeySchema,
        Type.Any({
          description:
            'Specifies the secret key (for example, a password) if credentials are required to authenticate with the object storage server.',
        }),
      ]),
    ),
    AgentArns: Type.Intersect([
      AgentArnListSchema,
      Type.Any({
        description:
          'Specifies the Amazon Resource Names (ARNs) of the DataSync agents that can securely connect with your location.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            'Specifies the key-value pair that represents a tag that you want to add to the resource. Tags can help you manage, filter, and search for your resources. We recommend creating a name tag for your location.',
        }),
      ]),
    ),
    ServerCertificate: Type.Optional(
      Type.Intersect([
        ObjectStorageCertificateSchema,
        Type.Any({
          description:
            '<p>Specifies a certificate to authenticate with an object storage system that uses a private or self-signed certificate authority (CA). You must specify a Base64-encoded <code>.pem</code> file (for example, <code>file:///home/user/.ssh/storage_sys_certificate.pem</code>). The certificate can be up to 32768 bytes (before Base64 encoding).</p> <p>To use this parameter, configure <code>ServerProtocol</code> to <code>HTTPS</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationObjectStorageRequest', description: 'CreateLocationObjectStorageRequest' },
)

export type CreateLocationObjectStorageRequest = Static<
  typeof CreateLocationObjectStorageRequestSchema
>

export const CreateLocationS3ResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the source Amazon S3 bucket location that is created.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationS3Response', description: 'CreateLocationS3Response' },
)

export type CreateLocationS3Response = Static<typeof CreateLocationS3ResponseSchema>

export const S3BucketArnSchema = Type.String({
  ref: 'S3BucketArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):(s3|s3-outposts):[a-z\\-0-9]*:[0-9]*:.*$',
  maxLength: 156,
})

export type S3BucketArn = Static<typeof S3BucketArnSchema>

export const S3StorageClassSchema = Type.Union(
  [
    Type.Literal('STANDARD'),
    Type.Literal('STANDARD_IA'),
    Type.Literal('ONEZONE_IA'),
    Type.Literal('INTELLIGENT_TIERING'),
    Type.Literal('GLACIER'),
    Type.Literal('DEEP_ARCHIVE'),
    Type.Literal('OUTPOSTS'),
    Type.Literal('GLACIER_INSTANT_RETRIEVAL'),
  ],
  { ref: 'S3StorageClass' },
)

export type S3StorageClass = Static<typeof S3StorageClassSchema>

export const S3ConfigSchema = Type.Object(
  {
    BucketAccessRoleArn: Type.Intersect([
      IamRoleArnSchema,
      Type.Any({ description: 'The ARN of the IAM role for accessing the S3 bucket. ' }),
    ]),
  },
  {
    ref: 'S3Config',
    description:
      '<p>The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role used to access an Amazon S3 bucket.</p> <p>For detailed information about using such a role, see Creating a Location for Amazon S3 in the <i>DataSync User Guide</i>.</p>',
  },
)

export type S3Config = Static<typeof S3ConfigSchema>

export const CreateLocationS3RequestSchema = Type.Object(
  {
    Subdirectory: Type.Optional(
      Type.Intersect([
        S3SubdirectorySchema,
        Type.Any({
          description:
            'A subdirectory in the Amazon S3 bucket. This subdirectory in Amazon S3 is used to read data from the S3 source location or write data to the S3 destination.',
        }),
      ]),
    ),
    S3BucketArn: Type.Intersect([
      S3BucketArnSchema,
      Type.Any({
        description:
          'The ARN of the Amazon S3 bucket. If the bucket is on an Amazon Web Services Outpost, this must be an access point ARN.',
      }),
    ]),
    S3StorageClass: Type.Optional(
      Type.Intersect([
        S3StorageClassSchema,
        Type.Any({
          description:
            '<p>The Amazon S3 storage class that you want to store your files in when this location is used as a task destination. For buckets in Amazon Web Services Regions, the storage class defaults to Standard. For buckets on Outposts, the storage class defaults to Amazon Web Services S3 Outposts.</p> <p>For more information about S3 storage classes, see <a href="http://aws.amazon.com/s3/storage-classes/">Amazon S3 Storage Classes</a>. Some storage classes have behaviors that can affect your S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with S3 storage classes in DataSync</a>.</p>',
        }),
      ]),
    ),
    S3Config: S3ConfigSchema,
    AgentArns: Type.Optional(
      Type.Intersect([
        AgentArnListSchema,
        Type.Any({
          description:
            'If you\'re using DataSync on an Amazon Web Services Outpost, specify the Amazon Resource Names (ARNs) of the DataSync agents deployed on your Outpost. For more information about launching a DataSync agent on an Amazon Web Services Outpost, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/deploy-agents.html#outposts-agent">Deploy your DataSync agent on Outposts</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationS3Request', description: 'CreateLocationS3Request' },
)

export type CreateLocationS3Request = Static<typeof CreateLocationS3RequestSchema>

export const CreateLocationSmbResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({ description: 'The ARN of the SMB location that you created.' }),
      ]),
    ),
  },
  { ref: 'CreateLocationSmbResponse', description: 'CreateLocationSmbResponse' },
)

export type CreateLocationSmbResponse = Static<typeof CreateLocationSmbResponseSchema>

export const SmbSubdirectorySchema = Type.String({
  ref: 'SmbSubdirectory',
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$',
  maxLength: 4096,
})

export type SmbSubdirectory = Static<typeof SmbSubdirectorySchema>

export const CreateLocationSmbRequestSchema = Type.Object(
  {
    Subdirectory: Type.Intersect([
      SmbSubdirectorySchema,
      Type.Any({
        description:
          '<p>Specifies the name of the share exported by your SMB file server where DataSync will read or write data. You can include a subdirectory in the share path (for example, <code>/path/to/subdirectory</code>). Make sure that other SMB clients in your network can also mount this path.</p> <p>To copy all data in the specified subdirectory, DataSync must be able to mount the SMB share and access all of its data. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
      }),
    ]),
    ServerHostname: Type.Intersect([
      ServerHostnameSchema,
      Type.Any({
        description:
          "<p>Specifies the Domain Name Service (DNS) name or IP address of the SMB file server that your DataSync agent will mount.</p> <note> <p>You can't specify an IP version 6 (IPv6) address.</p> </note>",
      }),
    ]),
    User: Type.Intersect([
      SmbUserSchema,
      Type.Any({
        description:
          '<p>Specifies the user name that can mount your SMB file server and has permission to access the files and folders involved in your transfer.</p> <p>For information about choosing a user with the right level of access for your transfer, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
      }),
    ]),
    Domain: Type.Optional(
      Type.Intersect([
        SmbDomainSchema,
        Type.Any({
          description:
            '<p>Specifies the Windows domain name that your SMB file server belongs to. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
        }),
      ]),
    ),
    Password: Type.Intersect([
      SmbPasswordSchema,
      Type.Any({
        description:
          '<p>Specifies the password of the user who can mount your SMB file server and has permission to access the files and folders involved in your transfer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
      }),
    ]),
    AgentArns: Type.Intersect([
      AgentArnListSchema,
      Type.Any({
        description:
          'Specifies the DataSync agent (or agents) which you want to connect to your SMB file server. You specify an agent by using its Amazon Resource Name (ARN).',
      }),
    ]),
    MountOptions: Type.Optional(
      Type.Intersect([
        SmbMountOptionsSchema,
        Type.Any({
          description:
            'Specifies the version of the SMB protocol that DataSync uses to access your SMB file server.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
        }),
      ]),
    ),
  },
  { ref: 'CreateLocationSmbRequest', description: 'CreateLocationSmbRequest' },
)

export type CreateLocationSmbRequest = Static<typeof CreateLocationSmbRequestSchema>

export const TaskArnSchema = Type.String({
  ref: 'TaskArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]*:[0-9]{12}:task/task-[0-9a-f]{17}$',
  maxLength: 128,
})

export type TaskArn = Static<typeof TaskArnSchema>

export const CreateTaskResponseSchema = Type.Object(
  {
    TaskArn: Type.Optional(
      Type.Intersect([
        TaskArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the task.' }),
      ]),
    ),
  },
  { ref: 'CreateTaskResponse', description: 'CreateTaskResponse' },
)

export type CreateTaskResponse = Static<typeof CreateTaskResponseSchema>

export const LogGroupArnSchema = Type.String({
  ref: 'LogGroupArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):logs:[a-z\\-0-9]*:[0-9]{12}:log-group:([^:\\*]*)(:\\*)?$',
  maxLength: 562,
})

export type LogGroupArn = Static<typeof LogGroupArnSchema>

export const VerifyModeSchema = Type.Union(
  [
    Type.Literal('POINT_IN_TIME_CONSISTENT'),
    Type.Literal('ONLY_FILES_TRANSFERRED'),
    Type.Literal('NONE'),
  ],
  { ref: 'VerifyMode' },
)

export type VerifyMode = Static<typeof VerifyModeSchema>

export const OverwriteModeSchema = Type.Union([Type.Literal('ALWAYS'), Type.Literal('NEVER')], {
  ref: 'OverwriteMode',
})

export type OverwriteMode = Static<typeof OverwriteModeSchema>

export const AtimeSchema = Type.Union([Type.Literal('NONE'), Type.Literal('BEST_EFFORT')], {
  ref: 'Atime',
})

export type Atime = Static<typeof AtimeSchema>

export const MtimeSchema = Type.Union([Type.Literal('NONE'), Type.Literal('PRESERVE')], {
  ref: 'Mtime',
})

export type Mtime = Static<typeof MtimeSchema>

export const UidSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('INT_VALUE'), Type.Literal('NAME'), Type.Literal('BOTH')],
  { ref: 'Uid' },
)

export type Uid = Static<typeof UidSchema>

export const GidSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('INT_VALUE'), Type.Literal('NAME'), Type.Literal('BOTH')],
  { ref: 'Gid' },
)

export type Gid = Static<typeof GidSchema>

export const PreserveDeletedFilesSchema = Type.Union(
  [Type.Literal('PRESERVE'), Type.Literal('REMOVE')],
  { ref: 'PreserveDeletedFiles' },
)

export type PreserveDeletedFiles = Static<typeof PreserveDeletedFilesSchema>

export const PreserveDevicesSchema = Type.Union([Type.Literal('NONE'), Type.Literal('PRESERVE')], {
  ref: 'PreserveDevices',
})

export type PreserveDevices = Static<typeof PreserveDevicesSchema>

export const PosixPermissionsSchema = Type.Union([Type.Literal('NONE'), Type.Literal('PRESERVE')], {
  ref: 'PosixPermissions',
})

export type PosixPermissions = Static<typeof PosixPermissionsSchema>

export const BytesPerSecondSchema = Type.Integer({ ref: 'BytesPerSecond', minimum: -1 })

export type BytesPerSecond = Static<typeof BytesPerSecondSchema>

export const TaskQueueingSchema = Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')], {
  ref: 'TaskQueueing',
})

export type TaskQueueing = Static<typeof TaskQueueingSchema>

export const LogLevelSchema = Type.Union(
  [Type.Literal('OFF'), Type.Literal('BASIC'), Type.Literal('TRANSFER')],
  { ref: 'LogLevel' },
)

export type LogLevel = Static<typeof LogLevelSchema>

export const TransferModeSchema = Type.Union([Type.Literal('CHANGED'), Type.Literal('ALL')], {
  ref: 'TransferMode',
})

export type TransferMode = Static<typeof TransferModeSchema>

export const SmbSecurityDescriptorCopyFlagsSchema = Type.Union(
  [Type.Literal('NONE'), Type.Literal('OWNER_DACL'), Type.Literal('OWNER_DACL_SACL')],
  { ref: 'SmbSecurityDescriptorCopyFlags' },
)

export type SmbSecurityDescriptorCopyFlags = Static<typeof SmbSecurityDescriptorCopyFlagsSchema>

export const ObjectTagsSchema = Type.Union([Type.Literal('PRESERVE'), Type.Literal('NONE')], {
  ref: 'ObjectTags',
})

export type ObjectTags = Static<typeof ObjectTagsSchema>

export const OptionsSchema = Type.Object(
  {
    VerifyMode: Type.Optional(
      Type.Intersect([
        VerifyModeSchema,
        Type.Any({
          description:
            '<p>Specifies how and when DataSync checks the integrity of your data during a transfer. </p> <p>Default value: <code>POINT_IN_TIME_CONSISTENT</code> </p> <p> <code>ONLY_FILES_TRANSFERRED</code> (recommended): DataSync calculates the checksum of transferred files and metadata at the source location. At the end of the transfer, DataSync then compares this checksum to the checksum calculated on those files at the destination.</p> <p>We recommend this option when transferring to S3 Glacier Flexible Retrieval or S3 Glacier Deep Archive storage classes. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Storage class considerations with Amazon S3 locations</a>.</p> <p> <code>POINT_IN_TIME_CONSISTENT</code>: At the end of the transfer, DataSync scans the entire source and destination to verify that both locations are fully synchronized.</p> <p>You can\'t use this option when transferring to S3 Glacier Flexible Retrieval or S3 Glacier Deep Archive storage classes. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Storage class considerations with Amazon S3 locations</a>.</p> <p> <code>NONE</code>: DataSync doesn\'t run additional verification at the end of the transfer. All data transmissions are still integrity-checked with checksum verification during the transfer.</p>',
        }),
      ]),
    ),
    OverwriteMode: Type.Optional(
      Type.Intersect([
        OverwriteModeSchema,
        Type.Any({
          description:
            '<p>Specifies whether data at the destination location should be overwritten or preserved. If set to <code>NEVER</code>, a destination file for example will not be replaced by a source file (even if the destination file differs from the source file). If you modify files in the destination and you sync the files, you can use this value to protect against overwriting those changes. </p> <p>Some storage classes have specific behaviors that can affect your Amazon S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with Amazon S3 storage classes in DataSync</a>.</p>',
        }),
      ]),
    ),
    Atime: Type.Optional(
      Type.Intersect([
        AtimeSchema,
        Type.Any({
          description:
            "<p>Specifies whether to preserve metadata indicating the last time a file was read or written to. If you set <code>Atime</code> to <code>BEST_EFFORT</code>, DataSync attempts to preserve the original <code>Atime</code> attribute on all source files (that is, the version before the <code>PREPARING</code> phase of the task execution).</p> <note> <p>The behavior of <code>Atime</code> isn't fully standard across platforms, so DataSync can only do this on a best-effort basis.</p> </note> <p>Default value: <code>BEST_EFFORT</code> </p> <p> <code>BEST_EFFORT</code>: Attempt to preserve the per-file <code>Atime</code> value (recommended).</p> <p> <code>NONE</code>: Ignore <code>Atime</code>.</p> <note> <p>If <code>Atime</code> is set to <code>BEST_EFFORT</code>, <code>Mtime</code> must be set to <code>PRESERVE</code>. </p> <p>If <code>Atime</code> is set to <code>NONE</code>, <code>Mtime</code> must also be <code>NONE</code>. </p> </note>",
        }),
      ]),
    ),
    Mtime: Type.Optional(
      Type.Intersect([
        MtimeSchema,
        Type.Any({
          description:
            '<p>Specifies whether to preserve metadata indicating the last time that a file was written to before the <code>PREPARING</code> phase of your task execution. This option is required when you need to run the a task more than once.</p> <p>Default Value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Preserve original <code>Mtime</code> (recommended)</p> <p> <code>NONE</code>: Ignore <code>Mtime</code>. </p> <note> <p>If <code>Mtime</code> is set to <code>PRESERVE</code>, <code>Atime</code> must be set to <code>BEST_EFFORT</code>.</p> <p>If <code>Mtime</code> is set to <code>NONE</code>, <code>Atime</code> must also be set to <code>NONE</code>. </p> </note>',
        }),
      ]),
    ),
    Uid: Type.Optional(
      Type.Intersect([
        UidSchema,
        Type.Any({
          description:
            '<p>Specifies the POSIX user ID (UID) of the file\'s owner.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>INT_VALUE</code>. This preserves the integer value of the ID.</p> <p> <code>INT_VALUE</code>: Preserve the integer value of UID and group ID (GID) (recommended).</p> <p> <code>NONE</code>: Ignore UID and GID. </p>',
        }),
      ]),
    ),
    Gid: Type.Optional(
      Type.Intersect([
        GidSchema,
        Type.Any({
          description:
            '<p>Specifies the POSIX group ID (GID) of the file\'s owners.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>INT_VALUE</code>. This preserves the integer value of the ID.</p> <p> <code>INT_VALUE</code>: Preserve the integer value of user ID (UID) and GID (recommended).</p> <p> <code>NONE</code>: Ignore UID and GID.</p>',
        }),
      ]),
    ),
    PreserveDeletedFiles: Type.Optional(
      Type.Intersect([
        PreserveDeletedFilesSchema,
        Type.Any({
          description:
            "<p>Specifies whether files in the destination location that don't exist in the source should be preserved. This option can affect your Amazon S3 storage cost. If your task deletes objects, you might incur minimum storage duration charges for certain storage classes. For detailed information, see <a href=\"https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes\">Considerations when working with Amazon S3 storage classes in DataSync</a>.</p> <p>Default value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Ignore such destination files (recommended). </p> <p> <code>REMOVE</code>: Delete destination files that aren’t present in the source.</p> <note> <p>If you set this parameter to <code>REMOVE</code>, you can't set <code>TransferMode</code> to <code>ALL</code>. When you transfer all data, DataSync doesn't scan your destination location and doesn't know what to delete.</p> </note>",
        }),
      ]),
    ),
    PreserveDevices: Type.Optional(
      Type.Intersect([
        PreserveDevicesSchema,
        Type.Any({
          description:
            "<p>Specifies whether DataSync should preserve the metadata of block and character devices in the source location and recreate the files with that device name and metadata on the destination. DataSync copies only the name and metadata of such devices.</p> <note> <p>DataSync can't copy the actual contents of these devices because they're nonterminal and don't return an end-of-file (EOF) marker.</p> </note> <p>Default value: <code>NONE</code> </p> <p> <code>NONE</code>: Ignore special devices (recommended). </p> <p> <code>PRESERVE</code>: Preserve character and block device metadata. This option currently isn't supported for Amazon EFS. </p>",
        }),
      ]),
    ),
    PosixPermissions: Type.Optional(
      Type.Intersect([
        PosixPermissionsSchema,
        Type.Any({
          description:
            '<p>Specifies which users or groups can access a file for a specific purpose such as reading, writing, or execution of the file.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Preserve POSIX-style permissions (recommended).</p> <p> <code>NONE</code>: Ignore permissions. </p> <note> <p>DataSync can preserve extant permissions of a source location.</p> </note>',
        }),
      ]),
    ),
    BytesPerSecond: Type.Optional(
      Type.Intersect([
        BytesPerSecondSchema,
        Type.Any({
          description:
            'Limits the bandwidth used by a DataSync task. For example, if you want DataSync to use a maximum of 1 MB, set this value to <code>1048576</code> (<code>=1024*1024</code>).',
        }),
      ]),
    ),
    TaskQueueing: Type.Optional(
      Type.Intersect([
        TaskQueueingSchema,
        Type.Any({
          description:
            '<p>Specifies whether tasks should be queued before executing the tasks. The default is <code>ENABLED</code>, which means the tasks will be queued.</p> <p>If you use the same agent to run multiple tasks, you can enable the tasks to run in series. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/run-task.html#queue-task-execution">Queueing task executions</a>.</p>',
        }),
      ]),
    ),
    LogLevel: Type.Optional(
      Type.Intersect([
        LogLevelSchema,
        Type.Any({
          description:
            '<p>Specifies the type of logs that DataSync publishes to a Amazon CloudWatch Logs log group. To specify the log group, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_CreateTask.html#DataSync-CreateTask-request-CloudWatchLogGroupArn">CloudWatchLogGroupArn</a>.</p> <p>If you set <code>LogLevel</code> to <code>OFF</code>, no logs are published. <code>BASIC</code> publishes logs on errors for individual files transferred. <code>TRANSFER</code> publishes logs for every file or object that is transferred and integrity checked.</p>',
        }),
      ]),
    ),
    TransferMode: Type.Optional(
      Type.Intersect([
        TransferModeSchema,
        Type.Any({
          description:
            "<p>Determines whether DataSync transfers only the data and metadata that differ between the source and the destination location or transfers all the content from the source (without comparing what's in the destination).</p> <p> <code>CHANGED</code>: DataSync copies only data or metadata that is new or different content from the source location to the destination location.</p> <p> <code>ALL</code>: DataSync copies all source location content to the destination (without comparing what's in the destination).</p>",
        }),
      ]),
    ),
    SecurityDescriptorCopyFlags: Type.Optional(
      Type.Intersect([
        SmbSecurityDescriptorCopyFlagsSchema,
        Type.Any({
          description:
            '<p>Specifies which components of the SMB security descriptor are copied from source to destination objects. </p> <p>This value is only used for transfers between SMB and Amazon FSx for Windows File Server locations or between two FSx for Windows File Server locations. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html">how DataSync handles metadata</a>.</p> <p>Default value: <code>OWNER_DACL</code> </p> <p> <code>OWNER_DACL</code>: For each copied object, DataSync copies the following metadata:</p> <ul> <li> <p>The object owner.</p> </li> <li> <p>NTFS discretionary access control lists (DACLs), which determine whether to grant access to an object.</p> <p>DataSync won\'t copy NTFS system access control lists (SACLs) with this option.</p> </li> </ul> <p> <code>OWNER_DACL_SACL</code>: For each copied object, DataSync copies the following metadata:</p> <ul> <li> <p>The object owner.</p> </li> <li> <p>NTFS discretionary access control lists (DACLs), which determine whether to grant access to an object.</p> </li> <li> <p>SACLs, which are used by administrators to log attempts to access a secured object.</p> <p>Copying SACLs requires granting additional permissions to the Windows user that DataSync uses to access your SMB location. For information about choosing a user that ensures sufficient permissions to files, folders, and metadata, see <a href="create-smb-location.html#SMBuser">user</a>.</p> </li> </ul> <p> <code>NONE</code>: None of the SMB security descriptor components are copied. Destination objects are owned by the user that was provided for accessing the destination location. DACLs and SACLs are set based on the destination server’s configuration. </p>',
        }),
      ]),
    ),
    ObjectTags: Type.Optional(
      Type.Intersect([
        ObjectTagsSchema,
        Type.Any({
          description:
            '<p>Specifies whether object tags are preserved when transferring between object storage systems. If you want your DataSync task to ignore object tags, specify the <code>NONE</code> value.</p> <p>Default Value: <code>PRESERVE</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Options',
    description:
      "<p>Configures your DataSync task settings. These options include how DataSync handles files, objects, and their associated metadata. You also can specify how DataSync verifies data integrity, set bandwidth limits for your task, among other options.</p> <p>Each task setting has a default value. Unless you need to, you don't have to configure any of these <code>Options</code> before starting your task.</p>",
  },
)

export type Options = Static<typeof OptionsSchema>

export const FilterTypeSchema = Type.Literal('SIMPLE_PATTERN', { ref: 'FilterType' })

export type FilterType = Static<typeof FilterTypeSchema>

export const FilterValueSchema = Type.String({
  ref: 'FilterValue',
  pattern: '^[^\\x00]+$',
  maxLength: 102400,
})

export type FilterValue = Static<typeof FilterValueSchema>

export const FilterRuleSchema = Type.Object(
  {
    FilterType: Type.Optional(
      Type.Intersect([
        FilterTypeSchema,
        Type.Any({
          description:
            'The type of filter rule to apply. DataSync only supports the SIMPLE_PATTERN rule type.',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        FilterValueSchema,
        Type.Any({
          description:
            '<p>A single filter string that consists of the patterns to include or exclude. The patterns are delimited by "|" (that is, a pipe), for example: <code>/folder1|/folder2</code> </p> <p> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'FilterRule',
    description:
      'Specifies which files, folders, and objects to include or exclude when transferring files from source to destination.',
  },
)

export type FilterRule = Static<typeof FilterRuleSchema>

export const FilterListSchema = Type.Array(FilterRuleSchema, {
  ref: 'FilterList',
  minItems: 0,
  maxItems: 1,
})

export type FilterList = Static<typeof FilterListSchema>

export const ScheduleExpressionCronSchema = Type.String({
  ref: 'ScheduleExpressionCron',
  pattern: '^[a-zA-Z0-9\\ \\_\\*\\?\\,\\|\\^\\-\\/\\#\\s\\(\\)\\+]*$',
  maxLength: 256,
})

export type ScheduleExpressionCron = Static<typeof ScheduleExpressionCronSchema>

export const TaskScheduleSchema = Type.Object(
  {
    ScheduleExpression: Type.Intersect([
      ScheduleExpressionCronSchema,
      Type.Any({
        description:
          'A cron expression that specifies when DataSync initiates a scheduled transfer from a source to a destination location. ',
      }),
    ]),
  },
  {
    ref: 'TaskSchedule',
    description:
      'Specifies the schedule you want your task to use for repeated executions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a>.',
  },
)

export type TaskSchedule = Static<typeof TaskScheduleSchema>

export const CreateTaskRequestSchema = Type.Object(
  {
    SourceLocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the source location for the task.',
      }),
    ]),
    DestinationLocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description:
          "The Amazon Resource Name (ARN) of an Amazon Web Services storage resource's location. ",
      }),
    ]),
    CloudWatchLogGroupArn: Type.Optional(
      Type.Intersect([
        LogGroupArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that is used to monitor and log events in the task. ',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            'The name of a task. This value is a text reference that is used to identify the task in the console. ',
        }),
      ]),
    ),
    Options: Type.Optional(
      Type.Intersect([
        OptionsSchema,
        Type.Any({
          description:
            '<p>Specifies the configuration options for a task. Some options include preserving file or object metadata and verifying data integrity.</p> <p>You can also override these options before starting an individual run of a task (also known as a <i>task execution</i>). For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_StartTaskExecution.html">StartTaskExecution</a>.</p>',
        }),
      ]),
    ),
    Excludes: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'Specifies a list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        TaskScheduleSchema,
        Type.Any({
          description:
            'Specifies a schedule used to periodically transfer files from a source to a destination location. The schedule should be specified in UTC time. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html">Scheduling your task</a>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            '<p>Specifies the tags that you want to apply to the Amazon Resource Name (ARN) representing the task.</p> <p> <i>Tags</i> are key-value pairs that help you manage, filter, and search for your DataSync resources.</p>',
        }),
      ]),
    ),
    Includes: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'Specifies a list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTaskRequest', description: 'CreateTaskRequest' },
)

export type CreateTaskRequest = Static<typeof CreateTaskRequestSchema>

export const DeleteAgentResponseSchema = Type.Object({}, { ref: 'DeleteAgentResponse' })

export type DeleteAgentResponse = Static<typeof DeleteAgentResponseSchema>

export const DeleteAgentRequestSchema = Type.Object(
  {
    AgentArn: Type.Intersect([
      AgentArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the agent to delete. Use the <code>ListAgents</code> operation to return a list of agents for your account and Amazon Web Services Region.',
      }),
    ]),
  },
  { ref: 'DeleteAgentRequest', description: 'DeleteAgentRequest' },
)

export type DeleteAgentRequest = Static<typeof DeleteAgentRequestSchema>

export const DeleteLocationResponseSchema = Type.Object({}, { ref: 'DeleteLocationResponse' })

export type DeleteLocationResponse = Static<typeof DeleteLocationResponseSchema>

export const DeleteLocationRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the location to delete.' }),
    ]),
  },
  { ref: 'DeleteLocationRequest', description: 'DeleteLocation' },
)

export type DeleteLocationRequest = Static<typeof DeleteLocationRequestSchema>

export const DeleteTaskResponseSchema = Type.Object({}, { ref: 'DeleteTaskResponse' })

export type DeleteTaskResponse = Static<typeof DeleteTaskResponseSchema>

export const DeleteTaskRequestSchema = Type.Object(
  {
    TaskArn: Type.Intersect([
      TaskArnSchema,
      Type.Any({
        description:
          'Specifies the Amazon Resource Name (ARN) of the task that you want to delete.',
      }),
    ]),
  },
  { ref: 'DeleteTaskRequest', description: 'DeleteTask' },
)

export type DeleteTaskRequest = Static<typeof DeleteTaskRequestSchema>

export const AgentStatusSchema = Type.Union([Type.Literal('ONLINE'), Type.Literal('OFFLINE')], {
  ref: 'AgentStatus',
})

export type AgentStatus = Static<typeof AgentStatusSchema>

export const TimeSchema = Type.String({ ref: 'Time', format: 'date-time' })

export type Time = Static<typeof TimeSchema>

export const EndpointTypeSchema = Type.Union(
  [Type.Literal('PUBLIC'), Type.Literal('PRIVATE_LINK'), Type.Literal('FIPS')],
  { ref: 'EndpointType' },
)

export type EndpointType = Static<typeof EndpointTypeSchema>

export const EndpointSchema = Type.String({
  ref: 'Endpoint',
  pattern: '\\A(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}\\z',
  minLength: 7,
  maxLength: 15,
})

export type Endpoint = Static<typeof EndpointSchema>

export const PrivateLinkConfigSchema = Type.Object(
  {
    VpcEndpointId: Type.Optional(
      Type.Intersect([
        VpcEndpointIdSchema,
        Type.Any({
          description:
            'The ID of the VPC endpoint that is configured for an agent. An agent that is configured with a VPC endpoint will not be accessible over the public internet.',
        }),
      ]),
    ),
    PrivateLinkEndpoint: Type.Optional(
      Type.Intersect([
        EndpointSchema,
        Type.Any({
          description:
            'The private endpoint that is configured for an agent that has access to IP addresses in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/endpoint-service.html">PrivateLink</a>. An agent that is configured with this endpoint will not be accessible over the public internet.',
        }),
      ]),
    ),
    SubnetArns: Type.Optional(
      Type.Intersect([
        PLSubnetArnListSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the subnets that are configured for an agent activated in a VPC or an agent that has access to a VPC endpoint.',
        }),
      ]),
    ),
    SecurityGroupArns: Type.Optional(
      Type.Intersect([
        PLSecurityGroupArnListSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the security groups that are configured for the EC2 resource that hosts an agent activated in a VPC or an agent that has access to a VPC endpoint.',
        }),
      ]),
    ),
  },
  {
    ref: 'PrivateLinkConfig',
    description:
      'The VPC endpoint, subnet, and security group that an agent uses to access IP addresses in a VPC (Virtual Private Cloud).',
  },
)

export type PrivateLinkConfig = Static<typeof PrivateLinkConfigSchema>

export const DescribeAgentResponseSchema = Type.Object(
  {
    AgentArn: Type.Optional(
      Type.Intersect([AgentArnSchema, Type.Any({ description: 'The ARN of the agent.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The name of the agent.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AgentStatusSchema,
        Type.Any({
          description:
            "The status of the agent. If the status is ONLINE, then the agent is configured properly and is available to use. The Running status is the normal running status for an agent. If the status is OFFLINE, the agent's VM is turned off or the agent is in an unhealthy state. When the issue that caused the unhealthy state is resolved, the agent returns to ONLINE status.",
        }),
      ]),
    ),
    LastConnectionTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the agent last connected to DataSync.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description: 'The time that the agent was activated (that is, created in your account).',
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        EndpointTypeSchema,
        Type.Any({
          description:
            'The type of endpoint that your agent is connected to. If the endpoint is a VPC endpoint, the agent is not accessible over the public internet. ',
        }),
      ]),
    ),
    PrivateLinkConfig: Type.Optional(
      Type.Intersect([
        PrivateLinkConfigSchema,
        Type.Any({
          description:
            'The subnet and the security group that DataSync used to access a VPC endpoint.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAgentResponse', description: 'DescribeAgentResponse' },
)

export type DescribeAgentResponse = Static<typeof DescribeAgentResponseSchema>

export const DescribeAgentRequestSchema = Type.Object(
  {
    AgentArn: Type.Intersect([
      AgentArnSchema,
      Type.Any({
        description: 'Specifies the Amazon Resource Name (ARN) of the DataSync agent to describe.',
      }),
    ]),
  },
  { ref: 'DescribeAgentRequest', description: 'DescribeAgent' },
)

export type DescribeAgentRequest = Static<typeof DescribeAgentRequestSchema>

export const LocationUriSchema = Type.String({
  ref: 'LocationUri',
  pattern: '^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+)://[a-zA-Z0-9.:/\\-]+$',
  maxLength: 4360,
})

export type LocationUri = Static<typeof LocationUriSchema>

export const DescribeLocationEfsResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({ description: 'The ARN of the Amazon EFS file system location.' }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        LocationUriSchema,
        Type.Any({ description: 'The URL of the Amazon EFS file system location.' }),
      ]),
    ),
    Ec2Config: Type.Optional(Ec2ConfigSchema),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the location was created.' }),
      ]),
    ),
    AccessPointArn: Type.Optional(
      Type.Intersect([
        EfsAccessPointArnSchema,
        Type.Any({
          description:
            'The ARN of the access point that DataSync uses to access the Amazon EFS file system.',
        }),
      ]),
    ),
    FileSystemAccessRoleArn: Type.Optional(
      Type.Intersect([
        IamRoleArnSchema,
        Type.Any({
          description:
            'The Identity and Access Management (IAM) role that DataSync assumes when mounting the Amazon EFS file system.',
        }),
      ]),
    ),
    InTransitEncryption: Type.Optional(
      Type.Intersect([
        EfsInTransitEncryptionSchema,
        Type.Any({
          description:
            'Describes whether DataSync uses Transport Layer Security (TLS) encryption when copying data to or from the Amazon EFS file system.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLocationEfsResponse', description: 'DescribeLocationEfsResponse' },
)

export type DescribeLocationEfsResponse = Static<typeof DescribeLocationEfsResponseSchema>

export const DescribeLocationEfsRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon EFS file system location that you want information about.',
      }),
    ]),
  },
  { ref: 'DescribeLocationEfsRequest', description: 'DescribeLocationEfsRequest' },
)

export type DescribeLocationEfsRequest = Static<typeof DescribeLocationEfsRequestSchema>

export const DescribeLocationFsxLustreResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the FSx for Lustre location that was described.',
        }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        LocationUriSchema,
        Type.Any({ description: 'The URI of the FSx for Lustre location that was described.' }),
      ]),
    ),
    SecurityGroupArns: Type.Optional(
      Type.Intersect([
        Ec2SecurityGroupArnListSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the security groups that are configured for the FSx for Lustre file system.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the FSx for Lustre location was created.' }),
      ]),
    ),
  },
  { ref: 'DescribeLocationFsxLustreResponse' },
)

export type DescribeLocationFsxLustreResponse = Static<
  typeof DescribeLocationFsxLustreResponseSchema
>

export const DescribeLocationFsxLustreRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the FSx for Lustre location to describe. ',
      }),
    ]),
  },
  { ref: 'DescribeLocationFsxLustreRequest' },
)

export type DescribeLocationFsxLustreRequest = Static<typeof DescribeLocationFsxLustreRequestSchema>

export const DescribeLocationFsxOntapResponseSchema = Type.Object(
  {
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the location was created.' }),
      ]),
    ),
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({ description: 'The ARN of the FSx for ONTAP file system location.' }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        LocationUriSchema,
        Type.Any({
          description:
            'The uniform resource identifier (URI) of the FSx for ONTAP file system location.',
        }),
      ]),
    ),
    Protocol: Type.Optional(FsxProtocolSchema),
    SecurityGroupArns: Type.Optional(
      Type.Intersect([
        Ec2SecurityGroupArnListSchema,
        Type.Any({
          description:
            'The security groups that DataSync uses to access your FSx for ONTAP file system.',
        }),
      ]),
    ),
    StorageVirtualMachineArn: Type.Optional(
      Type.Intersect([
        StorageVirtualMachineArnSchema,
        Type.Any({
          description:
            "The ARN of the storage virtual machine (SVM) on your FSx for ONTAP file system where you're copying data to or from.",
        }),
      ]),
    ),
    FsxFilesystemArn: Type.Optional(
      Type.Intersect([
        FsxFilesystemArnSchema,
        Type.Any({ description: 'The ARN of the FSx for ONTAP file system.' }),
      ]),
    ),
  },
  { ref: 'DescribeLocationFsxOntapResponse' },
)

export type DescribeLocationFsxOntapResponse = Static<typeof DescribeLocationFsxOntapResponseSchema>

export const DescribeLocationFsxOntapRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description:
          'Specifies the Amazon Resource Name (ARN) of the FSx for ONTAP file system location that you want information about.',
      }),
    ]),
  },
  { ref: 'DescribeLocationFsxOntapRequest' },
)

export type DescribeLocationFsxOntapRequest = Static<typeof DescribeLocationFsxOntapRequestSchema>

export const DescribeLocationFsxOpenZfsResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({ description: 'The ARN of the FSx for OpenZFS location that was described.' }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        LocationUriSchema,
        Type.Any({
          description:
            '<p>The uniform resource identifier (URI) of the FSx for OpenZFS location that was described.</p> <p>Example: <code>fsxz://us-west-2.fs-1234567890abcdef02/fsx/folderA/folder</code> </p>',
        }),
      ]),
    ),
    SecurityGroupArns: Type.Optional(
      Type.Intersect([
        Ec2SecurityGroupArnListSchema,
        Type.Any({
          description:
            'The ARNs of the security groups that are configured for the FSx for OpenZFS file system.',
        }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        FsxProtocolSchema,
        Type.Any({
          description: 'The type of protocol that DataSync uses to access your file system.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the FSx for OpenZFS location was created.' }),
      ]),
    ),
  },
  { ref: 'DescribeLocationFsxOpenZfsResponse' },
)

export type DescribeLocationFsxOpenZfsResponse = Static<
  typeof DescribeLocationFsxOpenZfsResponseSchema
>

export const DescribeLocationFsxOpenZfsRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the FSx for OpenZFS location to describe.',
      }),
    ]),
  },
  { ref: 'DescribeLocationFsxOpenZfsRequest' },
)

export type DescribeLocationFsxOpenZfsRequest = Static<
  typeof DescribeLocationFsxOpenZfsRequestSchema
>

export const DescribeLocationFsxWindowsResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the FSx for Windows File Server location that was described.',
        }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        LocationUriSchema,
        Type.Any({
          description: 'The URL of the FSx for Windows File Server location that was described.',
        }),
      ]),
    ),
    SecurityGroupArns: Type.Optional(
      Type.Intersect([
        Ec2SecurityGroupArnListSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the security groups that are configured for the FSx for Windows File Server file system.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description: 'The time that the FSx for Windows File Server location was created.',
        }),
      ]),
    ),
    User: Type.Optional(
      Type.Intersect([
        SmbUserSchema,
        Type.Any({
          description:
            'The user who has the permissions to access files and folders in the FSx for Windows File Server file system.',
        }),
      ]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        SmbDomainSchema,
        Type.Any({
          description:
            'The name of the Windows domain that the FSx for Windows File Server belongs to.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeLocationFsxWindowsResponse' },
)

export type DescribeLocationFsxWindowsResponse = Static<
  typeof DescribeLocationFsxWindowsResponseSchema
>

export const DescribeLocationFsxWindowsRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the FSx for Windows File Server location to describe.',
      }),
    ]),
  },
  { ref: 'DescribeLocationFsxWindowsRequest' },
)

export type DescribeLocationFsxWindowsRequest = Static<
  typeof DescribeLocationFsxWindowsRequestSchema
>

export const DescribeLocationHdfsResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({ description: 'The ARN of the HDFS cluster location.' }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        LocationUriSchema,
        Type.Any({ description: 'The URI of the HDFS cluster location.' }),
      ]),
    ),
    NameNodes: Type.Optional(
      Type.Intersect([
        HdfsNameNodeListSchema,
        Type.Any({ description: 'The NameNode that manage the HDFS namespace. ' }),
      ]),
    ),
    BlockSize: Type.Optional(
      Type.Intersect([
        HdfsBlockSizeSchema,
        Type.Any({ description: 'The size of the data blocks to write into the HDFS cluster. ' }),
      ]),
    ),
    ReplicationFactor: Type.Optional(
      Type.Intersect([
        HdfsReplicationFactorSchema,
        Type.Any({
          description:
            'The number of DataNodes to replicate the data to when writing to the HDFS cluster. ',
        }),
      ]),
    ),
    KmsKeyProviderUri: Type.Optional(
      Type.Intersect([
        KmsKeyProviderUriSchema,
        Type.Any({ description: " The URI of the HDFS cluster's Key Management Server (KMS). " }),
      ]),
    ),
    QopConfiguration: Type.Optional(
      Type.Intersect([
        QopConfigurationSchema,
        Type.Any({
          description:
            'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer protection settings configured on the Hadoop Distributed File System (HDFS) cluster. ',
        }),
      ]),
    ),
    AuthenticationType: Type.Optional(
      Type.Intersect([
        HdfsAuthenticationTypeSchema,
        Type.Any({
          description: 'The type of authentication used to determine the identity of the user. ',
        }),
      ]),
    ),
    SimpleUser: Type.Optional(
      Type.Intersect([
        HdfsUserSchema,
        Type.Any({
          description:
            'The user name used to identify the client on the host operating system. This parameter is used if the <code>AuthenticationType</code> is defined as <code>SIMPLE</code>.',
        }),
      ]),
    ),
    KerberosPrincipal: Type.Optional(
      Type.Intersect([
        KerberosPrincipalSchema,
        Type.Any({
          description:
            'The Kerberos principal with access to the files and folders on the HDFS cluster. This parameter is used if the <code>AuthenticationType</code> is defined as <code>KERBEROS</code>.',
        }),
      ]),
    ),
    AgentArns: Type.Optional(
      Type.Intersect([
        AgentArnListSchema,
        Type.Any({
          description: 'The ARNs of the agents that are used to connect to the HDFS cluster. ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the HDFS location was created.' }),
      ]),
    ),
  },
  { ref: 'DescribeLocationHdfsResponse' },
)

export type DescribeLocationHdfsResponse = Static<typeof DescribeLocationHdfsResponseSchema>

export const DescribeLocationHdfsRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the HDFS cluster location to describe.',
      }),
    ]),
  },
  { ref: 'DescribeLocationHdfsRequest' },
)

export type DescribeLocationHdfsRequest = Static<typeof DescribeLocationHdfsRequestSchema>

export const DescribeLocationNfsResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the NFS location that was described.',
        }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        LocationUriSchema,
        Type.Any({ description: 'The URL of the source NFS location that was described.' }),
      ]),
    ),
    OnPremConfig: Type.Optional(OnPremConfigSchema),
    MountOptions: Type.Optional(
      Type.Intersect([
        NfsMountOptionsSchema,
        Type.Any({
          description: 'The NFS mount options that DataSync used to mount your NFS share.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the NFS location was created.' }),
      ]),
    ),
  },
  { ref: 'DescribeLocationNfsResponse', description: 'DescribeLocationNfsResponse' },
)

export type DescribeLocationNfsResponse = Static<typeof DescribeLocationNfsResponseSchema>

export const DescribeLocationNfsRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the NFS location to describe.' }),
    ]),
  },
  { ref: 'DescribeLocationNfsRequest', description: 'DescribeLocationNfsRequest' },
)

export type DescribeLocationNfsRequest = Static<typeof DescribeLocationNfsRequestSchema>

export const DescribeLocationObjectStorageResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({ description: 'The ARN of the object storage system location.' }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        LocationUriSchema,
        Type.Any({ description: 'The URL of the object storage system location.' }),
      ]),
    ),
    AccessKey: Type.Optional(
      Type.Intersect([
        ObjectStorageAccessKeySchema,
        Type.Any({
          description:
            'The access key (for example, a user name) required to authenticate with the object storage system.',
        }),
      ]),
    ),
    ServerPort: Type.Optional(
      Type.Intersect([
        ObjectStorageServerPortSchema,
        Type.Any({
          description:
            'The port that your object storage server accepts inbound network traffic on (for example, port 443).',
        }),
      ]),
    ),
    ServerProtocol: Type.Optional(
      Type.Intersect([
        ObjectStorageServerProtocolSchema,
        Type.Any({
          description: 'The protocol that your object storage system uses to communicate.',
        }),
      ]),
    ),
    AgentArns: Type.Optional(
      Type.Intersect([
        AgentArnListSchema,
        Type.Any({
          description:
            'The ARNs of the DataSync agents that can securely connect with your location.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the location was created.' }),
      ]),
    ),
    ServerCertificate: Type.Optional(
      Type.Intersect([
        ObjectStorageCertificateSchema,
        Type.Any({
          description:
            'The self-signed certificate that DataSync uses to securely authenticate with your object storage system.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeLocationObjectStorageResponse',
    description: 'DescribeLocationObjectStorageResponse',
  },
)

export type DescribeLocationObjectStorageResponse = Static<
  typeof DescribeLocationObjectStorageResponseSchema
>

export const DescribeLocationObjectStorageRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the object storage system location that you want information about.',
      }),
    ]),
  },
  {
    ref: 'DescribeLocationObjectStorageRequest',
    description: 'DescribeLocationObjectStorageRequest',
  },
)

export type DescribeLocationObjectStorageRequest = Static<
  typeof DescribeLocationObjectStorageRequestSchema
>

export const DescribeLocationS3ResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the Amazon S3 bucket or access point.',
        }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        LocationUriSchema,
        Type.Any({ description: 'The URL of the Amazon S3 location that was described.' }),
      ]),
    ),
    S3StorageClass: Type.Optional(
      Type.Intersect([
        S3StorageClassSchema,
        Type.Any({
          description:
            'The Amazon S3 storage class that you chose to store your files in when this location is used as a task destination. For more information about S3 storage classes, see <a href="http://aws.amazon.com/s3/storage-classes/">Amazon S3 Storage Classes</a>. Some storage classes have behaviors that can affect your S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with S3 storage classes in DataSync</a>.',
        }),
      ]),
    ),
    S3Config: Type.Optional(S3ConfigSchema),
    AgentArns: Type.Optional(
      Type.Intersect([
        AgentArnListSchema,
        Type.Any({
          description:
            'If you are using DataSync on an Amazon Web Services Outpost, the Amazon Resource Name (ARNs) of the EC2 agents deployed on your Outpost. For more information about launching a DataSync agent on an Amazon Web Services Outpost, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/deploy-agents.html#outposts-agent">Deploy your DataSync agent on Outposts</a>.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the Amazon S3 bucket location was created.' }),
      ]),
    ),
  },
  { ref: 'DescribeLocationS3Response', description: 'DescribeLocationS3Response' },
)

export type DescribeLocationS3Response = Static<typeof DescribeLocationS3ResponseSchema>

export const DescribeLocationS3RequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the Amazon S3 bucket location to describe.',
      }),
    ]),
  },
  { ref: 'DescribeLocationS3Request', description: 'DescribeLocationS3Request' },
)

export type DescribeLocationS3Request = Static<typeof DescribeLocationS3RequestSchema>

export const DescribeLocationSmbResponseSchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the SMB location that was described.',
        }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        LocationUriSchema,
        Type.Any({ description: 'The URL of the source SMB location that was described.' }),
      ]),
    ),
    AgentArns: Type.Optional(
      Type.Intersect([
        AgentArnListSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the source SMB file system location that is created.',
        }),
      ]),
    ),
    User: Type.Optional(
      Type.Intersect([
        SmbUserSchema,
        Type.Any({
          description:
            'The user who can mount the share, has the permissions to access files and folders in the SMB share.',
        }),
      ]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        SmbDomainSchema,
        Type.Any({ description: 'The name of the Windows domain that the SMB server belongs to.' }),
      ]),
    ),
    MountOptions: Type.Optional(
      Type.Intersect([
        SmbMountOptionsSchema,
        Type.Any({
          description:
            'The mount options that are available for DataSync to use to access an SMB location.',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the SMB location was created.' }),
      ]),
    ),
  },
  { ref: 'DescribeLocationSmbResponse', description: 'DescribeLocationSmbResponse' },
)

export type DescribeLocationSmbResponse = Static<typeof DescribeLocationSmbResponseSchema>

export const DescribeLocationSmbRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the SMB location to describe.' }),
    ]),
  },
  { ref: 'DescribeLocationSmbRequest', description: 'DescribeLocationSmbRequest' },
)

export type DescribeLocationSmbRequest = Static<typeof DescribeLocationSmbRequestSchema>

export const TaskStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('CREATING'),
    Type.Literal('QUEUED'),
    Type.Literal('RUNNING'),
    Type.Literal('UNAVAILABLE'),
  ],
  { ref: 'TaskStatus' },
)

export type TaskStatus = Static<typeof TaskStatusSchema>

export const NetworkInterfaceArnSchema = Type.String({
  ref: 'NetworkInterfaceArn',
  pattern: '^arn:aws[\\-a-z]{0,}:ec2:[a-z\\-0-9]*:[0-9]{12}:network-interface/eni-[0-9a-f]+$',
  maxLength: 128,
})

export type NetworkInterfaceArn = Static<typeof NetworkInterfaceArnSchema>

export const SourceNetworkInterfaceArnsSchema = Type.Array(NetworkInterfaceArnSchema, {
  ref: 'SourceNetworkInterfaceArns',
})

export type SourceNetworkInterfaceArns = Static<typeof SourceNetworkInterfaceArnsSchema>

export const DestinationNetworkInterfaceArnsSchema = Type.Array(NetworkInterfaceArnSchema, {
  ref: 'DestinationNetworkInterfaceArns',
})

export type DestinationNetworkInterfaceArns = Static<typeof DestinationNetworkInterfaceArnsSchema>

export const StringSchema = Type.String({ ref: 'string' })

export type String = Static<typeof StringSchema>

export const DescribeTaskResponseSchema = Type.Object(
  {
    TaskArn: Type.Optional(
      Type.Intersect([
        TaskArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the task that was described.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TaskStatusSchema,
        Type.Any({
          description:
            '<p>The status of the task that was described.</p> <p>For detailed information about task execution statuses, see Understanding Task Statuses in the <i>DataSync User Guide</i>.</p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({ description: 'The name of the task that was described.' }),
      ]),
    ),
    CurrentTaskExecutionArn: Type.Optional(
      Type.Intersect([
        TaskExecutionArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the task execution that is transferring files.',
        }),
      ]),
    ),
    SourceLocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description: "The Amazon Resource Name (ARN) of the source file system's location.",
        }),
      ]),
    ),
    DestinationLocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the Amazon Web Services storage resource's location.",
        }),
      ]),
    ),
    CloudWatchLogGroupArn: Type.Optional(
      Type.Intersect([
        LogGroupArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that was used to monitor and log events in the task.</p> <p>For more information on these groups, see Working with Log Groups and Log Streams in the <i>Amazon CloudWatch User Guide</i>.</p>',
        }),
      ]),
    ),
    SourceNetworkInterfaceArns: Type.Optional(
      Type.Intersect([
        SourceNetworkInterfaceArnsSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the network interfaces created for your source location. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">Network interface requirements</a>.',
        }),
      ]),
    ),
    DestinationNetworkInterfaceArns: Type.Optional(
      Type.Intersect([
        DestinationNetworkInterfaceArnsSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of the network interfaces created for your destination location. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">Network interface requirements</a>.',
        }),
      ]),
    ),
    Options: Type.Optional(
      Type.Intersect([
        OptionsSchema,
        Type.Any({
          description:
            '<p>The configuration options that control the behavior of the <code>StartTaskExecution</code> operation. Some options include preserving file or object metadata and verifying data integrity.</p> <p>You can override these options for each task execution. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_StartTaskExecution.html">StartTaskExecution</a>.</p>',
        }),
      ]),
    ),
    Excludes: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'A list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        TaskScheduleSchema,
        Type.Any({
          description:
            'The schedule used to periodically transfer files from a source to a destination location.',
        }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Errors that DataSync encountered during execution of the task. You can use this error code to help troubleshoot issues.',
        }),
      ]),
    ),
    ErrorDetail: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Detailed description of an error that was encountered during the task execution. You can use this information to help troubleshoot issues. ',
        }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the task was created.' }),
      ]),
    ),
    Includes: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'A list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTaskResponse', description: 'DescribeTaskResponse' },
)

export type DescribeTaskResponse = Static<typeof DescribeTaskResponseSchema>

export const DescribeTaskRequestSchema = Type.Object(
  {
    TaskArn: Type.Intersect([
      TaskArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the task to describe.' }),
    ]),
  },
  { ref: 'DescribeTaskRequest', description: 'DescribeTaskRequest' },
)

export type DescribeTaskRequest = Static<typeof DescribeTaskRequestSchema>

export const TaskExecutionStatusSchema = Type.Union(
  [
    Type.Literal('QUEUED'),
    Type.Literal('LAUNCHING'),
    Type.Literal('PREPARING'),
    Type.Literal('TRANSFERRING'),
    Type.Literal('VERIFYING'),
    Type.Literal('SUCCESS'),
    Type.Literal('ERROR'),
  ],
  { ref: 'TaskExecutionStatus' },
)

export type TaskExecutionStatus = Static<typeof TaskExecutionStatusSchema>

export const LongSchema = Type.Integer({ ref: 'long' })

export type Long = Static<typeof LongSchema>

export const DurationSchema = Type.Integer({ ref: 'Duration', minimum: 0 })

export type Duration = Static<typeof DurationSchema>

export const PhaseStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('SUCCESS'), Type.Literal('ERROR')],
  { ref: 'PhaseStatus' },
)

export type PhaseStatus = Static<typeof PhaseStatusSchema>

export const TaskExecutionResultDetailSchema = Type.Object(
  {
    PrepareDuration: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            'The total time in milliseconds that DataSync spent in the PREPARING phase. ',
        }),
      ]),
    ),
    PrepareStatus: Type.Optional(
      Type.Intersect([
        PhaseStatusSchema,
        Type.Any({ description: 'The status of the PREPARING phase.' }),
      ]),
    ),
    TotalDuration: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            'The total time in milliseconds that DataSync took to transfer the file from the source to the destination location.',
        }),
      ]),
    ),
    TransferDuration: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description:
            'The total time in milliseconds that DataSync spent in the TRANSFERRING phase.',
        }),
      ]),
    ),
    TransferStatus: Type.Optional(
      Type.Intersect([
        PhaseStatusSchema,
        Type.Any({ description: 'The status of the TRANSFERRING phase.' }),
      ]),
    ),
    VerifyDuration: Type.Optional(
      Type.Intersect([
        DurationSchema,
        Type.Any({
          description: 'The total time in milliseconds that DataSync spent in the VERIFYING phase.',
        }),
      ]),
    ),
    VerifyStatus: Type.Optional(
      Type.Intersect([
        PhaseStatusSchema,
        Type.Any({ description: 'The status of the VERIFYING phase.' }),
      ]),
    ),
    ErrorCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Errors that DataSync encountered during execution of the task. You can use this error code to help troubleshoot issues.',
        }),
      ]),
    ),
    ErrorDetail: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Detailed description of an error that was encountered during the task execution. You can use this information to help troubleshoot issues. ',
        }),
      ]),
    ),
  },
  {
    ref: 'TaskExecutionResultDetail',
    description:
      'Describes the detailed result of a <code>TaskExecution</code> operation. This result includes the time in milliseconds spent in each phase, the status of the task execution, and the errors encountered.',
  },
)

export type TaskExecutionResultDetail = Static<typeof TaskExecutionResultDetailSchema>

export const DescribeTaskExecutionResponseSchema = Type.Object(
  {
    TaskExecutionArn: Type.Optional(
      Type.Intersect([
        TaskExecutionArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the task execution that was described. <code>TaskExecutionArn</code> is hierarchical and includes <code>TaskArn</code> for the task that was executed. </p> <p>For example, a <code>TaskExecution</code> value with the ARN <code>arn:aws:datasync:us-east-1:111222333444:task/task-0208075f79cedf4a2/execution/exec-08ef1e88ec491019b</code> executed the task with the ARN <code>arn:aws:datasync:us-east-1:111222333444:task/task-0208075f79cedf4a2</code>. </p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TaskExecutionStatusSchema,
        Type.Any({
          description:
            '<p>The status of the task execution. </p> <p>For detailed information about task execution statuses, see Understanding Task Statuses in the <i>DataSync User Guide.</i> </p>',
        }),
      ]),
    ),
    Options: Type.Optional(OptionsSchema),
    Excludes: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'A list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
        }),
      ]),
    ),
    Includes: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'A list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The time that the task execution was started.' }),
      ]),
    ),
    EstimatedFilesToTransfer: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The expected number of files that is to be transferred over the network. This value is calculated during the <code>PREPARING</code> phase before the <code>TRANSFERRING</code> phase of the task execution. This value is the expected number of files to be transferred. It's calculated based on comparing the content of the source and destination locations and finding the delta that needs to be transferred. ",
        }),
      ]),
    ),
    EstimatedBytesToTransfer: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The estimated physical number of bytes that is to be transferred over the network.',
        }),
      ]),
    ),
    FilesTransferred: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "<p>The actual number of files that was transferred over the network. This value is calculated and updated on an ongoing basis during the <code>TRANSFERRING</code> phase of the task execution. It's updated periodically when each file is read from the source and sent over the network. </p> <p>If failures occur during a transfer, this value can be less than <code>EstimatedFilesToTransfer</code>. In some cases, this value can also be greater than <code>EstimatedFilesToTransfer</code>. This element is implementation-specific for some location types, so don't use it as an indicator for a correct file number or to monitor your task execution.</p>",
        }),
      ]),
    ),
    BytesWritten: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The number of logical bytes written to the destination Amazon Web Services storage resource.',
        }),
      ]),
    ),
    BytesTransferred: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total number of bytes that are involved in the transfer. For the number of bytes sent over the network, see <code>BytesCompressed</code>. ',
        }),
      ]),
    ),
    Result: Type.Optional(
      Type.Intersect([
        TaskExecutionResultDetailSchema,
        Type.Any({ description: 'The result of the task execution.' }),
      ]),
    ),
    BytesCompressed: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            "The physical number of bytes transferred over the network after compression was applied. In most cases, this number is less than <code>BytesTransferred</code> unless the data isn't compressible.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeTaskExecutionResponse', description: 'DescribeTaskExecutionResponse' },
)

export type DescribeTaskExecutionResponse = Static<typeof DescribeTaskExecutionResponseSchema>

export const DescribeTaskExecutionRequestSchema = Type.Object(
  {
    TaskExecutionArn: Type.Intersect([
      TaskExecutionArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the task that is being executed.',
      }),
    ]),
  },
  { ref: 'DescribeTaskExecutionRequest', description: 'DescribeTaskExecutionRequest' },
)

export type DescribeTaskExecutionRequest = Static<typeof DescribeTaskExecutionRequestSchema>

export const AgentListEntrySchema = Type.Object(
  {
    AgentArn: Type.Optional(
      Type.Intersect([
        AgentArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of a DataSync agent.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The name of an agent.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AgentStatusSchema,
        Type.Any({
          description:
            'The status of an agent. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/understand-agent-statuses.html">DataSync agent statuses</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AgentListEntry',
    description:
      'Represents a single entry in a list (or array) of DataSync agents when you call the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListAgents.html">ListAgents</a> operation.',
  },
)

export type AgentListEntry = Static<typeof AgentListEntrySchema>

export const AgentListSchema = Type.Array(AgentListEntrySchema, { ref: 'AgentList' })

export type AgentList = Static<typeof AgentListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '[a-zA-Z0-9=_-]+',
  maxLength: 65535,
})

export type NextToken = Static<typeof NextTokenSchema>

export const ListAgentsResponseSchema = Type.Object(
  {
    Agents: Type.Optional(
      Type.Intersect([
        AgentListSchema,
        Type.Any({
          description:
            "A list of DataSync agents in your Amazon Web Services account in the Amazon Web Services Region specified in the request. The list is ordered by the agents' Amazon Resource Names (ARNs).",
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The opaque string that indicates the position to begin the next list of results in the response.',
        }),
      ]),
    ),
  },
  { ref: 'ListAgentsResponse', description: 'ListAgentsResponse' },
)

export type ListAgentsResponse = Static<typeof ListAgentsResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 0, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAgentsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the maximum number of DataSync agents to list in a response. By default, a response shows a maximum of 100 agents.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Specifies an opaque string that indicates the position to begin the next list of results in the response.',
        }),
      ]),
    ),
  },
  { ref: 'ListAgentsRequest', description: 'ListAgentsRequest' },
)

export type ListAgentsRequest = Static<typeof ListAgentsRequestSchema>

export const LocationListEntrySchema = Type.Object(
  {
    LocationArn: Type.Optional(
      Type.Intersect([
        LocationArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the location. For Network File System (NFS) or Amazon EFS, the location is the export path. For Amazon S3, the location is the prefix path that you want to mount and use as the root of the location.',
        }),
      ]),
    ),
    LocationUri: Type.Optional(
      Type.Intersect([
        LocationUriSchema,
        Type.Any({
          description:
            '<p>Represents a list of URIs of a location. <code>LocationUri</code> returns an array that contains a list of locations when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListLocations.html">ListLocations</a> operation is called.</p> <p>Format: <code>TYPE://GLOBAL_ID/SUBDIR</code>.</p> <p>TYPE designates the type of location (for example, <code>nfs</code> or <code>s3</code>).</p> <p>GLOBAL_ID is the globally unique identifier of the resource that backs the location. An example for EFS is <code>us-east-2.fs-abcd1234</code>. An example for Amazon S3 is the bucket name, such as <code>myBucket</code>. An example for NFS is a valid IPv4 address or a hostname that is compliant with Domain Name Service (DNS).</p> <p>SUBDIR is a valid file system path, delimited by forward slashes as is the *nix convention. For NFS and Amazon EFS, it\'s the export path to mount the location. For Amazon S3, it\'s the prefix path that you mount to and treat as the root of the location.</p> <p/>',
        }),
      ]),
    ),
  },
  {
    ref: 'LocationListEntry',
    description:
      'Represents a single entry in a list of locations. <code>LocationListEntry</code> returns an array that contains a list of locations when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListLocations.html">ListLocations</a> operation is called.',
  },
)

export type LocationListEntry = Static<typeof LocationListEntrySchema>

export const LocationListSchema = Type.Array(LocationListEntrySchema, { ref: 'LocationList' })

export type LocationList = Static<typeof LocationListSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    Locations: Type.Optional(
      Type.Intersect([
        LocationListSchema,
        Type.Any({ description: 'An array that contains a list of locations.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to begin returning the next list of locations.',
        }),
      ]),
    ),
  },
  { ref: 'ListLocationsResponse', description: 'ListLocationsResponse' },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

export const LocationFilterNameSchema = Type.Union(
  [Type.Literal('LocationUri'), Type.Literal('LocationType'), Type.Literal('CreationTime')],
  { ref: 'LocationFilterName' },
)

export type LocationFilterName = Static<typeof LocationFilterNameSchema>

export const FilterAttributeValueSchema = Type.String({
  ref: 'FilterAttributeValue',
  pattern: '^[0-9a-zA-Z_\\ \\-\\:\\*\\.\\\\/\\?-]*$',
  minLength: 1,
  maxLength: 255,
})

export type FilterAttributeValue = Static<typeof FilterAttributeValueSchema>

export const FilterValuesSchema = Type.Array(FilterAttributeValueSchema, { ref: 'FilterValues' })

export type FilterValues = Static<typeof FilterValuesSchema>

export const OperatorSchema = Type.Union(
  [
    Type.Literal('Equals'),
    Type.Literal('NotEquals'),
    Type.Literal('In'),
    Type.Literal('LessThanOrEqual'),
    Type.Literal('LessThan'),
    Type.Literal('GreaterThanOrEqual'),
    Type.Literal('GreaterThan'),
    Type.Literal('Contains'),
    Type.Literal('NotContains'),
    Type.Literal('BeginsWith'),
  ],
  { ref: 'Operator' },
)

export type Operator = Static<typeof OperatorSchema>

export const LocationFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      LocationFilterNameSchema,
      Type.Any({
        description:
          'The name of the filter being used. Each API call supports a list of filters that are available for it (for example, <code>LocationType</code> for <code>ListLocations</code>).',
      }),
    ]),
    Values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({
        description:
          'The values that you want to filter for. For example, you might want to display only Amazon S3 locations.',
      }),
    ]),
    Operator: Type.Intersect([
      OperatorSchema,
      Type.Any({
        description:
          'The operator that is used to compare filter values (for example, <code>Equals</code> or <code>Contains</code>).',
      }),
    ]),
  },
  {
    ref: 'LocationFilter',
    description:
      '<p>Narrow down the list of resources returned by <code>ListLocations</code>. For example, to see all your Amazon S3 locations, create a filter using <code>"Name": "LocationType"</code>, <code>"Operator": "Equals"</code>, and <code>"Values": "S3"</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/query-resources.html">filtering resources</a>.</p>',
  },
)

export type LocationFilter = Static<typeof LocationFilterSchema>

export const LocationFiltersSchema = Type.Array(LocationFilterSchema, { ref: 'LocationFilters' })

export type LocationFilters = Static<typeof LocationFiltersSchema>

export const ListLocationsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of locations to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to begin the next list of locations.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        LocationFiltersSchema,
        Type.Any({
          description:
            'You can use API filters to narrow down the list of resources returned by <code>ListLocations</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListLocations</code> with filter name <code>LocationType S3</code> and <code>Operator Equals</code>.',
        }),
      ]),
    ),
  },
  { ref: 'ListLocationsRequest', description: 'ListLocationsRequest' },
)

export type ListLocationsRequest = Static<typeof ListLocationsRequestSchema>

export const OutputTagListSchema = Type.Array(TagListEntrySchema, {
  ref: 'OutputTagList',
  minItems: 0,
  maxItems: 55,
})

export type OutputTagList = Static<typeof OutputTagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        OutputTagListSchema,
        Type.Any({ description: 'An array of tags applied to the specified resource.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The opaque string that indicates the position to begin the next list of results in the response.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse', description: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TaggableResourceArnSchema = Type.String({
  ref: 'TaggableResourceArn',
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:(agent|task|location)/(agent|task|loc)-[a-f0-9]{17}(/execution/exec-[a-f0-9]{17})?$',
  maxLength: 128,
})

export type TaggableResourceArn = Static<typeof TaggableResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      TaggableResourceArnSchema,
      Type.Any({
        description:
          'Specifies the Amazon Resource Name (ARN) of the resource that you want tag information on.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'Specifies how many results that you want in the response.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Specifies an opaque string that indicates the position to begin the next list of results in the response.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceRequest', description: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TaskExecutionListEntrySchema = Type.Object(
  {
    TaskExecutionArn: Type.Optional(
      Type.Intersect([
        TaskExecutionArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the task that was executed.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        TaskExecutionStatusSchema,
        Type.Any({ description: 'The status of a task execution.' }),
      ]),
    ),
  },
  {
    ref: 'TaskExecutionListEntry',
    description:
      'Represents a single entry in a list of task executions. <code>TaskExecutionListEntry</code> returns an array that contains a list of specific invocations of a task when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListTaskExecutions.html">ListTaskExecutions</a> operation is called.',
  },
)

export type TaskExecutionListEntry = Static<typeof TaskExecutionListEntrySchema>

export const TaskExecutionListSchema = Type.Array(TaskExecutionListEntrySchema, {
  ref: 'TaskExecutionList',
})

export type TaskExecutionList = Static<typeof TaskExecutionListSchema>

export const ListTaskExecutionsResponseSchema = Type.Object(
  {
    TaskExecutions: Type.Optional(
      Type.Intersect([
        TaskExecutionListSchema,
        Type.Any({ description: 'A list of executed tasks.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to begin returning the next list of executed tasks.',
        }),
      ]),
    ),
  },
  { ref: 'ListTaskExecutionsResponse', description: 'ListTaskExecutionsResponse' },
)

export type ListTaskExecutionsResponse = Static<typeof ListTaskExecutionsResponseSchema>

export const ListTaskExecutionsRequestSchema = Type.Object(
  {
    TaskArn: Type.Optional(
      Type.Intersect([
        TaskArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the task whose tasks you want to list.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of executed tasks to list.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to begin the next list of the executed tasks.',
        }),
      ]),
    ),
  },
  { ref: 'ListTaskExecutionsRequest', description: 'ListTaskExecutions' },
)

export type ListTaskExecutionsRequest = Static<typeof ListTaskExecutionsRequestSchema>

export const TaskListEntrySchema = Type.Object(
  {
    TaskArn: Type.Optional(
      Type.Intersect([
        TaskArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the task.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([TaskStatusSchema, Type.Any({ description: 'The status of the task.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([TagValueSchema, Type.Any({ description: 'The name of the task.' })]),
    ),
  },
  {
    ref: 'TaskListEntry',
    description:
      'Represents a single entry in a list of tasks. <code>TaskListEntry</code> returns an array that contains a list of tasks when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListTasks.html">ListTasks</a> operation is called. A task includes the source and destination file systems to sync and the options to use for the tasks.',
  },
)

export type TaskListEntry = Static<typeof TaskListEntrySchema>

export const TaskListSchema = Type.Array(TaskListEntrySchema, { ref: 'TaskList' })

export type TaskList = Static<typeof TaskListSchema>

export const ListTasksResponseSchema = Type.Object(
  {
    Tasks: Type.Optional(
      Type.Intersect([
        TaskListSchema,
        Type.Any({ description: 'A list of all the tasks that are returned.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to begin returning the next list of tasks.',
        }),
      ]),
    ),
  },
  { ref: 'ListTasksResponse', description: 'ListTasksResponse' },
)

export type ListTasksResponse = Static<typeof ListTasksResponseSchema>

export const TaskFilterNameSchema = Type.Union(
  [Type.Literal('LocationId'), Type.Literal('CreationTime')],
  { ref: 'TaskFilterName' },
)

export type TaskFilterName = Static<typeof TaskFilterNameSchema>

export const TaskFilterSchema = Type.Object(
  {
    Name: Type.Intersect([
      TaskFilterNameSchema,
      Type.Any({
        description:
          'The name of the filter being used. Each API call supports a list of filters that are available for it. For example, <code>LocationId</code> for <code>ListTasks</code>.',
      }),
    ]),
    Values: Type.Intersect([
      FilterValuesSchema,
      Type.Any({
        description:
          'The values that you want to filter for. For example, you might want to display only tasks for a specific destination location.',
      }),
    ]),
    Operator: Type.Intersect([
      OperatorSchema,
      Type.Any({
        description:
          'The operator that is used to compare filter values (for example, <code>Equals</code> or <code>Contains</code>).',
      }),
    ]),
  },
  {
    ref: 'TaskFilter',
    description:
      '<p>You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/query-resources.html">filtering DataSync resources</a>.</p>',
  },
)

export type TaskFilter = Static<typeof TaskFilterSchema>

export const TaskFiltersSchema = Type.Array(TaskFilterSchema, { ref: 'TaskFilters' })

export type TaskFilters = Static<typeof TaskFiltersSchema>

export const ListTasksRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of tasks to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to begin the next list of tasks.',
        }),
      ]),
    ),
    Filters: Type.Optional(
      Type.Intersect([
        TaskFiltersSchema,
        Type.Any({
          description:
            'You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.',
        }),
      ]),
    ),
  },
  { ref: 'ListTasksRequest', description: 'ListTasksRequest' },
)

export type ListTasksRequest = Static<typeof ListTasksRequestSchema>

export const StartTaskExecutionResponseSchema = Type.Object(
  {
    TaskExecutionArn: Type.Optional(
      Type.Intersect([
        TaskExecutionArnSchema,
        Type.Any({ description: 'The ARN of the running task execution.' }),
      ]),
    ),
  },
  { ref: 'StartTaskExecutionResponse', description: 'StartTaskExecutionResponse' },
)

export type StartTaskExecutionResponse = Static<typeof StartTaskExecutionResponseSchema>

export const StartTaskExecutionRequestSchema = Type.Object(
  {
    TaskArn: Type.Intersect([
      TaskArnSchema,
      Type.Any({
        description: 'Specifies the Amazon Resource Name (ARN) of the task that you want to start.',
      }),
    ]),
    OverrideOptions: Type.Optional(OptionsSchema),
    Includes: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'Specifies a list of filter rules that determines which files to include when running a task. The pattern should contain a single filter string that consists of the patterns to include. The patterns are delimited by "|" (that is, a pipe), for example, <code>"/folder1|/folder2"</code>. ',
        }),
      ]),
    ),
    Excludes: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'Specifies a list of filter rules that determines which files to exclude from a task. The list contains a single filter string that consists of the patterns to exclude. The patterns are delimited by "|" (that is, a pipe), for example, <code>"/folder1|/folder2"</code>. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        InputTagListSchema,
        Type.Any({
          description:
            '<p>Specifies the tags that you want to apply to the Amazon Resource Name (ARN) representing the task execution.</p> <p> <i>Tags</i> are key-value pairs that help you manage, filter, and search for your DataSync resources.</p>',
        }),
      ]),
    ),
  },
  { ref: 'StartTaskExecutionRequest', description: 'StartTaskExecutionRequest' },
)

export type StartTaskExecutionRequest = Static<typeof StartTaskExecutionRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      TaggableResourceArnSchema,
      Type.Any({
        description:
          'Specifies the Amazon Resource Name (ARN) of the resource to apply the tag to.',
      }),
    ]),
    Tags: Type.Intersect([
      InputTagListSchema,
      Type.Any({ description: 'Specifies the tags that you want to apply to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest', description: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      TaggableResourceArnSchema,
      Type.Any({
        description:
          'Specifies the Amazon Resource Name (ARN) of the resource to remove the tags from.',
      }),
    ]),
    Keys: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'Specifies the keys in the tags that you want to remove.' }),
    ]),
  },
  { ref: 'UntagResourceRequest', description: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAgentResponseSchema = Type.Object({}, { ref: 'UpdateAgentResponse' })

export type UpdateAgentResponse = Static<typeof UpdateAgentResponseSchema>

export const UpdateAgentRequestSchema = Type.Object(
  {
    AgentArn: Type.Intersect([
      AgentArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the agent to update.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({ description: 'The name that you want to use to configure the agent.' }),
      ]),
    ),
  },
  { ref: 'UpdateAgentRequest', description: 'UpdateAgentRequest' },
)

export type UpdateAgentRequest = Static<typeof UpdateAgentRequestSchema>

export const UpdateLocationHdfsResponseSchema = Type.Object(
  {},
  { ref: 'UpdateLocationHdfsResponse' },
)

export type UpdateLocationHdfsResponse = Static<typeof UpdateLocationHdfsResponseSchema>

export const UpdateLocationHdfsRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the source HDFS cluster location.',
      }),
    ]),
    Subdirectory: Type.Optional(
      Type.Intersect([
        HdfsSubdirectorySchema,
        Type.Any({
          description:
            'A subdirectory in the HDFS cluster. This subdirectory is used to read data from or write data to the HDFS cluster.',
        }),
      ]),
    ),
    NameNodes: Type.Optional(
      Type.Intersect([
        HdfsNameNodeListSchema,
        Type.Any({
          description:
            'The NameNode that manages the HDFS namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes. You can use only one NameNode.',
        }),
      ]),
    ),
    BlockSize: Type.Optional(
      Type.Intersect([
        HdfsBlockSizeSchema,
        Type.Any({ description: 'The size of the data blocks to write into the HDFS cluster. ' }),
      ]),
    ),
    ReplicationFactor: Type.Optional(
      Type.Intersect([
        HdfsReplicationFactorSchema,
        Type.Any({
          description:
            'The number of DataNodes to replicate the data to when writing to the HDFS cluster. ',
        }),
      ]),
    ),
    KmsKeyProviderUri: Type.Optional(
      Type.Intersect([
        KmsKeyProviderUriSchema,
        Type.Any({ description: "The URI of the HDFS cluster's Key Management Server (KMS). " }),
      ]),
    ),
    QopConfiguration: Type.Optional(
      Type.Intersect([
        QopConfigurationSchema,
        Type.Any({
          description:
            'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer privacy settings configured on the Hadoop Distributed File System (HDFS) cluster. ',
        }),
      ]),
    ),
    AuthenticationType: Type.Optional(
      Type.Intersect([
        HdfsAuthenticationTypeSchema,
        Type.Any({
          description: 'The type of authentication used to determine the identity of the user. ',
        }),
      ]),
    ),
    SimpleUser: Type.Optional(
      Type.Intersect([
        HdfsUserSchema,
        Type.Any({
          description: 'The user name used to identify the client on the host operating system.',
        }),
      ]),
    ),
    KerberosPrincipal: Type.Optional(
      Type.Intersect([
        KerberosPrincipalSchema,
        Type.Any({
          description:
            'The Kerberos principal with access to the files and folders on the HDFS cluster. ',
        }),
      ]),
    ),
    KerberosKeytab: Type.Optional(
      Type.Intersect([
        KerberosKeytabFileSchema,
        Type.Any({
          description:
            "The Kerberos key table (keytab) that contains mappings between the defined Kerberos principal and the encrypted keys. You can load the keytab from a file by providing the file's address. If you use the CLI, it performs base64 encoding for you. Otherwise, provide the base64-encoded text.",
        }),
      ]),
    ),
    KerberosKrb5Conf: Type.Optional(
      Type.Intersect([
        KerberosKrb5ConfFileSchema,
        Type.Any({
          description:
            "The <code>krb5.conf</code> file that contains the Kerberos configuration information. You can load the <code>krb5.conf</code> file by providing the file's address. If you're using the CLI, it performs the base64 encoding for you. Otherwise, provide the base64-encoded text.",
        }),
      ]),
    ),
    AgentArns: Type.Optional(
      Type.Intersect([
        AgentArnListSchema,
        Type.Any({
          description: 'The ARNs of the agents that are used to connect to the HDFS cluster. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateLocationHdfsRequest' },
)

export type UpdateLocationHdfsRequest = Static<typeof UpdateLocationHdfsRequestSchema>

export const UpdateLocationNfsResponseSchema = Type.Object({}, { ref: 'UpdateLocationNfsResponse' })

export type UpdateLocationNfsResponse = Static<typeof UpdateLocationNfsResponseSchema>

export const UpdateLocationNfsRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the NFS location to update.' }),
    ]),
    Subdirectory: Type.Optional(
      Type.Intersect([
        NfsSubdirectorySchema,
        Type.Any({
          description:
            '<p>The subdirectory in the NFS file system that is used to read data from the NFS source location or write data to the NFS destination. The NFS path should be a path that\'s exported by the NFS server, or a subdirectory of that path. The path should be such that it can be mounted by other NFS clients in your network.</p> <p>To see all the paths exported by your NFS server, run "<code>showmount -e nfs-server-name</code>" from an NFS client that has access to your server. You can specify any directory that appears in the results, and any subdirectory of that directory. Ensure that the NFS export is accessible without Kerberos authentication. </p> <p>To transfer all the data in the folder that you specified, DataSync must have permissions to read all the data. To ensure this, either configure the NFS export with <code>no_root_squash</code>, or ensure that the files you want DataSync to access have permissions that allow read access for all users. Doing either option enables the agent to read the files. For the agent to access directories, you must additionally enable all execute access.</p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <p>For information about NFS export configuration, see 18.7. The /etc/exports Configuration File in the Red Hat Enterprise Linux documentation.</p>',
        }),
      ]),
    ),
    OnPremConfig: Type.Optional(OnPremConfigSchema),
    MountOptions: Type.Optional(NfsMountOptionsSchema),
  },
  { ref: 'UpdateLocationNfsRequest' },
)

export type UpdateLocationNfsRequest = Static<typeof UpdateLocationNfsRequestSchema>

export const UpdateLocationObjectStorageResponseSchema = Type.Object(
  {},
  { ref: 'UpdateLocationObjectStorageResponse' },
)

export type UpdateLocationObjectStorageResponse = Static<
  typeof UpdateLocationObjectStorageResponseSchema
>

export const UpdateLocationObjectStorageRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({
        description:
          "Specifies the ARN of the object storage system location that you're updating.",
      }),
    ]),
    ServerPort: Type.Optional(
      Type.Intersect([
        ObjectStorageServerPortSchema,
        Type.Any({
          description:
            'Specifies the port that your object storage server accepts inbound network traffic on (for example, port 443).',
        }),
      ]),
    ),
    ServerProtocol: Type.Optional(
      Type.Intersect([
        ObjectStorageServerProtocolSchema,
        Type.Any({
          description:
            'Specifies the protocol that your object storage server uses to communicate.',
        }),
      ]),
    ),
    Subdirectory: Type.Optional(
      Type.Intersect([
        S3SubdirectorySchema,
        Type.Any({
          description:
            'Specifies the object prefix for your object storage server. If this is a source location, DataSync only copies objects with this prefix. If this is a destination location, DataSync writes all objects with this prefix.',
        }),
      ]),
    ),
    AccessKey: Type.Optional(
      Type.Intersect([
        ObjectStorageAccessKeySchema,
        Type.Any({
          description:
            'Specifies the access key (for example, a user name) if credentials are required to authenticate with the object storage server.',
        }),
      ]),
    ),
    SecretKey: Type.Optional(
      Type.Intersect([
        ObjectStorageSecretKeySchema,
        Type.Any({
          description:
            'Specifies the secret key (for example, a password) if credentials are required to authenticate with the object storage server.',
        }),
      ]),
    ),
    AgentArns: Type.Optional(
      Type.Intersect([
        AgentArnListSchema,
        Type.Any({
          description:
            'Specifies the Amazon Resource Names (ARNs) of the DataSync agents that can securely connect with your location.',
        }),
      ]),
    ),
    ServerCertificate: Type.Optional(
      Type.Intersect([
        ObjectStorageCertificateSchema,
        Type.Any({
          description:
            "<p>Specifies a certificate to authenticate with an object storage system that uses a private or self-signed certificate authority (CA). You must specify a Base64-encoded <code>.pem</code> file (for example, <code>file:///home/user/.ssh/storage_sys_certificate.pem</code>). The certificate can be up to 32768 bytes (before Base64 encoding).</p> <p>To use this parameter, configure <code>ServerProtocol</code> to <code>HTTPS</code>.</p> <p>Updating the certificate doesn't interfere with tasks that you have in progress.</p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateLocationObjectStorageRequest' },
)

export type UpdateLocationObjectStorageRequest = Static<
  typeof UpdateLocationObjectStorageRequestSchema
>

export const UpdateLocationSmbResponseSchema = Type.Object({}, { ref: 'UpdateLocationSmbResponse' })

export type UpdateLocationSmbResponse = Static<typeof UpdateLocationSmbResponseSchema>

export const UpdateLocationSmbRequestSchema = Type.Object(
  {
    LocationArn: Type.Intersect([
      LocationArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the SMB location to update.' }),
    ]),
    Subdirectory: Type.Optional(
      Type.Intersect([
        SmbSubdirectorySchema,
        Type.Any({
          description:
            "<p>The subdirectory in the SMB file system that is used to read data from the SMB source location or write data to the SMB destination. The SMB path should be a path that's exported by the SMB server, or a subdirectory of that path. The path should be such that it can be mounted by other SMB clients in your network.</p> <note> <p> <code>Subdirectory</code> must be specified with forward slashes. For example, <code>/path/to/folder</code>.</p> </note> <p>To transfer all the data in the folder that you specified, DataSync must have permissions to mount the SMB share and to access all the data in that share. To ensure this, do either of the following:</p> <ul> <li> <p>Ensure that the user/password specified belongs to the user who can mount the share and who has the appropriate permissions for all of the files and directories that you want DataSync to access.</p> </li> <li> <p>Use credentials of a member of the Backup Operators group to mount the share. </p> </li> </ul> <p>Doing either of these options enables the agent to access the data. For the agent to access directories, you must also enable all execute access.</p>",
        }),
      ]),
    ),
    User: Type.Optional(
      Type.Intersect([
        SmbUserSchema,
        Type.Any({
          description:
            'The user who can mount the share has the permissions to access files and folders in the SMB share.',
        }),
      ]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        SmbDomainSchema,
        Type.Any({ description: 'The name of the Windows domain that the SMB server belongs to.' }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        SmbPasswordSchema,
        Type.Any({
          description:
            'The password of the user who can mount the share has the permissions to access files and folders in the SMB share.',
        }),
      ]),
    ),
    AgentArns: Type.Optional(
      Type.Intersect([
        AgentArnListSchema,
        Type.Any({
          description:
            'The Amazon Resource Names (ARNs) of agents to use for a Simple Message Block (SMB) location.',
        }),
      ]),
    ),
    MountOptions: Type.Optional(SmbMountOptionsSchema),
  },
  { ref: 'UpdateLocationSmbRequest' },
)

export type UpdateLocationSmbRequest = Static<typeof UpdateLocationSmbRequestSchema>

export const UpdateTaskResponseSchema = Type.Object({}, { ref: 'UpdateTaskResponse' })

export type UpdateTaskResponse = Static<typeof UpdateTaskResponseSchema>

export const UpdateTaskRequestSchema = Type.Object(
  {
    TaskArn: Type.Intersect([
      TaskArnSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the resource name of the task to update.',
      }),
    ]),
    Options: Type.Optional(OptionsSchema),
    Excludes: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'Specifies a list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
        }),
      ]),
    ),
    Schedule: Type.Optional(
      Type.Intersect([
        TaskScheduleSchema,
        Type.Any({
          description:
            'Specifies a schedule used to periodically transfer files from a source to a destination location. You can configure your task to execute hourly, daily, weekly or on specific days of the week. You control when in the day or hour you want the task to execute. The time you specify is UTC time. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html">Scheduling your task</a>.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({ description: 'The name of the task to update.' }),
      ]),
    ),
    CloudWatchLogGroupArn: Type.Optional(
      Type.Intersect([
        LogGroupArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource name of the Amazon CloudWatch log group.',
        }),
      ]),
    ),
    Includes: Type.Optional(
      Type.Intersect([
        FilterListSchema,
        Type.Any({
          description:
            'Specifies a list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateTaskRequest', description: 'UpdateTaskResponse' },
)

export type UpdateTaskRequest = Static<typeof UpdateTaskRequestSchema>

export const UpdateTaskExecutionResponseSchema = Type.Object(
  {},
  { ref: 'UpdateTaskExecutionResponse' },
)

export type UpdateTaskExecutionResponse = Static<typeof UpdateTaskExecutionResponseSchema>

export const UpdateTaskExecutionRequestSchema = Type.Object(
  {
    TaskExecutionArn: Type.Intersect([
      TaskExecutionArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the specific task execution that is being updated. ',
      }),
    ]),
    Options: OptionsSchema,
  },
  { ref: 'UpdateTaskExecutionRequest' },
)

export type UpdateTaskExecutionRequest = Static<typeof UpdateTaskExecutionRequestSchema>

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
