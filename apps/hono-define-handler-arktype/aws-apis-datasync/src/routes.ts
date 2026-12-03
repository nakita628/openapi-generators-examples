import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CancelTaskExecutionResponseSchema = type({})

export type CancelTaskExecutionResponse = typeof CancelTaskExecutionResponseSchema.infer

export const TaskExecutionArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]*:[0-9]{12}:task\/task-[0-9a-f]{17}\/execution\/exec-[0-9a-f]{17}$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TaskExecutionArn = typeof TaskExecutionArnSchema.infer

export const CancelTaskExecutionRequestSchema = type({
  TaskExecutionArn: type(TaskExecutionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task execution to stop.'),
  ),
}).describe('CancelTaskExecutionRequest')

export type CancelTaskExecutionRequest = typeof CancelTaskExecutionRequestSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InternalExceptionSchema = type('unknown')

export type InternalException = typeof InternalExceptionSchema.infer

export const AgentArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]+:[0-9]{12}:agent\/agent-[0-9a-z]{17}$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type AgentArn = typeof AgentArnSchema.infer

export const CreateAgentResponseSchema = type({
  'AgentArn?': type(AgentArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the agent. Use the <code>ListAgents</code> operation to return a list of agents for your account and Amazon Web Services Region.',
    ),
  ),
}).describe('CreateAgentResponse')

export type CreateAgentResponse = typeof CreateAgentResponseSchema.infer

export const ActivationKeySchema = type('string')
  .and(/[A-Z0-9]{5}(-[A-Z0-9]{5}){4}/)
  .narrow((data, ctx) => [...data].length <= 29 || ctx.mustBe('at most 29 characters'))

export type ActivationKey = typeof ActivationKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^[a-zA-Z0-9\s+=._:@\/-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagKeySchema = type('string')
  .and(/^[a-zA-Z0-9\s+=._:\/-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagListEntrySchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe('The key for an Amazon Web Services resource tag.'),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe('The value for an Amazon Web Services resource tag.'),
  ),
}).describe(
  "A key-value pair representing a single tag that's been applied to an Amazon Web Services resource.",
)

export type TagListEntry = typeof TagListEntrySchema.infer

export const InputTagListSchema = type(type(TagListEntrySchema).array()).and(
  type('0 <= unknown[] <= 50'),
)

export type InputTagList = typeof InputTagListSchema.infer

export const VpcEndpointIdSchema = type('string').and(/^vpce-[0-9a-f]{17}$/)

export type VpcEndpointId = typeof VpcEndpointIdSchema.infer

export const Ec2SubnetArnSchema = type('string')
  .and(/^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):ec2:[a-z\-0-9]*:[0-9]{12}:subnet\/.*$/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Ec2SubnetArn = typeof Ec2SubnetArnSchema.infer

export const PLSubnetArnListSchema = type(type(Ec2SubnetArnSchema).array()).and(
  type('unknown[] == 1'),
)

export type PLSubnetArnList = typeof PLSubnetArnListSchema.infer

export const Ec2SecurityGroupArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):ec2:[a-z\-0-9]*:[0-9]{12}:security-group\/.*$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Ec2SecurityGroupArn = typeof Ec2SecurityGroupArnSchema.infer

export const PLSecurityGroupArnListSchema = type(type(Ec2SecurityGroupArnSchema).array()).and(
  type('unknown[] == 1'),
)

export type PLSecurityGroupArnList = typeof PLSecurityGroupArnListSchema.infer

export const CreateAgentRequestSchema = type({
  ActivationKey: type(ActivationKeySchema).and(
    type('unknown').describe(
      '<p>Your agent activation key. You can get the activation key either by sending an HTTP GET request with redirects that enable you to get the agent IP address (port 80). Alternatively, you can get it from the DataSync console.</p> <p>The redirect URL returned in the response provides you the activation key for your agent in the query string parameter <code>activationKey</code>. It might also include other activation-related parameters; however, these are merely defaults. The arguments you pass to this API call determine the actual configuration of your agent.</p> <p>For more information, see Activating an Agent in the <i>DataSync User Guide.</i> </p>',
    ),
  ),
  'AgentName?': type(TagValueSchema).and(
    type('unknown').describe(
      'The name you configured for your agent. This value is a text reference that is used to identify the agent in the console.',
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      '<p>The key-value pair that represents the tag that you want to associate with the agent. The value can be an empty string. This value helps you manage, filter, and search for your agents.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. </p> </note>',
    ),
  ),
  'VpcEndpointId?': type(VpcEndpointIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the VPC (virtual private cloud) endpoint that the agent has access to. This is the client-side VPC endpoint, also called a PrivateLink. If you don\'t have a PrivateLink VPC endpoint, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/endpoint-service.html#create-endpoint-service">Creating a VPC Endpoint Service Configuration</a> in the Amazon VPC User Guide.</p> <p>VPC endpoint ID looks like this: <code>vpce-01234d5aff67890e1</code>.</p>',
    ),
  ),
  'SubnetArns?': type(PLSubnetArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the subnets in which DataSync will create elastic network interfaces for each data transfer task. The agent that runs a task must be private. When you start a task that is associated with an agent created in a VPC, or one that has access to an IP address in a VPC, then the task is also private. In this case, DataSync creates four network interfaces for each task in your subnet. For a data transfer to work, the agent must be able to route to all these four network interfaces.',
    ),
  ),
  'SecurityGroupArns?': type(PLSecurityGroupArnListSchema).and(
    type('unknown').describe(
      'The ARNs of the security groups used to protect your data transfer task subnets. See <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_Ec2Config.html#DataSync-Type-Ec2Config-SecurityGroupArns">SecurityGroupArns</a>.',
    ),
  ),
}).describe('CreateAgentRequest')

export type CreateAgentRequest = typeof CreateAgentRequestSchema.infer

export const LocationArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]+:[0-9]{12}:location\/loc-[0-9a-z]{17}$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type LocationArn = typeof LocationArnSchema.infer

export const CreateLocationEfsResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon EFS file system location that you create.',
    ),
  ),
}).describe('CreateLocationEfs')

export type CreateLocationEfsResponse = typeof CreateLocationEfsResponseSchema.infer

export const EfsSubdirectorySchema = type('string')
  .and(/^[a-zA-Z0-9_\-\+\.\/\(\)\p{Zs}]*$/u)
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type EfsSubdirectory = typeof EfsSubdirectorySchema.infer

export const EfsFilesystemArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):elasticfilesystem:[a-z\-0-9]*:[0-9]{12}:file-system\/fs-.*$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type EfsFilesystemArn = typeof EfsFilesystemArnSchema.infer

export const Ec2SecurityGroupArnListSchema = type(type(Ec2SecurityGroupArnSchema).array()).and(
  type('1 <= unknown[] <= 5'),
)

export type Ec2SecurityGroupArnList = typeof Ec2SecurityGroupArnListSchema.infer

export const Ec2ConfigSchema = type({
  SubnetArn: type(Ec2SubnetArnSchema).and(
    type('unknown').describe(
      '<p>Specifies the ARN of a subnet where DataSync creates the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">network interfaces</a> for managing traffic during your transfer.</p> <p>The subnet must be located:</p> <ul> <li> <p>In the same virtual private cloud (VPC) as the Amazon EFS file system.</p> </li> <li> <p>In the same Availability Zone as at least one mount target for the Amazon EFS file system.</p> </li> </ul> <note> <p>You don\'t need to specify a subnet that includes a file system mount target.</p> </note>',
    ),
  ),
  SecurityGroupArns: type(Ec2SecurityGroupArnListSchema).and(
    type('unknown').describe(
      "Specifies the Amazon Resource Names (ARNs) of the security groups associated with an Amazon EFS file system's mount target.",
    ),
  ),
}).describe(
  'The subnet and security groups that DataSync uses to access your Amazon EFS file system.',
)

export type Ec2Config = typeof Ec2ConfigSchema.infer

export const EfsAccessPointArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):elasticfilesystem:[a-z\-0-9]+:[0-9]{12}:access-point\/fsap-[0-9a-f]{8,40}$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type EfsAccessPointArn = typeof EfsAccessPointArnSchema.infer

export const IamRoleArnSchema = type('string')
  .and(/^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):iam::[0-9]{12}:role\/.*$/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type IamRoleArn = typeof IamRoleArnSchema.infer

export const EfsInTransitEncryptionSchema = type("'NONE' | 'TLS1_2'")

export type EfsInTransitEncryption = typeof EfsInTransitEncryptionSchema.infer

export const CreateLocationEfsRequestSchema = type({
  'Subdirectory?': type(EfsSubdirectorySchema).and(
    type('unknown').describe(
      '<p>Specifies a mount path for your Amazon EFS file system. This is where DataSync reads or writes data (depending on if this is a source or destination location). By default, DataSync uses the root directory, but you can also include subdirectories.</p> <note> <p>You must specify a value with forward slashes (for example, <code>/path/to/folder</code>).</p> </note>',
    ),
  ),
  EfsFilesystemArn: type(EfsFilesystemArnSchema).and(
    type('unknown').describe('Specifies the ARN for the Amazon EFS file system.'),
  ),
  Ec2Config: type(Ec2ConfigSchema).and(
    type('unknown').describe(
      'Specifies the subnet and security groups DataSync uses to access your Amazon EFS file system.',
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      'Specifies the key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
    ),
  ),
  'AccessPointArn?': type(EfsAccessPointArnSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Name (ARN) of the access point that DataSync uses to access the Amazon EFS file system.',
    ),
  ),
  'FileSystemAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'Specifies an Identity and Access Management (IAM) role that DataSync assumes when mounting the Amazon EFS file system.',
    ),
  ),
  'InTransitEncryption?': type(EfsInTransitEncryptionSchema).and(
    type('unknown').describe(
      '<p>Specifies whether you want DataSync to use Transport Layer Security (TLS) 1.2 encryption when it copies data to or from the Amazon EFS file system.</p> <p>If you specify an access point using <code>AccessPointArn</code> or an IAM role using <code>FileSystemAccessRoleArn</code>, you must set this parameter to <code>TLS1_2</code>.</p>',
    ),
  ),
}).describe('CreateLocationEfsRequest')

export type CreateLocationEfsRequest = typeof CreateLocationEfsRequestSchema.infer

export const CreateLocationFsxLustreResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the FSx for Lustre file system location that's created. ",
    ),
  ),
})

export type CreateLocationFsxLustreResponse = typeof CreateLocationFsxLustreResponseSchema.infer

export const FsxFilesystemArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):fsx:[a-z\-0-9]*:[0-9]{12}:file-system\/fs-.*$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type FsxFilesystemArn = typeof FsxFilesystemArnSchema.infer

export const FsxLustreSubdirectorySchema = type('string')
  .and(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u)
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type FsxLustreSubdirectory = typeof FsxLustreSubdirectorySchema.infer

export const CreateLocationFsxLustreRequestSchema = type({
  FsxFilesystemArn: type(FsxFilesystemArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the FSx for Lustre file system.'),
  ),
  SecurityGroupArns: type(Ec2SecurityGroupArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the security groups that are used to configure the FSx for Lustre file system.',
    ),
  ),
  'Subdirectory?': type(FsxLustreSubdirectorySchema).and(
    type('unknown').describe(
      "A subdirectory in the location's path. This subdirectory in the FSx for Lustre file system is used to read data from the FSx for Lustre source location or write data to the FSx for Lustre destination.",
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      'The key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
    ),
  ),
})

export type CreateLocationFsxLustreRequest = typeof CreateLocationFsxLustreRequestSchema.infer

export const CreateLocationFsxOntapResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'Specifies the ARN of the FSx for ONTAP file system location that you create.',
    ),
  ),
})

export type CreateLocationFsxOntapResponse = typeof CreateLocationFsxOntapResponseSchema.infer

export const NfsVersionSchema = type("'AUTOMATIC' | 'NFS3' | 'NFS4_0' | 'NFS4_1'")

export type NfsVersion = typeof NfsVersionSchema.infer

export const NfsMountOptionsSchema = type({
  'Version?': type(NfsVersionSchema).and(
    type('unknown').describe(
      '<p>Specifies the NFS version that you want DataSync to use when mounting your NFS share. If the server refuses to use the version specified, the task fails.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>AUTOMATIC</code> (default): DataSync chooses NFS version 4.1.</p> </li> <li> <p> <code>NFS3</code>: Stateless protocol version that allows for asynchronous writes on the server.</p> </li> <li> <p> <code>NFSv4_0</code>: Stateful, firewall-friendly protocol version that supports delegations and pseudo file systems.</p> </li> <li> <p> <code>NFSv4_1</code>: Stateful protocol version that supports sessions, directory delegations, and parallel data processing. NFS version 4.1 also includes all features available in version 4.0.</p> </li> </ul> <note> <p>DataSync currently only supports NFS version 3 with Amazon FSx for NetApp ONTAP locations.</p> </note>',
    ),
  ),
}).describe('Specifies how DataSync can access a location using the NFS protocol.')

export type NfsMountOptions = typeof NfsMountOptionsSchema.infer

export const FsxProtocolNfsSchema = type({ 'MountOptions?': NfsMountOptionsSchema }).describe(
  'Specifies the Network File System (NFS) protocol configuration that DataSync uses to access your Amazon FSx for OpenZFS or Amazon FSx for NetApp ONTAP file system.',
)

export type FsxProtocolNfs = typeof FsxProtocolNfsSchema.infer

export const SmbDomainSchema = type('string')
  .and(/^[A-Za-z0-9]((\.|-+)?[A-Za-z0-9]){0,252}$/)
  .narrow((data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'))

export type SmbDomain = typeof SmbDomainSchema.infer

export const SmbVersionSchema = type("'AUTOMATIC' | 'SMB2' | 'SMB3' | 'SMB1' | 'SMB2_0'")

export type SmbVersion = typeof SmbVersionSchema.infer

export const SmbMountOptionsSchema = type({
  'Version?': type(SmbVersionSchema).and(
    type('unknown').describe(
      '<p>By default, DataSync automatically chooses an SMB protocol version based on negotiation with your SMB file server. You also can configure DataSync to use a specific SMB version, but we recommend doing this only if DataSync has trouble negotiating with the SMB file server automatically.</p> <p>These are the following options for configuring the SMB version:</p> <ul> <li> <p> <code>AUTOMATIC</code> (default): DataSync and the SMB file server negotiate a protocol version that they mutually support. (DataSync supports SMB versions 1.0 and later.)</p> <p>This is the recommended option. If you instead choose a specific version that your file server doesn\'t support, you may get an <code>Operation Not Supported</code> error.</p> </li> <li> <p> <code>SMB3</code>: Restricts the protocol negotiation to only SMB version 3.0.2.</p> </li> <li> <p> <code>SMB2</code>: Restricts the protocol negotiation to only SMB version 2.1.</p> </li> <li> <p> <code>SMB2_0</code>: Restricts the protocol negotiation to only SMB version 2.0.</p> </li> <li> <p> <code>SMB1</code>: Restricts the protocol negotiation to only SMB version 1.0.</p> <note> <p>The <code>SMB1</code> option isn\'t available when <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_CreateLocationFsxOntap.html">creating an Amazon FSx for NetApp ONTAP location</a>.</p> </note> </li> </ul>',
    ),
  ),
}).describe(
  'Specifies the version of the Server Message Block (SMB) protocol that DataSync uses to access an SMB file server.',
)

export type SmbMountOptions = typeof SmbMountOptionsSchema.infer

export const SmbPasswordSchema = type('string')
  .and(/^.{0,104}$/)
  .narrow((data, ctx) => [...data].length <= 104 || ctx.mustBe('at most 104 characters'))

export type SmbPassword = typeof SmbPasswordSchema.infer

export const SmbUserSchema = type('string')
  .and(/^[^\x5B\x5D\\/:;|=,+*?]{1,104}$/)
  .narrow((data, ctx) => [...data].length <= 104 || ctx.mustBe('at most 104 characters'))

export type SmbUser = typeof SmbUserSchema.infer

export const FsxProtocolSmbSchema = type({
  'Domain?': type(SmbDomainSchema).and(
    type('unknown').describe(
      'Specifies the fully qualified domain name (FQDN) of the Microsoft Active Directory that your storage virtual machine (SVM) belongs to.',
    ),
  ),
  'MountOptions?': SmbMountOptionsSchema,
  Password: type(SmbPasswordSchema).and(
    type('unknown').describe(
      'Specifies the password of a user who has permission to access your SVM.',
    ),
  ),
  User: type(SmbUserSchema).and(
    type('unknown').describe(
      '<p>Specifies a user name that can mount the location and access the files, folders, and metadata that you need in the SVM.</p> <p>If you provide a user in your Active Directory, note the following:</p> <ul> <li> <p>If you\'re using Directory Service for Microsoft Active Directory, the user must be a member of the Amazon Web Services Delegated FSx Administrators group.</p> </li> <li> <p>If you\'re using a self-managed Active Directory, the user must be a member of either the Domain Admins group or a custom group that you specified for file system administration when you created your file system.</p> </li> </ul> <p>Make sure that the user has the permissions it needs to copy the data you want:</p> <ul> <li> <p> <code>SE_TCB_NAME</code>: Required to set object ownership and file metadata. With this privilege, you also can copy NTFS discretionary access lists (DACLs).</p> </li> <li> <p> <code>SE_SECURITY_NAME</code>: May be needed to copy NTFS system access control lists (SACLs). This operation specifically requires the Windows privilege, which is granted to members of the Domain Admins group. If you configure your task to copy SACLs, make sure that the user has the required privileges. For information about copying SACLs, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-task.html#configure-ownership-and-permissions">Ownership and permissions-related options</a>.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Specifies the Server Message Block (SMB) protocol configuration that DataSync uses to access your Amazon FSx for NetApp ONTAP file system. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-ontap-location.html#create-ontap-location-access">Accessing FSx for ONTAP file systems</a>.',
)

export type FsxProtocolSmb = typeof FsxProtocolSmbSchema.infer

export const FsxProtocolSchema = type({
  'NFS?': type(FsxProtocolNfsSchema).and(
    type('unknown').describe(
      "Specifies the Network File System (NFS) protocol configuration that DataSync uses to access your FSx for OpenZFS file system or FSx for ONTAP file system's storage virtual machine (SVM).",
    ),
  ),
  'SMB?': type(FsxProtocolSmbSchema).and(
    type('unknown').describe(
      "Specifies the Server Message Block (SMB) protocol configuration that DataSync uses to access your FSx for ONTAP file system's SVM.",
    ),
  ),
}).describe(
  'Specifies the data transfer protocol that DataSync uses to access your Amazon FSx file system.',
)

export type FsxProtocol = typeof FsxProtocolSchema.infer

export const StorageVirtualMachineArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):fsx:[a-z\-0-9]+:[0-9]{12}:storage-virtual-machine\/fs-[0-9a-f]+\/svm-[0-9a-f]{17,}$/,
  )
  .narrow((data, ctx) => [...data].length <= 162 || ctx.mustBe('at most 162 characters'))

export type StorageVirtualMachineArn = typeof StorageVirtualMachineArnSchema.infer

export const FsxOntapSubdirectorySchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FsxOntapSubdirectory = typeof FsxOntapSubdirectorySchema.infer

export const CreateLocationFsxOntapRequestSchema = type({
  Protocol: FsxProtocolSchema,
  SecurityGroupArns: type(Ec2SecurityGroupArnListSchema).and(
    type('unknown').describe(
      "<p>Specifies the Amazon EC2 security groups that provide access to your file system's preferred subnet.</p> <p>The security groups must allow outbound traffic on the following ports (depending on the protocol you use):</p> <ul> <li> <p> <b>Network File System (NFS)</b>: TCP ports 111, 635, and 2049</p> </li> <li> <p> <b>Server Message Block (SMB)</b>: TCP port 445</p> </li> </ul> <p>Your file system's security groups must also allow inbound traffic on the same ports.</p>",
    ),
  ),
  StorageVirtualMachineArn: type(StorageVirtualMachineArnSchema).and(
    type('unknown').describe(
      'Specifies the ARN of the storage virtual machine (SVM) in your file system where you want to copy data to or from.',
    ),
  ),
  'Subdirectory?': type(FsxOntapSubdirectorySchema).and(
    type('unknown').describe(
      "<p>Specifies a path to the file share in the SVM where you'll copy your data.</p> <p>You can specify a junction path (also known as a mount point), qtree path (for NFS file shares), or share name (for SMB file shares). For example, your mount path might be <code>/vol1</code>, <code>/vol1/tree1</code>, or <code>/share1</code>.</p> <note> <p>Don't specify a junction path in the SVM's root volume. For more information, see <a href=\"https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-svms.html\">Managing FSx for ONTAP storage virtual machines</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p> </note>",
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
    ),
  ),
})

export type CreateLocationFsxOntapRequest = typeof CreateLocationFsxOntapRequestSchema.infer

export const CreateLocationFsxOpenZfsResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'The ARN of the FSx for OpenZFS file system location that you created.',
    ),
  ),
})

export type CreateLocationFsxOpenZfsResponse = typeof CreateLocationFsxOpenZfsResponseSchema.infer

export const FsxOpenZfsSubdirectorySchema = type('string')
  .and(/^[^\u0000\u0085\u2028\u2029\r\n]{1,4096}$/)
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type FsxOpenZfsSubdirectory = typeof FsxOpenZfsSubdirectorySchema.infer

export const CreateLocationFsxOpenZfsRequestSchema = type({
  FsxFilesystemArn: type(FsxFilesystemArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the FSx for OpenZFS file system.'),
  ),
  Protocol: type(FsxProtocolSchema).and(
    type('unknown').describe('The type of protocol that DataSync uses to access your file system.'),
  ),
  SecurityGroupArns: type(Ec2SecurityGroupArnListSchema).and(
    type('unknown').describe(
      'The ARNs of the security groups that are used to configure the FSx for OpenZFS file system.',
    ),
  ),
  'Subdirectory?': type(FsxOpenZfsSubdirectorySchema).and(
    type('unknown').describe(
      "A subdirectory in the location's path that must begin with <code>/fsx</code>. DataSync uses this subdirectory to read or write data (depending on whether the file system is a source or destination location).",
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      'The key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
    ),
  ),
})

export type CreateLocationFsxOpenZfsRequest = typeof CreateLocationFsxOpenZfsRequestSchema.infer

export const CreateLocationFsxWindowsResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'The ARN of the FSx for Windows File Server file system location you created.',
    ),
  ),
})

export type CreateLocationFsxWindowsResponse = typeof CreateLocationFsxWindowsResponseSchema.infer

export const FsxWindowsSubdirectorySchema = type('string')
  .and(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u)
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type FsxWindowsSubdirectory = typeof FsxWindowsSubdirectorySchema.infer

export const CreateLocationFsxWindowsRequestSchema = type({
  'Subdirectory?': type(FsxWindowsSubdirectorySchema).and(
    type('unknown').describe(
      'Specifies a mount path for your file system using forward slashes. This is where DataSync reads or writes data (depending on if this is a source or destination location).',
    ),
  ),
  FsxFilesystemArn: type(FsxFilesystemArnSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Name (ARN) for the FSx for Windows File Server file system.',
    ),
  ),
  SecurityGroupArns: type(Ec2SecurityGroupArnListSchema).and(
    type('unknown').describe(
      "<p>Specifies the ARNs of the security groups that provide access to your file system's preferred subnet.</p> <note> <p>If you choose a security group that doesn't allow connections from within itself, do one of the following:</p> <ul> <li> <p>Configure the security group to allow it to communicate within itself.</p> </li> <li> <p>Choose a different security group that can communicate with the mount target's security group.</p> </li> </ul> </note>",
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
    ),
  ),
  User: type(SmbUserSchema).and(
    type('unknown').describe(
      '<p>Specifies the user who has the permissions to access files and folders in the file system.</p> <p>For information about choosing a user name that ensures sufficient permissions to files, folders, and metadata, see <a href="create-fsx-location.html#FSxWuser">user</a>.</p>',
    ),
  ),
  'Domain?': type(SmbDomainSchema).and(
    type('unknown').describe(
      'Specifies the name of the Windows domain that the FSx for Windows File Server belongs to.',
    ),
  ),
  Password: type(SmbPasswordSchema).and(
    type('unknown').describe(
      'Specifies the password of the user who has the permissions to access files and folders in the file system.',
    ),
  ),
})

export type CreateLocationFsxWindowsRequest = typeof CreateLocationFsxWindowsRequestSchema.infer

export const CreateLocationHdfsResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe("The ARN of the source HDFS cluster location that's created. "),
  ),
})

export type CreateLocationHdfsResponse = typeof CreateLocationHdfsResponseSchema.infer

export const HdfsSubdirectorySchema = type('string')
  .and(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u)
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type HdfsSubdirectory = typeof HdfsSubdirectorySchema.infer

export const HdfsServerHostnameSchema = type('string')
  .and(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type HdfsServerHostname = typeof HdfsServerHostnameSchema.infer

export const HdfsServerPortSchema = type('number.integer >= 1 & number.integer <= 65536')

export type HdfsServerPort = typeof HdfsServerPortSchema.infer

export const HdfsNameNodeSchema = type({
  Hostname: type(HdfsServerHostnameSchema).and(
    type('unknown').describe(
      "The hostname of the NameNode in the HDFS cluster. This value is the IP address or Domain Name Service (DNS) name of the NameNode. An agent that's installed on-premises uses this hostname to communicate with the NameNode in the network.",
    ),
  ),
  Port: type(HdfsServerPortSchema).and(
    type('unknown').describe('The port that the NameNode uses to listen to client requests.'),
  ),
}).describe(
  "The NameNode of the Hadoop Distributed File System (HDFS). The NameNode manages the file system's namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes.",
)

export type HdfsNameNode = typeof HdfsNameNodeSchema.infer

export const HdfsNameNodeListSchema = type(type(HdfsNameNodeSchema).array()).and(
  type('unknown[] >= 1'),
)

export type HdfsNameNodeList = typeof HdfsNameNodeListSchema.infer

export const HdfsBlockSizeSchema = type('number.integer >= 1048576 & number.integer <= 1073741824')

export type HdfsBlockSize = typeof HdfsBlockSizeSchema.infer

export const HdfsReplicationFactorSchema = type('number.integer >= 1 & number.integer <= 512')

export type HdfsReplicationFactor = typeof HdfsReplicationFactorSchema.infer

export const KmsKeyProviderUriSchema = type('string')
  .and(
    /^kms:\/\/http[s]?@(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9]))*:[0-9]{1,5}\/kms$/,
  )
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type KmsKeyProviderUri = typeof KmsKeyProviderUriSchema.infer

export const HdfsRpcProtectionSchema = type(
  "'DISABLED' | 'AUTHENTICATION' | 'INTEGRITY' | 'PRIVACY'",
)

export type HdfsRpcProtection = typeof HdfsRpcProtectionSchema.infer

export const HdfsDataTransferProtectionSchema = type(
  "'DISABLED' | 'AUTHENTICATION' | 'INTEGRITY' | 'PRIVACY'",
)

export type HdfsDataTransferProtection = typeof HdfsDataTransferProtectionSchema.infer

export const QopConfigurationSchema = type({
  'RpcProtection?': type(HdfsRpcProtectionSchema).and(
    type('unknown').describe(
      'The RPC protection setting configured on the HDFS cluster. This setting corresponds to your <code>hadoop.rpc.protection</code> setting in your <code>core-site.xml</code> file on your Hadoop cluster.',
    ),
  ),
  'DataTransferProtection?': type(HdfsDataTransferProtectionSchema).and(
    type('unknown').describe(
      'The data transfer protection setting configured on the HDFS cluster. This setting corresponds to your <code>dfs.data.transfer.protection</code> setting in the <code>hdfs-site.xml</code> file on your Hadoop cluster.',
    ),
  ),
}).describe(
  'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer privacy settings configured on the Hadoop Distributed File System (HDFS) cluster.',
)

export type QopConfiguration = typeof QopConfigurationSchema.infer

export const HdfsAuthenticationTypeSchema = type("'SIMPLE' | 'KERBEROS'")

export type HdfsAuthenticationType = typeof HdfsAuthenticationTypeSchema.infer

export const HdfsUserSchema = type('string')
  .and(/^[_.A-Za-z0-9][-_.A-Za-z0-9]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type HdfsUser = typeof HdfsUserSchema.infer

export const KerberosPrincipalSchema = type('string')
  .and(/^.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type KerberosPrincipal = typeof KerberosPrincipalSchema.infer

export const KerberosKeytabFileSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
)

export type KerberosKeytabFile = typeof KerberosKeytabFileSchema.infer

export const KerberosKrb5ConfFileSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
)

export type KerberosKrb5ConfFile = typeof KerberosKrb5ConfFileSchema.infer

export const AgentArnListSchema = type(type(AgentArnSchema).array()).and(
  type('1 <= unknown[] <= 4'),
)

export type AgentArnList = typeof AgentArnListSchema.infer

export const CreateLocationHdfsRequestSchema = type({
  'Subdirectory?': type(HdfsSubdirectorySchema).and(
    type('unknown').describe(
      "A subdirectory in the HDFS cluster. This subdirectory is used to read data from or write data to the HDFS cluster. If the subdirectory isn't specified, it will default to <code>/</code>.",
    ),
  ),
  NameNodes: type(HdfsNameNodeListSchema).and(
    type('unknown').describe(
      'The NameNode that manages the HDFS namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes. You can use only one NameNode.',
    ),
  ),
  'BlockSize?': type(HdfsBlockSizeSchema).and(
    type('unknown').describe(
      'The size of data blocks to write into the HDFS cluster. The block size must be a multiple of 512 bytes. The default block size is 128 mebibytes (MiB).',
    ),
  ),
  'ReplicationFactor?': type(HdfsReplicationFactorSchema).and(
    type('unknown').describe(
      'The number of DataNodes to replicate the data to when writing to the HDFS cluster. By default, data is replicated to three DataNodes.',
    ),
  ),
  'KmsKeyProviderUri?': type(KmsKeyProviderUriSchema).and(
    type('unknown').describe("The URI of the HDFS cluster's Key Management Server (KMS). "),
  ),
  'QopConfiguration?': type(QopConfigurationSchema).and(
    type('unknown').describe(
      "The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer protection settings configured on the Hadoop Distributed File System (HDFS) cluster. If <code>QopConfiguration</code> isn't specified, <code>RpcProtection</code> and <code>DataTransferProtection</code> default to <code>PRIVACY</code>. If you set <code>RpcProtection</code> or <code>DataTransferProtection</code>, the other parameter assumes the same value. ",
    ),
  ),
  AuthenticationType: type(HdfsAuthenticationTypeSchema).and(
    type('unknown').describe(
      'The type of authentication used to determine the identity of the user. ',
    ),
  ),
  'SimpleUser?': type(HdfsUserSchema).and(
    type('unknown').describe(
      '<p>The user name used to identify the client on the host operating system. </p> <note> <p>If <code>SIMPLE</code> is specified for <code>AuthenticationType</code>, this parameter is required. </p> </note>',
    ),
  ),
  'KerberosPrincipal?': type(KerberosPrincipalSchema).and(
    type('unknown').describe(
      '<p>The Kerberos principal with access to the files and folders on the HDFS cluster. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required.</p> </note>',
    ),
  ),
  'KerberosKeytab?': type(KerberosKeytabFileSchema).and(
    type('unknown').describe(
      "<p>The Kerberos key table (keytab) that contains mappings between the defined Kerberos principal and the encrypted keys. You can load the keytab from a file by providing the file's address. If you're using the CLI, it performs base64 encoding for you. Otherwise, provide the base64-encoded text. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required. </p> </note>",
    ),
  ),
  'KerberosKrb5Conf?': type(KerberosKrb5ConfFileSchema).and(
    type('unknown').describe(
      "<p>The <code>krb5.conf</code> file that contains the Kerberos configuration information. You can load the <code>krb5.conf</code> file by providing the file's address. If you're using the CLI, it performs the base64 encoding for you. Otherwise, provide the base64-encoded text. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required.</p> </note>",
    ),
  ),
  AgentArns: type(AgentArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the agents that are used to connect to the HDFS cluster.',
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources. ',
    ),
  ),
})

export type CreateLocationHdfsRequest = typeof CreateLocationHdfsRequestSchema.infer

export const CreateLocationNfsResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source NFS file system location that is created.',
    ),
  ),
}).describe('CreateLocationNfsResponse')

export type CreateLocationNfsResponse = typeof CreateLocationNfsResponseSchema.infer

export const NfsSubdirectorySchema = type('string')
  .and(/^[a-zA-Z0-9_\-\+\.\/\(\)\p{Zs}]+$/u)
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type NfsSubdirectory = typeof NfsSubdirectorySchema.infer

export const ServerHostnameSchema = type('string')
  .and(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type ServerHostname = typeof ServerHostnameSchema.infer

export const OnPremConfigSchema = type({
  AgentArns: type(AgentArnListSchema).and(
    type('unknown').describe('ARNs of the agents to use for an NFS location.'),
  ),
}).describe(
  'A list of Amazon Resource Names (ARNs) of agents to use for a Network File System (NFS) location.',
)

export type OnPremConfig = typeof OnPremConfigSchema.infer

export const CreateLocationNfsRequestSchema = type({
  Subdirectory: type(NfsSubdirectorySchema).and(
    type('unknown').describe(
      '<p>The subdirectory in the NFS file system that is used to read data from the NFS source location or write data to the NFS destination. The NFS path should be a path that\'s exported by the NFS server, or a subdirectory of that path. The path should be such that it can be mounted by other NFS clients in your network. </p> <p>To see all the paths exported by your NFS server, run "<code>showmount -e nfs-server-name</code>" from an NFS client that has access to your server. You can specify any directory that appears in the results, and any subdirectory of that directory. Ensure that the NFS export is accessible without Kerberos authentication. </p> <p>To transfer all the data in the folder you specified, DataSync needs to have permissions to read all the data. To ensure this, either configure the NFS export with <code>no_root_squash,</code> or ensure that the permissions for all of the files that you want DataSync allow read access for all users. Doing either enables the agent to read the files. For the agent to access directories, you must additionally enable all execute access.</p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <p>For information about NFS export configuration, see 18.7. The /etc/exports Configuration File in the Red Hat Enterprise Linux documentation.</p>',
    ),
  ),
  ServerHostname: type(ServerHostnameSchema).and(
    type('unknown').describe(
      '<p>The name of the NFS server. This value is the IP address or Domain Name Service (DNS) name of the NFS server. An agent that is installed on-premises uses this hostname to mount the NFS server in a network. </p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <note> <p>This name must either be DNS-compliant or must be an IP version 4 (IPv4) address.</p> </note>',
    ),
  ),
  OnPremConfig: type(OnPremConfigSchema).and(
    type('unknown').describe(
      '<p>Contains a list of Amazon Resource Names (ARNs) of agents that are used to connect to an NFS server. </p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p>',
    ),
  ),
  'MountOptions?': type(NfsMountOptionsSchema).and(
    type('unknown').describe(
      'The NFS mount options that DataSync can use to mount your NFS share.',
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources.',
    ),
  ),
}).describe('CreateLocationNfsRequest')

export type CreateLocationNfsRequest = typeof CreateLocationNfsRequestSchema.infer

export const CreateLocationObjectStorageResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'Specifies the ARN of the object storage system location that you create.',
    ),
  ),
}).describe('CreateLocationObjectStorageResponse')

export type CreateLocationObjectStorageResponse =
  typeof CreateLocationObjectStorageResponseSchema.infer

export const ObjectStorageServerPortSchema = type('number.integer >= 1 & number.integer <= 65536')

export type ObjectStorageServerPort = typeof ObjectStorageServerPortSchema.infer

export const ObjectStorageServerProtocolSchema = type("'HTTPS' | 'HTTP'")

export type ObjectStorageServerProtocol = typeof ObjectStorageServerProtocolSchema.infer

export const S3SubdirectorySchema = type('string')
  .and(/^[a-zA-Z0-9_\-\+\.\/\(\)\p{Zs}]*$/u)
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type S3Subdirectory = typeof S3SubdirectorySchema.infer

export const ObjectStorageBucketNameSchema = type('string')
  .and(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type ObjectStorageBucketName = typeof ObjectStorageBucketNameSchema.infer

export const ObjectStorageAccessKeySchema = type('string')
  .and(/^.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ObjectStorageAccessKey = typeof ObjectStorageAccessKeySchema.infer

export const ObjectStorageSecretKeySchema = type('string')
  .and(/^.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type ObjectStorageSecretKey = typeof ObjectStorageSecretKeySchema.infer

export const ObjectStorageCertificateSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'),
)

export type ObjectStorageCertificate = typeof ObjectStorageCertificateSchema.infer

export const CreateLocationObjectStorageRequestSchema = type({
  ServerHostname: type(ServerHostnameSchema).and(
    type('unknown').describe(
      'Specifies the domain name or IP address of the object storage server. A DataSync agent uses this hostname to mount the object storage server in a network.',
    ),
  ),
  'ServerPort?': type(ObjectStorageServerPortSchema).and(
    type('unknown').describe(
      'Specifies the port that your object storage server accepts inbound network traffic on (for example, port 443).',
    ),
  ),
  'ServerProtocol?': type(ObjectStorageServerProtocolSchema).and(
    type('unknown').describe(
      'Specifies the protocol that your object storage server uses to communicate.',
    ),
  ),
  'Subdirectory?': type(S3SubdirectorySchema).and(
    type('unknown').describe(
      'Specifies the object prefix for your object storage server. If this is a source location, DataSync only copies objects with this prefix. If this is a destination location, DataSync writes all objects with this prefix. ',
    ),
  ),
  BucketName: type(ObjectStorageBucketNameSchema).and(
    type('unknown').describe(
      'Specifies the name of the object storage bucket involved in the transfer.',
    ),
  ),
  'AccessKey?': type(ObjectStorageAccessKeySchema).and(
    type('unknown').describe(
      'Specifies the access key (for example, a user name) if credentials are required to authenticate with the object storage server.',
    ),
  ),
  'SecretKey?': type(ObjectStorageSecretKeySchema).and(
    type('unknown').describe(
      'Specifies the secret key (for example, a password) if credentials are required to authenticate with the object storage server.',
    ),
  ),
  AgentArns: type(AgentArnListSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Names (ARNs) of the DataSync agents that can securely connect with your location.',
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      'Specifies the key-value pair that represents a tag that you want to add to the resource. Tags can help you manage, filter, and search for your resources. We recommend creating a name tag for your location.',
    ),
  ),
  'ServerCertificate?': type(ObjectStorageCertificateSchema).and(
    type('unknown').describe(
      '<p>Specifies a certificate to authenticate with an object storage system that uses a private or self-signed certificate authority (CA). You must specify a Base64-encoded <code>.pem</code> file (for example, <code>file:///home/user/.ssh/storage_sys_certificate.pem</code>). The certificate can be up to 32768 bytes (before Base64 encoding).</p> <p>To use this parameter, configure <code>ServerProtocol</code> to <code>HTTPS</code>.</p>',
    ),
  ),
}).describe('CreateLocationObjectStorageRequest')

export type CreateLocationObjectStorageRequest =
  typeof CreateLocationObjectStorageRequestSchema.infer

export const CreateLocationS3ResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source Amazon S3 bucket location that is created.',
    ),
  ),
}).describe('CreateLocationS3Response')

export type CreateLocationS3Response = typeof CreateLocationS3ResponseSchema.infer

export const S3BucketArnSchema = type('string')
  .and(/^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):(s3|s3-outposts):[a-z\-0-9]*:[0-9]*:.*$/)
  .narrow((data, ctx) => [...data].length <= 156 || ctx.mustBe('at most 156 characters'))

export type S3BucketArn = typeof S3BucketArnSchema.infer

export const S3StorageClassSchema = type(
  "'STANDARD' | 'STANDARD_IA' | 'ONEZONE_IA' | 'INTELLIGENT_TIERING' | 'GLACIER' | 'DEEP_ARCHIVE' | 'OUTPOSTS' | 'GLACIER_INSTANT_RETRIEVAL'",
)

export type S3StorageClass = typeof S3StorageClassSchema.infer

export const S3ConfigSchema = type({
  BucketAccessRoleArn: type(IamRoleArnSchema).and(
    type('unknown').describe('The ARN of the IAM role for accessing the S3 bucket. '),
  ),
}).describe(
  '<p>The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role used to access an Amazon S3 bucket.</p> <p>For detailed information about using such a role, see Creating a Location for Amazon S3 in the <i>DataSync User Guide</i>.</p>',
)

export type S3Config = typeof S3ConfigSchema.infer

export const CreateLocationS3RequestSchema = type({
  'Subdirectory?': type(S3SubdirectorySchema).and(
    type('unknown').describe(
      'A subdirectory in the Amazon S3 bucket. This subdirectory in Amazon S3 is used to read data from the S3 source location or write data to the S3 destination.',
    ),
  ),
  S3BucketArn: type(S3BucketArnSchema).and(
    type('unknown').describe(
      'The ARN of the Amazon S3 bucket. If the bucket is on an Amazon Web Services Outpost, this must be an access point ARN.',
    ),
  ),
  'S3StorageClass?': type(S3StorageClassSchema).and(
    type('unknown').describe(
      '<p>The Amazon S3 storage class that you want to store your files in when this location is used as a task destination. For buckets in Amazon Web Services Regions, the storage class defaults to Standard. For buckets on Outposts, the storage class defaults to Amazon Web Services S3 Outposts.</p> <p>For more information about S3 storage classes, see <a href="http://aws.amazon.com/s3/storage-classes/">Amazon S3 Storage Classes</a>. Some storage classes have behaviors that can affect your S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with S3 storage classes in DataSync</a>.</p>',
    ),
  ),
  S3Config: S3ConfigSchema,
  'AgentArns?': type(AgentArnListSchema).and(
    type('unknown').describe(
      'If you\'re using DataSync on an Amazon Web Services Outpost, specify the Amazon Resource Names (ARNs) of the DataSync agents deployed on your Outpost. For more information about launching a DataSync agent on an Amazon Web Services Outpost, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/deploy-agents.html#outposts-agent">Deploy your DataSync agent on Outposts</a>.',
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources.',
    ),
  ),
}).describe('CreateLocationS3Request')

export type CreateLocationS3Request = typeof CreateLocationS3RequestSchema.infer

export const CreateLocationSmbResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe('The ARN of the SMB location that you created.'),
  ),
}).describe('CreateLocationSmbResponse')

export type CreateLocationSmbResponse = typeof CreateLocationSmbResponseSchema.infer

export const SmbSubdirectorySchema = type('string')
  .and(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u)
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type SmbSubdirectory = typeof SmbSubdirectorySchema.infer

export const CreateLocationSmbRequestSchema = type({
  Subdirectory: type(SmbSubdirectorySchema).and(
    type('unknown').describe(
      '<p>Specifies the name of the share exported by your SMB file server where DataSync will read or write data. You can include a subdirectory in the share path (for example, <code>/path/to/subdirectory</code>). Make sure that other SMB clients in your network can also mount this path.</p> <p>To copy all data in the specified subdirectory, DataSync must be able to mount the SMB share and access all of its data. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
    ),
  ),
  ServerHostname: type(ServerHostnameSchema).and(
    type('unknown').describe(
      "<p>Specifies the Domain Name Service (DNS) name or IP address of the SMB file server that your DataSync agent will mount.</p> <note> <p>You can't specify an IP version 6 (IPv6) address.</p> </note>",
    ),
  ),
  User: type(SmbUserSchema).and(
    type('unknown').describe(
      '<p>Specifies the user name that can mount your SMB file server and has permission to access the files and folders involved in your transfer.</p> <p>For information about choosing a user with the right level of access for your transfer, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
    ),
  ),
  'Domain?': type(SmbDomainSchema).and(
    type('unknown').describe(
      '<p>Specifies the Windows domain name that your SMB file server belongs to. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
    ),
  ),
  Password: type(SmbPasswordSchema).and(
    type('unknown').describe(
      '<p>Specifies the password of the user who can mount your SMB file server and has permission to access the files and folders involved in your transfer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
    ),
  ),
  AgentArns: type(AgentArnListSchema).and(
    type('unknown').describe(
      'Specifies the DataSync agent (or agents) which you want to connect to your SMB file server. You specify an agent by using its Amazon Resource Name (ARN).',
    ),
  ),
  'MountOptions?': type(SmbMountOptionsSchema).and(
    type('unknown').describe(
      'Specifies the version of the SMB protocol that DataSync uses to access your SMB file server.',
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
    ),
  ),
}).describe('CreateLocationSmbRequest')

export type CreateLocationSmbRequest = typeof CreateLocationSmbRequestSchema.infer

export const TaskArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]*:[0-9]{12}:task\/task-[0-9a-f]{17}$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TaskArn = typeof TaskArnSchema.infer

export const CreateTaskResponseSchema = type({
  'TaskArn?': type(TaskArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task.'),
  ),
}).describe('CreateTaskResponse')

export type CreateTaskResponse = typeof CreateTaskResponseSchema.infer

export const LogGroupArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):logs:[a-z\-0-9]*:[0-9]{12}:log-group:([^:\*]*)(:\*)?$/,
  )
  .narrow((data, ctx) => [...data].length <= 562 || ctx.mustBe('at most 562 characters'))

export type LogGroupArn = typeof LogGroupArnSchema.infer

export const VerifyModeSchema = type(
  "'POINT_IN_TIME_CONSISTENT' | 'ONLY_FILES_TRANSFERRED' | 'NONE'",
)

export type VerifyMode = typeof VerifyModeSchema.infer

export const OverwriteModeSchema = type("'ALWAYS' | 'NEVER'")

export type OverwriteMode = typeof OverwriteModeSchema.infer

export const AtimeSchema = type("'NONE' | 'BEST_EFFORT'")

export type Atime = typeof AtimeSchema.infer

export const MtimeSchema = type("'NONE' | 'PRESERVE'")

export type Mtime = typeof MtimeSchema.infer

export const UidSchema = type("'NONE' | 'INT_VALUE' | 'NAME' | 'BOTH'")

export type Uid = typeof UidSchema.infer

export const GidSchema = type("'NONE' | 'INT_VALUE' | 'NAME' | 'BOTH'")

export type Gid = typeof GidSchema.infer

export const PreserveDeletedFilesSchema = type("'PRESERVE' | 'REMOVE'")

export type PreserveDeletedFiles = typeof PreserveDeletedFilesSchema.infer

export const PreserveDevicesSchema = type("'NONE' | 'PRESERVE'")

export type PreserveDevices = typeof PreserveDevicesSchema.infer

export const PosixPermissionsSchema = type("'NONE' | 'PRESERVE'")

export type PosixPermissions = typeof PosixPermissionsSchema.infer

export const BytesPerSecondSchema = type('number.integer >= -1')

export type BytesPerSecond = typeof BytesPerSecondSchema.infer

export const TaskQueueingSchema = type("'ENABLED' | 'DISABLED'")

export type TaskQueueing = typeof TaskQueueingSchema.infer

export const LogLevelSchema = type("'OFF' | 'BASIC' | 'TRANSFER'")

export type LogLevel = typeof LogLevelSchema.infer

export const TransferModeSchema = type("'CHANGED' | 'ALL'")

export type TransferMode = typeof TransferModeSchema.infer

export const SmbSecurityDescriptorCopyFlagsSchema = type(
  "'NONE' | 'OWNER_DACL' | 'OWNER_DACL_SACL'",
)

export type SmbSecurityDescriptorCopyFlags = typeof SmbSecurityDescriptorCopyFlagsSchema.infer

export const ObjectTagsSchema = type("'PRESERVE' | 'NONE'")

export type ObjectTags = typeof ObjectTagsSchema.infer

export const OptionsSchema = type({
  'VerifyMode?': type(VerifyModeSchema).and(
    type('unknown').describe(
      '<p>Specifies how and when DataSync checks the integrity of your data during a transfer. </p> <p>Default value: <code>POINT_IN_TIME_CONSISTENT</code> </p> <p> <code>ONLY_FILES_TRANSFERRED</code> (recommended): DataSync calculates the checksum of transferred files and metadata at the source location. At the end of the transfer, DataSync then compares this checksum to the checksum calculated on those files at the destination.</p> <p>We recommend this option when transferring to S3 Glacier Flexible Retrieval or S3 Glacier Deep Archive storage classes. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Storage class considerations with Amazon S3 locations</a>.</p> <p> <code>POINT_IN_TIME_CONSISTENT</code>: At the end of the transfer, DataSync scans the entire source and destination to verify that both locations are fully synchronized.</p> <p>You can\'t use this option when transferring to S3 Glacier Flexible Retrieval or S3 Glacier Deep Archive storage classes. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Storage class considerations with Amazon S3 locations</a>.</p> <p> <code>NONE</code>: DataSync doesn\'t run additional verification at the end of the transfer. All data transmissions are still integrity-checked with checksum verification during the transfer.</p>',
    ),
  ),
  'OverwriteMode?': type(OverwriteModeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether data at the destination location should be overwritten or preserved. If set to <code>NEVER</code>, a destination file for example will not be replaced by a source file (even if the destination file differs from the source file). If you modify files in the destination and you sync the files, you can use this value to protect against overwriting those changes. </p> <p>Some storage classes have specific behaviors that can affect your Amazon S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with Amazon S3 storage classes in DataSync</a>.</p>',
    ),
  ),
  'Atime?': type(AtimeSchema).and(
    type('unknown').describe(
      "<p>Specifies whether to preserve metadata indicating the last time a file was read or written to. If you set <code>Atime</code> to <code>BEST_EFFORT</code>, DataSync attempts to preserve the original <code>Atime</code> attribute on all source files (that is, the version before the <code>PREPARING</code> phase of the task execution).</p> <note> <p>The behavior of <code>Atime</code> isn't fully standard across platforms, so DataSync can only do this on a best-effort basis.</p> </note> <p>Default value: <code>BEST_EFFORT</code> </p> <p> <code>BEST_EFFORT</code>: Attempt to preserve the per-file <code>Atime</code> value (recommended).</p> <p> <code>NONE</code>: Ignore <code>Atime</code>.</p> <note> <p>If <code>Atime</code> is set to <code>BEST_EFFORT</code>, <code>Mtime</code> must be set to <code>PRESERVE</code>. </p> <p>If <code>Atime</code> is set to <code>NONE</code>, <code>Mtime</code> must also be <code>NONE</code>. </p> </note>",
    ),
  ),
  'Mtime?': type(MtimeSchema).and(
    type('unknown').describe(
      '<p>Specifies whether to preserve metadata indicating the last time that a file was written to before the <code>PREPARING</code> phase of your task execution. This option is required when you need to run the a task more than once.</p> <p>Default Value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Preserve original <code>Mtime</code> (recommended)</p> <p> <code>NONE</code>: Ignore <code>Mtime</code>. </p> <note> <p>If <code>Mtime</code> is set to <code>PRESERVE</code>, <code>Atime</code> must be set to <code>BEST_EFFORT</code>.</p> <p>If <code>Mtime</code> is set to <code>NONE</code>, <code>Atime</code> must also be set to <code>NONE</code>. </p> </note>',
    ),
  ),
  'Uid?': type(UidSchema).and(
    type('unknown').describe(
      '<p>Specifies the POSIX user ID (UID) of the file\'s owner.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>INT_VALUE</code>. This preserves the integer value of the ID.</p> <p> <code>INT_VALUE</code>: Preserve the integer value of UID and group ID (GID) (recommended).</p> <p> <code>NONE</code>: Ignore UID and GID. </p>',
    ),
  ),
  'Gid?': type(GidSchema).and(
    type('unknown').describe(
      '<p>Specifies the POSIX group ID (GID) of the file\'s owners.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>INT_VALUE</code>. This preserves the integer value of the ID.</p> <p> <code>INT_VALUE</code>: Preserve the integer value of user ID (UID) and GID (recommended).</p> <p> <code>NONE</code>: Ignore UID and GID.</p>',
    ),
  ),
  'PreserveDeletedFiles?': type(PreserveDeletedFilesSchema).and(
    type('unknown').describe(
      "<p>Specifies whether files in the destination location that don't exist in the source should be preserved. This option can affect your Amazon S3 storage cost. If your task deletes objects, you might incur minimum storage duration charges for certain storage classes. For detailed information, see <a href=\"https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes\">Considerations when working with Amazon S3 storage classes in DataSync</a>.</p> <p>Default value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Ignore such destination files (recommended). </p> <p> <code>REMOVE</code>: Delete destination files that aren’t present in the source.</p> <note> <p>If you set this parameter to <code>REMOVE</code>, you can't set <code>TransferMode</code> to <code>ALL</code>. When you transfer all data, DataSync doesn't scan your destination location and doesn't know what to delete.</p> </note>",
    ),
  ),
  'PreserveDevices?': type(PreserveDevicesSchema).and(
    type('unknown').describe(
      "<p>Specifies whether DataSync should preserve the metadata of block and character devices in the source location and recreate the files with that device name and metadata on the destination. DataSync copies only the name and metadata of such devices.</p> <note> <p>DataSync can't copy the actual contents of these devices because they're nonterminal and don't return an end-of-file (EOF) marker.</p> </note> <p>Default value: <code>NONE</code> </p> <p> <code>NONE</code>: Ignore special devices (recommended). </p> <p> <code>PRESERVE</code>: Preserve character and block device metadata. This option currently isn't supported for Amazon EFS. </p>",
    ),
  ),
  'PosixPermissions?': type(PosixPermissionsSchema).and(
    type('unknown').describe(
      '<p>Specifies which users or groups can access a file for a specific purpose such as reading, writing, or execution of the file.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Preserve POSIX-style permissions (recommended).</p> <p> <code>NONE</code>: Ignore permissions. </p> <note> <p>DataSync can preserve extant permissions of a source location.</p> </note>',
    ),
  ),
  'BytesPerSecond?': type(BytesPerSecondSchema).and(
    type('unknown').describe(
      'Limits the bandwidth used by a DataSync task. For example, if you want DataSync to use a maximum of 1 MB, set this value to <code>1048576</code> (<code>=1024*1024</code>).',
    ),
  ),
  'TaskQueueing?': type(TaskQueueingSchema).and(
    type('unknown').describe(
      '<p>Specifies whether tasks should be queued before executing the tasks. The default is <code>ENABLED</code>, which means the tasks will be queued.</p> <p>If you use the same agent to run multiple tasks, you can enable the tasks to run in series. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/run-task.html#queue-task-execution">Queueing task executions</a>.</p>',
    ),
  ),
  'LogLevel?': type(LogLevelSchema).and(
    type('unknown').describe(
      '<p>Specifies the type of logs that DataSync publishes to a Amazon CloudWatch Logs log group. To specify the log group, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_CreateTask.html#DataSync-CreateTask-request-CloudWatchLogGroupArn">CloudWatchLogGroupArn</a>.</p> <p>If you set <code>LogLevel</code> to <code>OFF</code>, no logs are published. <code>BASIC</code> publishes logs on errors for individual files transferred. <code>TRANSFER</code> publishes logs for every file or object that is transferred and integrity checked.</p>',
    ),
  ),
  'TransferMode?': type(TransferModeSchema).and(
    type('unknown').describe(
      "<p>Determines whether DataSync transfers only the data and metadata that differ between the source and the destination location or transfers all the content from the source (without comparing what's in the destination).</p> <p> <code>CHANGED</code>: DataSync copies only data or metadata that is new or different content from the source location to the destination location.</p> <p> <code>ALL</code>: DataSync copies all source location content to the destination (without comparing what's in the destination).</p>",
    ),
  ),
  'SecurityDescriptorCopyFlags?': type(SmbSecurityDescriptorCopyFlagsSchema).and(
    type('unknown').describe(
      '<p>Specifies which components of the SMB security descriptor are copied from source to destination objects. </p> <p>This value is only used for transfers between SMB and Amazon FSx for Windows File Server locations or between two FSx for Windows File Server locations. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html">how DataSync handles metadata</a>.</p> <p>Default value: <code>OWNER_DACL</code> </p> <p> <code>OWNER_DACL</code>: For each copied object, DataSync copies the following metadata:</p> <ul> <li> <p>The object owner.</p> </li> <li> <p>NTFS discretionary access control lists (DACLs), which determine whether to grant access to an object.</p> <p>DataSync won\'t copy NTFS system access control lists (SACLs) with this option.</p> </li> </ul> <p> <code>OWNER_DACL_SACL</code>: For each copied object, DataSync copies the following metadata:</p> <ul> <li> <p>The object owner.</p> </li> <li> <p>NTFS discretionary access control lists (DACLs), which determine whether to grant access to an object.</p> </li> <li> <p>SACLs, which are used by administrators to log attempts to access a secured object.</p> <p>Copying SACLs requires granting additional permissions to the Windows user that DataSync uses to access your SMB location. For information about choosing a user that ensures sufficient permissions to files, folders, and metadata, see <a href="create-smb-location.html#SMBuser">user</a>.</p> </li> </ul> <p> <code>NONE</code>: None of the SMB security descriptor components are copied. Destination objects are owned by the user that was provided for accessing the destination location. DACLs and SACLs are set based on the destination server’s configuration. </p>',
    ),
  ),
  'ObjectTags?': type(ObjectTagsSchema).and(
    type('unknown').describe(
      '<p>Specifies whether object tags are preserved when transferring between object storage systems. If you want your DataSync task to ignore object tags, specify the <code>NONE</code> value.</p> <p>Default Value: <code>PRESERVE</code> </p>',
    ),
  ),
}).describe(
  "<p>Configures your DataSync task settings. These options include how DataSync handles files, objects, and their associated metadata. You also can specify how DataSync verifies data integrity, set bandwidth limits for your task, among other options.</p> <p>Each task setting has a default value. Unless you need to, you don't have to configure any of these <code>Options</code> before starting your task.</p>",
)

export type Options = typeof OptionsSchema.infer

export const FilterTypeSchema = type("'SIMPLE_PATTERN'")

export type FilterType = typeof FilterTypeSchema.infer

export const FilterValueSchema = type('string')
  .and(/^[^\x00]+$/)
  .narrow((data, ctx) => [...data].length <= 102400 || ctx.mustBe('at most 102400 characters'))

export type FilterValue = typeof FilterValueSchema.infer

export const FilterRuleSchema = type({
  'FilterType?': type(FilterTypeSchema).and(
    type('unknown').describe(
      'The type of filter rule to apply. DataSync only supports the SIMPLE_PATTERN rule type.',
    ),
  ),
  'Value?': type(FilterValueSchema).and(
    type('unknown').describe(
      '<p>A single filter string that consists of the patterns to include or exclude. The patterns are delimited by "|" (that is, a pipe), for example: <code>/folder1|/folder2</code> </p> <p> </p>',
    ),
  ),
}).describe(
  'Specifies which files, folders, and objects to include or exclude when transferring files from source to destination.',
)

export type FilterRule = typeof FilterRuleSchema.infer

export const FilterListSchema = type(type(FilterRuleSchema).array()).and(
  type('0 <= unknown[] <= 1'),
)

export type FilterList = typeof FilterListSchema.infer

export const ScheduleExpressionCronSchema = type('string')
  .and(/^[a-zA-Z0-9\ \_\*\?\,\|\^\-\/\#\s\(\)\+]*$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ScheduleExpressionCron = typeof ScheduleExpressionCronSchema.infer

export const TaskScheduleSchema = type({
  ScheduleExpression: type(ScheduleExpressionCronSchema).and(
    type('unknown').describe(
      'A cron expression that specifies when DataSync initiates a scheduled transfer from a source to a destination location. ',
    ),
  ),
}).describe(
  'Specifies the schedule you want your task to use for repeated executions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a>.',
)

export type TaskSchedule = typeof TaskScheduleSchema.infer

export const CreateTaskRequestSchema = type({
  SourceLocationArn: type(LocationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the source location for the task.'),
  ),
  DestinationLocationArn: type(LocationArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of an Amazon Web Services storage resource's location. ",
    ),
  ),
  'CloudWatchLogGroupArn?': type(LogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that is used to monitor and log events in the task. ',
    ),
  ),
  'Name?': type(TagValueSchema).and(
    type('unknown').describe(
      'The name of a task. This value is a text reference that is used to identify the task in the console. ',
    ),
  ),
  'Options?': type(OptionsSchema).and(
    type('unknown').describe(
      '<p>Specifies the configuration options for a task. Some options include preserving file or object metadata and verifying data integrity.</p> <p>You can also override these options before starting an individual run of a task (also known as a <i>task execution</i>). For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_StartTaskExecution.html">StartTaskExecution</a>.</p>',
    ),
  ),
  'Excludes?': type(FilterListSchema).and(
    type('unknown').describe(
      'Specifies a list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
    ),
  ),
  'Schedule?': type(TaskScheduleSchema).and(
    type('unknown').describe(
      'Specifies a schedule used to periodically transfer files from a source to a destination location. The schedule should be specified in UTC time. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html">Scheduling your task</a>.',
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      '<p>Specifies the tags that you want to apply to the Amazon Resource Name (ARN) representing the task.</p> <p> <i>Tags</i> are key-value pairs that help you manage, filter, and search for your DataSync resources.</p>',
    ),
  ),
  'Includes?': type(FilterListSchema).and(
    type('unknown').describe(
      'Specifies a list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
    ),
  ),
}).describe('CreateTaskRequest')

export type CreateTaskRequest = typeof CreateTaskRequestSchema.infer

export const DeleteAgentResponseSchema = type({})

export type DeleteAgentResponse = typeof DeleteAgentResponseSchema.infer

export const DeleteAgentRequestSchema = type({
  AgentArn: type(AgentArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the agent to delete. Use the <code>ListAgents</code> operation to return a list of agents for your account and Amazon Web Services Region.',
    ),
  ),
}).describe('DeleteAgentRequest')

export type DeleteAgentRequest = typeof DeleteAgentRequestSchema.infer

export const DeleteLocationResponseSchema = type({})

export type DeleteLocationResponse = typeof DeleteLocationResponseSchema.infer

export const DeleteLocationRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the location to delete.'),
  ),
}).describe('DeleteLocation')

export type DeleteLocationRequest = typeof DeleteLocationRequestSchema.infer

export const DeleteTaskResponseSchema = type({})

export type DeleteTaskResponse = typeof DeleteTaskResponseSchema.infer

export const DeleteTaskRequestSchema = type({
  TaskArn: type(TaskArnSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Name (ARN) of the task that you want to delete.',
    ),
  ),
}).describe('DeleteTask')

export type DeleteTaskRequest = typeof DeleteTaskRequestSchema.infer

export const AgentStatusSchema = type("'ONLINE' | 'OFFLINE'")

export type AgentStatus = typeof AgentStatusSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Time = typeof TimeSchema.infer

export const EndpointTypeSchema = type("'PUBLIC' | 'PRIVATE_LINK' | 'FIPS'")

export type EndpointType = typeof EndpointTypeSchema.infer

export const EndpointSchema = type('string')
  .and(/\A(25[0-5]|2[0-4]\d|[0-1]?\d?\d)(\.(25[0-5]|2[0-4]\d|[0-1]?\d?\d)){3}\z/)
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))

export type Endpoint = typeof EndpointSchema.infer

export const PrivateLinkConfigSchema = type({
  'VpcEndpointId?': type(VpcEndpointIdSchema).and(
    type('unknown').describe(
      'The ID of the VPC endpoint that is configured for an agent. An agent that is configured with a VPC endpoint will not be accessible over the public internet.',
    ),
  ),
  'PrivateLinkEndpoint?': type(EndpointSchema).and(
    type('unknown').describe(
      'The private endpoint that is configured for an agent that has access to IP addresses in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/endpoint-service.html">PrivateLink</a>. An agent that is configured with this endpoint will not be accessible over the public internet.',
    ),
  ),
  'SubnetArns?': type(PLSubnetArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the subnets that are configured for an agent activated in a VPC or an agent that has access to a VPC endpoint.',
    ),
  ),
  'SecurityGroupArns?': type(PLSecurityGroupArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the security groups that are configured for the EC2 resource that hosts an agent activated in a VPC or an agent that has access to a VPC endpoint.',
    ),
  ),
}).describe(
  'The VPC endpoint, subnet, and security group that an agent uses to access IP addresses in a VPC (Virtual Private Cloud).',
)

export type PrivateLinkConfig = typeof PrivateLinkConfigSchema.infer

export const DescribeAgentResponseSchema = type({
  'AgentArn?': type(AgentArnSchema).and(type('unknown').describe('The ARN of the agent.')),
  'Name?': type(TagValueSchema).and(type('unknown').describe('The name of the agent.')),
  'Status?': type(AgentStatusSchema).and(
    type('unknown').describe(
      "The status of the agent. If the status is ONLINE, then the agent is configured properly and is available to use. The Running status is the normal running status for an agent. If the status is OFFLINE, the agent's VM is turned off or the agent is in an unhealthy state. When the issue that caused the unhealthy state is resolved, the agent returns to ONLINE status.",
    ),
  ),
  'LastConnectionTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the agent last connected to DataSync.'),
  ),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe(
      'The time that the agent was activated (that is, created in your account).',
    ),
  ),
  'EndpointType?': type(EndpointTypeSchema).and(
    type('unknown').describe(
      'The type of endpoint that your agent is connected to. If the endpoint is a VPC endpoint, the agent is not accessible over the public internet. ',
    ),
  ),
  'PrivateLinkConfig?': type(PrivateLinkConfigSchema).and(
    type('unknown').describe(
      'The subnet and the security group that DataSync used to access a VPC endpoint.',
    ),
  ),
}).describe('DescribeAgentResponse')

export type DescribeAgentResponse = typeof DescribeAgentResponseSchema.infer

export const DescribeAgentRequestSchema = type({
  AgentArn: type(AgentArnSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Name (ARN) of the DataSync agent to describe.',
    ),
  ),
}).describe('DescribeAgent')

export type DescribeAgentRequest = typeof DescribeAgentRequestSchema.infer

export const LocationUriSchema = type('string')
  .and(/^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\/\/[a-zA-Z0-9.:\/\-]+$/)
  .narrow((data, ctx) => [...data].length <= 4360 || ctx.mustBe('at most 4360 characters'))

export type LocationUri = typeof LocationUriSchema.infer

export const DescribeLocationEfsResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe('The ARN of the Amazon EFS file system location.'),
  ),
  'LocationUri?': type(LocationUriSchema).and(
    type('unknown').describe('The URL of the Amazon EFS file system location.'),
  ),
  'Ec2Config?': Ec2ConfigSchema,
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the location was created.'),
  ),
  'AccessPointArn?': type(EfsAccessPointArnSchema).and(
    type('unknown').describe(
      'The ARN of the access point that DataSync uses to access the Amazon EFS file system.',
    ),
  ),
  'FileSystemAccessRoleArn?': type(IamRoleArnSchema).and(
    type('unknown').describe(
      'The Identity and Access Management (IAM) role that DataSync assumes when mounting the Amazon EFS file system.',
    ),
  ),
  'InTransitEncryption?': type(EfsInTransitEncryptionSchema).and(
    type('unknown').describe(
      'Describes whether DataSync uses Transport Layer Security (TLS) encryption when copying data to or from the Amazon EFS file system.',
    ),
  ),
}).describe('DescribeLocationEfsResponse')

export type DescribeLocationEfsResponse = typeof DescribeLocationEfsResponseSchema.infer

export const DescribeLocationEfsRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon EFS file system location that you want information about.',
    ),
  ),
}).describe('DescribeLocationEfsRequest')

export type DescribeLocationEfsRequest = typeof DescribeLocationEfsRequestSchema.infer

export const DescribeLocationFsxLustreResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the FSx for Lustre location that was described.',
    ),
  ),
  'LocationUri?': type(LocationUriSchema).and(
    type('unknown').describe('The URI of the FSx for Lustre location that was described.'),
  ),
  'SecurityGroupArns?': type(Ec2SecurityGroupArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the security groups that are configured for the FSx for Lustre file system.',
    ),
  ),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the FSx for Lustre location was created.'),
  ),
})

export type DescribeLocationFsxLustreResponse = typeof DescribeLocationFsxLustreResponseSchema.infer

export const DescribeLocationFsxLustreRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the FSx for Lustre location to describe. ',
    ),
  ),
})

export type DescribeLocationFsxLustreRequest = typeof DescribeLocationFsxLustreRequestSchema.infer

export const DescribeLocationFsxOntapResponseSchema = type({
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the location was created.'),
  ),
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe('The ARN of the FSx for ONTAP file system location.'),
  ),
  'LocationUri?': type(LocationUriSchema).and(
    type('unknown').describe(
      'The uniform resource identifier (URI) of the FSx for ONTAP file system location.',
    ),
  ),
  'Protocol?': FsxProtocolSchema,
  'SecurityGroupArns?': type(Ec2SecurityGroupArnListSchema).and(
    type('unknown').describe(
      'The security groups that DataSync uses to access your FSx for ONTAP file system.',
    ),
  ),
  'StorageVirtualMachineArn?': type(StorageVirtualMachineArnSchema).and(
    type('unknown').describe(
      "The ARN of the storage virtual machine (SVM) on your FSx for ONTAP file system where you're copying data to or from.",
    ),
  ),
  'FsxFilesystemArn?': type(FsxFilesystemArnSchema).and(
    type('unknown').describe('The ARN of the FSx for ONTAP file system.'),
  ),
})

export type DescribeLocationFsxOntapResponse = typeof DescribeLocationFsxOntapResponseSchema.infer

export const DescribeLocationFsxOntapRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Name (ARN) of the FSx for ONTAP file system location that you want information about.',
    ),
  ),
})

export type DescribeLocationFsxOntapRequest = typeof DescribeLocationFsxOntapRequestSchema.infer

export const DescribeLocationFsxOpenZfsResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe('The ARN of the FSx for OpenZFS location that was described.'),
  ),
  'LocationUri?': type(LocationUriSchema).and(
    type('unknown').describe(
      '<p>The uniform resource identifier (URI) of the FSx for OpenZFS location that was described.</p> <p>Example: <code>fsxz://us-west-2.fs-1234567890abcdef02/fsx/folderA/folder</code> </p>',
    ),
  ),
  'SecurityGroupArns?': type(Ec2SecurityGroupArnListSchema).and(
    type('unknown').describe(
      'The ARNs of the security groups that are configured for the FSx for OpenZFS file system.',
    ),
  ),
  'Protocol?': type(FsxProtocolSchema).and(
    type('unknown').describe('The type of protocol that DataSync uses to access your file system.'),
  ),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the FSx for OpenZFS location was created.'),
  ),
})

export type DescribeLocationFsxOpenZfsResponse =
  typeof DescribeLocationFsxOpenZfsResponseSchema.infer

export const DescribeLocationFsxOpenZfsRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the FSx for OpenZFS location to describe.',
    ),
  ),
})

export type DescribeLocationFsxOpenZfsRequest = typeof DescribeLocationFsxOpenZfsRequestSchema.infer

export const DescribeLocationFsxWindowsResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the FSx for Windows File Server location that was described.',
    ),
  ),
  'LocationUri?': type(LocationUriSchema).and(
    type('unknown').describe(
      'The URL of the FSx for Windows File Server location that was described.',
    ),
  ),
  'SecurityGroupArns?': type(Ec2SecurityGroupArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the security groups that are configured for the FSx for Windows File Server file system.',
    ),
  ),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the FSx for Windows File Server location was created.'),
  ),
  'User?': type(SmbUserSchema).and(
    type('unknown').describe(
      'The user who has the permissions to access files and folders in the FSx for Windows File Server file system.',
    ),
  ),
  'Domain?': type(SmbDomainSchema).and(
    type('unknown').describe(
      'The name of the Windows domain that the FSx for Windows File Server belongs to.',
    ),
  ),
})

export type DescribeLocationFsxWindowsResponse =
  typeof DescribeLocationFsxWindowsResponseSchema.infer

export const DescribeLocationFsxWindowsRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the FSx for Windows File Server location to describe.',
    ),
  ),
})

export type DescribeLocationFsxWindowsRequest = typeof DescribeLocationFsxWindowsRequestSchema.infer

export const DescribeLocationHdfsResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe('The ARN of the HDFS cluster location.'),
  ),
  'LocationUri?': type(LocationUriSchema).and(
    type('unknown').describe('The URI of the HDFS cluster location.'),
  ),
  'NameNodes?': type(HdfsNameNodeListSchema).and(
    type('unknown').describe('The NameNode that manage the HDFS namespace. '),
  ),
  'BlockSize?': type(HdfsBlockSizeSchema).and(
    type('unknown').describe('The size of the data blocks to write into the HDFS cluster. '),
  ),
  'ReplicationFactor?': type(HdfsReplicationFactorSchema).and(
    type('unknown').describe(
      'The number of DataNodes to replicate the data to when writing to the HDFS cluster. ',
    ),
  ),
  'KmsKeyProviderUri?': type(KmsKeyProviderUriSchema).and(
    type('unknown').describe(" The URI of the HDFS cluster's Key Management Server (KMS). "),
  ),
  'QopConfiguration?': type(QopConfigurationSchema).and(
    type('unknown').describe(
      'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer protection settings configured on the Hadoop Distributed File System (HDFS) cluster. ',
    ),
  ),
  'AuthenticationType?': type(HdfsAuthenticationTypeSchema).and(
    type('unknown').describe(
      'The type of authentication used to determine the identity of the user. ',
    ),
  ),
  'SimpleUser?': type(HdfsUserSchema).and(
    type('unknown').describe(
      'The user name used to identify the client on the host operating system. This parameter is used if the <code>AuthenticationType</code> is defined as <code>SIMPLE</code>.',
    ),
  ),
  'KerberosPrincipal?': type(KerberosPrincipalSchema).and(
    type('unknown').describe(
      'The Kerberos principal with access to the files and folders on the HDFS cluster. This parameter is used if the <code>AuthenticationType</code> is defined as <code>KERBEROS</code>.',
    ),
  ),
  'AgentArns?': type(AgentArnListSchema).and(
    type('unknown').describe(
      'The ARNs of the agents that are used to connect to the HDFS cluster. ',
    ),
  ),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the HDFS location was created.'),
  ),
})

export type DescribeLocationHdfsResponse = typeof DescribeLocationHdfsResponseSchema.infer

export const DescribeLocationHdfsRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the HDFS cluster location to describe.',
    ),
  ),
})

export type DescribeLocationHdfsRequest = typeof DescribeLocationHdfsRequestSchema.infer

export const DescribeLocationNfsResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the NFS location that was described.',
    ),
  ),
  'LocationUri?': type(LocationUriSchema).and(
    type('unknown').describe('The URL of the source NFS location that was described.'),
  ),
  'OnPremConfig?': OnPremConfigSchema,
  'MountOptions?': type(NfsMountOptionsSchema).and(
    type('unknown').describe('The NFS mount options that DataSync used to mount your NFS share.'),
  ),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the NFS location was created.'),
  ),
}).describe('DescribeLocationNfsResponse')

export type DescribeLocationNfsResponse = typeof DescribeLocationNfsResponseSchema.infer

export const DescribeLocationNfsRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the NFS location to describe.'),
  ),
}).describe('DescribeLocationNfsRequest')

export type DescribeLocationNfsRequest = typeof DescribeLocationNfsRequestSchema.infer

export const DescribeLocationObjectStorageResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe('The ARN of the object storage system location.'),
  ),
  'LocationUri?': type(LocationUriSchema).and(
    type('unknown').describe('The URL of the object storage system location.'),
  ),
  'AccessKey?': type(ObjectStorageAccessKeySchema).and(
    type('unknown').describe(
      'The access key (for example, a user name) required to authenticate with the object storage system.',
    ),
  ),
  'ServerPort?': type(ObjectStorageServerPortSchema).and(
    type('unknown').describe(
      'The port that your object storage server accepts inbound network traffic on (for example, port 443).',
    ),
  ),
  'ServerProtocol?': type(ObjectStorageServerProtocolSchema).and(
    type('unknown').describe('The protocol that your object storage system uses to communicate.'),
  ),
  'AgentArns?': type(AgentArnListSchema).and(
    type('unknown').describe(
      'The ARNs of the DataSync agents that can securely connect with your location.',
    ),
  ),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the location was created.'),
  ),
  'ServerCertificate?': type(ObjectStorageCertificateSchema).and(
    type('unknown').describe(
      'The self-signed certificate that DataSync uses to securely authenticate with your object storage system.',
    ),
  ),
}).describe('DescribeLocationObjectStorageResponse')

export type DescribeLocationObjectStorageResponse =
  typeof DescribeLocationObjectStorageResponseSchema.infer

export const DescribeLocationObjectStorageRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the object storage system location that you want information about.',
    ),
  ),
}).describe('DescribeLocationObjectStorageRequest')

export type DescribeLocationObjectStorageRequest =
  typeof DescribeLocationObjectStorageRequestSchema.infer

export const DescribeLocationS3ResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon S3 bucket or access point.',
    ),
  ),
  'LocationUri?': type(LocationUriSchema).and(
    type('unknown').describe('The URL of the Amazon S3 location that was described.'),
  ),
  'S3StorageClass?': type(S3StorageClassSchema).and(
    type('unknown').describe(
      'The Amazon S3 storage class that you chose to store your files in when this location is used as a task destination. For more information about S3 storage classes, see <a href="http://aws.amazon.com/s3/storage-classes/">Amazon S3 Storage Classes</a>. Some storage classes have behaviors that can affect your S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with S3 storage classes in DataSync</a>.',
    ),
  ),
  'S3Config?': S3ConfigSchema,
  'AgentArns?': type(AgentArnListSchema).and(
    type('unknown').describe(
      'If you are using DataSync on an Amazon Web Services Outpost, the Amazon Resource Name (ARNs) of the EC2 agents deployed on your Outpost. For more information about launching a DataSync agent on an Amazon Web Services Outpost, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/deploy-agents.html#outposts-agent">Deploy your DataSync agent on Outposts</a>.',
    ),
  ),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the Amazon S3 bucket location was created.'),
  ),
}).describe('DescribeLocationS3Response')

export type DescribeLocationS3Response = typeof DescribeLocationS3ResponseSchema.infer

export const DescribeLocationS3RequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Amazon S3 bucket location to describe.',
    ),
  ),
}).describe('DescribeLocationS3Request')

export type DescribeLocationS3Request = typeof DescribeLocationS3RequestSchema.infer

export const DescribeLocationSmbResponseSchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the SMB location that was described.',
    ),
  ),
  'LocationUri?': type(LocationUriSchema).and(
    type('unknown').describe('The URL of the source SMB location that was described.'),
  ),
  'AgentArns?': type(AgentArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the source SMB file system location that is created.',
    ),
  ),
  'User?': type(SmbUserSchema).and(
    type('unknown').describe(
      'The user who can mount the share, has the permissions to access files and folders in the SMB share.',
    ),
  ),
  'Domain?': type(SmbDomainSchema).and(
    type('unknown').describe('The name of the Windows domain that the SMB server belongs to.'),
  ),
  'MountOptions?': type(SmbMountOptionsSchema).and(
    type('unknown').describe(
      'The mount options that are available for DataSync to use to access an SMB location.',
    ),
  ),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the SMB location was created.'),
  ),
}).describe('DescribeLocationSmbResponse')

export type DescribeLocationSmbResponse = typeof DescribeLocationSmbResponseSchema.infer

export const DescribeLocationSmbRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the SMB location to describe.'),
  ),
}).describe('DescribeLocationSmbRequest')

export type DescribeLocationSmbRequest = typeof DescribeLocationSmbRequestSchema.infer

export const TaskStatusSchema = type(
  "'AVAILABLE' | 'CREATING' | 'QUEUED' | 'RUNNING' | 'UNAVAILABLE'",
)

export type TaskStatus = typeof TaskStatusSchema.infer

export const NetworkInterfaceArnSchema = type('string')
  .and(/^arn:aws[\-a-z]{0,}:ec2:[a-z\-0-9]*:[0-9]{12}:network-interface\/eni-[0-9a-f]+$/)
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type NetworkInterfaceArn = typeof NetworkInterfaceArnSchema.infer

export const SourceNetworkInterfaceArnsSchema = type(NetworkInterfaceArnSchema).array()

export type SourceNetworkInterfaceArns = typeof SourceNetworkInterfaceArnsSchema.infer

export const DestinationNetworkInterfaceArnsSchema = type(NetworkInterfaceArnSchema).array()

export type DestinationNetworkInterfaceArns = typeof DestinationNetworkInterfaceArnsSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const DescribeTaskResponseSchema = type({
  'TaskArn?': type(TaskArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task that was described.'),
  ),
  'Status?': type(TaskStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the task that was described.</p> <p>For detailed information about task execution statuses, see Understanding Task Statuses in the <i>DataSync User Guide</i>.</p>',
    ),
  ),
  'Name?': type(TagValueSchema).and(
    type('unknown').describe('The name of the task that was described.'),
  ),
  'CurrentTaskExecutionArn?': type(TaskExecutionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the task execution that is transferring files.',
    ),
  ),
  'SourceLocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the source file system's location.",
    ),
  ),
  'DestinationLocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the Amazon Web Services storage resource's location.",
    ),
  ),
  'CloudWatchLogGroupArn?': type(LogGroupArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that was used to monitor and log events in the task.</p> <p>For more information on these groups, see Working with Log Groups and Log Streams in the <i>Amazon CloudWatch User Guide</i>.</p>',
    ),
  ),
  'SourceNetworkInterfaceArns?': type(SourceNetworkInterfaceArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the network interfaces created for your source location. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">Network interface requirements</a>.',
    ),
  ),
  'DestinationNetworkInterfaceArns?': type(DestinationNetworkInterfaceArnsSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of the network interfaces created for your destination location. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">Network interface requirements</a>.',
    ),
  ),
  'Options?': type(OptionsSchema).and(
    type('unknown').describe(
      '<p>The configuration options that control the behavior of the <code>StartTaskExecution</code> operation. Some options include preserving file or object metadata and verifying data integrity.</p> <p>You can override these options for each task execution. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_StartTaskExecution.html">StartTaskExecution</a>.</p>',
    ),
  ),
  'Excludes?': type(FilterListSchema).and(
    type('unknown').describe(
      'A list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
    ),
  ),
  'Schedule?': type(TaskScheduleSchema).and(
    type('unknown').describe(
      'The schedule used to periodically transfer files from a source to a destination location.',
    ),
  ),
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe(
      'Errors that DataSync encountered during execution of the task. You can use this error code to help troubleshoot issues.',
    ),
  ),
  'ErrorDetail?': type(StringSchema).and(
    type('unknown').describe(
      'Detailed description of an error that was encountered during the task execution. You can use this information to help troubleshoot issues. ',
    ),
  ),
  'CreationTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the task was created.'),
  ),
  'Includes?': type(FilterListSchema).and(
    type('unknown').describe(
      'A list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
    ),
  ),
}).describe('DescribeTaskResponse')

export type DescribeTaskResponse = typeof DescribeTaskResponseSchema.infer

export const DescribeTaskRequestSchema = type({
  TaskArn: type(TaskArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task to describe.'),
  ),
}).describe('DescribeTaskRequest')

export type DescribeTaskRequest = typeof DescribeTaskRequestSchema.infer

export const TaskExecutionStatusSchema = type(
  "'QUEUED' | 'LAUNCHING' | 'PREPARING' | 'TRANSFERRING' | 'VERIFYING' | 'SUCCESS' | 'ERROR'",
)

export type TaskExecutionStatus = typeof TaskExecutionStatusSchema.infer

export const LongSchema = type('number.integer')

export type Long = typeof LongSchema.infer

export const DurationSchema = type('number.integer >= 0')

export type Duration = typeof DurationSchema.infer

export const PhaseStatusSchema = type("'PENDING' | 'SUCCESS' | 'ERROR'")

export type PhaseStatus = typeof PhaseStatusSchema.infer

export const TaskExecutionResultDetailSchema = type({
  'PrepareDuration?': type(DurationSchema).and(
    type('unknown').describe(
      'The total time in milliseconds that DataSync spent in the PREPARING phase. ',
    ),
  ),
  'PrepareStatus?': type(PhaseStatusSchema).and(
    type('unknown').describe('The status of the PREPARING phase.'),
  ),
  'TotalDuration?': type(DurationSchema).and(
    type('unknown').describe(
      'The total time in milliseconds that DataSync took to transfer the file from the source to the destination location.',
    ),
  ),
  'TransferDuration?': type(DurationSchema).and(
    type('unknown').describe(
      'The total time in milliseconds that DataSync spent in the TRANSFERRING phase.',
    ),
  ),
  'TransferStatus?': type(PhaseStatusSchema).and(
    type('unknown').describe('The status of the TRANSFERRING phase.'),
  ),
  'VerifyDuration?': type(DurationSchema).and(
    type('unknown').describe(
      'The total time in milliseconds that DataSync spent in the VERIFYING phase.',
    ),
  ),
  'VerifyStatus?': type(PhaseStatusSchema).and(
    type('unknown').describe('The status of the VERIFYING phase.'),
  ),
  'ErrorCode?': type(StringSchema).and(
    type('unknown').describe(
      'Errors that DataSync encountered during execution of the task. You can use this error code to help troubleshoot issues.',
    ),
  ),
  'ErrorDetail?': type(StringSchema).and(
    type('unknown').describe(
      'Detailed description of an error that was encountered during the task execution. You can use this information to help troubleshoot issues. ',
    ),
  ),
}).describe(
  'Describes the detailed result of a <code>TaskExecution</code> operation. This result includes the time in milliseconds spent in each phase, the status of the task execution, and the errors encountered.',
)

export type TaskExecutionResultDetail = typeof TaskExecutionResultDetailSchema.infer

export const DescribeTaskExecutionResponseSchema = type({
  'TaskExecutionArn?': type(TaskExecutionArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the task execution that was described. <code>TaskExecutionArn</code> is hierarchical and includes <code>TaskArn</code> for the task that was executed. </p> <p>For example, a <code>TaskExecution</code> value with the ARN <code>arn:aws:datasync:us-east-1:111222333444:task/task-0208075f79cedf4a2/execution/exec-08ef1e88ec491019b</code> executed the task with the ARN <code>arn:aws:datasync:us-east-1:111222333444:task/task-0208075f79cedf4a2</code>. </p>',
    ),
  ),
  'Status?': type(TaskExecutionStatusSchema).and(
    type('unknown').describe(
      '<p>The status of the task execution. </p> <p>For detailed information about task execution statuses, see Understanding Task Statuses in the <i>DataSync User Guide.</i> </p>',
    ),
  ),
  'Options?': OptionsSchema,
  'Excludes?': type(FilterListSchema).and(
    type('unknown').describe(
      'A list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
    ),
  ),
  'Includes?': type(FilterListSchema).and(
    type('unknown').describe(
      'A list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
    ),
  ),
  'StartTime?': type(TimeSchema).and(
    type('unknown').describe('The time that the task execution was started.'),
  ),
  'EstimatedFilesToTransfer?': type(LongSchema).and(
    type('unknown').describe(
      "The expected number of files that is to be transferred over the network. This value is calculated during the <code>PREPARING</code> phase before the <code>TRANSFERRING</code> phase of the task execution. This value is the expected number of files to be transferred. It's calculated based on comparing the content of the source and destination locations and finding the delta that needs to be transferred. ",
    ),
  ),
  'EstimatedBytesToTransfer?': type(LongSchema).and(
    type('unknown').describe(
      'The estimated physical number of bytes that is to be transferred over the network.',
    ),
  ),
  'FilesTransferred?': type(LongSchema).and(
    type('unknown').describe(
      "<p>The actual number of files that was transferred over the network. This value is calculated and updated on an ongoing basis during the <code>TRANSFERRING</code> phase of the task execution. It's updated periodically when each file is read from the source and sent over the network. </p> <p>If failures occur during a transfer, this value can be less than <code>EstimatedFilesToTransfer</code>. In some cases, this value can also be greater than <code>EstimatedFilesToTransfer</code>. This element is implementation-specific for some location types, so don't use it as an indicator for a correct file number or to monitor your task execution.</p>",
    ),
  ),
  'BytesWritten?': type(LongSchema).and(
    type('unknown').describe(
      'The number of logical bytes written to the destination Amazon Web Services storage resource.',
    ),
  ),
  'BytesTransferred?': type(LongSchema).and(
    type('unknown').describe(
      'The total number of bytes that are involved in the transfer. For the number of bytes sent over the network, see <code>BytesCompressed</code>. ',
    ),
  ),
  'Result?': type(TaskExecutionResultDetailSchema).and(
    type('unknown').describe('The result of the task execution.'),
  ),
  'BytesCompressed?': type(LongSchema).and(
    type('unknown').describe(
      "The physical number of bytes transferred over the network after compression was applied. In most cases, this number is less than <code>BytesTransferred</code> unless the data isn't compressible.",
    ),
  ),
}).describe('DescribeTaskExecutionResponse')

export type DescribeTaskExecutionResponse = typeof DescribeTaskExecutionResponseSchema.infer

export const DescribeTaskExecutionRequestSchema = type({
  TaskExecutionArn: type(TaskExecutionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task that is being executed.'),
  ),
}).describe('DescribeTaskExecutionRequest')

export type DescribeTaskExecutionRequest = typeof DescribeTaskExecutionRequestSchema.infer

export const AgentListEntrySchema = type({
  'AgentArn?': type(AgentArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of a DataSync agent.'),
  ),
  'Name?': type(TagValueSchema).and(type('unknown').describe('The name of an agent.')),
  'Status?': type(AgentStatusSchema).and(
    type('unknown').describe(
      'The status of an agent. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/understand-agent-statuses.html">DataSync agent statuses</a>.',
    ),
  ),
}).describe(
  'Represents a single entry in a list (or array) of DataSync agents when you call the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListAgents.html">ListAgents</a> operation.',
)

export type AgentListEntry = typeof AgentListEntrySchema.infer

export const AgentListSchema = type(AgentListEntrySchema).array()

export type AgentList = typeof AgentListSchema.infer

export const NextTokenSchema = type('string')
  .and(/[a-zA-Z0-9=_-]+/)
  .narrow((data, ctx) => [...data].length <= 65535 || ctx.mustBe('at most 65535 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListAgentsResponseSchema = type({
  'Agents?': type(AgentListSchema).and(
    type('unknown').describe(
      "A list of DataSync agents in your Amazon Web Services account in the Amazon Web Services Region specified in the request. The list is ordered by the agents' Amazon Resource Names (ARNs).",
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The opaque string that indicates the position to begin the next list of results in the response.',
    ),
  ),
}).describe('ListAgentsResponse')

export type ListAgentsResponse = typeof ListAgentsResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 0 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAgentsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the maximum number of DataSync agents to list in a response. By default, a response shows a maximum of 100 agents.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Specifies an opaque string that indicates the position to begin the next list of results in the response.',
    ),
  ),
}).describe('ListAgentsRequest')

export type ListAgentsRequest = typeof ListAgentsRequestSchema.infer

export const LocationListEntrySchema = type({
  'LocationArn?': type(LocationArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the location. For Network File System (NFS) or Amazon EFS, the location is the export path. For Amazon S3, the location is the prefix path that you want to mount and use as the root of the location.',
    ),
  ),
  'LocationUri?': type(LocationUriSchema).and(
    type('unknown').describe(
      '<p>Represents a list of URIs of a location. <code>LocationUri</code> returns an array that contains a list of locations when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListLocations.html">ListLocations</a> operation is called.</p> <p>Format: <code>TYPE://GLOBAL_ID/SUBDIR</code>.</p> <p>TYPE designates the type of location (for example, <code>nfs</code> or <code>s3</code>).</p> <p>GLOBAL_ID is the globally unique identifier of the resource that backs the location. An example for EFS is <code>us-east-2.fs-abcd1234</code>. An example for Amazon S3 is the bucket name, such as <code>myBucket</code>. An example for NFS is a valid IPv4 address or a hostname that is compliant with Domain Name Service (DNS).</p> <p>SUBDIR is a valid file system path, delimited by forward slashes as is the *nix convention. For NFS and Amazon EFS, it\'s the export path to mount the location. For Amazon S3, it\'s the prefix path that you mount to and treat as the root of the location.</p> <p/>',
    ),
  ),
}).describe(
  'Represents a single entry in a list of locations. <code>LocationListEntry</code> returns an array that contains a list of locations when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListLocations.html">ListLocations</a> operation is called.',
)

export type LocationListEntry = typeof LocationListEntrySchema.infer

export const LocationListSchema = type(LocationListEntrySchema).array()

export type LocationList = typeof LocationListSchema.infer

export const ListLocationsResponseSchema = type({
  'Locations?': type(LocationListSchema).and(
    type('unknown').describe('An array that contains a list of locations.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to begin returning the next list of locations.',
    ),
  ),
}).describe('ListLocationsResponse')

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

export const LocationFilterNameSchema = type("'LocationUri' | 'LocationType' | 'CreationTime'")

export type LocationFilterName = typeof LocationFilterNameSchema.infer

export const FilterAttributeValueSchema = type('string')
  .and(/^[0-9a-zA-Z_\ \-\:\*\.\\/\?-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FilterAttributeValue = typeof FilterAttributeValueSchema.infer

export const FilterValuesSchema = type(FilterAttributeValueSchema).array()

export type FilterValues = typeof FilterValuesSchema.infer

export const OperatorSchema = type(
  "'Equals' | 'NotEquals' | 'In' | 'LessThanOrEqual' | 'LessThan' | 'GreaterThanOrEqual' | 'GreaterThan' | 'Contains' | 'NotContains' | 'BeginsWith'",
)

export type Operator = typeof OperatorSchema.infer

export const LocationFilterSchema = type({
  Name: type(LocationFilterNameSchema).and(
    type('unknown').describe(
      'The name of the filter being used. Each API call supports a list of filters that are available for it (for example, <code>LocationType</code> for <code>ListLocations</code>).',
    ),
  ),
  Values: type(FilterValuesSchema).and(
    type('unknown').describe(
      'The values that you want to filter for. For example, you might want to display only Amazon S3 locations.',
    ),
  ),
  Operator: type(OperatorSchema).and(
    type('unknown').describe(
      'The operator that is used to compare filter values (for example, <code>Equals</code> or <code>Contains</code>).',
    ),
  ),
}).describe(
  '<p>Narrow down the list of resources returned by <code>ListLocations</code>. For example, to see all your Amazon S3 locations, create a filter using <code>"Name": "LocationType"</code>, <code>"Operator": "Equals"</code>, and <code>"Values": "S3"</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/query-resources.html">filtering resources</a>.</p>',
)

export type LocationFilter = typeof LocationFilterSchema.infer

export const LocationFiltersSchema = type(LocationFilterSchema).array()

export type LocationFilters = typeof LocationFiltersSchema.infer

export const ListLocationsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of locations to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to begin the next list of locations.',
    ),
  ),
  'Filters?': type(LocationFiltersSchema).and(
    type('unknown').describe(
      'You can use API filters to narrow down the list of resources returned by <code>ListLocations</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListLocations</code> with filter name <code>LocationType S3</code> and <code>Operator Equals</code>.',
    ),
  ),
}).describe('ListLocationsRequest')

export type ListLocationsRequest = typeof ListLocationsRequestSchema.infer

export const OutputTagListSchema = type(type(TagListEntrySchema).array()).and(
  type('0 <= unknown[] <= 55'),
)

export type OutputTagList = typeof OutputTagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(OutputTagListSchema).and(
    type('unknown').describe('An array of tags applied to the specified resource.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The opaque string that indicates the position to begin the next list of results in the response.',
    ),
  ),
}).describe('ListTagsForResourceResponse')

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TaggableResourceArnSchema = type('string')
  .and(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]+:[0-9]{12}:(agent|task|location)\/(agent|task|loc)-[a-f0-9]{17}(\/execution\/exec-[a-f0-9]{17})?$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TaggableResourceArn = typeof TaggableResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({
  ResourceArn: type(TaggableResourceArnSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Name (ARN) of the resource that you want tag information on.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('Specifies how many results that you want in the response.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Specifies an opaque string that indicates the position to begin the next list of results in the response.',
    ),
  ),
}).describe('ListTagsForResourceRequest')

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TaskExecutionListEntrySchema = type({
  'TaskExecutionArn?': type(TaskExecutionArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task that was executed.'),
  ),
  'Status?': type(TaskExecutionStatusSchema).and(
    type('unknown').describe('The status of a task execution.'),
  ),
}).describe(
  'Represents a single entry in a list of task executions. <code>TaskExecutionListEntry</code> returns an array that contains a list of specific invocations of a task when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListTaskExecutions.html">ListTaskExecutions</a> operation is called.',
)

export type TaskExecutionListEntry = typeof TaskExecutionListEntrySchema.infer

export const TaskExecutionListSchema = type(TaskExecutionListEntrySchema).array()

export type TaskExecutionList = typeof TaskExecutionListSchema.infer

export const ListTaskExecutionsResponseSchema = type({
  'TaskExecutions?': type(TaskExecutionListSchema).and(
    type('unknown').describe('A list of executed tasks.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to begin returning the next list of executed tasks.',
    ),
  ),
}).describe('ListTaskExecutionsResponse')

export type ListTaskExecutionsResponse = typeof ListTaskExecutionsResponseSchema.infer

export const ListTaskExecutionsRequestSchema = type({
  'TaskArn?': type(TaskArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the task whose tasks you want to list.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of executed tasks to list.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to begin the next list of the executed tasks.',
    ),
  ),
}).describe('ListTaskExecutions')

export type ListTaskExecutionsRequest = typeof ListTaskExecutionsRequestSchema.infer

export const TaskListEntrySchema = type({
  'TaskArn?': type(TaskArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the task.'),
  ),
  'Status?': type(TaskStatusSchema).and(type('unknown').describe('The status of the task.')),
  'Name?': type(TagValueSchema).and(type('unknown').describe('The name of the task.')),
}).describe(
  'Represents a single entry in a list of tasks. <code>TaskListEntry</code> returns an array that contains a list of tasks when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListTasks.html">ListTasks</a> operation is called. A task includes the source and destination file systems to sync and the options to use for the tasks.',
)

export type TaskListEntry = typeof TaskListEntrySchema.infer

export const TaskListSchema = type(TaskListEntrySchema).array()

export type TaskList = typeof TaskListSchema.infer

export const ListTasksResponseSchema = type({
  'Tasks?': type(TaskListSchema).and(
    type('unknown').describe('A list of all the tasks that are returned.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to begin returning the next list of tasks.',
    ),
  ),
}).describe('ListTasksResponse')

export type ListTasksResponse = typeof ListTasksResponseSchema.infer

export const TaskFilterNameSchema = type("'LocationId' | 'CreationTime'")

export type TaskFilterName = typeof TaskFilterNameSchema.infer

export const TaskFilterSchema = type({
  Name: type(TaskFilterNameSchema).and(
    type('unknown').describe(
      'The name of the filter being used. Each API call supports a list of filters that are available for it. For example, <code>LocationId</code> for <code>ListTasks</code>.',
    ),
  ),
  Values: type(FilterValuesSchema).and(
    type('unknown').describe(
      'The values that you want to filter for. For example, you might want to display only tasks for a specific destination location.',
    ),
  ),
  Operator: type(OperatorSchema).and(
    type('unknown').describe(
      'The operator that is used to compare filter values (for example, <code>Equals</code> or <code>Contains</code>).',
    ),
  ),
}).describe(
  '<p>You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/query-resources.html">filtering DataSync resources</a>.</p>',
)

export type TaskFilter = typeof TaskFilterSchema.infer

export const TaskFiltersSchema = type(TaskFilterSchema).array()

export type TaskFilters = typeof TaskFiltersSchema.infer

export const ListTasksRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of tasks to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'An opaque string that indicates the position at which to begin the next list of tasks.',
    ),
  ),
  'Filters?': type(TaskFiltersSchema).and(
    type('unknown').describe(
      'You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.',
    ),
  ),
}).describe('ListTasksRequest')

export type ListTasksRequest = typeof ListTasksRequestSchema.infer

export const StartTaskExecutionResponseSchema = type({
  'TaskExecutionArn?': type(TaskExecutionArnSchema).and(
    type('unknown').describe('The ARN of the running task execution.'),
  ),
}).describe('StartTaskExecutionResponse')

export type StartTaskExecutionResponse = typeof StartTaskExecutionResponseSchema.infer

export const StartTaskExecutionRequestSchema = type({
  TaskArn: type(TaskArnSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Name (ARN) of the task that you want to start.',
    ),
  ),
  'OverrideOptions?': OptionsSchema,
  'Includes?': type(FilterListSchema).and(
    type('unknown').describe(
      'Specifies a list of filter rules that determines which files to include when running a task. The pattern should contain a single filter string that consists of the patterns to include. The patterns are delimited by "|" (that is, a pipe), for example, <code>"/folder1|/folder2"</code>. ',
    ),
  ),
  'Excludes?': type(FilterListSchema).and(
    type('unknown').describe(
      'Specifies a list of filter rules that determines which files to exclude from a task. The list contains a single filter string that consists of the patterns to exclude. The patterns are delimited by "|" (that is, a pipe), for example, <code>"/folder1|/folder2"</code>. ',
    ),
  ),
  'Tags?': type(InputTagListSchema).and(
    type('unknown').describe(
      '<p>Specifies the tags that you want to apply to the Amazon Resource Name (ARN) representing the task execution.</p> <p> <i>Tags</i> are key-value pairs that help you manage, filter, and search for your DataSync resources.</p>',
    ),
  ),
}).describe('StartTaskExecutionRequest')

export type StartTaskExecutionRequest = typeof StartTaskExecutionRequestSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const TagResourceRequestSchema = type({
  ResourceArn: type(TaggableResourceArnSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Name (ARN) of the resource to apply the tag to.',
    ),
  ),
  Tags: type(InputTagListSchema).and(
    type('unknown').describe('Specifies the tags that you want to apply to the resource.'),
  ),
}).describe('TagResourceRequest')

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeyList = typeof TagKeyListSchema.infer

export const UntagResourceRequestSchema = type({
  ResourceArn: type(TaggableResourceArnSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Name (ARN) of the resource to remove the tags from.',
    ),
  ),
  Keys: type(TagKeyListSchema).and(
    type('unknown').describe('Specifies the keys in the tags that you want to remove.'),
  ),
}).describe('UntagResourceRequest')

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAgentResponseSchema = type({})

export type UpdateAgentResponse = typeof UpdateAgentResponseSchema.infer

export const UpdateAgentRequestSchema = type({
  AgentArn: type(AgentArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the agent to update.'),
  ),
  'Name?': type(TagValueSchema).and(
    type('unknown').describe('The name that you want to use to configure the agent.'),
  ),
}).describe('UpdateAgentRequest')

export type UpdateAgentRequest = typeof UpdateAgentRequestSchema.infer

export const UpdateLocationHdfsResponseSchema = type({})

export type UpdateLocationHdfsResponse = typeof UpdateLocationHdfsResponseSchema.infer

export const UpdateLocationHdfsRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the source HDFS cluster location.'),
  ),
  'Subdirectory?': type(HdfsSubdirectorySchema).and(
    type('unknown').describe(
      'A subdirectory in the HDFS cluster. This subdirectory is used to read data from or write data to the HDFS cluster.',
    ),
  ),
  'NameNodes?': type(HdfsNameNodeListSchema).and(
    type('unknown').describe(
      'The NameNode that manages the HDFS namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes. You can use only one NameNode.',
    ),
  ),
  'BlockSize?': type(HdfsBlockSizeSchema).and(
    type('unknown').describe('The size of the data blocks to write into the HDFS cluster. '),
  ),
  'ReplicationFactor?': type(HdfsReplicationFactorSchema).and(
    type('unknown').describe(
      'The number of DataNodes to replicate the data to when writing to the HDFS cluster. ',
    ),
  ),
  'KmsKeyProviderUri?': type(KmsKeyProviderUriSchema).and(
    type('unknown').describe("The URI of the HDFS cluster's Key Management Server (KMS). "),
  ),
  'QopConfiguration?': type(QopConfigurationSchema).and(
    type('unknown').describe(
      'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer privacy settings configured on the Hadoop Distributed File System (HDFS) cluster. ',
    ),
  ),
  'AuthenticationType?': type(HdfsAuthenticationTypeSchema).and(
    type('unknown').describe(
      'The type of authentication used to determine the identity of the user. ',
    ),
  ),
  'SimpleUser?': type(HdfsUserSchema).and(
    type('unknown').describe(
      'The user name used to identify the client on the host operating system.',
    ),
  ),
  'KerberosPrincipal?': type(KerberosPrincipalSchema).and(
    type('unknown').describe(
      'The Kerberos principal with access to the files and folders on the HDFS cluster. ',
    ),
  ),
  'KerberosKeytab?': type(KerberosKeytabFileSchema).and(
    type('unknown').describe(
      "The Kerberos key table (keytab) that contains mappings between the defined Kerberos principal and the encrypted keys. You can load the keytab from a file by providing the file's address. If you use the CLI, it performs base64 encoding for you. Otherwise, provide the base64-encoded text.",
    ),
  ),
  'KerberosKrb5Conf?': type(KerberosKrb5ConfFileSchema).and(
    type('unknown').describe(
      "The <code>krb5.conf</code> file that contains the Kerberos configuration information. You can load the <code>krb5.conf</code> file by providing the file's address. If you're using the CLI, it performs the base64 encoding for you. Otherwise, provide the base64-encoded text.",
    ),
  ),
  'AgentArns?': type(AgentArnListSchema).and(
    type('unknown').describe(
      'The ARNs of the agents that are used to connect to the HDFS cluster. ',
    ),
  ),
})

export type UpdateLocationHdfsRequest = typeof UpdateLocationHdfsRequestSchema.infer

export const UpdateLocationNfsResponseSchema = type({})

export type UpdateLocationNfsResponse = typeof UpdateLocationNfsResponseSchema.infer

export const UpdateLocationNfsRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the NFS location to update.'),
  ),
  'Subdirectory?': type(NfsSubdirectorySchema).and(
    type('unknown').describe(
      '<p>The subdirectory in the NFS file system that is used to read data from the NFS source location or write data to the NFS destination. The NFS path should be a path that\'s exported by the NFS server, or a subdirectory of that path. The path should be such that it can be mounted by other NFS clients in your network.</p> <p>To see all the paths exported by your NFS server, run "<code>showmount -e nfs-server-name</code>" from an NFS client that has access to your server. You can specify any directory that appears in the results, and any subdirectory of that directory. Ensure that the NFS export is accessible without Kerberos authentication. </p> <p>To transfer all the data in the folder that you specified, DataSync must have permissions to read all the data. To ensure this, either configure the NFS export with <code>no_root_squash</code>, or ensure that the files you want DataSync to access have permissions that allow read access for all users. Doing either option enables the agent to read the files. For the agent to access directories, you must additionally enable all execute access.</p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <p>For information about NFS export configuration, see 18.7. The /etc/exports Configuration File in the Red Hat Enterprise Linux documentation.</p>',
    ),
  ),
  'OnPremConfig?': OnPremConfigSchema,
  'MountOptions?': NfsMountOptionsSchema,
})

export type UpdateLocationNfsRequest = typeof UpdateLocationNfsRequestSchema.infer

export const UpdateLocationObjectStorageResponseSchema = type({})

export type UpdateLocationObjectStorageResponse =
  typeof UpdateLocationObjectStorageResponseSchema.infer

export const UpdateLocationObjectStorageRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe(
      "Specifies the ARN of the object storage system location that you're updating.",
    ),
  ),
  'ServerPort?': type(ObjectStorageServerPortSchema).and(
    type('unknown').describe(
      'Specifies the port that your object storage server accepts inbound network traffic on (for example, port 443).',
    ),
  ),
  'ServerProtocol?': type(ObjectStorageServerProtocolSchema).and(
    type('unknown').describe(
      'Specifies the protocol that your object storage server uses to communicate.',
    ),
  ),
  'Subdirectory?': type(S3SubdirectorySchema).and(
    type('unknown').describe(
      'Specifies the object prefix for your object storage server. If this is a source location, DataSync only copies objects with this prefix. If this is a destination location, DataSync writes all objects with this prefix.',
    ),
  ),
  'AccessKey?': type(ObjectStorageAccessKeySchema).and(
    type('unknown').describe(
      'Specifies the access key (for example, a user name) if credentials are required to authenticate with the object storage server.',
    ),
  ),
  'SecretKey?': type(ObjectStorageSecretKeySchema).and(
    type('unknown').describe(
      'Specifies the secret key (for example, a password) if credentials are required to authenticate with the object storage server.',
    ),
  ),
  'AgentArns?': type(AgentArnListSchema).and(
    type('unknown').describe(
      'Specifies the Amazon Resource Names (ARNs) of the DataSync agents that can securely connect with your location.',
    ),
  ),
  'ServerCertificate?': type(ObjectStorageCertificateSchema).and(
    type('unknown').describe(
      "<p>Specifies a certificate to authenticate with an object storage system that uses a private or self-signed certificate authority (CA). You must specify a Base64-encoded <code>.pem</code> file (for example, <code>file:///home/user/.ssh/storage_sys_certificate.pem</code>). The certificate can be up to 32768 bytes (before Base64 encoding).</p> <p>To use this parameter, configure <code>ServerProtocol</code> to <code>HTTPS</code>.</p> <p>Updating the certificate doesn't interfere with tasks that you have in progress.</p>",
    ),
  ),
})

export type UpdateLocationObjectStorageRequest =
  typeof UpdateLocationObjectStorageRequestSchema.infer

export const UpdateLocationSmbResponseSchema = type({})

export type UpdateLocationSmbResponse = typeof UpdateLocationSmbResponseSchema.infer

export const UpdateLocationSmbRequestSchema = type({
  LocationArn: type(LocationArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the SMB location to update.'),
  ),
  'Subdirectory?': type(SmbSubdirectorySchema).and(
    type('unknown').describe(
      "<p>The subdirectory in the SMB file system that is used to read data from the SMB source location or write data to the SMB destination. The SMB path should be a path that's exported by the SMB server, or a subdirectory of that path. The path should be such that it can be mounted by other SMB clients in your network.</p> <note> <p> <code>Subdirectory</code> must be specified with forward slashes. For example, <code>/path/to/folder</code>.</p> </note> <p>To transfer all the data in the folder that you specified, DataSync must have permissions to mount the SMB share and to access all the data in that share. To ensure this, do either of the following:</p> <ul> <li> <p>Ensure that the user/password specified belongs to the user who can mount the share and who has the appropriate permissions for all of the files and directories that you want DataSync to access.</p> </li> <li> <p>Use credentials of a member of the Backup Operators group to mount the share. </p> </li> </ul> <p>Doing either of these options enables the agent to access the data. For the agent to access directories, you must also enable all execute access.</p>",
    ),
  ),
  'User?': type(SmbUserSchema).and(
    type('unknown').describe(
      'The user who can mount the share has the permissions to access files and folders in the SMB share.',
    ),
  ),
  'Domain?': type(SmbDomainSchema).and(
    type('unknown').describe('The name of the Windows domain that the SMB server belongs to.'),
  ),
  'Password?': type(SmbPasswordSchema).and(
    type('unknown').describe(
      'The password of the user who can mount the share has the permissions to access files and folders in the SMB share.',
    ),
  ),
  'AgentArns?': type(AgentArnListSchema).and(
    type('unknown').describe(
      'The Amazon Resource Names (ARNs) of agents to use for a Simple Message Block (SMB) location.',
    ),
  ),
  'MountOptions?': SmbMountOptionsSchema,
})

export type UpdateLocationSmbRequest = typeof UpdateLocationSmbRequestSchema.infer

export const UpdateTaskResponseSchema = type({})

export type UpdateTaskResponse = typeof UpdateTaskResponseSchema.infer

export const UpdateTaskRequestSchema = type({
  TaskArn: type(TaskArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource name of the task to update.',
    ),
  ),
  'Options?': OptionsSchema,
  'Excludes?': type(FilterListSchema).and(
    type('unknown').describe(
      'Specifies a list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
    ),
  ),
  'Schedule?': type(TaskScheduleSchema).and(
    type('unknown').describe(
      'Specifies a schedule used to periodically transfer files from a source to a destination location. You can configure your task to execute hourly, daily, weekly or on specific days of the week. You control when in the day or hour you want the task to execute. The time you specify is UTC time. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html">Scheduling your task</a>.',
    ),
  ),
  'Name?': type(TagValueSchema).and(type('unknown').describe('The name of the task to update.')),
  'CloudWatchLogGroupArn?': type(LogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource name of the Amazon CloudWatch log group.',
    ),
  ),
  'Includes?': type(FilterListSchema).and(
    type('unknown').describe(
      'Specifies a list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
    ),
  ),
}).describe('UpdateTaskResponse')

export type UpdateTaskRequest = typeof UpdateTaskRequestSchema.infer

export const UpdateTaskExecutionResponseSchema = type({})

export type UpdateTaskExecutionResponse = typeof UpdateTaskExecutionResponseSchema.infer

export const UpdateTaskExecutionRequestSchema = type({
  TaskExecutionArn: type(TaskExecutionArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the specific task execution that is being updated. ',
    ),
  ),
  Options: OptionsSchema,
})

export type UpdateTaskExecutionRequest = typeof UpdateTaskExecutionRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetFmrsServiceCancelTaskExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CancelTaskExecution'",
    })['~standard'],
  },
  json: { '~standard': CancelTaskExecutionRequestSchema['~standard'] },
  response: { '~standard': CancelTaskExecutionResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateAgentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateAgent'",
    })['~standard'],
  },
  json: { '~standard': CreateAgentRequestSchema['~standard'] },
  response: { '~standard': CreateAgentResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateLocationEfsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateLocationEfs'",
    })['~standard'],
  },
  json: { '~standard': CreateLocationEfsRequestSchema['~standard'] },
  response: { '~standard': CreateLocationEfsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateLocationFsxLustreHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateLocationFsxLustre'",
    })['~standard'],
  },
  json: { '~standard': CreateLocationFsxLustreRequestSchema['~standard'] },
  response: { '~standard': CreateLocationFsxLustreResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateLocationFsxOntapHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateLocationFsxOntap'",
    })['~standard'],
  },
  json: { '~standard': CreateLocationFsxOntapRequestSchema['~standard'] },
  response: { '~standard': CreateLocationFsxOntapResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateLocationFsxOpenZfsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateLocationFsxOpenZfs'",
    })['~standard'],
  },
  json: { '~standard': CreateLocationFsxOpenZfsRequestSchema['~standard'] },
  response: { '~standard': CreateLocationFsxOpenZfsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateLocationFsxWindowsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateLocationFsxWindows'",
    })['~standard'],
  },
  json: { '~standard': CreateLocationFsxWindowsRequestSchema['~standard'] },
  response: { '~standard': CreateLocationFsxWindowsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateLocationHdfsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateLocationHdfs'",
    })['~standard'],
  },
  json: { '~standard': CreateLocationHdfsRequestSchema['~standard'] },
  response: { '~standard': CreateLocationHdfsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateLocationNfsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateLocationNfs'",
    })['~standard'],
  },
  json: { '~standard': CreateLocationNfsRequestSchema['~standard'] },
  response: { '~standard': CreateLocationNfsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateLocationObjectStorageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateLocationObjectStorage'",
    })['~standard'],
  },
  json: { '~standard': CreateLocationObjectStorageRequestSchema['~standard'] },
  response: { '~standard': CreateLocationObjectStorageResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateLocationS3Handler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateLocationS3'",
    })['~standard'],
  },
  json: { '~standard': CreateLocationS3RequestSchema['~standard'] },
  response: { '~standard': CreateLocationS3ResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateLocationSmbHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateLocationSmb'",
    })['~standard'],
  },
  json: { '~standard': CreateLocationSmbRequestSchema['~standard'] },
  response: { '~standard': CreateLocationSmbResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceCreateTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.CreateTask'",
    })['~standard'],
  },
  json: { '~standard': CreateTaskRequestSchema['~standard'] },
  response: { '~standard': CreateTaskResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDeleteAgentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DeleteAgent'",
    })['~standard'],
  },
  json: { '~standard': DeleteAgentRequestSchema['~standard'] },
  response: { '~standard': DeleteAgentResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDeleteLocationHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DeleteLocation'",
    })['~standard'],
  },
  json: { '~standard': DeleteLocationRequestSchema['~standard'] },
  response: { '~standard': DeleteLocationResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDeleteTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DeleteTask'",
    })['~standard'],
  },
  json: { '~standard': DeleteTaskRequestSchema['~standard'] },
  response: { '~standard': DeleteTaskResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeAgentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeAgent'",
    })['~standard'],
  },
  json: { '~standard': DescribeAgentRequestSchema['~standard'] },
  response: { '~standard': DescribeAgentResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeLocationEfsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationEfs'",
    })['~standard'],
  },
  json: { '~standard': DescribeLocationEfsRequestSchema['~standard'] },
  response: { '~standard': DescribeLocationEfsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxLustreHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationFsxLustre'",
    })['~standard'],
  },
  json: { '~standard': DescribeLocationFsxLustreRequestSchema['~standard'] },
  response: { '~standard': DescribeLocationFsxLustreResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxOntapHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationFsxOntap'",
    })['~standard'],
  },
  json: { '~standard': DescribeLocationFsxOntapRequestSchema['~standard'] },
  response: { '~standard': DescribeLocationFsxOntapResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationFsxOpenZfs'",
    })['~standard'],
  },
  json: { '~standard': DescribeLocationFsxOpenZfsRequestSchema['~standard'] },
  response: { '~standard': DescribeLocationFsxOpenZfsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxWindowsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationFsxWindows'",
    })['~standard'],
  },
  json: { '~standard': DescribeLocationFsxWindowsRequestSchema['~standard'] },
  response: { '~standard': DescribeLocationFsxWindowsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeLocationHdfsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationHdfs'",
    })['~standard'],
  },
  json: { '~standard': DescribeLocationHdfsRequestSchema['~standard'] },
  response: { '~standard': DescribeLocationHdfsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeLocationNfsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationNfs'",
    })['~standard'],
  },
  json: { '~standard': DescribeLocationNfsRequestSchema['~standard'] },
  response: { '~standard': DescribeLocationNfsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeLocationObjectStorageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationObjectStorage'",
    })['~standard'],
  },
  json: { '~standard': DescribeLocationObjectStorageRequestSchema['~standard'] },
  response: { '~standard': DescribeLocationObjectStorageResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeLocationS3Handler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationS3'",
    })['~standard'],
  },
  json: { '~standard': DescribeLocationS3RequestSchema['~standard'] },
  response: { '~standard': DescribeLocationS3ResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeLocationSmbHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeLocationSmb'",
    })['~standard'],
  },
  json: { '~standard': DescribeLocationSmbRequestSchema['~standard'] },
  response: { '~standard': DescribeLocationSmbResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeTask'",
    })['~standard'],
  },
  json: { '~standard': DescribeTaskRequestSchema['~standard'] },
  response: { '~standard': DescribeTaskResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceDescribeTaskExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.DescribeTaskExecution'",
    })['~standard'],
  },
  json: { '~standard': DescribeTaskExecutionRequestSchema['~standard'] },
  response: { '~standard': DescribeTaskExecutionResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceListAgentsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.ListAgents'",
    })['~standard'],
  },
  json: { '~standard': ListAgentsRequestSchema['~standard'] },
  response: { '~standard': ListAgentsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceListLocationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.ListLocations'",
    })['~standard'],
  },
  json: { '~standard': ListLocationsRequestSchema['~standard'] },
  response: { '~standard': ListLocationsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceListTagsForResourceHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceListTaskExecutionsHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.ListTaskExecutions'",
    })['~standard'],
  },
  json: { '~standard': ListTaskExecutionsRequestSchema['~standard'] },
  response: { '~standard': ListTaskExecutionsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceListTasksHandler = defineHandler({
  query: { '~standard': type({ 'MaxResults?': 'string', 'NextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.ListTasks'",
    })['~standard'],
  },
  json: { '~standard': ListTasksRequestSchema['~standard'] },
  response: { '~standard': ListTasksResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceStartTaskExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.StartTaskExecution'",
    })['~standard'],
  },
  json: { '~standard': StartTaskExecutionRequestSchema['~standard'] },
  response: { '~standard': StartTaskExecutionResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceUpdateAgentHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.UpdateAgent'",
    })['~standard'],
  },
  json: { '~standard': UpdateAgentRequestSchema['~standard'] },
  response: { '~standard': UpdateAgentResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceUpdateLocationHdfsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.UpdateLocationHdfs'",
    })['~standard'],
  },
  json: { '~standard': UpdateLocationHdfsRequestSchema['~standard'] },
  response: { '~standard': UpdateLocationHdfsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceUpdateLocationNfsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.UpdateLocationNfs'",
    })['~standard'],
  },
  json: { '~standard': UpdateLocationNfsRequestSchema['~standard'] },
  response: { '~standard': UpdateLocationNfsResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceUpdateLocationObjectStorageHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.UpdateLocationObjectStorage'",
    })['~standard'],
  },
  json: { '~standard': UpdateLocationObjectStorageRequestSchema['~standard'] },
  response: { '~standard': UpdateLocationObjectStorageResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceUpdateLocationSmbHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.UpdateLocationSmb'",
    })['~standard'],
  },
  json: { '~standard': UpdateLocationSmbRequestSchema['~standard'] },
  response: { '~standard': UpdateLocationSmbResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceUpdateTaskHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.UpdateTask'",
    })['~standard'],
  },
  json: { '~standard': UpdateTaskRequestSchema['~standard'] },
  response: { '~standard': UpdateTaskResponseSchema['~standard'] },
})

export const postXAmzTargetFmrsServiceUpdateTaskExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'FmrsService.UpdateTaskExecution'",
    })['~standard'],
  },
  json: { '~standard': UpdateTaskExecutionRequestSchema['~standard'] },
  response: { '~standard': UpdateTaskExecutionResponseSchema['~standard'] },
})
