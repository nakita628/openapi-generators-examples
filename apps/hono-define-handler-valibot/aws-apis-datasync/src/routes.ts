import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CancelTaskExecutionResponseSchema = v.partial(v.object({}))

export type CancelTaskExecutionResponse = v.InferOutput<typeof CancelTaskExecutionResponseSchema>

export const TaskExecutionArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]*:[0-9]{12}:task\/task-[0-9a-f]{17}\/execution\/exec-[0-9a-f]{17}$/,
  ),
  v.maxCodePoints(128),
)

export type TaskExecutionArn = v.InferOutput<typeof TaskExecutionArnSchema>

export const CancelTaskExecutionRequestSchema = v.pipe(
  v.object({
    TaskExecutionArn: v.intersect([
      TaskExecutionArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the task execution to stop.'),
      ),
    ]),
  }),
  v.description('CancelTaskExecutionRequest'),
)

export type CancelTaskExecutionRequest = v.InferOutput<typeof CancelTaskExecutionRequestSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InternalExceptionSchema = v.any()

export type InternalException = v.InferOutput<typeof InternalExceptionSchema>

export const AgentArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]+:[0-9]{12}:agent\/agent-[0-9a-z]{17}$/,
  ),
  v.maxCodePoints(128),
)

export type AgentArn = v.InferOutput<typeof AgentArnSchema>

export const CreateAgentResponseSchema = v.pipe(
  v.partial(
    v.object({
      AgentArn: v.intersect([
        AgentArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the agent. Use the <code>ListAgents</code> operation to return a list of agents for your account and Amazon Web Services Region.',
          ),
        ),
      ]),
    }),
  ),
  v.description('CreateAgentResponse'),
)

export type CreateAgentResponse = v.InferOutput<typeof CreateAgentResponseSchema>

export const ActivationKeySchema = v.pipe(
  v.string(),
  v.regex(/[A-Z0-9]{5}(-[A-Z0-9]{5}){4}/),
  v.maxCodePoints(29),
)

export type ActivationKey = v.InferOutput<typeof ActivationKeySchema>

export const TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\s+=._:@\/-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\s+=._:\/-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagListEntrySchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(v.any(), v.description('The key for an Amazon Web Services resource tag.')),
    ]),
    Value: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('The value for an Amazon Web Services resource tag.')),
      ]),
    ),
  }),
  v.description(
    "A key-value pair representing a single tag that's been applied to an Amazon Web Services resource.",
  ),
)

export type TagListEntry = v.InferOutput<typeof TagListEntrySchema>

export const InputTagListSchema = v.pipe(
  v.array(TagListEntrySchema),
  v.minLength(0),
  v.maxLength(50),
)

export type InputTagList = v.InferOutput<typeof InputTagListSchema>

export const VpcEndpointIdSchema = v.pipe(v.string(), v.regex(/^vpce-[0-9a-f]{17}$/))

export type VpcEndpointId = v.InferOutput<typeof VpcEndpointIdSchema>

export const Ec2SubnetArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):ec2:[a-z\-0-9]*:[0-9]{12}:subnet\/.*$/),
  v.maxCodePoints(128),
)

export type Ec2SubnetArn = v.InferOutput<typeof Ec2SubnetArnSchema>

export const PLSubnetArnListSchema = v.pipe(v.array(Ec2SubnetArnSchema), v.length(1))

export type PLSubnetArnList = v.InferOutput<typeof PLSubnetArnListSchema>

export const Ec2SecurityGroupArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):ec2:[a-z\-0-9]*:[0-9]{12}:security-group\/.*$/,
  ),
  v.maxCodePoints(128),
)

export type Ec2SecurityGroupArn = v.InferOutput<typeof Ec2SecurityGroupArnSchema>

export const PLSecurityGroupArnListSchema = v.pipe(v.array(Ec2SecurityGroupArnSchema), v.length(1))

export type PLSecurityGroupArnList = v.InferOutput<typeof PLSecurityGroupArnListSchema>

export const CreateAgentRequestSchema = v.pipe(
  v.object({
    ActivationKey: v.intersect([
      ActivationKeySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Your agent activation key. You can get the activation key either by sending an HTTP GET request with redirects that enable you to get the agent IP address (port 80). Alternatively, you can get it from the DataSync console.</p> <p>The redirect URL returned in the response provides you the activation key for your agent in the query string parameter <code>activationKey</code>. It might also include other activation-related parameters; however, these are merely defaults. The arguments you pass to this API call determine the actual configuration of your agent.</p> <p>For more information, see Activating an Agent in the <i>DataSync User Guide.</i> </p>',
        ),
      ),
    ]),
    AgentName: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name you configured for your agent. This value is a text reference that is used to identify the agent in the console.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        InputTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The key-value pair that represents the tag that you want to associate with the agent. The value can be an empty string. This value helps you manage, filter, and search for your agents.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. </p> </note>',
          ),
        ),
      ]),
    ),
    VpcEndpointId: v.optional(
      v.intersect([
        VpcEndpointIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the VPC (virtual private cloud) endpoint that the agent has access to. This is the client-side VPC endpoint, also called a PrivateLink. If you don\'t have a PrivateLink VPC endpoint, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/endpoint-service.html#create-endpoint-service">Creating a VPC Endpoint Service Configuration</a> in the Amazon VPC User Guide.</p> <p>VPC endpoint ID looks like this: <code>vpce-01234d5aff67890e1</code>.</p>',
          ),
        ),
      ]),
    ),
    SubnetArns: v.optional(
      v.intersect([
        PLSubnetArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARNs) of the subnets in which DataSync will create elastic network interfaces for each data transfer task. The agent that runs a task must be private. When you start a task that is associated with an agent created in a VPC, or one that has access to an IP address in a VPC, then the task is also private. In this case, DataSync creates four network interfaces for each task in your subnet. For a data transfer to work, the agent must be able to route to all these four network interfaces.',
          ),
        ),
      ]),
    ),
    SecurityGroupArns: v.optional(
      v.intersect([
        PLSecurityGroupArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARNs of the security groups used to protect your data transfer task subnets. See <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_Ec2Config.html#DataSync-Type-Ec2Config-SecurityGroupArns">SecurityGroupArns</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('CreateAgentRequest'),
)

export type CreateAgentRequest = v.InferOutput<typeof CreateAgentRequestSchema>

export const LocationArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]+:[0-9]{12}:location\/loc-[0-9a-z]{17}$/,
  ),
  v.maxCodePoints(128),
)

export type LocationArn = v.InferOutput<typeof LocationArnSchema>

export const CreateLocationEfsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon EFS file system location that you create.',
          ),
        ),
      ]),
    }),
  ),
  v.description('CreateLocationEfs'),
)

export type CreateLocationEfsResponse = v.InferOutput<typeof CreateLocationEfsResponseSchema>

export const EfsSubdirectorySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\p{Zs}]*$/u),
  v.maxCodePoints(4096),
)

export type EfsSubdirectory = v.InferOutput<typeof EfsSubdirectorySchema>

export const EfsFilesystemArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):elasticfilesystem:[a-z\-0-9]*:[0-9]{12}:file-system\/fs-.*$/,
  ),
  v.maxCodePoints(128),
)

export type EfsFilesystemArn = v.InferOutput<typeof EfsFilesystemArnSchema>

export const Ec2SecurityGroupArnListSchema = v.pipe(
  v.array(Ec2SecurityGroupArnSchema),
  v.minLength(1),
  v.maxLength(5),
)

export type Ec2SecurityGroupArnList = v.InferOutput<typeof Ec2SecurityGroupArnListSchema>

export const Ec2ConfigSchema = v.pipe(
  v.object({
    SubnetArn: v.intersect([
      Ec2SubnetArnSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the ARN of a subnet where DataSync creates the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">network interfaces</a> for managing traffic during your transfer.</p> <p>The subnet must be located:</p> <ul> <li> <p>In the same virtual private cloud (VPC) as the Amazon EFS file system.</p> </li> <li> <p>In the same Availability Zone as at least one mount target for the Amazon EFS file system.</p> </li> </ul> <note> <p>You don\'t need to specify a subnet that includes a file system mount target.</p> </note>',
        ),
      ),
    ]),
    SecurityGroupArns: v.intersect([
      Ec2SecurityGroupArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the Amazon Resource Names (ARNs) of the security groups associated with an Amazon EFS file system's mount target.",
        ),
      ),
    ]),
  }),
  v.description(
    'The subnet and security groups that DataSync uses to access your Amazon EFS file system.',
  ),
)

export type Ec2Config = v.InferOutput<typeof Ec2ConfigSchema>

export const EfsAccessPointArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):elasticfilesystem:[a-z\-0-9]+:[0-9]{12}:access-point\/fsap-[0-9a-f]{8,40}$/,
  ),
  v.maxCodePoints(128),
)

export type EfsAccessPointArn = v.InferOutput<typeof EfsAccessPointArnSchema>

export const IamRoleArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):iam::[0-9]{12}:role\/.*$/),
  v.maxCodePoints(2048),
)

export type IamRoleArn = v.InferOutput<typeof IamRoleArnSchema>

export const EfsInTransitEncryptionSchema = v.picklist(['NONE', 'TLS1_2'])

export type EfsInTransitEncryption = v.InferOutput<typeof EfsInTransitEncryptionSchema>

export const CreateLocationEfsRequestSchema = v.pipe(
  v.object({
    Subdirectory: v.optional(
      v.intersect([
        EfsSubdirectorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies a mount path for your Amazon EFS file system. This is where DataSync reads or writes data (depending on if this is a source or destination location). By default, DataSync uses the root directory, but you can also include subdirectories.</p> <note> <p>You must specify a value with forward slashes (for example, <code>/path/to/folder</code>).</p> </note>',
          ),
        ),
      ]),
    ),
    EfsFilesystemArn: v.intersect([
      EfsFilesystemArnSchema,
      v.pipe(v.any(), v.description('Specifies the ARN for the Amazon EFS file system.')),
    ]),
    Ec2Config: v.intersect([
      Ec2ConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the subnet and security groups DataSync uses to access your Amazon EFS file system.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        InputTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
          ),
        ),
      ]),
    ),
    AccessPointArn: v.optional(
      v.intersect([
        EfsAccessPointArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the Amazon Resource Name (ARN) of the access point that DataSync uses to access the Amazon EFS file system.',
          ),
        ),
      ]),
    ),
    FileSystemAccessRoleArn: v.optional(
      v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an Identity and Access Management (IAM) role that DataSync assumes when mounting the Amazon EFS file system.',
          ),
        ),
      ]),
    ),
    InTransitEncryption: v.optional(
      v.intersect([
        EfsInTransitEncryptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether you want DataSync to use Transport Layer Security (TLS) 1.2 encryption when it copies data to or from the Amazon EFS file system.</p> <p>If you specify an access point using <code>AccessPointArn</code> or an IAM role using <code>FileSystemAccessRoleArn</code>, you must set this parameter to <code>TLS1_2</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('CreateLocationEfsRequest'),
)

export type CreateLocationEfsRequest = v.InferOutput<typeof CreateLocationEfsRequestSchema>

export const CreateLocationFsxLustreResponseSchema = v.partial(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of the FSx for Lustre file system location that's created. ",
        ),
      ),
    ]),
  }),
)

export type CreateLocationFsxLustreResponse = v.InferOutput<
  typeof CreateLocationFsxLustreResponseSchema
>

export const FsxFilesystemArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):fsx:[a-z\-0-9]*:[0-9]{12}:file-system\/fs-.*$/,
  ),
  v.maxCodePoints(128),
)

export type FsxFilesystemArn = v.InferOutput<typeof FsxFilesystemArnSchema>

export const FsxLustreSubdirectorySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u),
  v.maxCodePoints(4096),
)

export type FsxLustreSubdirectory = v.InferOutput<typeof FsxLustreSubdirectorySchema>

export const CreateLocationFsxLustreRequestSchema = v.object({
  FsxFilesystemArn: v.intersect([
    FsxFilesystemArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) for the FSx for Lustre file system.'),
    ),
  ]),
  SecurityGroupArns: v.intersect([
    Ec2SecurityGroupArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Names (ARNs) of the security groups that are used to configure the FSx for Lustre file system.',
      ),
    ),
  ]),
  Subdirectory: v.optional(
    v.intersect([
      FsxLustreSubdirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          "A subdirectory in the location's path. This subdirectory in the FSx for Lustre file system is used to read data from the FSx for Lustre source location or write data to the FSx for Lustre destination.",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      InputTagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
        ),
      ),
    ]),
  ),
})

export type CreateLocationFsxLustreRequest = v.InferOutput<
  typeof CreateLocationFsxLustreRequestSchema
>

export const CreateLocationFsxOntapResponseSchema = v.partial(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the ARN of the FSx for ONTAP file system location that you create.',
        ),
      ),
    ]),
  }),
)

export type CreateLocationFsxOntapResponse = v.InferOutput<
  typeof CreateLocationFsxOntapResponseSchema
>

export const NfsVersionSchema = v.picklist(['AUTOMATIC', 'NFS3', 'NFS4_0', 'NFS4_1'])

export type NfsVersion = v.InferOutput<typeof NfsVersionSchema>

export const NfsMountOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Version: v.intersect([
        NfsVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the NFS version that you want DataSync to use when mounting your NFS share. If the server refuses to use the version specified, the task fails.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>AUTOMATIC</code> (default): DataSync chooses NFS version 4.1.</p> </li> <li> <p> <code>NFS3</code>: Stateless protocol version that allows for asynchronous writes on the server.</p> </li> <li> <p> <code>NFSv4_0</code>: Stateful, firewall-friendly protocol version that supports delegations and pseudo file systems.</p> </li> <li> <p> <code>NFSv4_1</code>: Stateful protocol version that supports sessions, directory delegations, and parallel data processing. NFS version 4.1 also includes all features available in version 4.0.</p> </li> </ul> <note> <p>DataSync currently only supports NFS version 3 with Amazon FSx for NetApp ONTAP locations.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies how DataSync can access a location using the NFS protocol.'),
)

export type NfsMountOptions = v.InferOutput<typeof NfsMountOptionsSchema>

export const FsxProtocolNfsSchema = v.pipe(
  v.partial(v.object({ MountOptions: NfsMountOptionsSchema })),
  v.description(
    'Specifies the Network File System (NFS) protocol configuration that DataSync uses to access your Amazon FSx for OpenZFS or Amazon FSx for NetApp ONTAP file system.',
  ),
)

export type FsxProtocolNfs = v.InferOutput<typeof FsxProtocolNfsSchema>

export const SmbDomainSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9]((\.|-+)?[A-Za-z0-9]){0,252}$/),
  v.maxCodePoints(253),
)

export type SmbDomain = v.InferOutput<typeof SmbDomainSchema>

export const SmbVersionSchema = v.picklist(['AUTOMATIC', 'SMB2', 'SMB3', 'SMB1', 'SMB2_0'])

export type SmbVersion = v.InferOutput<typeof SmbVersionSchema>

export const SmbMountOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Version: v.intersect([
        SmbVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>By default, DataSync automatically chooses an SMB protocol version based on negotiation with your SMB file server. You also can configure DataSync to use a specific SMB version, but we recommend doing this only if DataSync has trouble negotiating with the SMB file server automatically.</p> <p>These are the following options for configuring the SMB version:</p> <ul> <li> <p> <code>AUTOMATIC</code> (default): DataSync and the SMB file server negotiate a protocol version that they mutually support. (DataSync supports SMB versions 1.0 and later.)</p> <p>This is the recommended option. If you instead choose a specific version that your file server doesn\'t support, you may get an <code>Operation Not Supported</code> error.</p> </li> <li> <p> <code>SMB3</code>: Restricts the protocol negotiation to only SMB version 3.0.2.</p> </li> <li> <p> <code>SMB2</code>: Restricts the protocol negotiation to only SMB version 2.1.</p> </li> <li> <p> <code>SMB2_0</code>: Restricts the protocol negotiation to only SMB version 2.0.</p> </li> <li> <p> <code>SMB1</code>: Restricts the protocol negotiation to only SMB version 1.0.</p> <note> <p>The <code>SMB1</code> option isn\'t available when <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_CreateLocationFsxOntap.html">creating an Amazon FSx for NetApp ONTAP location</a>.</p> </note> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the version of the Server Message Block (SMB) protocol that DataSync uses to access an SMB file server.',
  ),
)

export type SmbMountOptions = v.InferOutput<typeof SmbMountOptionsSchema>

export const SmbPasswordSchema = v.pipe(v.string(), v.regex(/^.{0,104}$/), v.maxCodePoints(104))

export type SmbPassword = v.InferOutput<typeof SmbPasswordSchema>

export const SmbUserSchema = v.pipe(
  v.string(),
  v.regex(/^[^\x5B\x5D\\/:;|=,+*?]{1,104}$/),
  v.maxCodePoints(104),
)

export type SmbUser = v.InferOutput<typeof SmbUserSchema>

export const FsxProtocolSmbSchema = v.pipe(
  v.object({
    Domain: v.optional(
      v.intersect([
        SmbDomainSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the fully qualified domain name (FQDN) of the Microsoft Active Directory that your storage virtual machine (SVM) belongs to.',
          ),
        ),
      ]),
    ),
    MountOptions: v.optional(SmbMountOptionsSchema),
    Password: v.intersect([
      SmbPasswordSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the password of a user who has permission to access your SVM.'),
      ),
    ]),
    User: v.intersect([
      SmbUserSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a user name that can mount the location and access the files, folders, and metadata that you need in the SVM.</p> <p>If you provide a user in your Active Directory, note the following:</p> <ul> <li> <p>If you\'re using Directory Service for Microsoft Active Directory, the user must be a member of the Amazon Web Services Delegated FSx Administrators group.</p> </li> <li> <p>If you\'re using a self-managed Active Directory, the user must be a member of either the Domain Admins group or a custom group that you specified for file system administration when you created your file system.</p> </li> </ul> <p>Make sure that the user has the permissions it needs to copy the data you want:</p> <ul> <li> <p> <code>SE_TCB_NAME</code>: Required to set object ownership and file metadata. With this privilege, you also can copy NTFS discretionary access lists (DACLs).</p> </li> <li> <p> <code>SE_SECURITY_NAME</code>: May be needed to copy NTFS system access control lists (SACLs). This operation specifically requires the Windows privilege, which is granted to members of the Domain Admins group. If you configure your task to copy SACLs, make sure that the user has the required privileges. For information about copying SACLs, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-task.html#configure-ownership-and-permissions">Ownership and permissions-related options</a>.</p> </li> </ul>',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the Server Message Block (SMB) protocol configuration that DataSync uses to access your Amazon FSx for NetApp ONTAP file system. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-ontap-location.html#create-ontap-location-access">Accessing FSx for ONTAP file systems</a>.',
  ),
)

export type FsxProtocolSmb = v.InferOutput<typeof FsxProtocolSmbSchema>

export const FsxProtocolSchema = v.pipe(
  v.partial(
    v.object({
      NFS: v.intersect([
        FsxProtocolNfsSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the Network File System (NFS) protocol configuration that DataSync uses to access your FSx for OpenZFS file system or FSx for ONTAP file system's storage virtual machine (SVM).",
          ),
        ),
      ]),
      SMB: v.intersect([
        FsxProtocolSmbSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the Server Message Block (SMB) protocol configuration that DataSync uses to access your FSx for ONTAP file system's SVM.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the data transfer protocol that DataSync uses to access your Amazon FSx file system.',
  ),
)

export type FsxProtocol = v.InferOutput<typeof FsxProtocolSchema>

export const StorageVirtualMachineArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):fsx:[a-z\-0-9]+:[0-9]{12}:storage-virtual-machine\/fs-[0-9a-f]+\/svm-[0-9a-f]{17,}$/,
  ),
  v.maxCodePoints(162),
)

export type StorageVirtualMachineArn = v.InferOutput<typeof StorageVirtualMachineArnSchema>

export const FsxOntapSubdirectorySchema = v.pipe(
  v.string(),
  v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/),
  v.maxCodePoints(255),
)

export type FsxOntapSubdirectory = v.InferOutput<typeof FsxOntapSubdirectorySchema>

export const CreateLocationFsxOntapRequestSchema = v.object({
  Protocol: FsxProtocolSchema,
  SecurityGroupArns: v.intersect([
    Ec2SecurityGroupArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Specifies the Amazon EC2 security groups that provide access to your file system's preferred subnet.</p> <p>The security groups must allow outbound traffic on the following ports (depending on the protocol you use):</p> <ul> <li> <p> <b>Network File System (NFS)</b>: TCP ports 111, 635, and 2049</p> </li> <li> <p> <b>Server Message Block (SMB)</b>: TCP port 445</p> </li> </ul> <p>Your file system's security groups must also allow inbound traffic on the same ports.</p>",
      ),
    ),
  ]),
  StorageVirtualMachineArn: v.intersect([
    StorageVirtualMachineArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the ARN of the storage virtual machine (SVM) in your file system where you want to copy data to or from.',
      ),
    ),
  ]),
  Subdirectory: v.optional(
    v.intersect([
      FsxOntapSubdirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies a path to the file share in the SVM where you'll copy your data.</p> <p>You can specify a junction path (also known as a mount point), qtree path (for NFS file shares), or share name (for SMB file shares). For example, your mount path might be <code>/vol1</code>, <code>/vol1/tree1</code>, or <code>/share1</code>.</p> <note> <p>Don't specify a junction path in the SVM's root volume. For more information, see <a href=\"https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-svms.html\">Managing FSx for ONTAP storage virtual machines</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p> </note>",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      InputTagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
        ),
      ),
    ]),
  ),
})

export type CreateLocationFsxOntapRequest = v.InferOutput<
  typeof CreateLocationFsxOntapRequestSchema
>

export const CreateLocationFsxOpenZfsResponseSchema = v.partial(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description('The ARN of the FSx for OpenZFS file system location that you created.'),
      ),
    ]),
  }),
)

export type CreateLocationFsxOpenZfsResponse = v.InferOutput<
  typeof CreateLocationFsxOpenZfsResponseSchema
>

export const FsxOpenZfsSubdirectorySchema = v.pipe(
  v.string(),
  v.regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,4096}$/),
  v.maxCodePoints(4096),
)

export type FsxOpenZfsSubdirectory = v.InferOutput<typeof FsxOpenZfsSubdirectorySchema>

export const CreateLocationFsxOpenZfsRequestSchema = v.object({
  FsxFilesystemArn: v.intersect([
    FsxFilesystemArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the FSx for OpenZFS file system.'),
    ),
  ]),
  Protocol: v.intersect([
    FsxProtocolSchema,
    v.pipe(
      v.any(),
      v.description('The type of protocol that DataSync uses to access your file system.'),
    ),
  ]),
  SecurityGroupArns: v.intersect([
    Ec2SecurityGroupArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ARNs of the security groups that are used to configure the FSx for OpenZFS file system.',
      ),
    ),
  ]),
  Subdirectory: v.optional(
    v.intersect([
      FsxOpenZfsSubdirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          "A subdirectory in the location's path that must begin with <code>/fsx</code>. DataSync uses this subdirectory to read or write data (depending on whether the file system is a source or destination location).",
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      InputTagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
        ),
      ),
    ]),
  ),
})

export type CreateLocationFsxOpenZfsRequest = v.InferOutput<
  typeof CreateLocationFsxOpenZfsRequestSchema
>

export const CreateLocationFsxWindowsResponseSchema = v.partial(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the FSx for Windows File Server file system location you created.',
        ),
      ),
    ]),
  }),
)

export type CreateLocationFsxWindowsResponse = v.InferOutput<
  typeof CreateLocationFsxWindowsResponseSchema
>

export const FsxWindowsSubdirectorySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u),
  v.maxCodePoints(4096),
)

export type FsxWindowsSubdirectory = v.InferOutput<typeof FsxWindowsSubdirectorySchema>

export const CreateLocationFsxWindowsRequestSchema = v.object({
  Subdirectory: v.optional(
    v.intersect([
      FsxWindowsSubdirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies a mount path for your file system using forward slashes. This is where DataSync reads or writes data (depending on if this is a source or destination location).',
        ),
      ),
    ]),
  ),
  FsxFilesystemArn: v.intersect([
    FsxFilesystemArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the Amazon Resource Name (ARN) for the FSx for Windows File Server file system.',
      ),
    ),
  ]),
  SecurityGroupArns: v.intersect([
    Ec2SecurityGroupArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        "<p>Specifies the ARNs of the security groups that provide access to your file system's preferred subnet.</p> <note> <p>If you choose a security group that doesn't allow connections from within itself, do one of the following:</p> <ul> <li> <p>Configure the security group to allow it to communicate within itself.</p> </li> <li> <p>Choose a different security group that can communicate with the mount target's security group.</p> </li> </ul> </note>",
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      InputTagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
        ),
      ),
    ]),
  ),
  User: v.intersect([
    SmbUserSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the user who has the permissions to access files and folders in the file system.</p> <p>For information about choosing a user name that ensures sufficient permissions to files, folders, and metadata, see <a href="create-fsx-location.html#FSxWuser">user</a>.</p>',
      ),
    ),
  ]),
  Domain: v.optional(
    v.intersect([
      SmbDomainSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the name of the Windows domain that the FSx for Windows File Server belongs to.',
        ),
      ),
    ]),
  ),
  Password: v.intersect([
    SmbPasswordSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the password of the user who has the permissions to access files and folders in the file system.',
      ),
    ),
  ]),
})

export type CreateLocationFsxWindowsRequest = v.InferOutput<
  typeof CreateLocationFsxWindowsRequestSchema
>

export const CreateLocationHdfsResponseSchema = v.partial(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description("The ARN of the source HDFS cluster location that's created. "),
      ),
    ]),
  }),
)

export type CreateLocationHdfsResponse = v.InferOutput<typeof CreateLocationHdfsResponseSchema>

export const HdfsSubdirectorySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u),
  v.maxCodePoints(4096),
)

export type HdfsSubdirectory = v.InferOutput<typeof HdfsSubdirectorySchema>

export const HdfsServerHostnameSchema = v.pipe(
  v.string(),
  v.regex(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type HdfsServerHostname = v.InferOutput<typeof HdfsServerHostnameSchema>

export const HdfsServerPortSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(65536),
)

export type HdfsServerPort = v.InferOutput<typeof HdfsServerPortSchema>

export const HdfsNameNodeSchema = v.pipe(
  v.object({
    Hostname: v.intersect([
      HdfsServerHostnameSchema,
      v.pipe(
        v.any(),
        v.description(
          "The hostname of the NameNode in the HDFS cluster. This value is the IP address or Domain Name Service (DNS) name of the NameNode. An agent that's installed on-premises uses this hostname to communicate with the NameNode in the network.",
        ),
      ),
    ]),
    Port: v.intersect([
      HdfsServerPortSchema,
      v.pipe(
        v.any(),
        v.description('The port that the NameNode uses to listen to client requests.'),
      ),
    ]),
  }),
  v.description(
    "The NameNode of the Hadoop Distributed File System (HDFS). The NameNode manages the file system's namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes.",
  ),
)

export type HdfsNameNode = v.InferOutput<typeof HdfsNameNodeSchema>

export const HdfsNameNodeListSchema = v.pipe(v.array(HdfsNameNodeSchema), v.minLength(1))

export type HdfsNameNodeList = v.InferOutput<typeof HdfsNameNodeListSchema>

export const HdfsBlockSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1048576),
  v.maxValue(1073741824),
)

export type HdfsBlockSize = v.InferOutput<typeof HdfsBlockSizeSchema>

export const HdfsReplicationFactorSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(512),
)

export type HdfsReplicationFactor = v.InferOutput<typeof HdfsReplicationFactorSchema>

export const KmsKeyProviderUriSchema = v.pipe(
  v.string(),
  v.regex(
    /^kms:\/\/http[s]?@(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9]))*:[0-9]{1,5}\/kms$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type KmsKeyProviderUri = v.InferOutput<typeof KmsKeyProviderUriSchema>

export const HdfsRpcProtectionSchema = v.picklist([
  'DISABLED',
  'AUTHENTICATION',
  'INTEGRITY',
  'PRIVACY',
])

export type HdfsRpcProtection = v.InferOutput<typeof HdfsRpcProtectionSchema>

export const HdfsDataTransferProtectionSchema = v.picklist([
  'DISABLED',
  'AUTHENTICATION',
  'INTEGRITY',
  'PRIVACY',
])

export type HdfsDataTransferProtection = v.InferOutput<typeof HdfsDataTransferProtectionSchema>

export const QopConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      RpcProtection: v.intersect([
        HdfsRpcProtectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The RPC protection setting configured on the HDFS cluster. This setting corresponds to your <code>hadoop.rpc.protection</code> setting in your <code>core-site.xml</code> file on your Hadoop cluster.',
          ),
        ),
      ]),
      DataTransferProtection: v.intersect([
        HdfsDataTransferProtectionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The data transfer protection setting configured on the HDFS cluster. This setting corresponds to your <code>dfs.data.transfer.protection</code> setting in the <code>hdfs-site.xml</code> file on your Hadoop cluster.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer privacy settings configured on the Hadoop Distributed File System (HDFS) cluster.',
  ),
)

export type QopConfiguration = v.InferOutput<typeof QopConfigurationSchema>

export const HdfsAuthenticationTypeSchema = v.picklist(['SIMPLE', 'KERBEROS'])

export type HdfsAuthenticationType = v.InferOutput<typeof HdfsAuthenticationTypeSchema>

export const HdfsUserSchema = v.pipe(
  v.string(),
  v.regex(/^[_.A-Za-z0-9][-_.A-Za-z0-9]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type HdfsUser = v.InferOutput<typeof HdfsUserSchema>

export const KerberosPrincipalSchema = v.pipe(
  v.string(),
  v.regex(/^.+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type KerberosPrincipal = v.InferOutput<typeof KerberosPrincipalSchema>

export const KerberosKeytabFileSchema = v.pipe(v.string(), v.maxCodePoints(65536))

export type KerberosKeytabFile = v.InferOutput<typeof KerberosKeytabFileSchema>

export const KerberosKrb5ConfFileSchema = v.pipe(v.string(), v.maxCodePoints(131072))

export type KerberosKrb5ConfFile = v.InferOutput<typeof KerberosKrb5ConfFileSchema>

export const AgentArnListSchema = v.pipe(v.array(AgentArnSchema), v.minLength(1), v.maxLength(4))

export type AgentArnList = v.InferOutput<typeof AgentArnListSchema>

export const CreateLocationHdfsRequestSchema = v.object({
  Subdirectory: v.optional(
    v.intersect([
      HdfsSubdirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          "A subdirectory in the HDFS cluster. This subdirectory is used to read data from or write data to the HDFS cluster. If the subdirectory isn't specified, it will default to <code>/</code>.",
        ),
      ),
    ]),
  ),
  NameNodes: v.intersect([
    HdfsNameNodeListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The NameNode that manages the HDFS namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes. You can use only one NameNode.',
      ),
    ),
  ]),
  BlockSize: v.optional(
    v.intersect([
      HdfsBlockSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The size of data blocks to write into the HDFS cluster. The block size must be a multiple of 512 bytes. The default block size is 128 mebibytes (MiB).',
        ),
      ),
    ]),
  ),
  ReplicationFactor: v.optional(
    v.intersect([
      HdfsReplicationFactorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of DataNodes to replicate the data to when writing to the HDFS cluster. By default, data is replicated to three DataNodes.',
        ),
      ),
    ]),
  ),
  KmsKeyProviderUri: v.optional(
    v.intersect([
      KmsKeyProviderUriSchema,
      v.pipe(v.any(), v.description("The URI of the HDFS cluster's Key Management Server (KMS). ")),
    ]),
  ),
  QopConfiguration: v.optional(
    v.intersect([
      QopConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer protection settings configured on the Hadoop Distributed File System (HDFS) cluster. If <code>QopConfiguration</code> isn't specified, <code>RpcProtection</code> and <code>DataTransferProtection</code> default to <code>PRIVACY</code>. If you set <code>RpcProtection</code> or <code>DataTransferProtection</code>, the other parameter assumes the same value. ",
        ),
      ),
    ]),
  ),
  AuthenticationType: v.intersect([
    HdfsAuthenticationTypeSchema,
    v.pipe(
      v.any(),
      v.description('The type of authentication used to determine the identity of the user. '),
    ),
  ]),
  SimpleUser: v.optional(
    v.intersect([
      HdfsUserSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The user name used to identify the client on the host operating system. </p> <note> <p>If <code>SIMPLE</code> is specified for <code>AuthenticationType</code>, this parameter is required. </p> </note>',
        ),
      ),
    ]),
  ),
  KerberosPrincipal: v.optional(
    v.intersect([
      KerberosPrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Kerberos principal with access to the files and folders on the HDFS cluster. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required.</p> </note>',
        ),
      ),
    ]),
  ),
  KerberosKeytab: v.optional(
    v.intersect([
      KerberosKeytabFileSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The Kerberos key table (keytab) that contains mappings between the defined Kerberos principal and the encrypted keys. You can load the keytab from a file by providing the file's address. If you're using the CLI, it performs base64 encoding for you. Otherwise, provide the base64-encoded text. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required. </p> </note>",
        ),
      ),
    ]),
  ),
  KerberosKrb5Conf: v.optional(
    v.intersect([
      KerberosKrb5ConfFileSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The <code>krb5.conf</code> file that contains the Kerberos configuration information. You can load the <code>krb5.conf</code> file by providing the file's address. If you're using the CLI, it performs the base64 encoding for you. Otherwise, provide the base64-encoded text. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required.</p> </note>",
        ),
      ),
    ]),
  ),
  AgentArns: v.intersect([
    AgentArnListSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Names (ARNs) of the agents that are used to connect to the HDFS cluster.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      InputTagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources. ',
        ),
      ),
    ]),
  ),
})

export type CreateLocationHdfsRequest = v.InferOutput<typeof CreateLocationHdfsRequestSchema>

export const CreateLocationNfsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the source NFS file system location that is created.',
          ),
        ),
      ]),
    }),
  ),
  v.description('CreateLocationNfsResponse'),
)

export type CreateLocationNfsResponse = v.InferOutput<typeof CreateLocationNfsResponseSchema>

export const NfsSubdirectorySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\p{Zs}]+$/u),
  v.maxCodePoints(4096),
)

export type NfsSubdirectory = v.InferOutput<typeof NfsSubdirectorySchema>

export const ServerHostnameSchema = v.pipe(
  v.string(),
  v.regex(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])$/),
  v.maxCodePoints(255),
)

export type ServerHostname = v.InferOutput<typeof ServerHostnameSchema>

export const OnPremConfigSchema = v.pipe(
  v.object({
    AgentArns: v.intersect([
      AgentArnListSchema,
      v.pipe(v.any(), v.description('ARNs of the agents to use for an NFS location.')),
    ]),
  }),
  v.description(
    'A list of Amazon Resource Names (ARNs) of agents to use for a Network File System (NFS) location.',
  ),
)

export type OnPremConfig = v.InferOutput<typeof OnPremConfigSchema>

export const CreateLocationNfsRequestSchema = v.pipe(
  v.object({
    Subdirectory: v.intersect([
      NfsSubdirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The subdirectory in the NFS file system that is used to read data from the NFS source location or write data to the NFS destination. The NFS path should be a path that\'s exported by the NFS server, or a subdirectory of that path. The path should be such that it can be mounted by other NFS clients in your network. </p> <p>To see all the paths exported by your NFS server, run "<code>showmount -e nfs-server-name</code>" from an NFS client that has access to your server. You can specify any directory that appears in the results, and any subdirectory of that directory. Ensure that the NFS export is accessible without Kerberos authentication. </p> <p>To transfer all the data in the folder you specified, DataSync needs to have permissions to read all the data. To ensure this, either configure the NFS export with <code>no_root_squash,</code> or ensure that the permissions for all of the files that you want DataSync allow read access for all users. Doing either enables the agent to read the files. For the agent to access directories, you must additionally enable all execute access.</p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <p>For information about NFS export configuration, see 18.7. The /etc/exports Configuration File in the Red Hat Enterprise Linux documentation.</p>',
        ),
      ),
    ]),
    ServerHostname: v.intersect([
      ServerHostnameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the NFS server. This value is the IP address or Domain Name Service (DNS) name of the NFS server. An agent that is installed on-premises uses this hostname to mount the NFS server in a network. </p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <note> <p>This name must either be DNS-compliant or must be an IP version 4 (IPv4) address.</p> </note>',
        ),
      ),
    ]),
    OnPremConfig: v.intersect([
      OnPremConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains a list of Amazon Resource Names (ARNs) of agents that are used to connect to an NFS server. </p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p>',
        ),
      ),
    ]),
    MountOptions: v.optional(
      v.intersect([
        NfsMountOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The NFS mount options that DataSync can use to mount your NFS share.'),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        InputTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources.',
          ),
        ),
      ]),
    ),
  }),
  v.description('CreateLocationNfsRequest'),
)

export type CreateLocationNfsRequest = v.InferOutput<typeof CreateLocationNfsRequestSchema>

export const CreateLocationObjectStorageResponseSchema = v.pipe(
  v.partial(
    v.object({
      LocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the ARN of the object storage system location that you create.'),
        ),
      ]),
    }),
  ),
  v.description('CreateLocationObjectStorageResponse'),
)

export type CreateLocationObjectStorageResponse = v.InferOutput<
  typeof CreateLocationObjectStorageResponseSchema
>

export const ObjectStorageServerPortSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(65536),
)

export type ObjectStorageServerPort = v.InferOutput<typeof ObjectStorageServerPortSchema>

export const ObjectStorageServerProtocolSchema = v.picklist(['HTTPS', 'HTTP'])

export type ObjectStorageServerProtocol = v.InferOutput<typeof ObjectStorageServerProtocolSchema>

export const S3SubdirectorySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\p{Zs}]*$/u),
  v.maxCodePoints(4096),
)

export type S3Subdirectory = v.InferOutput<typeof S3SubdirectorySchema>

export const ObjectStorageBucketNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type ObjectStorageBucketName = v.InferOutput<typeof ObjectStorageBucketNameSchema>

export const ObjectStorageAccessKeySchema = v.pipe(
  v.string(),
  v.regex(/^.+$/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type ObjectStorageAccessKey = v.InferOutput<typeof ObjectStorageAccessKeySchema>

export const ObjectStorageSecretKeySchema = v.pipe(
  v.string(),
  v.regex(/^.+$/),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type ObjectStorageSecretKey = v.InferOutput<typeof ObjectStorageSecretKeySchema>

export const ObjectStorageCertificateSchema = v.pipe(v.string(), v.maxCodePoints(32768))

export type ObjectStorageCertificate = v.InferOutput<typeof ObjectStorageCertificateSchema>

export const CreateLocationObjectStorageRequestSchema = v.pipe(
  v.object({
    ServerHostname: v.intersect([
      ServerHostnameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the domain name or IP address of the object storage server. A DataSync agent uses this hostname to mount the object storage server in a network.',
        ),
      ),
    ]),
    ServerPort: v.optional(
      v.intersect([
        ObjectStorageServerPortSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the port that your object storage server accepts inbound network traffic on (for example, port 443).',
          ),
        ),
      ]),
    ),
    ServerProtocol: v.optional(
      v.intersect([
        ObjectStorageServerProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the protocol that your object storage server uses to communicate.',
          ),
        ),
      ]),
    ),
    Subdirectory: v.optional(
      v.intersect([
        S3SubdirectorySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the object prefix for your object storage server. If this is a source location, DataSync only copies objects with this prefix. If this is a destination location, DataSync writes all objects with this prefix. ',
          ),
        ),
      ]),
    ),
    BucketName: v.intersect([
      ObjectStorageBucketNameSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the name of the object storage bucket involved in the transfer.'),
      ),
    ]),
    AccessKey: v.optional(
      v.intersect([
        ObjectStorageAccessKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the access key (for example, a user name) if credentials are required to authenticate with the object storage server.',
          ),
        ),
      ]),
    ),
    SecretKey: v.optional(
      v.intersect([
        ObjectStorageSecretKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the secret key (for example, a password) if credentials are required to authenticate with the object storage server.',
          ),
        ),
      ]),
    ),
    AgentArns: v.intersect([
      AgentArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the Amazon Resource Names (ARNs) of the DataSync agents that can securely connect with your location.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        InputTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the key-value pair that represents a tag that you want to add to the resource. Tags can help you manage, filter, and search for your resources. We recommend creating a name tag for your location.',
          ),
        ),
      ]),
    ),
    ServerCertificate: v.optional(
      v.intersect([
        ObjectStorageCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies a certificate to authenticate with an object storage system that uses a private or self-signed certificate authority (CA). You must specify a Base64-encoded <code>.pem</code> file (for example, <code>file:///home/user/.ssh/storage_sys_certificate.pem</code>). The certificate can be up to 32768 bytes (before Base64 encoding).</p> <p>To use this parameter, configure <code>ServerProtocol</code> to <code>HTTPS</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('CreateLocationObjectStorageRequest'),
)

export type CreateLocationObjectStorageRequest = v.InferOutput<
  typeof CreateLocationObjectStorageRequestSchema
>

export const CreateLocationS3ResponseSchema = v.pipe(
  v.partial(
    v.object({
      LocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the source Amazon S3 bucket location that is created.',
          ),
        ),
      ]),
    }),
  ),
  v.description('CreateLocationS3Response'),
)

export type CreateLocationS3Response = v.InferOutput<typeof CreateLocationS3ResponseSchema>

export const S3BucketArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):(s3|s3-outposts):[a-z\-0-9]*:[0-9]*:.*$/),
  v.maxCodePoints(156),
)

export type S3BucketArn = v.InferOutput<typeof S3BucketArnSchema>

export const S3StorageClassSchema = v.picklist([
  'STANDARD',
  'STANDARD_IA',
  'ONEZONE_IA',
  'INTELLIGENT_TIERING',
  'GLACIER',
  'DEEP_ARCHIVE',
  'OUTPOSTS',
  'GLACIER_INSTANT_RETRIEVAL',
])

export type S3StorageClass = v.InferOutput<typeof S3StorageClassSchema>

export const S3ConfigSchema = v.pipe(
  v.object({
    BucketAccessRoleArn: v.intersect([
      IamRoleArnSchema,
      v.pipe(v.any(), v.description('The ARN of the IAM role for accessing the S3 bucket. ')),
    ]),
  }),
  v.description(
    '<p>The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role used to access an Amazon S3 bucket.</p> <p>For detailed information about using such a role, see Creating a Location for Amazon S3 in the <i>DataSync User Guide</i>.</p>',
  ),
)

export type S3Config = v.InferOutput<typeof S3ConfigSchema>

export const CreateLocationS3RequestSchema = v.pipe(
  v.object({
    Subdirectory: v.optional(
      v.intersect([
        S3SubdirectorySchema,
        v.pipe(
          v.any(),
          v.description(
            'A subdirectory in the Amazon S3 bucket. This subdirectory in Amazon S3 is used to read data from the S3 source location or write data to the S3 destination.',
          ),
        ),
      ]),
    ),
    S3BucketArn: v.intersect([
      S3BucketArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Amazon S3 bucket. If the bucket is on an Amazon Web Services Outpost, this must be an access point ARN.',
        ),
      ),
    ]),
    S3StorageClass: v.optional(
      v.intersect([
        S3StorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon S3 storage class that you want to store your files in when this location is used as a task destination. For buckets in Amazon Web Services Regions, the storage class defaults to Standard. For buckets on Outposts, the storage class defaults to Amazon Web Services S3 Outposts.</p> <p>For more information about S3 storage classes, see <a href="http://aws.amazon.com/s3/storage-classes/">Amazon S3 Storage Classes</a>. Some storage classes have behaviors that can affect your S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with S3 storage classes in DataSync</a>.</p>',
          ),
        ),
      ]),
    ),
    S3Config: S3ConfigSchema,
    AgentArns: v.optional(
      v.intersect([
        AgentArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you\'re using DataSync on an Amazon Web Services Outpost, specify the Amazon Resource Names (ARNs) of the DataSync agents deployed on your Outpost. For more information about launching a DataSync agent on an Amazon Web Services Outpost, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/deploy-agents.html#outposts-agent">Deploy your DataSync agent on Outposts</a>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        InputTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources.',
          ),
        ),
      ]),
    ),
  }),
  v.description('CreateLocationS3Request'),
)

export type CreateLocationS3Request = v.InferOutput<typeof CreateLocationS3RequestSchema>

export const CreateLocationSmbResponseSchema = v.pipe(
  v.partial(
    v.object({
      LocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(v.any(), v.description('The ARN of the SMB location that you created.')),
      ]),
    }),
  ),
  v.description('CreateLocationSmbResponse'),
)

export type CreateLocationSmbResponse = v.InferOutput<typeof CreateLocationSmbResponseSchema>

export const SmbSubdirectorySchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u),
  v.maxCodePoints(4096),
)

export type SmbSubdirectory = v.InferOutput<typeof SmbSubdirectorySchema>

export const CreateLocationSmbRequestSchema = v.pipe(
  v.object({
    Subdirectory: v.intersect([
      SmbSubdirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the name of the share exported by your SMB file server where DataSync will read or write data. You can include a subdirectory in the share path (for example, <code>/path/to/subdirectory</code>). Make sure that other SMB clients in your network can also mount this path.</p> <p>To copy all data in the specified subdirectory, DataSync must be able to mount the SMB share and access all of its data. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
        ),
      ),
    ]),
    ServerHostname: v.intersect([
      ServerHostnameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the Domain Name Service (DNS) name or IP address of the SMB file server that your DataSync agent will mount.</p> <note> <p>You can't specify an IP version 6 (IPv6) address.</p> </note>",
        ),
      ),
    ]),
    User: v.intersect([
      SmbUserSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the user name that can mount your SMB file server and has permission to access the files and folders involved in your transfer.</p> <p>For information about choosing a user with the right level of access for your transfer, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
        ),
      ),
    ]),
    Domain: v.optional(
      v.intersect([
        SmbDomainSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the Windows domain name that your SMB file server belongs to. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
          ),
        ),
      ]),
    ),
    Password: v.intersect([
      SmbPasswordSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the password of the user who can mount your SMB file server and has permission to access the files and folders involved in your transfer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
        ),
      ),
    ]),
    AgentArns: v.intersect([
      AgentArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the DataSync agent (or agents) which you want to connect to your SMB file server. You specify an agent by using its Amazon Resource Name (ARN).',
        ),
      ),
    ]),
    MountOptions: v.optional(
      v.intersect([
        SmbMountOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the version of the SMB protocol that DataSync uses to access your SMB file server.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        InputTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
          ),
        ),
      ]),
    ),
  }),
  v.description('CreateLocationSmbRequest'),
)

export type CreateLocationSmbRequest = v.InferOutput<typeof CreateLocationSmbRequestSchema>

export const TaskArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]*:[0-9]{12}:task\/task-[0-9a-f]{17}$/,
  ),
  v.maxCodePoints(128),
)

export type TaskArn = v.InferOutput<typeof TaskArnSchema>

export const CreateTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      TaskArn: v.intersect([
        TaskArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the task.')),
      ]),
    }),
  ),
  v.description('CreateTaskResponse'),
)

export type CreateTaskResponse = v.InferOutput<typeof CreateTaskResponseSchema>

export const LogGroupArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):logs:[a-z\-0-9]*:[0-9]{12}:log-group:([^:\*]*)(:\*)?$/,
  ),
  v.maxCodePoints(562),
)

export type LogGroupArn = v.InferOutput<typeof LogGroupArnSchema>

export const VerifyModeSchema = v.picklist([
  'POINT_IN_TIME_CONSISTENT',
  'ONLY_FILES_TRANSFERRED',
  'NONE',
])

export type VerifyMode = v.InferOutput<typeof VerifyModeSchema>

export const OverwriteModeSchema = v.picklist(['ALWAYS', 'NEVER'])

export type OverwriteMode = v.InferOutput<typeof OverwriteModeSchema>

export const AtimeSchema = v.picklist(['NONE', 'BEST_EFFORT'])

export type Atime = v.InferOutput<typeof AtimeSchema>

export const MtimeSchema = v.picklist(['NONE', 'PRESERVE'])

export type Mtime = v.InferOutput<typeof MtimeSchema>

export const UidSchema = v.picklist(['NONE', 'INT_VALUE', 'NAME', 'BOTH'])

export type Uid = v.InferOutput<typeof UidSchema>

export const GidSchema = v.picklist(['NONE', 'INT_VALUE', 'NAME', 'BOTH'])

export type Gid = v.InferOutput<typeof GidSchema>

export const PreserveDeletedFilesSchema = v.picklist(['PRESERVE', 'REMOVE'])

export type PreserveDeletedFiles = v.InferOutput<typeof PreserveDeletedFilesSchema>

export const PreserveDevicesSchema = v.picklist(['NONE', 'PRESERVE'])

export type PreserveDevices = v.InferOutput<typeof PreserveDevicesSchema>

export const PosixPermissionsSchema = v.picklist(['NONE', 'PRESERVE'])

export type PosixPermissions = v.InferOutput<typeof PosixPermissionsSchema>

export const BytesPerSecondSchema = v.pipe(v.number(), v.integer(), v.minValue(-1))

export type BytesPerSecond = v.InferOutput<typeof BytesPerSecondSchema>

export const TaskQueueingSchema = v.picklist(['ENABLED', 'DISABLED'])

export type TaskQueueing = v.InferOutput<typeof TaskQueueingSchema>

export const LogLevelSchema = v.picklist(['OFF', 'BASIC', 'TRANSFER'])

export type LogLevel = v.InferOutput<typeof LogLevelSchema>

export const TransferModeSchema = v.picklist(['CHANGED', 'ALL'])

export type TransferMode = v.InferOutput<typeof TransferModeSchema>

export const SmbSecurityDescriptorCopyFlagsSchema = v.picklist([
  'NONE',
  'OWNER_DACL',
  'OWNER_DACL_SACL',
])

export type SmbSecurityDescriptorCopyFlags = v.InferOutput<
  typeof SmbSecurityDescriptorCopyFlagsSchema
>

export const ObjectTagsSchema = v.picklist(['PRESERVE', 'NONE'])

export type ObjectTags = v.InferOutput<typeof ObjectTagsSchema>

export const OptionsSchema = v.pipe(
  v.partial(
    v.object({
      VerifyMode: v.intersect([
        VerifyModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies how and when DataSync checks the integrity of your data during a transfer. </p> <p>Default value: <code>POINT_IN_TIME_CONSISTENT</code> </p> <p> <code>ONLY_FILES_TRANSFERRED</code> (recommended): DataSync calculates the checksum of transferred files and metadata at the source location. At the end of the transfer, DataSync then compares this checksum to the checksum calculated on those files at the destination.</p> <p>We recommend this option when transferring to S3 Glacier Flexible Retrieval or S3 Glacier Deep Archive storage classes. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Storage class considerations with Amazon S3 locations</a>.</p> <p> <code>POINT_IN_TIME_CONSISTENT</code>: At the end of the transfer, DataSync scans the entire source and destination to verify that both locations are fully synchronized.</p> <p>You can\'t use this option when transferring to S3 Glacier Flexible Retrieval or S3 Glacier Deep Archive storage classes. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Storage class considerations with Amazon S3 locations</a>.</p> <p> <code>NONE</code>: DataSync doesn\'t run additional verification at the end of the transfer. All data transmissions are still integrity-checked with checksum verification during the transfer.</p>',
          ),
        ),
      ]),
      OverwriteMode: v.intersect([
        OverwriteModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether data at the destination location should be overwritten or preserved. If set to <code>NEVER</code>, a destination file for example will not be replaced by a source file (even if the destination file differs from the source file). If you modify files in the destination and you sync the files, you can use this value to protect against overwriting those changes. </p> <p>Some storage classes have specific behaviors that can affect your Amazon S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with Amazon S3 storage classes in DataSync</a>.</p>',
          ),
        ),
      ]),
      Atime: v.intersect([
        AtimeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether to preserve metadata indicating the last time a file was read or written to. If you set <code>Atime</code> to <code>BEST_EFFORT</code>, DataSync attempts to preserve the original <code>Atime</code> attribute on all source files (that is, the version before the <code>PREPARING</code> phase of the task execution).</p> <note> <p>The behavior of <code>Atime</code> isn't fully standard across platforms, so DataSync can only do this on a best-effort basis.</p> </note> <p>Default value: <code>BEST_EFFORT</code> </p> <p> <code>BEST_EFFORT</code>: Attempt to preserve the per-file <code>Atime</code> value (recommended).</p> <p> <code>NONE</code>: Ignore <code>Atime</code>.</p> <note> <p>If <code>Atime</code> is set to <code>BEST_EFFORT</code>, <code>Mtime</code> must be set to <code>PRESERVE</code>. </p> <p>If <code>Atime</code> is set to <code>NONE</code>, <code>Mtime</code> must also be <code>NONE</code>. </p> </note>",
          ),
        ),
      ]),
      Mtime: v.intersect([
        MtimeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether to preserve metadata indicating the last time that a file was written to before the <code>PREPARING</code> phase of your task execution. This option is required when you need to run the a task more than once.</p> <p>Default Value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Preserve original <code>Mtime</code> (recommended)</p> <p> <code>NONE</code>: Ignore <code>Mtime</code>. </p> <note> <p>If <code>Mtime</code> is set to <code>PRESERVE</code>, <code>Atime</code> must be set to <code>BEST_EFFORT</code>.</p> <p>If <code>Mtime</code> is set to <code>NONE</code>, <code>Atime</code> must also be set to <code>NONE</code>. </p> </note>',
          ),
        ),
      ]),
      Uid: v.intersect([
        UidSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the POSIX user ID (UID) of the file\'s owner.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>INT_VALUE</code>. This preserves the integer value of the ID.</p> <p> <code>INT_VALUE</code>: Preserve the integer value of UID and group ID (GID) (recommended).</p> <p> <code>NONE</code>: Ignore UID and GID. </p>',
          ),
        ),
      ]),
      Gid: v.intersect([
        GidSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the POSIX group ID (GID) of the file\'s owners.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>INT_VALUE</code>. This preserves the integer value of the ID.</p> <p> <code>INT_VALUE</code>: Preserve the integer value of user ID (UID) and GID (recommended).</p> <p> <code>NONE</code>: Ignore UID and GID.</p>',
          ),
        ),
      ]),
      PreserveDeletedFiles: v.intersect([
        PreserveDeletedFilesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether files in the destination location that don't exist in the source should be preserved. This option can affect your Amazon S3 storage cost. If your task deletes objects, you might incur minimum storage duration charges for certain storage classes. For detailed information, see <a href=\"https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes\">Considerations when working with Amazon S3 storage classes in DataSync</a>.</p> <p>Default value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Ignore such destination files (recommended). </p> <p> <code>REMOVE</code>: Delete destination files that aren’t present in the source.</p> <note> <p>If you set this parameter to <code>REMOVE</code>, you can't set <code>TransferMode</code> to <code>ALL</code>. When you transfer all data, DataSync doesn't scan your destination location and doesn't know what to delete.</p> </note>",
          ),
        ),
      ]),
      PreserveDevices: v.intersect([
        PreserveDevicesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies whether DataSync should preserve the metadata of block and character devices in the source location and recreate the files with that device name and metadata on the destination. DataSync copies only the name and metadata of such devices.</p> <note> <p>DataSync can't copy the actual contents of these devices because they're nonterminal and don't return an end-of-file (EOF) marker.</p> </note> <p>Default value: <code>NONE</code> </p> <p> <code>NONE</code>: Ignore special devices (recommended). </p> <p> <code>PRESERVE</code>: Preserve character and block device metadata. This option currently isn't supported for Amazon EFS. </p>",
          ),
        ),
      ]),
      PosixPermissions: v.intersect([
        PosixPermissionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies which users or groups can access a file for a specific purpose such as reading, writing, or execution of the file.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Preserve POSIX-style permissions (recommended).</p> <p> <code>NONE</code>: Ignore permissions. </p> <note> <p>DataSync can preserve extant permissions of a source location.</p> </note>',
          ),
        ),
      ]),
      BytesPerSecond: v.intersect([
        BytesPerSecondSchema,
        v.pipe(
          v.any(),
          v.description(
            'Limits the bandwidth used by a DataSync task. For example, if you want DataSync to use a maximum of 1 MB, set this value to <code>1048576</code> (<code>=1024*1024</code>).',
          ),
        ),
      ]),
      TaskQueueing: v.intersect([
        TaskQueueingSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether tasks should be queued before executing the tasks. The default is <code>ENABLED</code>, which means the tasks will be queued.</p> <p>If you use the same agent to run multiple tasks, you can enable the tasks to run in series. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/run-task.html#queue-task-execution">Queueing task executions</a>.</p>',
          ),
        ),
      ]),
      LogLevel: v.intersect([
        LogLevelSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the type of logs that DataSync publishes to a Amazon CloudWatch Logs log group. To specify the log group, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_CreateTask.html#DataSync-CreateTask-request-CloudWatchLogGroupArn">CloudWatchLogGroupArn</a>.</p> <p>If you set <code>LogLevel</code> to <code>OFF</code>, no logs are published. <code>BASIC</code> publishes logs on errors for individual files transferred. <code>TRANSFER</code> publishes logs for every file or object that is transferred and integrity checked.</p>',
          ),
        ),
      ]),
      TransferMode: v.intersect([
        TransferModeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Determines whether DataSync transfers only the data and metadata that differ between the source and the destination location or transfers all the content from the source (without comparing what's in the destination).</p> <p> <code>CHANGED</code>: DataSync copies only data or metadata that is new or different content from the source location to the destination location.</p> <p> <code>ALL</code>: DataSync copies all source location content to the destination (without comparing what's in the destination).</p>",
          ),
        ),
      ]),
      SecurityDescriptorCopyFlags: v.intersect([
        SmbSecurityDescriptorCopyFlagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies which components of the SMB security descriptor are copied from source to destination objects. </p> <p>This value is only used for transfers between SMB and Amazon FSx for Windows File Server locations or between two FSx for Windows File Server locations. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html">how DataSync handles metadata</a>.</p> <p>Default value: <code>OWNER_DACL</code> </p> <p> <code>OWNER_DACL</code>: For each copied object, DataSync copies the following metadata:</p> <ul> <li> <p>The object owner.</p> </li> <li> <p>NTFS discretionary access control lists (DACLs), which determine whether to grant access to an object.</p> <p>DataSync won\'t copy NTFS system access control lists (SACLs) with this option.</p> </li> </ul> <p> <code>OWNER_DACL_SACL</code>: For each copied object, DataSync copies the following metadata:</p> <ul> <li> <p>The object owner.</p> </li> <li> <p>NTFS discretionary access control lists (DACLs), which determine whether to grant access to an object.</p> </li> <li> <p>SACLs, which are used by administrators to log attempts to access a secured object.</p> <p>Copying SACLs requires granting additional permissions to the Windows user that DataSync uses to access your SMB location. For information about choosing a user that ensures sufficient permissions to files, folders, and metadata, see <a href="create-smb-location.html#SMBuser">user</a>.</p> </li> </ul> <p> <code>NONE</code>: None of the SMB security descriptor components are copied. Destination objects are owned by the user that was provided for accessing the destination location. DACLs and SACLs are set based on the destination server’s configuration. </p>',
          ),
        ),
      ]),
      ObjectTags: v.intersect([
        ObjectTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies whether object tags are preserved when transferring between object storage systems. If you want your DataSync task to ignore object tags, specify the <code>NONE</code> value.</p> <p>Default Value: <code>PRESERVE</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>Configures your DataSync task settings. These options include how DataSync handles files, objects, and their associated metadata. You also can specify how DataSync verifies data integrity, set bandwidth limits for your task, among other options.</p> <p>Each task setting has a default value. Unless you need to, you don't have to configure any of these <code>Options</code> before starting your task.</p>",
  ),
)

export type Options = v.InferOutput<typeof OptionsSchema>

export const FilterTypeSchema = v.literal('SIMPLE_PATTERN')

export type FilterType = v.InferOutput<typeof FilterTypeSchema>

export const FilterValueSchema = v.pipe(v.string(), v.regex(/^[^\x00]+$/), v.maxCodePoints(102400))

export type FilterValue = v.InferOutput<typeof FilterValueSchema>

export const FilterRuleSchema = v.pipe(
  v.partial(
    v.object({
      FilterType: v.intersect([
        FilterTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of filter rule to apply. DataSync only supports the SIMPLE_PATTERN rule type.',
          ),
        ),
      ]),
      Value: v.intersect([
        FilterValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A single filter string that consists of the patterns to include or exclude. The patterns are delimited by "|" (that is, a pipe), for example: <code>/folder1|/folder2</code> </p> <p> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies which files, folders, and objects to include or exclude when transferring files from source to destination.',
  ),
)

export type FilterRule = v.InferOutput<typeof FilterRuleSchema>

export const FilterListSchema = v.pipe(v.array(FilterRuleSchema), v.minLength(0), v.maxLength(1))

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const ScheduleExpressionCronSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\ \_\*\?\,\|\^\-\/\#\s\(\)\+]*$/),
  v.maxCodePoints(256),
)

export type ScheduleExpressionCron = v.InferOutput<typeof ScheduleExpressionCronSchema>

export const TaskScheduleSchema = v.pipe(
  v.object({
    ScheduleExpression: v.intersect([
      ScheduleExpressionCronSchema,
      v.pipe(
        v.any(),
        v.description(
          'A cron expression that specifies when DataSync initiates a scheduled transfer from a source to a destination location. ',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the schedule you want your task to use for repeated executions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a>.',
  ),
)

export type TaskSchedule = v.InferOutput<typeof TaskScheduleSchema>

export const CreateTaskRequestSchema = v.pipe(
  v.object({
    SourceLocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the source location for the task.'),
      ),
    ]),
    DestinationLocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of an Amazon Web Services storage resource's location. ",
        ),
      ),
    ]),
    CloudWatchLogGroupArn: v.optional(
      v.intersect([
        LogGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that is used to monitor and log events in the task. ',
          ),
        ),
      ]),
    ),
    Name: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a task. This value is a text reference that is used to identify the task in the console. ',
          ),
        ),
      ]),
    ),
    Options: v.optional(
      v.intersect([
        OptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the configuration options for a task. Some options include preserving file or object metadata and verifying data integrity.</p> <p>You can also override these options before starting an individual run of a task (also known as a <i>task execution</i>). For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_StartTaskExecution.html">StartTaskExecution</a>.</p>',
          ),
        ),
      ]),
    ),
    Excludes: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          ),
        ),
      ]),
    ),
    Schedule: v.optional(
      v.intersect([
        TaskScheduleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a schedule used to periodically transfer files from a source to a destination location. The schedule should be specified in UTC time. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html">Scheduling your task</a>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        InputTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the tags that you want to apply to the Amazon Resource Name (ARN) representing the task.</p> <p> <i>Tags</i> are key-value pairs that help you manage, filter, and search for your DataSync resources.</p>',
          ),
        ),
      ]),
    ),
    Includes: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('CreateTaskRequest'),
)

export type CreateTaskRequest = v.InferOutput<typeof CreateTaskRequestSchema>

export const DeleteAgentResponseSchema = v.partial(v.object({}))

export type DeleteAgentResponse = v.InferOutput<typeof DeleteAgentResponseSchema>

export const DeleteAgentRequestSchema = v.pipe(
  v.object({
    AgentArn: v.intersect([
      AgentArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the agent to delete. Use the <code>ListAgents</code> operation to return a list of agents for your account and Amazon Web Services Region.',
        ),
      ),
    ]),
  }),
  v.description('DeleteAgentRequest'),
)

export type DeleteAgentRequest = v.InferOutput<typeof DeleteAgentRequestSchema>

export const DeleteLocationResponseSchema = v.partial(v.object({}))

export type DeleteLocationResponse = v.InferOutput<typeof DeleteLocationResponseSchema>

export const DeleteLocationRequestSchema = v.pipe(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the location to delete.')),
    ]),
  }),
  v.description('DeleteLocation'),
)

export type DeleteLocationRequest = v.InferOutput<typeof DeleteLocationRequestSchema>

export const DeleteTaskResponseSchema = v.partial(v.object({}))

export type DeleteTaskResponse = v.InferOutput<typeof DeleteTaskResponseSchema>

export const DeleteTaskRequestSchema = v.pipe(
  v.object({
    TaskArn: v.intersect([
      TaskArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the Amazon Resource Name (ARN) of the task that you want to delete.',
        ),
      ),
    ]),
  }),
  v.description('DeleteTask'),
)

export type DeleteTaskRequest = v.InferOutput<typeof DeleteTaskRequestSchema>

export const AgentStatusSchema = v.picklist(['ONLINE', 'OFFLINE'])

export type AgentStatus = v.InferOutput<typeof AgentStatusSchema>

export const TimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const EndpointTypeSchema = v.picklist(['PUBLIC', 'PRIVATE_LINK', 'FIPS'])

export type EndpointType = v.InferOutput<typeof EndpointTypeSchema>

export const EndpointSchema = v.pipe(
  v.string(),
  v.regex(/\A(25[0-5]|2[0-4]\d|[0-1]?\d?\d)(\.(25[0-5]|2[0-4]\d|[0-1]?\d?\d)){3}\z/),
  v.minCodePoints(7),
  v.maxCodePoints(15),
)

export type Endpoint = v.InferOutput<typeof EndpointSchema>

export const PrivateLinkConfigSchema = v.pipe(
  v.partial(
    v.object({
      VpcEndpointId: v.intersect([
        VpcEndpointIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the VPC endpoint that is configured for an agent. An agent that is configured with a VPC endpoint will not be accessible over the public internet.',
          ),
        ),
      ]),
      PrivateLinkEndpoint: v.intersect([
        EndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            'The private endpoint that is configured for an agent that has access to IP addresses in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/endpoint-service.html">PrivateLink</a>. An agent that is configured with this endpoint will not be accessible over the public internet.',
          ),
        ),
      ]),
      SubnetArns: v.intersect([
        PLSubnetArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARNs) of the subnets that are configured for an agent activated in a VPC or an agent that has access to a VPC endpoint.',
          ),
        ),
      ]),
      SecurityGroupArns: v.intersect([
        PLSecurityGroupArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARNs) of the security groups that are configured for the EC2 resource that hosts an agent activated in a VPC or an agent that has access to a VPC endpoint.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The VPC endpoint, subnet, and security group that an agent uses to access IP addresses in a VPC (Virtual Private Cloud).',
  ),
)

export type PrivateLinkConfig = v.InferOutput<typeof PrivateLinkConfigSchema>

export const DescribeAgentResponseSchema = v.pipe(
  v.partial(
    v.object({
      AgentArn: v.intersect([
        AgentArnSchema,
        v.pipe(v.any(), v.description('The ARN of the agent.')),
      ]),
      Name: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The name of the agent.'))]),
      Status: v.intersect([
        AgentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            "The status of the agent. If the status is ONLINE, then the agent is configured properly and is available to use. The Running status is the normal running status for an agent. If the status is OFFLINE, the agent's VM is turned off or the agent is in an unhealthy state. When the issue that caused the unhealthy state is resolved, the agent returns to ONLINE status.",
          ),
        ),
      ]),
      LastConnectionTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The time that the agent last connected to DataSync.')),
      ]),
      CreationTime: v.intersect([
        TimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time that the agent was activated (that is, created in your account).',
          ),
        ),
      ]),
      EndpointType: v.intersect([
        EndpointTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of endpoint that your agent is connected to. If the endpoint is a VPC endpoint, the agent is not accessible over the public internet. ',
          ),
        ),
      ]),
      PrivateLinkConfig: v.intersect([
        PrivateLinkConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The subnet and the security group that DataSync used to access a VPC endpoint.',
          ),
        ),
      ]),
    }),
  ),
  v.description('DescribeAgentResponse'),
)

export type DescribeAgentResponse = v.InferOutput<typeof DescribeAgentResponseSchema>

export const DescribeAgentRequestSchema = v.pipe(
  v.object({
    AgentArn: v.intersect([
      AgentArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the Amazon Resource Name (ARN) of the DataSync agent to describe.',
        ),
      ),
    ]),
  }),
  v.description('DescribeAgent'),
)

export type DescribeAgentRequest = v.InferOutput<typeof DescribeAgentRequestSchema>

export const LocationUriSchema = v.pipe(
  v.string(),
  v.regex(/^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\/\/[a-zA-Z0-9.:\/\-]+$/),
  v.maxCodePoints(4360),
)

export type LocationUri = v.InferOutput<typeof LocationUriSchema>

export const DescribeLocationEfsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(v.any(), v.description('The ARN of the Amazon EFS file system location.')),
      ]),
      LocationUri: v.intersect([
        LocationUriSchema,
        v.pipe(v.any(), v.description('The URL of the Amazon EFS file system location.')),
      ]),
      Ec2Config: Ec2ConfigSchema,
      CreationTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The time that the location was created.')),
      ]),
      AccessPointArn: v.intersect([
        EfsAccessPointArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the access point that DataSync uses to access the Amazon EFS file system.',
          ),
        ),
      ]),
      FileSystemAccessRoleArn: v.intersect([
        IamRoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Identity and Access Management (IAM) role that DataSync assumes when mounting the Amazon EFS file system.',
          ),
        ),
      ]),
      InTransitEncryption: v.intersect([
        EfsInTransitEncryptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Describes whether DataSync uses Transport Layer Security (TLS) encryption when copying data to or from the Amazon EFS file system.',
          ),
        ),
      ]),
    }),
  ),
  v.description('DescribeLocationEfsResponse'),
)

export type DescribeLocationEfsResponse = v.InferOutput<typeof DescribeLocationEfsResponseSchema>

export const DescribeLocationEfsRequestSchema = v.pipe(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon EFS file system location that you want information about.',
        ),
      ),
    ]),
  }),
  v.description('DescribeLocationEfsRequest'),
)

export type DescribeLocationEfsRequest = v.InferOutput<typeof DescribeLocationEfsRequestSchema>

export const DescribeLocationFsxLustreResponseSchema = v.partial(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the FSx for Lustre location that was described.',
        ),
      ),
    ]),
    LocationUri: v.intersect([
      LocationUriSchema,
      v.pipe(v.any(), v.description('The URI of the FSx for Lustre location that was described.')),
    ]),
    SecurityGroupArns: v.intersect([
      Ec2SecurityGroupArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Names (ARNs) of the security groups that are configured for the FSx for Lustre file system.',
        ),
      ),
    ]),
    CreationTime: v.intersect([
      TimeSchema,
      v.pipe(v.any(), v.description('The time that the FSx for Lustre location was created.')),
    ]),
  }),
)

export type DescribeLocationFsxLustreResponse = v.InferOutput<
  typeof DescribeLocationFsxLustreResponseSchema
>

export const DescribeLocationFsxLustreRequestSchema = v.object({
  LocationArn: v.intersect([
    LocationArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the FSx for Lustre location to describe. '),
    ),
  ]),
})

export type DescribeLocationFsxLustreRequest = v.InferOutput<
  typeof DescribeLocationFsxLustreRequestSchema
>

export const DescribeLocationFsxOntapResponseSchema = v.partial(
  v.object({
    CreationTime: v.intersect([
      TimeSchema,
      v.pipe(v.any(), v.description('The time that the location was created.')),
    ]),
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(v.any(), v.description('The ARN of the FSx for ONTAP file system location.')),
    ]),
    LocationUri: v.intersect([
      LocationUriSchema,
      v.pipe(
        v.any(),
        v.description(
          'The uniform resource identifier (URI) of the FSx for ONTAP file system location.',
        ),
      ),
    ]),
    Protocol: FsxProtocolSchema,
    SecurityGroupArns: v.intersect([
      Ec2SecurityGroupArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The security groups that DataSync uses to access your FSx for ONTAP file system.',
        ),
      ),
    ]),
    StorageVirtualMachineArn: v.intersect([
      StorageVirtualMachineArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ARN of the storage virtual machine (SVM) on your FSx for ONTAP file system where you're copying data to or from.",
        ),
      ),
    ]),
    FsxFilesystemArn: v.intersect([
      FsxFilesystemArnSchema,
      v.pipe(v.any(), v.description('The ARN of the FSx for ONTAP file system.')),
    ]),
  }),
)

export type DescribeLocationFsxOntapResponse = v.InferOutput<
  typeof DescribeLocationFsxOntapResponseSchema
>

export const DescribeLocationFsxOntapRequestSchema = v.object({
  LocationArn: v.intersect([
    LocationArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'Specifies the Amazon Resource Name (ARN) of the FSx for ONTAP file system location that you want information about.',
      ),
    ),
  ]),
})

export type DescribeLocationFsxOntapRequest = v.InferOutput<
  typeof DescribeLocationFsxOntapRequestSchema
>

export const DescribeLocationFsxOpenZfsResponseSchema = v.partial(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(v.any(), v.description('The ARN of the FSx for OpenZFS location that was described.')),
    ]),
    LocationUri: v.intersect([
      LocationUriSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The uniform resource identifier (URI) of the FSx for OpenZFS location that was described.</p> <p>Example: <code>fsxz://us-west-2.fs-1234567890abcdef02/fsx/folderA/folder</code> </p>',
        ),
      ),
    ]),
    SecurityGroupArns: v.intersect([
      Ec2SecurityGroupArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARNs of the security groups that are configured for the FSx for OpenZFS file system.',
        ),
      ),
    ]),
    Protocol: v.intersect([
      FsxProtocolSchema,
      v.pipe(
        v.any(),
        v.description('The type of protocol that DataSync uses to access your file system.'),
      ),
    ]),
    CreationTime: v.intersect([
      TimeSchema,
      v.pipe(v.any(), v.description('The time that the FSx for OpenZFS location was created.')),
    ]),
  }),
)

export type DescribeLocationFsxOpenZfsResponse = v.InferOutput<
  typeof DescribeLocationFsxOpenZfsResponseSchema
>

export const DescribeLocationFsxOpenZfsRequestSchema = v.object({
  LocationArn: v.intersect([
    LocationArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the FSx for OpenZFS location to describe.'),
    ),
  ]),
})

export type DescribeLocationFsxOpenZfsRequest = v.InferOutput<
  typeof DescribeLocationFsxOpenZfsRequestSchema
>

export const DescribeLocationFsxWindowsResponseSchema = v.partial(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the FSx for Windows File Server location that was described.',
        ),
      ),
    ]),
    LocationUri: v.intersect([
      LocationUriSchema,
      v.pipe(
        v.any(),
        v.description('The URL of the FSx for Windows File Server location that was described.'),
      ),
    ]),
    SecurityGroupArns: v.intersect([
      Ec2SecurityGroupArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Names (ARNs) of the security groups that are configured for the FSx for Windows File Server file system.',
        ),
      ),
    ]),
    CreationTime: v.intersect([
      TimeSchema,
      v.pipe(
        v.any(),
        v.description('The time that the FSx for Windows File Server location was created.'),
      ),
    ]),
    User: v.intersect([
      SmbUserSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user who has the permissions to access files and folders in the FSx for Windows File Server file system.',
        ),
      ),
    ]),
    Domain: v.intersect([
      SmbDomainSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the Windows domain that the FSx for Windows File Server belongs to.',
        ),
      ),
    ]),
  }),
)

export type DescribeLocationFsxWindowsResponse = v.InferOutput<
  typeof DescribeLocationFsxWindowsResponseSchema
>

export const DescribeLocationFsxWindowsRequestSchema = v.object({
  LocationArn: v.intersect([
    LocationArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the FSx for Windows File Server location to describe.',
      ),
    ),
  ]),
})

export type DescribeLocationFsxWindowsRequest = v.InferOutput<
  typeof DescribeLocationFsxWindowsRequestSchema
>

export const DescribeLocationHdfsResponseSchema = v.partial(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(v.any(), v.description('The ARN of the HDFS cluster location.')),
    ]),
    LocationUri: v.intersect([
      LocationUriSchema,
      v.pipe(v.any(), v.description('The URI of the HDFS cluster location.')),
    ]),
    NameNodes: v.intersect([
      HdfsNameNodeListSchema,
      v.pipe(v.any(), v.description('The NameNode that manage the HDFS namespace. ')),
    ]),
    BlockSize: v.intersect([
      HdfsBlockSizeSchema,
      v.pipe(
        v.any(),
        v.description('The size of the data blocks to write into the HDFS cluster. '),
      ),
    ]),
    ReplicationFactor: v.intersect([
      HdfsReplicationFactorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of DataNodes to replicate the data to when writing to the HDFS cluster. ',
        ),
      ),
    ]),
    KmsKeyProviderUri: v.intersect([
      KmsKeyProviderUriSchema,
      v.pipe(
        v.any(),
        v.description(" The URI of the HDFS cluster's Key Management Server (KMS). "),
      ),
    ]),
    QopConfiguration: v.intersect([
      QopConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer protection settings configured on the Hadoop Distributed File System (HDFS) cluster. ',
        ),
      ),
    ]),
    AuthenticationType: v.intersect([
      HdfsAuthenticationTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of authentication used to determine the identity of the user. '),
      ),
    ]),
    SimpleUser: v.intersect([
      HdfsUserSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user name used to identify the client on the host operating system. This parameter is used if the <code>AuthenticationType</code> is defined as <code>SIMPLE</code>.',
        ),
      ),
    ]),
    KerberosPrincipal: v.intersect([
      KerberosPrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Kerberos principal with access to the files and folders on the HDFS cluster. This parameter is used if the <code>AuthenticationType</code> is defined as <code>KERBEROS</code>.',
        ),
      ),
    ]),
    AgentArns: v.intersect([
      AgentArnListSchema,
      v.pipe(
        v.any(),
        v.description('The ARNs of the agents that are used to connect to the HDFS cluster. '),
      ),
    ]),
    CreationTime: v.intersect([
      TimeSchema,
      v.pipe(v.any(), v.description('The time that the HDFS location was created.')),
    ]),
  }),
)

export type DescribeLocationHdfsResponse = v.InferOutput<typeof DescribeLocationHdfsResponseSchema>

export const DescribeLocationHdfsRequestSchema = v.object({
  LocationArn: v.intersect([
    LocationArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the HDFS cluster location to describe.'),
    ),
  ]),
})

export type DescribeLocationHdfsRequest = v.InferOutput<typeof DescribeLocationHdfsRequestSchema>

export const DescribeLocationNfsResponseSchema = v.pipe(
  v.partial(
    v.object({
      LocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the NFS location that was described.'),
        ),
      ]),
      LocationUri: v.intersect([
        LocationUriSchema,
        v.pipe(v.any(), v.description('The URL of the source NFS location that was described.')),
      ]),
      OnPremConfig: OnPremConfigSchema,
      MountOptions: v.intersect([
        NfsMountOptionsSchema,
        v.pipe(
          v.any(),
          v.description('The NFS mount options that DataSync used to mount your NFS share.'),
        ),
      ]),
      CreationTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The time that the NFS location was created.')),
      ]),
    }),
  ),
  v.description('DescribeLocationNfsResponse'),
)

export type DescribeLocationNfsResponse = v.InferOutput<typeof DescribeLocationNfsResponseSchema>

export const DescribeLocationNfsRequestSchema = v.pipe(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the NFS location to describe.'),
      ),
    ]),
  }),
  v.description('DescribeLocationNfsRequest'),
)

export type DescribeLocationNfsRequest = v.InferOutput<typeof DescribeLocationNfsRequestSchema>

export const DescribeLocationObjectStorageResponseSchema = v.pipe(
  v.partial(
    v.object({
      LocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(v.any(), v.description('The ARN of the object storage system location.')),
      ]),
      LocationUri: v.intersect([
        LocationUriSchema,
        v.pipe(v.any(), v.description('The URL of the object storage system location.')),
      ]),
      AccessKey: v.intersect([
        ObjectStorageAccessKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The access key (for example, a user name) required to authenticate with the object storage system.',
          ),
        ),
      ]),
      ServerPort: v.intersect([
        ObjectStorageServerPortSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port that your object storage server accepts inbound network traffic on (for example, port 443).',
          ),
        ),
      ]),
      ServerProtocol: v.intersect([
        ObjectStorageServerProtocolSchema,
        v.pipe(
          v.any(),
          v.description('The protocol that your object storage system uses to communicate.'),
        ),
      ]),
      AgentArns: v.intersect([
        AgentArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARNs of the DataSync agents that can securely connect with your location.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The time that the location was created.')),
      ]),
      ServerCertificate: v.intersect([
        ObjectStorageCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The self-signed certificate that DataSync uses to securely authenticate with your object storage system.',
          ),
        ),
      ]),
    }),
  ),
  v.description('DescribeLocationObjectStorageResponse'),
)

export type DescribeLocationObjectStorageResponse = v.InferOutput<
  typeof DescribeLocationObjectStorageResponseSchema
>

export const DescribeLocationObjectStorageRequestSchema = v.pipe(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the object storage system location that you want information about.',
        ),
      ),
    ]),
  }),
  v.description('DescribeLocationObjectStorageRequest'),
)

export type DescribeLocationObjectStorageRequest = v.InferOutput<
  typeof DescribeLocationObjectStorageRequestSchema
>

export const DescribeLocationS3ResponseSchema = v.pipe(
  v.partial(
    v.object({
      LocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the Amazon S3 bucket or access point.'),
        ),
      ]),
      LocationUri: v.intersect([
        LocationUriSchema,
        v.pipe(v.any(), v.description('The URL of the Amazon S3 location that was described.')),
      ]),
      S3StorageClass: v.intersect([
        S3StorageClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 storage class that you chose to store your files in when this location is used as a task destination. For more information about S3 storage classes, see <a href="http://aws.amazon.com/s3/storage-classes/">Amazon S3 Storage Classes</a>. Some storage classes have behaviors that can affect your S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with S3 storage classes in DataSync</a>.',
          ),
        ),
      ]),
      S3Config: S3ConfigSchema,
      AgentArns: v.intersect([
        AgentArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you are using DataSync on an Amazon Web Services Outpost, the Amazon Resource Name (ARNs) of the EC2 agents deployed on your Outpost. For more information about launching a DataSync agent on an Amazon Web Services Outpost, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/deploy-agents.html#outposts-agent">Deploy your DataSync agent on Outposts</a>.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The time that the Amazon S3 bucket location was created.')),
      ]),
    }),
  ),
  v.description('DescribeLocationS3Response'),
)

export type DescribeLocationS3Response = v.InferOutput<typeof DescribeLocationS3ResponseSchema>

export const DescribeLocationS3RequestSchema = v.pipe(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Amazon S3 bucket location to describe.',
        ),
      ),
    ]),
  }),
  v.description('DescribeLocationS3Request'),
)

export type DescribeLocationS3Request = v.InferOutput<typeof DescribeLocationS3RequestSchema>

export const DescribeLocationSmbResponseSchema = v.pipe(
  v.partial(
    v.object({
      LocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the SMB location that was described.'),
        ),
      ]),
      LocationUri: v.intersect([
        LocationUriSchema,
        v.pipe(v.any(), v.description('The URL of the source SMB location that was described.')),
      ]),
      AgentArns: v.intersect([
        AgentArnListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the source SMB file system location that is created.',
          ),
        ),
      ]),
      User: v.intersect([
        SmbUserSchema,
        v.pipe(
          v.any(),
          v.description(
            'The user who can mount the share, has the permissions to access files and folders in the SMB share.',
          ),
        ),
      ]),
      Domain: v.intersect([
        SmbDomainSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Windows domain that the SMB server belongs to.'),
        ),
      ]),
      MountOptions: v.intersect([
        SmbMountOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The mount options that are available for DataSync to use to access an SMB location.',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The time that the SMB location was created.')),
      ]),
    }),
  ),
  v.description('DescribeLocationSmbResponse'),
)

export type DescribeLocationSmbResponse = v.InferOutput<typeof DescribeLocationSmbResponseSchema>

export const DescribeLocationSmbRequestSchema = v.pipe(
  v.object({
    LocationArn: v.intersect([
      LocationArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the SMB location to describe.'),
      ),
    ]),
  }),
  v.description('DescribeLocationSmbRequest'),
)

export type DescribeLocationSmbRequest = v.InferOutput<typeof DescribeLocationSmbRequestSchema>

export const TaskStatusSchema = v.picklist([
  'AVAILABLE',
  'CREATING',
  'QUEUED',
  'RUNNING',
  'UNAVAILABLE',
])

export type TaskStatus = v.InferOutput<typeof TaskStatusSchema>

export const NetworkInterfaceArnSchema = v.pipe(
  v.string(),
  v.regex(/^arn:aws[\-a-z]{0,}:ec2:[a-z\-0-9]*:[0-9]{12}:network-interface\/eni-[0-9a-f]+$/),
  v.maxCodePoints(128),
)

export type NetworkInterfaceArn = v.InferOutput<typeof NetworkInterfaceArnSchema>

export const SourceNetworkInterfaceArnsSchema = v.array(NetworkInterfaceArnSchema)

export type SourceNetworkInterfaceArns = v.InferOutput<typeof SourceNetworkInterfaceArnsSchema>

export const DestinationNetworkInterfaceArnsSchema = v.array(NetworkInterfaceArnSchema)

export type DestinationNetworkInterfaceArns = v.InferOutput<
  typeof DestinationNetworkInterfaceArnsSchema
>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const DescribeTaskResponseSchema = v.pipe(
  v.partial(
    v.object({
      TaskArn: v.intersect([
        TaskArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the task that was described.'),
        ),
      ]),
      Status: v.intersect([
        TaskStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the task that was described.</p> <p>For detailed information about task execution statuses, see Understanding Task Statuses in the <i>DataSync User Guide</i>.</p>',
          ),
        ),
      ]),
      Name: v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('The name of the task that was described.')),
      ]),
      CurrentTaskExecutionArn: v.intersect([
        TaskExecutionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the task execution that is transferring files.',
          ),
        ),
      ]),
      SourceLocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(
          v.any(),
          v.description("The Amazon Resource Name (ARN) of the source file system's location."),
        ),
      ]),
      DestinationLocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the Amazon Web Services storage resource's location.",
          ),
        ),
      ]),
      CloudWatchLogGroupArn: v.intersect([
        LogGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that was used to monitor and log events in the task.</p> <p>For more information on these groups, see Working with Log Groups and Log Streams in the <i>Amazon CloudWatch User Guide</i>.</p>',
          ),
        ),
      ]),
      SourceNetworkInterfaceArns: v.intersect([
        SourceNetworkInterfaceArnsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARNs) of the network interfaces created for your source location. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">Network interface requirements</a>.',
          ),
        ),
      ]),
      DestinationNetworkInterfaceArns: v.intersect([
        DestinationNetworkInterfaceArnsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Names (ARNs) of the network interfaces created for your destination location. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">Network interface requirements</a>.',
          ),
        ),
      ]),
      Options: v.intersect([
        OptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The configuration options that control the behavior of the <code>StartTaskExecution</code> operation. Some options include preserving file or object metadata and verifying data integrity.</p> <p>You can override these options for each task execution. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_StartTaskExecution.html">StartTaskExecution</a>.</p>',
          ),
        ),
      ]),
      Excludes: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          ),
        ),
      ]),
      Schedule: v.intersect([
        TaskScheduleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The schedule used to periodically transfer files from a source to a destination location.',
          ),
        ),
      ]),
      ErrorCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Errors that DataSync encountered during execution of the task. You can use this error code to help troubleshoot issues.',
          ),
        ),
      ]),
      ErrorDetail: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Detailed description of an error that was encountered during the task execution. You can use this information to help troubleshoot issues. ',
          ),
        ),
      ]),
      CreationTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The time that the task was created.')),
      ]),
      Includes: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('DescribeTaskResponse'),
)

export type DescribeTaskResponse = v.InferOutput<typeof DescribeTaskResponseSchema>

export const DescribeTaskRequestSchema = v.pipe(
  v.object({
    TaskArn: v.intersect([
      TaskArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the task to describe.')),
    ]),
  }),
  v.description('DescribeTaskRequest'),
)

export type DescribeTaskRequest = v.InferOutput<typeof DescribeTaskRequestSchema>

export const TaskExecutionStatusSchema = v.picklist([
  'QUEUED',
  'LAUNCHING',
  'PREPARING',
  'TRANSFERRING',
  'VERIFYING',
  'SUCCESS',
  'ERROR',
])

export type TaskExecutionStatus = v.InferOutput<typeof TaskExecutionStatusSchema>

export const LongSchema = v.pipe(v.number(), v.integer())

export type Long = v.InferOutput<typeof LongSchema>

export const DurationSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type Duration = v.InferOutput<typeof DurationSchema>

export const PhaseStatusSchema = v.picklist(['PENDING', 'SUCCESS', 'ERROR'])

export type PhaseStatus = v.InferOutput<typeof PhaseStatusSchema>

export const TaskExecutionResultDetailSchema = v.pipe(
  v.partial(
    v.object({
      PrepareDuration: v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total time in milliseconds that DataSync spent in the PREPARING phase. ',
          ),
        ),
      ]),
      PrepareStatus: v.intersect([
        PhaseStatusSchema,
        v.pipe(v.any(), v.description('The status of the PREPARING phase.')),
      ]),
      TotalDuration: v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total time in milliseconds that DataSync took to transfer the file from the source to the destination location.',
          ),
        ),
      ]),
      TransferDuration: v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total time in milliseconds that DataSync spent in the TRANSFERRING phase.',
          ),
        ),
      ]),
      TransferStatus: v.intersect([
        PhaseStatusSchema,
        v.pipe(v.any(), v.description('The status of the TRANSFERRING phase.')),
      ]),
      VerifyDuration: v.intersect([
        DurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total time in milliseconds that DataSync spent in the VERIFYING phase.',
          ),
        ),
      ]),
      VerifyStatus: v.intersect([
        PhaseStatusSchema,
        v.pipe(v.any(), v.description('The status of the VERIFYING phase.')),
      ]),
      ErrorCode: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Errors that DataSync encountered during execution of the task. You can use this error code to help troubleshoot issues.',
          ),
        ),
      ]),
      ErrorDetail: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Detailed description of an error that was encountered during the task execution. You can use this information to help troubleshoot issues. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Describes the detailed result of a <code>TaskExecution</code> operation. This result includes the time in milliseconds spent in each phase, the status of the task execution, and the errors encountered.',
  ),
)

export type TaskExecutionResultDetail = v.InferOutput<typeof TaskExecutionResultDetailSchema>

export const DescribeTaskExecutionResponseSchema = v.pipe(
  v.partial(
    v.object({
      TaskExecutionArn: v.intersect([
        TaskExecutionArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the task execution that was described. <code>TaskExecutionArn</code> is hierarchical and includes <code>TaskArn</code> for the task that was executed. </p> <p>For example, a <code>TaskExecution</code> value with the ARN <code>arn:aws:datasync:us-east-1:111222333444:task/task-0208075f79cedf4a2/execution/exec-08ef1e88ec491019b</code> executed the task with the ARN <code>arn:aws:datasync:us-east-1:111222333444:task/task-0208075f79cedf4a2</code>. </p>',
          ),
        ),
      ]),
      Status: v.intersect([
        TaskExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of the task execution. </p> <p>For detailed information about task execution statuses, see Understanding Task Statuses in the <i>DataSync User Guide.</i> </p>',
          ),
        ),
      ]),
      Options: OptionsSchema,
      Excludes: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          ),
        ),
      ]),
      Includes: v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          ),
        ),
      ]),
      StartTime: v.intersect([
        TimeSchema,
        v.pipe(v.any(), v.description('The time that the task execution was started.')),
      ]),
      EstimatedFilesToTransfer: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The expected number of files that is to be transferred over the network. This value is calculated during the <code>PREPARING</code> phase before the <code>TRANSFERRING</code> phase of the task execution. This value is the expected number of files to be transferred. It's calculated based on comparing the content of the source and destination locations and finding the delta that needs to be transferred. ",
          ),
        ),
      ]),
      EstimatedBytesToTransfer: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The estimated physical number of bytes that is to be transferred over the network.',
          ),
        ),
      ]),
      FilesTransferred: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The actual number of files that was transferred over the network. This value is calculated and updated on an ongoing basis during the <code>TRANSFERRING</code> phase of the task execution. It's updated periodically when each file is read from the source and sent over the network. </p> <p>If failures occur during a transfer, this value can be less than <code>EstimatedFilesToTransfer</code>. In some cases, this value can also be greater than <code>EstimatedFilesToTransfer</code>. This element is implementation-specific for some location types, so don't use it as an indicator for a correct file number or to monitor your task execution.</p>",
          ),
        ),
      ]),
      BytesWritten: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of logical bytes written to the destination Amazon Web Services storage resource.',
          ),
        ),
      ]),
      BytesTransferred: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of bytes that are involved in the transfer. For the number of bytes sent over the network, see <code>BytesCompressed</code>. ',
          ),
        ),
      ]),
      Result: v.intersect([
        TaskExecutionResultDetailSchema,
        v.pipe(v.any(), v.description('The result of the task execution.')),
      ]),
      BytesCompressed: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            "The physical number of bytes transferred over the network after compression was applied. In most cases, this number is less than <code>BytesTransferred</code> unless the data isn't compressible.",
          ),
        ),
      ]),
    }),
  ),
  v.description('DescribeTaskExecutionResponse'),
)

export type DescribeTaskExecutionResponse = v.InferOutput<
  typeof DescribeTaskExecutionResponseSchema
>

export const DescribeTaskExecutionRequestSchema = v.pipe(
  v.object({
    TaskExecutionArn: v.intersect([
      TaskExecutionArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the task that is being executed.'),
      ),
    ]),
  }),
  v.description('DescribeTaskExecutionRequest'),
)

export type DescribeTaskExecutionRequest = v.InferOutput<typeof DescribeTaskExecutionRequestSchema>

export const AgentListEntrySchema = v.pipe(
  v.partial(
    v.object({
      AgentArn: v.intersect([
        AgentArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of a DataSync agent.')),
      ]),
      Name: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The name of an agent.'))]),
      Status: v.intersect([
        AgentStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of an agent. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/understand-agent-statuses.html">DataSync agent statuses</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a single entry in a list (or array) of DataSync agents when you call the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListAgents.html">ListAgents</a> operation.',
  ),
)

export type AgentListEntry = v.InferOutput<typeof AgentListEntrySchema>

export const AgentListSchema = v.array(AgentListEntrySchema)

export type AgentList = v.InferOutput<typeof AgentListSchema>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/[a-zA-Z0-9=_-]+/),
  v.maxCodePoints(65535),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListAgentsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Agents: v.intersect([
        AgentListSchema,
        v.pipe(
          v.any(),
          v.description(
            "A list of DataSync agents in your Amazon Web Services account in the Amazon Web Services Region specified in the request. The list is ordered by the agents' Amazon Resource Names (ARNs).",
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The opaque string that indicates the position to begin the next list of results in the response.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ListAgentsResponse'),
)

export type ListAgentsResponse = v.InferOutput<typeof ListAgentsResponseSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAgentsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the maximum number of DataSync agents to list in a response. By default, a response shows a maximum of 100 agents.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an opaque string that indicates the position to begin the next list of results in the response.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ListAgentsRequest'),
)

export type ListAgentsRequest = v.InferOutput<typeof ListAgentsRequestSchema>

export const LocationListEntrySchema = v.pipe(
  v.partial(
    v.object({
      LocationArn: v.intersect([
        LocationArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the location. For Network File System (NFS) or Amazon EFS, the location is the export path. For Amazon S3, the location is the prefix path that you want to mount and use as the root of the location.',
          ),
        ),
      ]),
      LocationUri: v.intersect([
        LocationUriSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Represents a list of URIs of a location. <code>LocationUri</code> returns an array that contains a list of locations when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListLocations.html">ListLocations</a> operation is called.</p> <p>Format: <code>TYPE://GLOBAL_ID/SUBDIR</code>.</p> <p>TYPE designates the type of location (for example, <code>nfs</code> or <code>s3</code>).</p> <p>GLOBAL_ID is the globally unique identifier of the resource that backs the location. An example for EFS is <code>us-east-2.fs-abcd1234</code>. An example for Amazon S3 is the bucket name, such as <code>myBucket</code>. An example for NFS is a valid IPv4 address or a hostname that is compliant with Domain Name Service (DNS).</p> <p>SUBDIR is a valid file system path, delimited by forward slashes as is the *nix convention. For NFS and Amazon EFS, it\'s the export path to mount the location. For Amazon S3, it\'s the prefix path that you mount to and treat as the root of the location.</p> <p/>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a single entry in a list of locations. <code>LocationListEntry</code> returns an array that contains a list of locations when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListLocations.html">ListLocations</a> operation is called.',
  ),
)

export type LocationListEntry = v.InferOutput<typeof LocationListEntrySchema>

export const LocationListSchema = v.array(LocationListEntrySchema)

export type LocationList = v.InferOutput<typeof LocationListSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Locations: v.intersect([
        LocationListSchema,
        v.pipe(v.any(), v.description('An array that contains a list of locations.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to begin returning the next list of locations.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ListLocationsResponse'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const LocationFilterNameSchema = v.picklist(['LocationUri', 'LocationType', 'CreationTime'])

export type LocationFilterName = v.InferOutput<typeof LocationFilterNameSchema>

export const FilterAttributeValueSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z_\ \-\:\*\.\\/\?-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type FilterAttributeValue = v.InferOutput<typeof FilterAttributeValueSchema>

export const FilterValuesSchema = v.array(FilterAttributeValueSchema)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const OperatorSchema = v.picklist([
  'Equals',
  'NotEquals',
  'In',
  'LessThanOrEqual',
  'LessThan',
  'GreaterThanOrEqual',
  'GreaterThan',
  'Contains',
  'NotContains',
  'BeginsWith',
])

export type Operator = v.InferOutput<typeof OperatorSchema>

export const LocationFilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      LocationFilterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the filter being used. Each API call supports a list of filters that are available for it (for example, <code>LocationType</code> for <code>ListLocations</code>).',
        ),
      ),
    ]),
    Values: v.intersect([
      FilterValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The values that you want to filter for. For example, you might want to display only Amazon S3 locations.',
        ),
      ),
    ]),
    Operator: v.intersect([
      OperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The operator that is used to compare filter values (for example, <code>Equals</code> or <code>Contains</code>).',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Narrow down the list of resources returned by <code>ListLocations</code>. For example, to see all your Amazon S3 locations, create a filter using <code>"Name": "LocationType"</code>, <code>"Operator": "Equals"</code>, and <code>"Values": "S3"</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/query-resources.html">filtering resources</a>.</p>',
  ),
)

export type LocationFilter = v.InferOutput<typeof LocationFilterSchema>

export const LocationFiltersSchema = v.array(LocationFilterSchema)

export type LocationFilters = v.InferOutput<typeof LocationFiltersSchema>

export const ListLocationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of locations to return.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to begin the next list of locations.',
          ),
        ),
      ]),
      Filters: v.intersect([
        LocationFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can use API filters to narrow down the list of resources returned by <code>ListLocations</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListLocations</code> with filter name <code>LocationType S3</code> and <code>Operator Equals</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ListLocationsRequest'),
)

export type ListLocationsRequest = v.InferOutput<typeof ListLocationsRequestSchema>

export const OutputTagListSchema = v.pipe(
  v.array(TagListEntrySchema),
  v.minLength(0),
  v.maxLength(55),
)

export type OutputTagList = v.InferOutput<typeof OutputTagListSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        OutputTagListSchema,
        v.pipe(v.any(), v.description('An array of tags applied to the specified resource.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The opaque string that indicates the position to begin the next list of results in the response.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ListTagsForResourceResponse'),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TaggableResourceArnSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]+:[0-9]{12}:(agent|task|location)\/(agent|task|loc)-[a-f0-9]{17}(\/execution\/exec-[a-f0-9]{17})?$/,
  ),
  v.maxCodePoints(128),
)

export type TaggableResourceArn = v.InferOutput<typeof TaggableResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      TaggableResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the Amazon Resource Name (ARN) of the resource that you want tag information on.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('Specifies how many results that you want in the response.')),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies an opaque string that indicates the position to begin the next list of results in the response.',
          ),
        ),
      ]),
    ),
  }),
  v.description('ListTagsForResourceRequest'),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TaskExecutionListEntrySchema = v.pipe(
  v.partial(
    v.object({
      TaskExecutionArn: v.intersect([
        TaskExecutionArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the task that was executed.'),
        ),
      ]),
      Status: v.intersect([
        TaskExecutionStatusSchema,
        v.pipe(v.any(), v.description('The status of a task execution.')),
      ]),
    }),
  ),
  v.description(
    'Represents a single entry in a list of task executions. <code>TaskExecutionListEntry</code> returns an array that contains a list of specific invocations of a task when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListTaskExecutions.html">ListTaskExecutions</a> operation is called.',
  ),
)

export type TaskExecutionListEntry = v.InferOutput<typeof TaskExecutionListEntrySchema>

export const TaskExecutionListSchema = v.array(TaskExecutionListEntrySchema)

export type TaskExecutionList = v.InferOutput<typeof TaskExecutionListSchema>

export const ListTaskExecutionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      TaskExecutions: v.intersect([
        TaskExecutionListSchema,
        v.pipe(v.any(), v.description('A list of executed tasks.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to begin returning the next list of executed tasks.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ListTaskExecutionsResponse'),
)

export type ListTaskExecutionsResponse = v.InferOutput<typeof ListTaskExecutionsResponseSchema>

export const ListTaskExecutionsRequestSchema = v.pipe(
  v.partial(
    v.object({
      TaskArn: v.intersect([
        TaskArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the task whose tasks you want to list.'),
        ),
      ]),
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of executed tasks to list.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to begin the next list of the executed tasks.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ListTaskExecutions'),
)

export type ListTaskExecutionsRequest = v.InferOutput<typeof ListTaskExecutionsRequestSchema>

export const TaskListEntrySchema = v.pipe(
  v.partial(
    v.object({
      TaskArn: v.intersect([
        TaskArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the task.')),
      ]),
      Status: v.intersect([
        TaskStatusSchema,
        v.pipe(v.any(), v.description('The status of the task.')),
      ]),
      Name: v.intersect([TagValueSchema, v.pipe(v.any(), v.description('The name of the task.'))]),
    }),
  ),
  v.description(
    'Represents a single entry in a list of tasks. <code>TaskListEntry</code> returns an array that contains a list of tasks when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListTasks.html">ListTasks</a> operation is called. A task includes the source and destination file systems to sync and the options to use for the tasks.',
  ),
)

export type TaskListEntry = v.InferOutput<typeof TaskListEntrySchema>

export const TaskListSchema = v.array(TaskListEntrySchema)

export type TaskList = v.InferOutput<typeof TaskListSchema>

export const ListTasksResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tasks: v.intersect([
        TaskListSchema,
        v.pipe(v.any(), v.description('A list of all the tasks that are returned.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to begin returning the next list of tasks.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ListTasksResponse'),
)

export type ListTasksResponse = v.InferOutput<typeof ListTasksResponseSchema>

export const TaskFilterNameSchema = v.picklist(['LocationId', 'CreationTime'])

export type TaskFilterName = v.InferOutput<typeof TaskFilterNameSchema>

export const TaskFilterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      TaskFilterNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the filter being used. Each API call supports a list of filters that are available for it. For example, <code>LocationId</code> for <code>ListTasks</code>.',
        ),
      ),
    ]),
    Values: v.intersect([
      FilterValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The values that you want to filter for. For example, you might want to display only tasks for a specific destination location.',
        ),
      ),
    ]),
    Operator: v.intersect([
      OperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The operator that is used to compare filter values (for example, <code>Equals</code> or <code>Contains</code>).',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/query-resources.html">filtering DataSync resources</a>.</p>',
  ),
)

export type TaskFilter = v.InferOutput<typeof TaskFilterSchema>

export const TaskFiltersSchema = v.array(TaskFilterSchema)

export type TaskFilters = v.InferOutput<typeof TaskFiltersSchema>

export const ListTasksRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(v.any(), v.description('The maximum number of tasks to return.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'An opaque string that indicates the position at which to begin the next list of tasks.',
          ),
        ),
      ]),
      Filters: v.intersect([
        TaskFiltersSchema,
        v.pipe(
          v.any(),
          v.description(
            'You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ListTasksRequest'),
)

export type ListTasksRequest = v.InferOutput<typeof ListTasksRequestSchema>

export const StartTaskExecutionResponseSchema = v.pipe(
  v.partial(
    v.object({
      TaskExecutionArn: v.intersect([
        TaskExecutionArnSchema,
        v.pipe(v.any(), v.description('The ARN of the running task execution.')),
      ]),
    }),
  ),
  v.description('StartTaskExecutionResponse'),
)

export type StartTaskExecutionResponse = v.InferOutput<typeof StartTaskExecutionResponseSchema>

export const StartTaskExecutionRequestSchema = v.pipe(
  v.object({
    TaskArn: v.intersect([
      TaskArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the Amazon Resource Name (ARN) of the task that you want to start.',
        ),
      ),
    ]),
    OverrideOptions: v.optional(OptionsSchema),
    Includes: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a list of filter rules that determines which files to include when running a task. The pattern should contain a single filter string that consists of the patterns to include. The patterns are delimited by "|" (that is, a pipe), for example, <code>"/folder1|/folder2"</code>. ',
          ),
        ),
      ]),
    ),
    Excludes: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a list of filter rules that determines which files to exclude from a task. The list contains a single filter string that consists of the patterns to exclude. The patterns are delimited by "|" (that is, a pipe), for example, <code>"/folder1|/folder2"</code>. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        InputTagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the tags that you want to apply to the Amazon Resource Name (ARN) representing the task execution.</p> <p> <i>Tags</i> are key-value pairs that help you manage, filter, and search for your DataSync resources.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('StartTaskExecutionRequest'),
)

export type StartTaskExecutionRequest = v.InferOutput<typeof StartTaskExecutionRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      TaggableResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the Amazon Resource Name (ARN) of the resource to apply the tag to.',
        ),
      ),
    ]),
    Tags: v.intersect([
      InputTagListSchema,
      v.pipe(v.any(), v.description('Specifies the tags that you want to apply to the resource.')),
    ]),
  }),
  v.description('TagResourceRequest'),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      TaggableResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the Amazon Resource Name (ARN) of the resource to remove the tags from.',
        ),
      ),
    ]),
    Keys: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('Specifies the keys in the tags that you want to remove.')),
    ]),
  }),
  v.description('UntagResourceRequest'),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAgentResponseSchema = v.partial(v.object({}))

export type UpdateAgentResponse = v.InferOutput<typeof UpdateAgentResponseSchema>

export const UpdateAgentRequestSchema = v.pipe(
  v.object({
    AgentArn: v.intersect([
      AgentArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the agent to update.')),
    ]),
    Name: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('The name that you want to use to configure the agent.')),
      ]),
    ),
  }),
  v.description('UpdateAgentRequest'),
)

export type UpdateAgentRequest = v.InferOutput<typeof UpdateAgentRequestSchema>

export const UpdateLocationHdfsResponseSchema = v.partial(v.object({}))

export type UpdateLocationHdfsResponse = v.InferOutput<typeof UpdateLocationHdfsResponseSchema>

export const UpdateLocationHdfsRequestSchema = v.object({
  LocationArn: v.intersect([
    LocationArnSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the source HDFS cluster location.'),
    ),
  ]),
  Subdirectory: v.optional(
    v.intersect([
      HdfsSubdirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          'A subdirectory in the HDFS cluster. This subdirectory is used to read data from or write data to the HDFS cluster.',
        ),
      ),
    ]),
  ),
  NameNodes: v.optional(
    v.intersect([
      HdfsNameNodeListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The NameNode that manages the HDFS namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes. You can use only one NameNode.',
        ),
      ),
    ]),
  ),
  BlockSize: v.optional(
    v.intersect([
      HdfsBlockSizeSchema,
      v.pipe(
        v.any(),
        v.description('The size of the data blocks to write into the HDFS cluster. '),
      ),
    ]),
  ),
  ReplicationFactor: v.optional(
    v.intersect([
      HdfsReplicationFactorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of DataNodes to replicate the data to when writing to the HDFS cluster. ',
        ),
      ),
    ]),
  ),
  KmsKeyProviderUri: v.optional(
    v.intersect([
      KmsKeyProviderUriSchema,
      v.pipe(v.any(), v.description("The URI of the HDFS cluster's Key Management Server (KMS). ")),
    ]),
  ),
  QopConfiguration: v.optional(
    v.intersect([
      QopConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer privacy settings configured on the Hadoop Distributed File System (HDFS) cluster. ',
        ),
      ),
    ]),
  ),
  AuthenticationType: v.optional(
    v.intersect([
      HdfsAuthenticationTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of authentication used to determine the identity of the user. '),
      ),
    ]),
  ),
  SimpleUser: v.optional(
    v.intersect([
      HdfsUserSchema,
      v.pipe(
        v.any(),
        v.description('The user name used to identify the client on the host operating system.'),
      ),
    ]),
  ),
  KerberosPrincipal: v.optional(
    v.intersect([
      KerberosPrincipalSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Kerberos principal with access to the files and folders on the HDFS cluster. ',
        ),
      ),
    ]),
  ),
  KerberosKeytab: v.optional(
    v.intersect([
      KerberosKeytabFileSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Kerberos key table (keytab) that contains mappings between the defined Kerberos principal and the encrypted keys. You can load the keytab from a file by providing the file's address. If you use the CLI, it performs base64 encoding for you. Otherwise, provide the base64-encoded text.",
        ),
      ),
    ]),
  ),
  KerberosKrb5Conf: v.optional(
    v.intersect([
      KerberosKrb5ConfFileSchema,
      v.pipe(
        v.any(),
        v.description(
          "The <code>krb5.conf</code> file that contains the Kerberos configuration information. You can load the <code>krb5.conf</code> file by providing the file's address. If you're using the CLI, it performs the base64 encoding for you. Otherwise, provide the base64-encoded text.",
        ),
      ),
    ]),
  ),
  AgentArns: v.optional(
    v.intersect([
      AgentArnListSchema,
      v.pipe(
        v.any(),
        v.description('The ARNs of the agents that are used to connect to the HDFS cluster. '),
      ),
    ]),
  ),
})

export type UpdateLocationHdfsRequest = v.InferOutput<typeof UpdateLocationHdfsRequestSchema>

export const UpdateLocationNfsResponseSchema = v.partial(v.object({}))

export type UpdateLocationNfsResponse = v.InferOutput<typeof UpdateLocationNfsResponseSchema>

export const UpdateLocationNfsRequestSchema = v.object({
  LocationArn: v.intersect([
    LocationArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the NFS location to update.')),
  ]),
  Subdirectory: v.optional(
    v.intersect([
      NfsSubdirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The subdirectory in the NFS file system that is used to read data from the NFS source location or write data to the NFS destination. The NFS path should be a path that\'s exported by the NFS server, or a subdirectory of that path. The path should be such that it can be mounted by other NFS clients in your network.</p> <p>To see all the paths exported by your NFS server, run "<code>showmount -e nfs-server-name</code>" from an NFS client that has access to your server. You can specify any directory that appears in the results, and any subdirectory of that directory. Ensure that the NFS export is accessible without Kerberos authentication. </p> <p>To transfer all the data in the folder that you specified, DataSync must have permissions to read all the data. To ensure this, either configure the NFS export with <code>no_root_squash</code>, or ensure that the files you want DataSync to access have permissions that allow read access for all users. Doing either option enables the agent to read the files. For the agent to access directories, you must additionally enable all execute access.</p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <p>For information about NFS export configuration, see 18.7. The /etc/exports Configuration File in the Red Hat Enterprise Linux documentation.</p>',
        ),
      ),
    ]),
  ),
  OnPremConfig: v.optional(OnPremConfigSchema),
  MountOptions: v.optional(NfsMountOptionsSchema),
})

export type UpdateLocationNfsRequest = v.InferOutput<typeof UpdateLocationNfsRequestSchema>

export const UpdateLocationObjectStorageResponseSchema = v.partial(v.object({}))

export type UpdateLocationObjectStorageResponse = v.InferOutput<
  typeof UpdateLocationObjectStorageResponseSchema
>

export const UpdateLocationObjectStorageRequestSchema = v.object({
  LocationArn: v.intersect([
    LocationArnSchema,
    v.pipe(
      v.any(),
      v.description(
        "Specifies the ARN of the object storage system location that you're updating.",
      ),
    ),
  ]),
  ServerPort: v.optional(
    v.intersect([
      ObjectStorageServerPortSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the port that your object storage server accepts inbound network traffic on (for example, port 443).',
        ),
      ),
    ]),
  ),
  ServerProtocol: v.optional(
    v.intersect([
      ObjectStorageServerProtocolSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the protocol that your object storage server uses to communicate.',
        ),
      ),
    ]),
  ),
  Subdirectory: v.optional(
    v.intersect([
      S3SubdirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the object prefix for your object storage server. If this is a source location, DataSync only copies objects with this prefix. If this is a destination location, DataSync writes all objects with this prefix.',
        ),
      ),
    ]),
  ),
  AccessKey: v.optional(
    v.intersect([
      ObjectStorageAccessKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the access key (for example, a user name) if credentials are required to authenticate with the object storage server.',
        ),
      ),
    ]),
  ),
  SecretKey: v.optional(
    v.intersect([
      ObjectStorageSecretKeySchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the secret key (for example, a password) if credentials are required to authenticate with the object storage server.',
        ),
      ),
    ]),
  ),
  AgentArns: v.optional(
    v.intersect([
      AgentArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the Amazon Resource Names (ARNs) of the DataSync agents that can securely connect with your location.',
        ),
      ),
    ]),
  ),
  ServerCertificate: v.optional(
    v.intersect([
      ObjectStorageCertificateSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies a certificate to authenticate with an object storage system that uses a private or self-signed certificate authority (CA). You must specify a Base64-encoded <code>.pem</code> file (for example, <code>file:///home/user/.ssh/storage_sys_certificate.pem</code>). The certificate can be up to 32768 bytes (before Base64 encoding).</p> <p>To use this parameter, configure <code>ServerProtocol</code> to <code>HTTPS</code>.</p> <p>Updating the certificate doesn't interfere with tasks that you have in progress.</p>",
        ),
      ),
    ]),
  ),
})

export type UpdateLocationObjectStorageRequest = v.InferOutput<
  typeof UpdateLocationObjectStorageRequestSchema
>

export const UpdateLocationSmbResponseSchema = v.partial(v.object({}))

export type UpdateLocationSmbResponse = v.InferOutput<typeof UpdateLocationSmbResponseSchema>

export const UpdateLocationSmbRequestSchema = v.object({
  LocationArn: v.intersect([
    LocationArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the SMB location to update.')),
  ]),
  Subdirectory: v.optional(
    v.intersect([
      SmbSubdirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The subdirectory in the SMB file system that is used to read data from the SMB source location or write data to the SMB destination. The SMB path should be a path that's exported by the SMB server, or a subdirectory of that path. The path should be such that it can be mounted by other SMB clients in your network.</p> <note> <p> <code>Subdirectory</code> must be specified with forward slashes. For example, <code>/path/to/folder</code>.</p> </note> <p>To transfer all the data in the folder that you specified, DataSync must have permissions to mount the SMB share and to access all the data in that share. To ensure this, do either of the following:</p> <ul> <li> <p>Ensure that the user/password specified belongs to the user who can mount the share and who has the appropriate permissions for all of the files and directories that you want DataSync to access.</p> </li> <li> <p>Use credentials of a member of the Backup Operators group to mount the share. </p> </li> </ul> <p>Doing either of these options enables the agent to access the data. For the agent to access directories, you must also enable all execute access.</p>",
        ),
      ),
    ]),
  ),
  User: v.optional(
    v.intersect([
      SmbUserSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user who can mount the share has the permissions to access files and folders in the SMB share.',
        ),
      ),
    ]),
  ),
  Domain: v.optional(
    v.intersect([
      SmbDomainSchema,
      v.pipe(
        v.any(),
        v.description('The name of the Windows domain that the SMB server belongs to.'),
      ),
    ]),
  ),
  Password: v.optional(
    v.intersect([
      SmbPasswordSchema,
      v.pipe(
        v.any(),
        v.description(
          'The password of the user who can mount the share has the permissions to access files and folders in the SMB share.',
        ),
      ),
    ]),
  ),
  AgentArns: v.optional(
    v.intersect([
      AgentArnListSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Names (ARNs) of agents to use for a Simple Message Block (SMB) location.',
        ),
      ),
    ]),
  ),
  MountOptions: v.optional(SmbMountOptionsSchema),
})

export type UpdateLocationSmbRequest = v.InferOutput<typeof UpdateLocationSmbRequestSchema>

export const UpdateTaskResponseSchema = v.partial(v.object({}))

export type UpdateTaskResponse = v.InferOutput<typeof UpdateTaskResponseSchema>

export const UpdateTaskRequestSchema = v.pipe(
  v.object({
    TaskArn: v.intersect([
      TaskArnSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the resource name of the task to update.'),
      ),
    ]),
    Options: v.optional(OptionsSchema),
    Excludes: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          ),
        ),
      ]),
    ),
    Schedule: v.optional(
      v.intersect([
        TaskScheduleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a schedule used to periodically transfer files from a source to a destination location. You can configure your task to execute hourly, daily, weekly or on specific days of the week. You control when in the day or hour you want the task to execute. The time you specify is UTC time. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html">Scheduling your task</a>.',
          ),
        ),
      ]),
    ),
    Name: v.optional(
      v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('The name of the task to update.')),
      ]),
    ),
    CloudWatchLogGroupArn: v.optional(
      v.intersect([
        LogGroupArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource name of the Amazon CloudWatch log group.',
          ),
        ),
      ]),
    ),
    Includes: v.optional(
      v.intersect([
        FilterListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies a list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description('UpdateTaskResponse'),
)

export type UpdateTaskRequest = v.InferOutput<typeof UpdateTaskRequestSchema>

export const UpdateTaskExecutionResponseSchema = v.partial(v.object({}))

export type UpdateTaskExecutionResponse = v.InferOutput<typeof UpdateTaskExecutionResponseSchema>

export const UpdateTaskExecutionRequestSchema = v.object({
  TaskExecutionArn: v.intersect([
    TaskExecutionArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the specific task execution that is being updated. ',
      ),
    ),
  ]),
  Options: OptionsSchema,
})

export type UpdateTaskExecutionRequest = v.InferOutput<typeof UpdateTaskExecutionRequestSchema>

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

export const postXAmzTargetFmrsServiceCancelTaskExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CancelTaskExecution'),
  }),
  json: CancelTaskExecutionRequestSchema,
  response: CancelTaskExecutionResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateAgentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateAgent'),
  }),
  json: CreateAgentRequestSchema,
  response: CreateAgentResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationEfsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateLocationEfs'),
  }),
  json: CreateLocationEfsRequestSchema,
  response: CreateLocationEfsResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationFsxLustreHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateLocationFsxLustre'),
  }),
  json: CreateLocationFsxLustreRequestSchema,
  response: CreateLocationFsxLustreResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationFsxOntapHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateLocationFsxOntap'),
  }),
  json: CreateLocationFsxOntapRequestSchema,
  response: CreateLocationFsxOntapResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationFsxOpenZfsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateLocationFsxOpenZfs'),
  }),
  json: CreateLocationFsxOpenZfsRequestSchema,
  response: CreateLocationFsxOpenZfsResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationFsxWindowsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateLocationFsxWindows'),
  }),
  json: CreateLocationFsxWindowsRequestSchema,
  response: CreateLocationFsxWindowsResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationHdfsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateLocationHdfs'),
  }),
  json: CreateLocationHdfsRequestSchema,
  response: CreateLocationHdfsResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationNfsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateLocationNfs'),
  }),
  json: CreateLocationNfsRequestSchema,
  response: CreateLocationNfsResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationObjectStorageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateLocationObjectStorage'),
  }),
  json: CreateLocationObjectStorageRequestSchema,
  response: CreateLocationObjectStorageResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationS3Handler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateLocationS3'),
  }),
  json: CreateLocationS3RequestSchema,
  response: CreateLocationS3ResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationSmbHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateLocationSmb'),
  }),
  json: CreateLocationSmbRequestSchema,
  response: CreateLocationSmbResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.CreateTask'),
  }),
  json: CreateTaskRequestSchema,
  response: CreateTaskResponseSchema,
})

export const postXAmzTargetFmrsServiceDeleteAgentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DeleteAgent'),
  }),
  json: DeleteAgentRequestSchema,
  response: DeleteAgentResponseSchema,
})

export const postXAmzTargetFmrsServiceDeleteLocationHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DeleteLocation'),
  }),
  json: DeleteLocationRequestSchema,
  response: DeleteLocationResponseSchema,
})

export const postXAmzTargetFmrsServiceDeleteTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DeleteTask'),
  }),
  json: DeleteTaskRequestSchema,
  response: DeleteTaskResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeAgentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeAgent'),
  }),
  json: DescribeAgentRequestSchema,
  response: DescribeAgentResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationEfsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeLocationEfs'),
  }),
  json: DescribeLocationEfsRequestSchema,
  response: DescribeLocationEfsResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxLustreHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeLocationFsxLustre'),
  }),
  json: DescribeLocationFsxLustreRequestSchema,
  response: DescribeLocationFsxLustreResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxOntapHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeLocationFsxOntap'),
  }),
  json: DescribeLocationFsxOntapRequestSchema,
  response: DescribeLocationFsxOntapResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeLocationFsxOpenZfs'),
  }),
  json: DescribeLocationFsxOpenZfsRequestSchema,
  response: DescribeLocationFsxOpenZfsResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxWindowsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeLocationFsxWindows'),
  }),
  json: DescribeLocationFsxWindowsRequestSchema,
  response: DescribeLocationFsxWindowsResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationHdfsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeLocationHdfs'),
  }),
  json: DescribeLocationHdfsRequestSchema,
  response: DescribeLocationHdfsResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationNfsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeLocationNfs'),
  }),
  json: DescribeLocationNfsRequestSchema,
  response: DescribeLocationNfsResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationObjectStorageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeLocationObjectStorage'),
  }),
  json: DescribeLocationObjectStorageRequestSchema,
  response: DescribeLocationObjectStorageResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationS3Handler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeLocationS3'),
  }),
  json: DescribeLocationS3RequestSchema,
  response: DescribeLocationS3ResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationSmbHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeLocationSmb'),
  }),
  json: DescribeLocationSmbRequestSchema,
  response: DescribeLocationSmbResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeTask'),
  }),
  json: DescribeTaskRequestSchema,
  response: DescribeTaskResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeTaskExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.DescribeTaskExecution'),
  }),
  json: DescribeTaskExecutionRequestSchema,
  response: DescribeTaskExecutionResponseSchema,
})

export const postXAmzTargetFmrsServiceListAgentsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.ListAgents'),
  }),
  json: ListAgentsRequestSchema,
  response: ListAgentsResponseSchema,
})

export const postXAmzTargetFmrsServiceListLocationsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.ListLocations'),
  }),
  json: ListLocationsRequestSchema,
  response: ListLocationsResponseSchema,
})

export const postXAmzTargetFmrsServiceListTagsForResourceHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetFmrsServiceListTaskExecutionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.ListTaskExecutions'),
  }),
  json: ListTaskExecutionsRequestSchema,
  response: ListTaskExecutionsResponseSchema,
})

export const postXAmzTargetFmrsServiceListTasksHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.ListTasks'),
  }),
  json: ListTasksRequestSchema,
  response: ListTasksResponseSchema,
})

export const postXAmzTargetFmrsServiceStartTaskExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.StartTaskExecution'),
  }),
  json: StartTaskExecutionRequestSchema,
  response: StartTaskExecutionResponseSchema,
})

export const postXAmzTargetFmrsServiceTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetFmrsServiceUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateAgentHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.UpdateAgent'),
  }),
  json: UpdateAgentRequestSchema,
  response: UpdateAgentResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateLocationHdfsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.UpdateLocationHdfs'),
  }),
  json: UpdateLocationHdfsRequestSchema,
  response: UpdateLocationHdfsResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateLocationNfsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.UpdateLocationNfs'),
  }),
  json: UpdateLocationNfsRequestSchema,
  response: UpdateLocationNfsResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateLocationObjectStorageHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.UpdateLocationObjectStorage'),
  }),
  json: UpdateLocationObjectStorageRequestSchema,
  response: UpdateLocationObjectStorageResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateLocationSmbHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.UpdateLocationSmb'),
  }),
  json: UpdateLocationSmbRequestSchema,
  response: UpdateLocationSmbResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateTaskHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.UpdateTask'),
  }),
  json: UpdateTaskRequestSchema,
  response: UpdateTaskResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateTaskExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('FmrsService.UpdateTaskExecution'),
  }),
  json: UpdateTaskExecutionRequestSchema,
  response: UpdateTaskExecutionResponseSchema,
})
