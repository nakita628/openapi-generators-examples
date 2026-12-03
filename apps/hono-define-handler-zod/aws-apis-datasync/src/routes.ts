import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CancelTaskExecutionResponseSchema = z.object({})

export type CancelTaskExecutionResponse = z.infer<typeof CancelTaskExecutionResponseSchema>

export const TaskExecutionArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]*:[0-9]{12}:task\/task-[0-9a-f]{17}\/execution\/exec-[0-9a-f]{17}$/,
  )
  .max(128)

export type TaskExecutionArn = z.infer<typeof TaskExecutionArnSchema>

export const CancelTaskExecutionRequestSchema = z
  .object({
    TaskExecutionArn: z.intersection(
      TaskExecutionArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the task execution to stop.' }),
    ),
  })
  .meta({ description: 'CancelTaskExecutionRequest' })

export type CancelTaskExecutionRequest = z.infer<typeof CancelTaskExecutionRequestSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InternalExceptionSchema = z.any()

export type InternalException = z.infer<typeof InternalExceptionSchema>

export const AgentArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]+:[0-9]{12}:agent\/agent-[0-9a-z]{17}$/,
  )
  .max(128)

export type AgentArn = z.infer<typeof AgentArnSchema>

export const CreateAgentResponseSchema = z
  .object({
    AgentArn: z
      .intersection(
        AgentArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the agent. Use the <code>ListAgents</code> operation to return a list of agents for your account and Amazon Web Services Region.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateAgentResponse' })

export type CreateAgentResponse = z.infer<typeof CreateAgentResponseSchema>

export const ActivationKeySchema = z
  .string()
  .regex(/[A-Z0-9]{5}(-[A-Z0-9]{5}){4}/)
  .max(29)

export type ActivationKey = z.infer<typeof ActivationKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\s+=._:@\/-]+$/)
  .min(1)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagKeySchema = z
  .string()
  .regex(/^[a-zA-Z0-9\s+=._:\/-]+$/)
  .min(1)
  .max(256)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagListEntrySchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The key for an Amazon Web Services resource tag.' }),
    ),
    Value: z
      .intersection(
        TagValueSchema,
        z.any().meta({ description: 'The value for an Amazon Web Services resource tag.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A key-value pair representing a single tag that's been applied to an Amazon Web Services resource.",
  })

export type TagListEntry = z.infer<typeof TagListEntrySchema>

export const InputTagListSchema = z.array(TagListEntrySchema).min(0).max(50)

export type InputTagList = z.infer<typeof InputTagListSchema>

export const VpcEndpointIdSchema = z.string().regex(/^vpce-[0-9a-f]{17}$/)

export type VpcEndpointId = z.infer<typeof VpcEndpointIdSchema>

export const Ec2SubnetArnSchema = z
  .string()
  .regex(/^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):ec2:[a-z\-0-9]*:[0-9]{12}:subnet\/.*$/)
  .max(128)

export type Ec2SubnetArn = z.infer<typeof Ec2SubnetArnSchema>

export const PLSubnetArnListSchema = z.array(Ec2SubnetArnSchema).length(1)

export type PLSubnetArnList = z.infer<typeof PLSubnetArnListSchema>

export const Ec2SecurityGroupArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):ec2:[a-z\-0-9]*:[0-9]{12}:security-group\/.*$/,
  )
  .max(128)

export type Ec2SecurityGroupArn = z.infer<typeof Ec2SecurityGroupArnSchema>

export const PLSecurityGroupArnListSchema = z.array(Ec2SecurityGroupArnSchema).length(1)

export type PLSecurityGroupArnList = z.infer<typeof PLSecurityGroupArnListSchema>

export const CreateAgentRequestSchema = z
  .object({
    ActivationKey: z.intersection(
      ActivationKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>Your agent activation key. You can get the activation key either by sending an HTTP GET request with redirects that enable you to get the agent IP address (port 80). Alternatively, you can get it from the DataSync console.</p> <p>The redirect URL returned in the response provides you the activation key for your agent in the query string parameter <code>activationKey</code>. It might also include other activation-related parameters; however, these are merely defaults. The arguments you pass to this API call determine the actual configuration of your agent.</p> <p>For more information, see Activating an Agent in the <i>DataSync User Guide.</i> </p>',
        }),
    ),
    AgentName: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'The name you configured for your agent. This value is a text reference that is used to identify the agent in the console.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        InputTagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>The key-value pair that represents the tag that you want to associate with the agent. The value can be an empty string. This value helps you manage, filter, and search for your agents.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. </p> </note>',
          }),
      )
      .exactOptional(),
    VpcEndpointId: z
      .intersection(
        VpcEndpointIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the VPC (virtual private cloud) endpoint that the agent has access to. This is the client-side VPC endpoint, also called a PrivateLink. If you don\'t have a PrivateLink VPC endpoint, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/endpoint-service.html#create-endpoint-service">Creating a VPC Endpoint Service Configuration</a> in the Amazon VPC User Guide.</p> <p>VPC endpoint ID looks like this: <code>vpce-01234d5aff67890e1</code>.</p>',
          }),
      )
      .exactOptional(),
    SubnetArns: z
      .intersection(
        PLSubnetArnListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of the subnets in which DataSync will create elastic network interfaces for each data transfer task. The agent that runs a task must be private. When you start a task that is associated with an agent created in a VPC, or one that has access to an IP address in a VPC, then the task is also private. In this case, DataSync creates four network interfaces for each task in your subnet. For a data transfer to work, the agent must be able to route to all these four network interfaces.',
          }),
      )
      .exactOptional(),
    SecurityGroupArns: z
      .intersection(
        PLSecurityGroupArnListSchema,
        z
          .any()
          .meta({
            description:
              'The ARNs of the security groups used to protect your data transfer task subnets. See <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_Ec2Config.html#DataSync-Type-Ec2Config-SecurityGroupArns">SecurityGroupArns</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateAgentRequest' })

export type CreateAgentRequest = z.infer<typeof CreateAgentRequestSchema>

export const LocationArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]+:[0-9]{12}:location\/loc-[0-9a-z]{17}$/,
  )
  .max(128)

export type LocationArn = z.infer<typeof LocationArnSchema>

export const CreateLocationEfsResponseSchema = z
  .object({
    LocationArn: z
      .intersection(
        LocationArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon EFS file system location that you create.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateLocationEfs' })

export type CreateLocationEfsResponse = z.infer<typeof CreateLocationEfsResponseSchema>

export const EfsSubdirectorySchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\p{Zs}]*$/u)
  .max(4096)

export type EfsSubdirectory = z.infer<typeof EfsSubdirectorySchema>

export const EfsFilesystemArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):elasticfilesystem:[a-z\-0-9]*:[0-9]{12}:file-system\/fs-.*$/,
  )
  .max(128)

export type EfsFilesystemArn = z.infer<typeof EfsFilesystemArnSchema>

export const Ec2SecurityGroupArnListSchema = z.array(Ec2SecurityGroupArnSchema).min(1).max(5)

export type Ec2SecurityGroupArnList = z.infer<typeof Ec2SecurityGroupArnListSchema>

export const Ec2ConfigSchema = z
  .object({
    SubnetArn: z.intersection(
      Ec2SubnetArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the ARN of a subnet where DataSync creates the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">network interfaces</a> for managing traffic during your transfer.</p> <p>The subnet must be located:</p> <ul> <li> <p>In the same virtual private cloud (VPC) as the Amazon EFS file system.</p> </li> <li> <p>In the same Availability Zone as at least one mount target for the Amazon EFS file system.</p> </li> </ul> <note> <p>You don\'t need to specify a subnet that includes a file system mount target.</p> </note>',
        }),
    ),
    SecurityGroupArns: z.intersection(
      Ec2SecurityGroupArnListSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the Amazon Resource Names (ARNs) of the security groups associated with an Amazon EFS file system's mount target.",
        }),
    ),
  })
  .meta({
    description:
      'The subnet and security groups that DataSync uses to access your Amazon EFS file system.',
  })

export type Ec2Config = z.infer<typeof Ec2ConfigSchema>

export const EfsAccessPointArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):elasticfilesystem:[a-z\-0-9]+:[0-9]{12}:access-point\/fsap-[0-9a-f]{8,40}$/,
  )
  .max(128)

export type EfsAccessPointArn = z.infer<typeof EfsAccessPointArnSchema>

export const IamRoleArnSchema = z
  .string()
  .regex(/^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):iam::[0-9]{12}:role\/.*$/)
  .max(2048)

export type IamRoleArn = z.infer<typeof IamRoleArnSchema>

export const EfsInTransitEncryptionSchema = z.enum(['NONE', 'TLS1_2'])

export type EfsInTransitEncryption = z.infer<typeof EfsInTransitEncryptionSchema>

export const CreateLocationEfsRequestSchema = z
  .object({
    Subdirectory: z
      .intersection(
        EfsSubdirectorySchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies a mount path for your Amazon EFS file system. This is where DataSync reads or writes data (depending on if this is a source or destination location). By default, DataSync uses the root directory, but you can also include subdirectories.</p> <note> <p>You must specify a value with forward slashes (for example, <code>/path/to/folder</code>).</p> </note>',
          }),
      )
      .exactOptional(),
    EfsFilesystemArn: z.intersection(
      EfsFilesystemArnSchema,
      z.any().meta({ description: 'Specifies the ARN for the Amazon EFS file system.' }),
    ),
    Ec2Config: z.intersection(
      Ec2ConfigSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the subnet and security groups DataSync uses to access your Amazon EFS file system.',
        }),
    ),
    Tags: z
      .intersection(
        InputTagListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
          }),
      )
      .exactOptional(),
    AccessPointArn: z
      .intersection(
        EfsAccessPointArnSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon Resource Name (ARN) of the access point that DataSync uses to access the Amazon EFS file system.',
          }),
      )
      .exactOptional(),
    FileSystemAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'Specifies an Identity and Access Management (IAM) role that DataSync assumes when mounting the Amazon EFS file system.',
          }),
      )
      .exactOptional(),
    InTransitEncryption: z
      .intersection(
        EfsInTransitEncryptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether you want DataSync to use Transport Layer Security (TLS) 1.2 encryption when it copies data to or from the Amazon EFS file system.</p> <p>If you specify an access point using <code>AccessPointArn</code> or an IAM role using <code>FileSystemAccessRoleArn</code>, you must set this parameter to <code>TLS1_2</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateLocationEfsRequest' })

export type CreateLocationEfsRequest = z.infer<typeof CreateLocationEfsRequestSchema>

export const CreateLocationFsxLustreResponseSchema = z.object({
  LocationArn: z
    .intersection(
      LocationArnSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the FSx for Lustre file system location that's created. ",
        }),
    )
    .exactOptional(),
})

export type CreateLocationFsxLustreResponse = z.infer<typeof CreateLocationFsxLustreResponseSchema>

export const FsxFilesystemArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):fsx:[a-z\-0-9]*:[0-9]{12}:file-system\/fs-.*$/,
  )
  .max(128)

export type FsxFilesystemArn = z.infer<typeof FsxFilesystemArnSchema>

export const FsxLustreSubdirectorySchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u)
  .max(4096)

export type FsxLustreSubdirectory = z.infer<typeof FsxLustreSubdirectorySchema>

export const CreateLocationFsxLustreRequestSchema = z.object({
  FsxFilesystemArn: z.intersection(
    FsxFilesystemArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) for the FSx for Lustre file system.' }),
  ),
  SecurityGroupArns: z.intersection(
    Ec2SecurityGroupArnListSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Names (ARNs) of the security groups that are used to configure the FSx for Lustre file system.',
      }),
  ),
  Subdirectory: z
    .intersection(
      FsxLustreSubdirectorySchema,
      z
        .any()
        .meta({
          description:
            "A subdirectory in the location's path. This subdirectory in the FSx for Lustre file system is used to read data from the FSx for Lustre source location or write data to the FSx for Lustre destination.",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      InputTagListSchema,
      z
        .any()
        .meta({
          description:
            'The key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
        }),
    )
    .exactOptional(),
})

export type CreateLocationFsxLustreRequest = z.infer<typeof CreateLocationFsxLustreRequestSchema>

export const CreateLocationFsxOntapResponseSchema = z.object({
  LocationArn: z
    .intersection(
      LocationArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the ARN of the FSx for ONTAP file system location that you create.',
        }),
    )
    .exactOptional(),
})

export type CreateLocationFsxOntapResponse = z.infer<typeof CreateLocationFsxOntapResponseSchema>

export const NfsVersionSchema = z.enum(['AUTOMATIC', 'NFS3', 'NFS4_0', 'NFS4_1'])

export type NfsVersion = z.infer<typeof NfsVersionSchema>

export const NfsMountOptionsSchema = z
  .object({
    Version: z
      .intersection(
        NfsVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the NFS version that you want DataSync to use when mounting your NFS share. If the server refuses to use the version specified, the task fails.</p> <p>You can specify the following options:</p> <ul> <li> <p> <code>AUTOMATIC</code> (default): DataSync chooses NFS version 4.1.</p> </li> <li> <p> <code>NFS3</code>: Stateless protocol version that allows for asynchronous writes on the server.</p> </li> <li> <p> <code>NFSv4_0</code>: Stateful, firewall-friendly protocol version that supports delegations and pseudo file systems.</p> </li> <li> <p> <code>NFSv4_1</code>: Stateful protocol version that supports sessions, directory delegations, and parallel data processing. NFS version 4.1 also includes all features available in version 4.0.</p> </li> </ul> <note> <p>DataSync currently only supports NFS version 3 with Amazon FSx for NetApp ONTAP locations.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies how DataSync can access a location using the NFS protocol.' })

export type NfsMountOptions = z.infer<typeof NfsMountOptionsSchema>

export const FsxProtocolNfsSchema = z
  .object({ MountOptions: NfsMountOptionsSchema.exactOptional() })
  .meta({
    description:
      'Specifies the Network File System (NFS) protocol configuration that DataSync uses to access your Amazon FSx for OpenZFS or Amazon FSx for NetApp ONTAP file system.',
  })

export type FsxProtocolNfs = z.infer<typeof FsxProtocolNfsSchema>

export const SmbDomainSchema = z
  .string()
  .regex(/^[A-Za-z0-9]((\.|-+)?[A-Za-z0-9]){0,252}$/)
  .max(253)

export type SmbDomain = z.infer<typeof SmbDomainSchema>

export const SmbVersionSchema = z.enum(['AUTOMATIC', 'SMB2', 'SMB3', 'SMB1', 'SMB2_0'])

export type SmbVersion = z.infer<typeof SmbVersionSchema>

export const SmbMountOptionsSchema = z
  .object({
    Version: z
      .intersection(
        SmbVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>By default, DataSync automatically chooses an SMB protocol version based on negotiation with your SMB file server. You also can configure DataSync to use a specific SMB version, but we recommend doing this only if DataSync has trouble negotiating with the SMB file server automatically.</p> <p>These are the following options for configuring the SMB version:</p> <ul> <li> <p> <code>AUTOMATIC</code> (default): DataSync and the SMB file server negotiate a protocol version that they mutually support. (DataSync supports SMB versions 1.0 and later.)</p> <p>This is the recommended option. If you instead choose a specific version that your file server doesn\'t support, you may get an <code>Operation Not Supported</code> error.</p> </li> <li> <p> <code>SMB3</code>: Restricts the protocol negotiation to only SMB version 3.0.2.</p> </li> <li> <p> <code>SMB2</code>: Restricts the protocol negotiation to only SMB version 2.1.</p> </li> <li> <p> <code>SMB2_0</code>: Restricts the protocol negotiation to only SMB version 2.0.</p> </li> <li> <p> <code>SMB1</code>: Restricts the protocol negotiation to only SMB version 1.0.</p> <note> <p>The <code>SMB1</code> option isn\'t available when <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_CreateLocationFsxOntap.html">creating an Amazon FSx for NetApp ONTAP location</a>.</p> </note> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the version of the Server Message Block (SMB) protocol that DataSync uses to access an SMB file server.',
  })

export type SmbMountOptions = z.infer<typeof SmbMountOptionsSchema>

export const SmbPasswordSchema = z
  .string()
  .regex(/^.{0,104}$/)
  .max(104)

export type SmbPassword = z.infer<typeof SmbPasswordSchema>

export const SmbUserSchema = z
  .string()
  .regex(/^[^\x5B\x5D\\/:;|=,+*?]{1,104}$/)
  .max(104)

export type SmbUser = z.infer<typeof SmbUserSchema>

export const FsxProtocolSmbSchema = z
  .object({
    Domain: z
      .intersection(
        SmbDomainSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the fully qualified domain name (FQDN) of the Microsoft Active Directory that your storage virtual machine (SVM) belongs to.',
          }),
      )
      .exactOptional(),
    MountOptions: SmbMountOptionsSchema.exactOptional(),
    Password: z.intersection(
      SmbPasswordSchema,
      z
        .any()
        .meta({
          description: 'Specifies the password of a user who has permission to access your SVM.',
        }),
    ),
    User: z.intersection(
      SmbUserSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a user name that can mount the location and access the files, folders, and metadata that you need in the SVM.</p> <p>If you provide a user in your Active Directory, note the following:</p> <ul> <li> <p>If you\'re using Directory Service for Microsoft Active Directory, the user must be a member of the Amazon Web Services Delegated FSx Administrators group.</p> </li> <li> <p>If you\'re using a self-managed Active Directory, the user must be a member of either the Domain Admins group or a custom group that you specified for file system administration when you created your file system.</p> </li> </ul> <p>Make sure that the user has the permissions it needs to copy the data you want:</p> <ul> <li> <p> <code>SE_TCB_NAME</code>: Required to set object ownership and file metadata. With this privilege, you also can copy NTFS discretionary access lists (DACLs).</p> </li> <li> <p> <code>SE_SECURITY_NAME</code>: May be needed to copy NTFS system access control lists (SACLs). This operation specifically requires the Windows privilege, which is granted to members of the Domain Admins group. If you configure your task to copy SACLs, make sure that the user has the required privileges. For information about copying SACLs, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-task.html#configure-ownership-and-permissions">Ownership and permissions-related options</a>.</p> </li> </ul>',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the Server Message Block (SMB) protocol configuration that DataSync uses to access your Amazon FSx for NetApp ONTAP file system. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-ontap-location.html#create-ontap-location-access">Accessing FSx for ONTAP file systems</a>.',
  })

export type FsxProtocolSmb = z.infer<typeof FsxProtocolSmbSchema>

export const FsxProtocolSchema = z
  .object({
    NFS: z
      .intersection(
        FsxProtocolNfsSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the Network File System (NFS) protocol configuration that DataSync uses to access your FSx for OpenZFS file system or FSx for ONTAP file system's storage virtual machine (SVM).",
          }),
      )
      .exactOptional(),
    SMB: z
      .intersection(
        FsxProtocolSmbSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the Server Message Block (SMB) protocol configuration that DataSync uses to access your FSx for ONTAP file system's SVM.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the data transfer protocol that DataSync uses to access your Amazon FSx file system.',
  })

export type FsxProtocol = z.infer<typeof FsxProtocolSchema>

export const StorageVirtualMachineArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):fsx:[a-z\-0-9]+:[0-9]{12}:storage-virtual-machine\/fs-[0-9a-f]+\/svm-[0-9a-f]{17,}$/,
  )
  .max(162)

export type StorageVirtualMachineArn = z.infer<typeof StorageVirtualMachineArnSchema>

export const FsxOntapSubdirectorySchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,255}$/)
  .max(255)

export type FsxOntapSubdirectory = z.infer<typeof FsxOntapSubdirectorySchema>

export const CreateLocationFsxOntapRequestSchema = z.object({
  Protocol: FsxProtocolSchema,
  SecurityGroupArns: z.intersection(
    Ec2SecurityGroupArnListSchema,
    z
      .any()
      .meta({
        description:
          "<p>Specifies the Amazon EC2 security groups that provide access to your file system's preferred subnet.</p> <p>The security groups must allow outbound traffic on the following ports (depending on the protocol you use):</p> <ul> <li> <p> <b>Network File System (NFS)</b>: TCP ports 111, 635, and 2049</p> </li> <li> <p> <b>Server Message Block (SMB)</b>: TCP port 445</p> </li> </ul> <p>Your file system's security groups must also allow inbound traffic on the same ports.</p>",
      }),
  ),
  StorageVirtualMachineArn: z.intersection(
    StorageVirtualMachineArnSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the ARN of the storage virtual machine (SVM) in your file system where you want to copy data to or from.',
      }),
  ),
  Subdirectory: z
    .intersection(
      FsxOntapSubdirectorySchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies a path to the file share in the SVM where you'll copy your data.</p> <p>You can specify a junction path (also known as a mount point), qtree path (for NFS file shares), or share name (for SMB file shares). For example, your mount path might be <code>/vol1</code>, <code>/vol1/tree1</code>, or <code>/share1</code>.</p> <note> <p>Don't specify a junction path in the SVM's root volume. For more information, see <a href=\"https://docs.aws.amazon.com/fsx/latest/ONTAPGuide/managing-svms.html\">Managing FSx for ONTAP storage virtual machines</a> in the <i>Amazon FSx for NetApp ONTAP User Guide</i>.</p> </note>",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      InputTagListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
        }),
    )
    .exactOptional(),
})

export type CreateLocationFsxOntapRequest = z.infer<typeof CreateLocationFsxOntapRequestSchema>

export const CreateLocationFsxOpenZfsResponseSchema = z.object({
  LocationArn: z
    .intersection(
      LocationArnSchema,
      z
        .any()
        .meta({
          description: 'The ARN of the FSx for OpenZFS file system location that you created.',
        }),
    )
    .exactOptional(),
})

export type CreateLocationFsxOpenZfsResponse = z.infer<
  typeof CreateLocationFsxOpenZfsResponseSchema
>

export const FsxOpenZfsSubdirectorySchema = z
  .string()
  .regex(/^[^\u0000\u0085\u2028\u2029\r\n]{1,4096}$/)
  .max(4096)

export type FsxOpenZfsSubdirectory = z.infer<typeof FsxOpenZfsSubdirectorySchema>

export const CreateLocationFsxOpenZfsRequestSchema = z.object({
  FsxFilesystemArn: z.intersection(
    FsxFilesystemArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the FSx for OpenZFS file system.' }),
  ),
  Protocol: z.intersection(
    FsxProtocolSchema,
    z
      .any()
      .meta({ description: 'The type of protocol that DataSync uses to access your file system.' }),
  ),
  SecurityGroupArns: z.intersection(
    Ec2SecurityGroupArnListSchema,
    z
      .any()
      .meta({
        description:
          'The ARNs of the security groups that are used to configure the FSx for OpenZFS file system.',
      }),
  ),
  Subdirectory: z
    .intersection(
      FsxOpenZfsSubdirectorySchema,
      z
        .any()
        .meta({
          description:
            "A subdirectory in the location's path that must begin with <code>/fsx</code>. DataSync uses this subdirectory to read or write data (depending on whether the file system is a source or destination location).",
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      InputTagListSchema,
      z
        .any()
        .meta({
          description:
            'The key-value pair that represents a tag that you want to add to the resource. The value can be an empty string. This value helps you manage, filter, and search for your resources. We recommend that you create a name tag for your location.',
        }),
    )
    .exactOptional(),
})

export type CreateLocationFsxOpenZfsRequest = z.infer<typeof CreateLocationFsxOpenZfsRequestSchema>

export const CreateLocationFsxWindowsResponseSchema = z.object({
  LocationArn: z
    .intersection(
      LocationArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the FSx for Windows File Server file system location you created.',
        }),
    )
    .exactOptional(),
})

export type CreateLocationFsxWindowsResponse = z.infer<
  typeof CreateLocationFsxWindowsResponseSchema
>

export const FsxWindowsSubdirectorySchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u)
  .max(4096)

export type FsxWindowsSubdirectory = z.infer<typeof FsxWindowsSubdirectorySchema>

export const CreateLocationFsxWindowsRequestSchema = z.object({
  Subdirectory: z
    .intersection(
      FsxWindowsSubdirectorySchema,
      z
        .any()
        .meta({
          description:
            'Specifies a mount path for your file system using forward slashes. This is where DataSync reads or writes data (depending on if this is a source or destination location).',
        }),
    )
    .exactOptional(),
  FsxFilesystemArn: z.intersection(
    FsxFilesystemArnSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the Amazon Resource Name (ARN) for the FSx for Windows File Server file system.',
      }),
  ),
  SecurityGroupArns: z.intersection(
    Ec2SecurityGroupArnListSchema,
    z
      .any()
      .meta({
        description:
          "<p>Specifies the ARNs of the security groups that provide access to your file system's preferred subnet.</p> <note> <p>If you choose a security group that doesn't allow connections from within itself, do one of the following:</p> <ul> <li> <p>Configure the security group to allow it to communicate within itself.</p> </li> <li> <p>Choose a different security group that can communicate with the mount target's security group.</p> </li> </ul> </note>",
      }),
  ),
  Tags: z
    .intersection(
      InputTagListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
        }),
    )
    .exactOptional(),
  User: z.intersection(
    SmbUserSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the user who has the permissions to access files and folders in the file system.</p> <p>For information about choosing a user name that ensures sufficient permissions to files, folders, and metadata, see <a href="create-fsx-location.html#FSxWuser">user</a>.</p>',
      }),
  ),
  Domain: z
    .intersection(
      SmbDomainSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the name of the Windows domain that the FSx for Windows File Server belongs to.',
        }),
    )
    .exactOptional(),
  Password: z.intersection(
    SmbPasswordSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the password of the user who has the permissions to access files and folders in the file system.',
      }),
  ),
})

export type CreateLocationFsxWindowsRequest = z.infer<typeof CreateLocationFsxWindowsRequestSchema>

export const CreateLocationHdfsResponseSchema = z.object({
  LocationArn: z
    .intersection(
      LocationArnSchema,
      z.any().meta({ description: "The ARN of the source HDFS cluster location that's created. " }),
    )
    .exactOptional(),
})

export type CreateLocationHdfsResponse = z.infer<typeof CreateLocationHdfsResponseSchema>

export const HdfsSubdirectorySchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u)
  .max(4096)

export type HdfsSubdirectory = z.infer<typeof HdfsSubdirectorySchema>

export const HdfsServerHostnameSchema = z
  .string()
  .regex(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])$/)
  .min(1)
  .max(255)

export type HdfsServerHostname = z.infer<typeof HdfsServerHostnameSchema>

export const HdfsServerPortSchema = z.int().min(1).max(65536)

export type HdfsServerPort = z.infer<typeof HdfsServerPortSchema>

export const HdfsNameNodeSchema = z
  .object({
    Hostname: z.intersection(
      HdfsServerHostnameSchema,
      z
        .any()
        .meta({
          description:
            "The hostname of the NameNode in the HDFS cluster. This value is the IP address or Domain Name Service (DNS) name of the NameNode. An agent that's installed on-premises uses this hostname to communicate with the NameNode in the network.",
        }),
    ),
    Port: z.intersection(
      HdfsServerPortSchema,
      z
        .any()
        .meta({ description: 'The port that the NameNode uses to listen to client requests.' }),
    ),
  })
  .meta({
    description:
      "The NameNode of the Hadoop Distributed File System (HDFS). The NameNode manages the file system's namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes.",
  })

export type HdfsNameNode = z.infer<typeof HdfsNameNodeSchema>

export const HdfsNameNodeListSchema = z.array(HdfsNameNodeSchema).min(1)

export type HdfsNameNodeList = z.infer<typeof HdfsNameNodeListSchema>

export const HdfsBlockSizeSchema = z.int().min(1048576).max(1073741824)

export type HdfsBlockSize = z.infer<typeof HdfsBlockSizeSchema>

export const HdfsReplicationFactorSchema = z.int().min(1).max(512)

export type HdfsReplicationFactor = z.infer<typeof HdfsReplicationFactorSchema>

export const KmsKeyProviderUriSchema = z
  .string()
  .regex(
    /^kms:\/\/http[s]?@(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9]))*:[0-9]{1,5}\/kms$/,
  )
  .min(1)
  .max(255)

export type KmsKeyProviderUri = z.infer<typeof KmsKeyProviderUriSchema>

export const HdfsRpcProtectionSchema = z.enum([
  'DISABLED',
  'AUTHENTICATION',
  'INTEGRITY',
  'PRIVACY',
])

export type HdfsRpcProtection = z.infer<typeof HdfsRpcProtectionSchema>

export const HdfsDataTransferProtectionSchema = z.enum([
  'DISABLED',
  'AUTHENTICATION',
  'INTEGRITY',
  'PRIVACY',
])

export type HdfsDataTransferProtection = z.infer<typeof HdfsDataTransferProtectionSchema>

export const QopConfigurationSchema = z
  .object({
    RpcProtection: z
      .intersection(
        HdfsRpcProtectionSchema,
        z
          .any()
          .meta({
            description:
              'The RPC protection setting configured on the HDFS cluster. This setting corresponds to your <code>hadoop.rpc.protection</code> setting in your <code>core-site.xml</code> file on your Hadoop cluster.',
          }),
      )
      .exactOptional(),
    DataTransferProtection: z
      .intersection(
        HdfsDataTransferProtectionSchema,
        z
          .any()
          .meta({
            description:
              'The data transfer protection setting configured on the HDFS cluster. This setting corresponds to your <code>dfs.data.transfer.protection</code> setting in the <code>hdfs-site.xml</code> file on your Hadoop cluster.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer privacy settings configured on the Hadoop Distributed File System (HDFS) cluster.',
  })

export type QopConfiguration = z.infer<typeof QopConfigurationSchema>

export const HdfsAuthenticationTypeSchema = z.enum(['SIMPLE', 'KERBEROS'])

export type HdfsAuthenticationType = z.infer<typeof HdfsAuthenticationTypeSchema>

export const HdfsUserSchema = z
  .string()
  .regex(/^[_.A-Za-z0-9][-_.A-Za-z0-9]*$/)
  .min(1)
  .max(256)

export type HdfsUser = z.infer<typeof HdfsUserSchema>

export const KerberosPrincipalSchema = z.string().regex(/^.+$/).min(1).max(256)

export type KerberosPrincipal = z.infer<typeof KerberosPrincipalSchema>

export const KerberosKeytabFileSchema = z.string().max(65536)

export type KerberosKeytabFile = z.infer<typeof KerberosKeytabFileSchema>

export const KerberosKrb5ConfFileSchema = z.string().max(131072)

export type KerberosKrb5ConfFile = z.infer<typeof KerberosKrb5ConfFileSchema>

export const AgentArnListSchema = z.array(AgentArnSchema).min(1).max(4)

export type AgentArnList = z.infer<typeof AgentArnListSchema>

export const CreateLocationHdfsRequestSchema = z.object({
  Subdirectory: z
    .intersection(
      HdfsSubdirectorySchema,
      z
        .any()
        .meta({
          description:
            "A subdirectory in the HDFS cluster. This subdirectory is used to read data from or write data to the HDFS cluster. If the subdirectory isn't specified, it will default to <code>/</code>.",
        }),
    )
    .exactOptional(),
  NameNodes: z.intersection(
    HdfsNameNodeListSchema,
    z
      .any()
      .meta({
        description:
          'The NameNode that manages the HDFS namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes. You can use only one NameNode.',
      }),
  ),
  BlockSize: z
    .intersection(
      HdfsBlockSizeSchema,
      z
        .any()
        .meta({
          description:
            'The size of data blocks to write into the HDFS cluster. The block size must be a multiple of 512 bytes. The default block size is 128 mebibytes (MiB).',
        }),
    )
    .exactOptional(),
  ReplicationFactor: z
    .intersection(
      HdfsReplicationFactorSchema,
      z
        .any()
        .meta({
          description:
            'The number of DataNodes to replicate the data to when writing to the HDFS cluster. By default, data is replicated to three DataNodes.',
        }),
    )
    .exactOptional(),
  KmsKeyProviderUri: z
    .intersection(
      KmsKeyProviderUriSchema,
      z.any().meta({ description: "The URI of the HDFS cluster's Key Management Server (KMS). " }),
    )
    .exactOptional(),
  QopConfiguration: z
    .intersection(
      QopConfigurationSchema,
      z
        .any()
        .meta({
          description:
            "The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer protection settings configured on the Hadoop Distributed File System (HDFS) cluster. If <code>QopConfiguration</code> isn't specified, <code>RpcProtection</code> and <code>DataTransferProtection</code> default to <code>PRIVACY</code>. If you set <code>RpcProtection</code> or <code>DataTransferProtection</code>, the other parameter assumes the same value. ",
        }),
    )
    .exactOptional(),
  AuthenticationType: z.intersection(
    HdfsAuthenticationTypeSchema,
    z
      .any()
      .meta({
        description: 'The type of authentication used to determine the identity of the user. ',
      }),
  ),
  SimpleUser: z
    .intersection(
      HdfsUserSchema,
      z
        .any()
        .meta({
          description:
            '<p>The user name used to identify the client on the host operating system. </p> <note> <p>If <code>SIMPLE</code> is specified for <code>AuthenticationType</code>, this parameter is required. </p> </note>',
        }),
    )
    .exactOptional(),
  KerberosPrincipal: z
    .intersection(
      KerberosPrincipalSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Kerberos principal with access to the files and folders on the HDFS cluster. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required.</p> </note>',
        }),
    )
    .exactOptional(),
  KerberosKeytab: z
    .intersection(
      KerberosKeytabFileSchema,
      z
        .any()
        .meta({
          description:
            "<p>The Kerberos key table (keytab) that contains mappings between the defined Kerberos principal and the encrypted keys. You can load the keytab from a file by providing the file's address. If you're using the CLI, it performs base64 encoding for you. Otherwise, provide the base64-encoded text. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required. </p> </note>",
        }),
    )
    .exactOptional(),
  KerberosKrb5Conf: z
    .intersection(
      KerberosKrb5ConfFileSchema,
      z
        .any()
        .meta({
          description:
            "<p>The <code>krb5.conf</code> file that contains the Kerberos configuration information. You can load the <code>krb5.conf</code> file by providing the file's address. If you're using the CLI, it performs the base64 encoding for you. Otherwise, provide the base64-encoded text. </p> <note> <p>If <code>KERBEROS</code> is specified for <code>AuthenticationType</code>, this parameter is required.</p> </note>",
        }),
    )
    .exactOptional(),
  AgentArns: z.intersection(
    AgentArnListSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Names (ARNs) of the agents that are used to connect to the HDFS cluster.',
      }),
  ),
  Tags: z
    .intersection(
      InputTagListSchema,
      z
        .any()
        .meta({
          description:
            'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources. ',
        }),
    )
    .exactOptional(),
})

export type CreateLocationHdfsRequest = z.infer<typeof CreateLocationHdfsRequestSchema>

export const CreateLocationNfsResponseSchema = z
  .object({
    LocationArn: z
      .intersection(
        LocationArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the source NFS file system location that is created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateLocationNfsResponse' })

export type CreateLocationNfsResponse = z.infer<typeof CreateLocationNfsResponseSchema>

export const NfsSubdirectorySchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\p{Zs}]+$/u)
  .max(4096)

export type NfsSubdirectory = z.infer<typeof NfsSubdirectorySchema>

export const ServerHostnameSchema = z
  .string()
  .regex(/^(([a-zA-Z0-9\-]*[a-zA-Z0-9])\.)*([A-Za-z0-9\-]*[A-Za-z0-9])$/)
  .max(255)

export type ServerHostname = z.infer<typeof ServerHostnameSchema>

export const OnPremConfigSchema = z
  .object({
    AgentArns: z.intersection(
      AgentArnListSchema,
      z.any().meta({ description: 'ARNs of the agents to use for an NFS location.' }),
    ),
  })
  .meta({
    description:
      'A list of Amazon Resource Names (ARNs) of agents to use for a Network File System (NFS) location.',
  })

export type OnPremConfig = z.infer<typeof OnPremConfigSchema>

export const CreateLocationNfsRequestSchema = z
  .object({
    Subdirectory: z.intersection(
      NfsSubdirectorySchema,
      z
        .any()
        .meta({
          description:
            '<p>The subdirectory in the NFS file system that is used to read data from the NFS source location or write data to the NFS destination. The NFS path should be a path that\'s exported by the NFS server, or a subdirectory of that path. The path should be such that it can be mounted by other NFS clients in your network. </p> <p>To see all the paths exported by your NFS server, run "<code>showmount -e nfs-server-name</code>" from an NFS client that has access to your server. You can specify any directory that appears in the results, and any subdirectory of that directory. Ensure that the NFS export is accessible without Kerberos authentication. </p> <p>To transfer all the data in the folder you specified, DataSync needs to have permissions to read all the data. To ensure this, either configure the NFS export with <code>no_root_squash,</code> or ensure that the permissions for all of the files that you want DataSync allow read access for all users. Doing either enables the agent to read the files. For the agent to access directories, you must additionally enable all execute access.</p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <p>For information about NFS export configuration, see 18.7. The /etc/exports Configuration File in the Red Hat Enterprise Linux documentation.</p>',
        }),
    ),
    ServerHostname: z.intersection(
      ServerHostnameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the NFS server. This value is the IP address or Domain Name Service (DNS) name of the NFS server. An agent that is installed on-premises uses this hostname to mount the NFS server in a network. </p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <note> <p>This name must either be DNS-compliant or must be an IP version 4 (IPv4) address.</p> </note>',
        }),
    ),
    OnPremConfig: z.intersection(
      OnPremConfigSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains a list of Amazon Resource Names (ARNs) of agents that are used to connect to an NFS server. </p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p>',
        }),
    ),
    MountOptions: z
      .intersection(
        NfsMountOptionsSchema,
        z
          .any()
          .meta({
            description: 'The NFS mount options that DataSync can use to mount your NFS share.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        InputTagListSchema,
        z
          .any()
          .meta({
            description:
              'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateLocationNfsRequest' })

export type CreateLocationNfsRequest = z.infer<typeof CreateLocationNfsRequestSchema>

export const CreateLocationObjectStorageResponseSchema = z
  .object({
    LocationArn: z
      .intersection(
        LocationArnSchema,
        z
          .any()
          .meta({
            description: 'Specifies the ARN of the object storage system location that you create.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateLocationObjectStorageResponse' })

export type CreateLocationObjectStorageResponse = z.infer<
  typeof CreateLocationObjectStorageResponseSchema
>

export const ObjectStorageServerPortSchema = z.int().min(1).max(65536)

export type ObjectStorageServerPort = z.infer<typeof ObjectStorageServerPortSchema>

export const ObjectStorageServerProtocolSchema = z.enum(['HTTPS', 'HTTP'])

export type ObjectStorageServerProtocol = z.infer<typeof ObjectStorageServerProtocolSchema>

export const S3SubdirectorySchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\p{Zs}]*$/u)
  .max(4096)

export type S3Subdirectory = z.infer<typeof S3SubdirectorySchema>

export const ObjectStorageBucketNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u)
  .min(3)
  .max(63)

export type ObjectStorageBucketName = z.infer<typeof ObjectStorageBucketNameSchema>

export const ObjectStorageAccessKeySchema = z.string().regex(/^.+$/).min(1).max(200)

export type ObjectStorageAccessKey = z.infer<typeof ObjectStorageAccessKeySchema>

export const ObjectStorageSecretKeySchema = z.string().regex(/^.+$/).min(1).max(200)

export type ObjectStorageSecretKey = z.infer<typeof ObjectStorageSecretKeySchema>

export const ObjectStorageCertificateSchema = z.string().max(32768)

export type ObjectStorageCertificate = z.infer<typeof ObjectStorageCertificateSchema>

export const CreateLocationObjectStorageRequestSchema = z
  .object({
    ServerHostname: z.intersection(
      ServerHostnameSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the domain name or IP address of the object storage server. A DataSync agent uses this hostname to mount the object storage server in a network.',
        }),
    ),
    ServerPort: z
      .intersection(
        ObjectStorageServerPortSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the port that your object storage server accepts inbound network traffic on (for example, port 443).',
          }),
      )
      .exactOptional(),
    ServerProtocol: z
      .intersection(
        ObjectStorageServerProtocolSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the protocol that your object storage server uses to communicate.',
          }),
      )
      .exactOptional(),
    Subdirectory: z
      .intersection(
        S3SubdirectorySchema,
        z
          .any()
          .meta({
            description:
              'Specifies the object prefix for your object storage server. If this is a source location, DataSync only copies objects with this prefix. If this is a destination location, DataSync writes all objects with this prefix. ',
          }),
      )
      .exactOptional(),
    BucketName: z.intersection(
      ObjectStorageBucketNameSchema,
      z
        .any()
        .meta({
          description: 'Specifies the name of the object storage bucket involved in the transfer.',
        }),
    ),
    AccessKey: z
      .intersection(
        ObjectStorageAccessKeySchema,
        z
          .any()
          .meta({
            description:
              'Specifies the access key (for example, a user name) if credentials are required to authenticate with the object storage server.',
          }),
      )
      .exactOptional(),
    SecretKey: z
      .intersection(
        ObjectStorageSecretKeySchema,
        z
          .any()
          .meta({
            description:
              'Specifies the secret key (for example, a password) if credentials are required to authenticate with the object storage server.',
          }),
      )
      .exactOptional(),
    AgentArns: z.intersection(
      AgentArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the Amazon Resource Names (ARNs) of the DataSync agents that can securely connect with your location.',
        }),
    ),
    Tags: z
      .intersection(
        InputTagListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the key-value pair that represents a tag that you want to add to the resource. Tags can help you manage, filter, and search for your resources. We recommend creating a name tag for your location.',
          }),
      )
      .exactOptional(),
    ServerCertificate: z
      .intersection(
        ObjectStorageCertificateSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies a certificate to authenticate with an object storage system that uses a private or self-signed certificate authority (CA). You must specify a Base64-encoded <code>.pem</code> file (for example, <code>file:///home/user/.ssh/storage_sys_certificate.pem</code>). The certificate can be up to 32768 bytes (before Base64 encoding).</p> <p>To use this parameter, configure <code>ServerProtocol</code> to <code>HTTPS</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateLocationObjectStorageRequest' })

export type CreateLocationObjectStorageRequest = z.infer<
  typeof CreateLocationObjectStorageRequestSchema
>

export const CreateLocationS3ResponseSchema = z
  .object({
    LocationArn: z
      .intersection(
        LocationArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the source Amazon S3 bucket location that is created.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateLocationS3Response' })

export type CreateLocationS3Response = z.infer<typeof CreateLocationS3ResponseSchema>

export const S3BucketArnSchema = z
  .string()
  .regex(/^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):(s3|s3-outposts):[a-z\-0-9]*:[0-9]*:.*$/)
  .max(156)

export type S3BucketArn = z.infer<typeof S3BucketArnSchema>

export const S3StorageClassSchema = z.enum([
  'STANDARD',
  'STANDARD_IA',
  'ONEZONE_IA',
  'INTELLIGENT_TIERING',
  'GLACIER',
  'DEEP_ARCHIVE',
  'OUTPOSTS',
  'GLACIER_INSTANT_RETRIEVAL',
])

export type S3StorageClass = z.infer<typeof S3StorageClassSchema>

export const S3ConfigSchema = z
  .object({
    BucketAccessRoleArn: z.intersection(
      IamRoleArnSchema,
      z.any().meta({ description: 'The ARN of the IAM role for accessing the S3 bucket. ' }),
    ),
  })
  .meta({
    description:
      '<p>The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role used to access an Amazon S3 bucket.</p> <p>For detailed information about using such a role, see Creating a Location for Amazon S3 in the <i>DataSync User Guide</i>.</p>',
  })

export type S3Config = z.infer<typeof S3ConfigSchema>

export const CreateLocationS3RequestSchema = z
  .object({
    Subdirectory: z
      .intersection(
        S3SubdirectorySchema,
        z
          .any()
          .meta({
            description:
              'A subdirectory in the Amazon S3 bucket. This subdirectory in Amazon S3 is used to read data from the S3 source location or write data to the S3 destination.',
          }),
      )
      .exactOptional(),
    S3BucketArn: z.intersection(
      S3BucketArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Amazon S3 bucket. If the bucket is on an Amazon Web Services Outpost, this must be an access point ARN.',
        }),
    ),
    S3StorageClass: z
      .intersection(
        S3StorageClassSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon S3 storage class that you want to store your files in when this location is used as a task destination. For buckets in Amazon Web Services Regions, the storage class defaults to Standard. For buckets on Outposts, the storage class defaults to Amazon Web Services S3 Outposts.</p> <p>For more information about S3 storage classes, see <a href="http://aws.amazon.com/s3/storage-classes/">Amazon S3 Storage Classes</a>. Some storage classes have behaviors that can affect your S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with S3 storage classes in DataSync</a>.</p>',
          }),
      )
      .exactOptional(),
    S3Config: S3ConfigSchema,
    AgentArns: z
      .intersection(
        AgentArnListSchema,
        z
          .any()
          .meta({
            description:
              'If you\'re using DataSync on an Amazon Web Services Outpost, specify the Amazon Resource Names (ARNs) of the DataSync agents deployed on your Outpost. For more information about launching a DataSync agent on an Amazon Web Services Outpost, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/deploy-agents.html#outposts-agent">Deploy your DataSync agent on Outposts</a>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        InputTagListSchema,
        z
          .any()
          .meta({
            description:
              'The key-value pair that represents the tag that you want to add to the location. The value can be an empty string. We recommend using tags to name your resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateLocationS3Request' })

export type CreateLocationS3Request = z.infer<typeof CreateLocationS3RequestSchema>

export const CreateLocationSmbResponseSchema = z
  .object({
    LocationArn: z
      .intersection(
        LocationArnSchema,
        z.any().meta({ description: 'The ARN of the SMB location that you created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateLocationSmbResponse' })

export type CreateLocationSmbResponse = z.infer<typeof CreateLocationSmbResponseSchema>

export const SmbSubdirectorySchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\-\+\.\/\(\)\$\p{Zs}]+$/u)
  .max(4096)

export type SmbSubdirectory = z.infer<typeof SmbSubdirectorySchema>

export const CreateLocationSmbRequestSchema = z
  .object({
    Subdirectory: z.intersection(
      SmbSubdirectorySchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the name of the share exported by your SMB file server where DataSync will read or write data. You can include a subdirectory in the share path (for example, <code>/path/to/subdirectory</code>). Make sure that other SMB clients in your network can also mount this path.</p> <p>To copy all data in the specified subdirectory, DataSync must be able to mount the SMB share and access all of its data. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
        }),
    ),
    ServerHostname: z.intersection(
      ServerHostnameSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the Domain Name Service (DNS) name or IP address of the SMB file server that your DataSync agent will mount.</p> <note> <p>You can't specify an IP version 6 (IPv6) address.</p> </note>",
        }),
    ),
    User: z.intersection(
      SmbUserSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the user name that can mount your SMB file server and has permission to access the files and folders involved in your transfer.</p> <p>For information about choosing a user with the right level of access for your transfer, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
        }),
    ),
    Domain: z
      .intersection(
        SmbDomainSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the Windows domain name that your SMB file server belongs to. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
          }),
      )
      .exactOptional(),
    Password: z.intersection(
      SmbPasswordSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the password of the user who can mount your SMB file server and has permission to access the files and folders involved in your transfer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-smb-location.html#configuring-smb-permissions">required permissions</a> for SMB locations.</p>',
        }),
    ),
    AgentArns: z.intersection(
      AgentArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the DataSync agent (or agents) which you want to connect to your SMB file server. You specify an agent by using its Amazon Resource Name (ARN).',
        }),
    ),
    MountOptions: z
      .intersection(
        SmbMountOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the version of the SMB protocol that DataSync uses to access your SMB file server.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        InputTagListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies labels that help you categorize, filter, and search for your Amazon Web Services resources. We recommend creating at least a name tag for your location.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateLocationSmbRequest' })

export type CreateLocationSmbRequest = z.infer<typeof CreateLocationSmbRequestSchema>

export const TaskArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]*:[0-9]{12}:task\/task-[0-9a-f]{17}$/,
  )
  .max(128)

export type TaskArn = z.infer<typeof TaskArnSchema>

export const CreateTaskResponseSchema = z
  .object({
    TaskArn: z
      .intersection(
        TaskArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the task.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateTaskResponse' })

export type CreateTaskResponse = z.infer<typeof CreateTaskResponseSchema>

export const LogGroupArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):logs:[a-z\-0-9]*:[0-9]{12}:log-group:([^:\*]*)(:\*)?$/,
  )
  .max(562)

export type LogGroupArn = z.infer<typeof LogGroupArnSchema>

export const VerifyModeSchema = z.enum([
  'POINT_IN_TIME_CONSISTENT',
  'ONLY_FILES_TRANSFERRED',
  'NONE',
])

export type VerifyMode = z.infer<typeof VerifyModeSchema>

export const OverwriteModeSchema = z.enum(['ALWAYS', 'NEVER'])

export type OverwriteMode = z.infer<typeof OverwriteModeSchema>

export const AtimeSchema = z.enum(['NONE', 'BEST_EFFORT'])

export type Atime = z.infer<typeof AtimeSchema>

export const MtimeSchema = z.enum(['NONE', 'PRESERVE'])

export type Mtime = z.infer<typeof MtimeSchema>

export const UidSchema = z.enum(['NONE', 'INT_VALUE', 'NAME', 'BOTH'])

export type Uid = z.infer<typeof UidSchema>

export const GidSchema = z.enum(['NONE', 'INT_VALUE', 'NAME', 'BOTH'])

export type Gid = z.infer<typeof GidSchema>

export const PreserveDeletedFilesSchema = z.enum(['PRESERVE', 'REMOVE'])

export type PreserveDeletedFiles = z.infer<typeof PreserveDeletedFilesSchema>

export const PreserveDevicesSchema = z.enum(['NONE', 'PRESERVE'])

export type PreserveDevices = z.infer<typeof PreserveDevicesSchema>

export const PosixPermissionsSchema = z.enum(['NONE', 'PRESERVE'])

export type PosixPermissions = z.infer<typeof PosixPermissionsSchema>

export const BytesPerSecondSchema = z.int().min(-1)

export type BytesPerSecond = z.infer<typeof BytesPerSecondSchema>

export const TaskQueueingSchema = z.enum(['ENABLED', 'DISABLED'])

export type TaskQueueing = z.infer<typeof TaskQueueingSchema>

export const LogLevelSchema = z.enum(['OFF', 'BASIC', 'TRANSFER'])

export type LogLevel = z.infer<typeof LogLevelSchema>

export const TransferModeSchema = z.enum(['CHANGED', 'ALL'])

export type TransferMode = z.infer<typeof TransferModeSchema>

export const SmbSecurityDescriptorCopyFlagsSchema = z.enum([
  'NONE',
  'OWNER_DACL',
  'OWNER_DACL_SACL',
])

export type SmbSecurityDescriptorCopyFlags = z.infer<typeof SmbSecurityDescriptorCopyFlagsSchema>

export const ObjectTagsSchema = z.enum(['PRESERVE', 'NONE'])

export type ObjectTags = z.infer<typeof ObjectTagsSchema>

export const OptionsSchema = z
  .object({
    VerifyMode: z
      .intersection(
        VerifyModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how and when DataSync checks the integrity of your data during a transfer. </p> <p>Default value: <code>POINT_IN_TIME_CONSISTENT</code> </p> <p> <code>ONLY_FILES_TRANSFERRED</code> (recommended): DataSync calculates the checksum of transferred files and metadata at the source location. At the end of the transfer, DataSync then compares this checksum to the checksum calculated on those files at the destination.</p> <p>We recommend this option when transferring to S3 Glacier Flexible Retrieval or S3 Glacier Deep Archive storage classes. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Storage class considerations with Amazon S3 locations</a>.</p> <p> <code>POINT_IN_TIME_CONSISTENT</code>: At the end of the transfer, DataSync scans the entire source and destination to verify that both locations are fully synchronized.</p> <p>You can\'t use this option when transferring to S3 Glacier Flexible Retrieval or S3 Glacier Deep Archive storage classes. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Storage class considerations with Amazon S3 locations</a>.</p> <p> <code>NONE</code>: DataSync doesn\'t run additional verification at the end of the transfer. All data transmissions are still integrity-checked with checksum verification during the transfer.</p>',
          }),
      )
      .exactOptional(),
    OverwriteMode: z
      .intersection(
        OverwriteModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether data at the destination location should be overwritten or preserved. If set to <code>NEVER</code>, a destination file for example will not be replaced by a source file (even if the destination file differs from the source file). If you modify files in the destination and you sync the files, you can use this value to protect against overwriting those changes. </p> <p>Some storage classes have specific behaviors that can affect your Amazon S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with Amazon S3 storage classes in DataSync</a>.</p>',
          }),
      )
      .exactOptional(),
    Atime: z
      .intersection(
        AtimeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether to preserve metadata indicating the last time a file was read or written to. If you set <code>Atime</code> to <code>BEST_EFFORT</code>, DataSync attempts to preserve the original <code>Atime</code> attribute on all source files (that is, the version before the <code>PREPARING</code> phase of the task execution).</p> <note> <p>The behavior of <code>Atime</code> isn't fully standard across platforms, so DataSync can only do this on a best-effort basis.</p> </note> <p>Default value: <code>BEST_EFFORT</code> </p> <p> <code>BEST_EFFORT</code>: Attempt to preserve the per-file <code>Atime</code> value (recommended).</p> <p> <code>NONE</code>: Ignore <code>Atime</code>.</p> <note> <p>If <code>Atime</code> is set to <code>BEST_EFFORT</code>, <code>Mtime</code> must be set to <code>PRESERVE</code>. </p> <p>If <code>Atime</code> is set to <code>NONE</code>, <code>Mtime</code> must also be <code>NONE</code>. </p> </note>",
          }),
      )
      .exactOptional(),
    Mtime: z
      .intersection(
        MtimeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether to preserve metadata indicating the last time that a file was written to before the <code>PREPARING</code> phase of your task execution. This option is required when you need to run the a task more than once.</p> <p>Default Value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Preserve original <code>Mtime</code> (recommended)</p> <p> <code>NONE</code>: Ignore <code>Mtime</code>. </p> <note> <p>If <code>Mtime</code> is set to <code>PRESERVE</code>, <code>Atime</code> must be set to <code>BEST_EFFORT</code>.</p> <p>If <code>Mtime</code> is set to <code>NONE</code>, <code>Atime</code> must also be set to <code>NONE</code>. </p> </note>',
          }),
      )
      .exactOptional(),
    Uid: z
      .intersection(
        UidSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the POSIX user ID (UID) of the file\'s owner.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>INT_VALUE</code>. This preserves the integer value of the ID.</p> <p> <code>INT_VALUE</code>: Preserve the integer value of UID and group ID (GID) (recommended).</p> <p> <code>NONE</code>: Ignore UID and GID. </p>',
          }),
      )
      .exactOptional(),
    Gid: z
      .intersection(
        GidSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the POSIX group ID (GID) of the file\'s owners.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>INT_VALUE</code>. This preserves the integer value of the ID.</p> <p> <code>INT_VALUE</code>: Preserve the integer value of user ID (UID) and GID (recommended).</p> <p> <code>NONE</code>: Ignore UID and GID.</p>',
          }),
      )
      .exactOptional(),
    PreserveDeletedFiles: z
      .intersection(
        PreserveDeletedFilesSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether files in the destination location that don't exist in the source should be preserved. This option can affect your Amazon S3 storage cost. If your task deletes objects, you might incur minimum storage duration charges for certain storage classes. For detailed information, see <a href=\"https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes\">Considerations when working with Amazon S3 storage classes in DataSync</a>.</p> <p>Default value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Ignore such destination files (recommended). </p> <p> <code>REMOVE</code>: Delete destination files that aren’t present in the source.</p> <note> <p>If you set this parameter to <code>REMOVE</code>, you can't set <code>TransferMode</code> to <code>ALL</code>. When you transfer all data, DataSync doesn't scan your destination location and doesn't know what to delete.</p> </note>",
          }),
      )
      .exactOptional(),
    PreserveDevices: z
      .intersection(
        PreserveDevicesSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies whether DataSync should preserve the metadata of block and character devices in the source location and recreate the files with that device name and metadata on the destination. DataSync copies only the name and metadata of such devices.</p> <note> <p>DataSync can't copy the actual contents of these devices because they're nonterminal and don't return an end-of-file (EOF) marker.</p> </note> <p>Default value: <code>NONE</code> </p> <p> <code>NONE</code>: Ignore special devices (recommended). </p> <p> <code>PRESERVE</code>: Preserve character and block device metadata. This option currently isn't supported for Amazon EFS. </p>",
          }),
      )
      .exactOptional(),
    PosixPermissions: z
      .intersection(
        PosixPermissionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies which users or groups can access a file for a specific purpose such as reading, writing, or execution of the file.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html#metadata-copied">Metadata copied by DataSync</a>.</p> <p>Default value: <code>PRESERVE</code> </p> <p> <code>PRESERVE</code>: Preserve POSIX-style permissions (recommended).</p> <p> <code>NONE</code>: Ignore permissions. </p> <note> <p>DataSync can preserve extant permissions of a source location.</p> </note>',
          }),
      )
      .exactOptional(),
    BytesPerSecond: z
      .intersection(
        BytesPerSecondSchema,
        z
          .any()
          .meta({
            description:
              'Limits the bandwidth used by a DataSync task. For example, if you want DataSync to use a maximum of 1 MB, set this value to <code>1048576</code> (<code>=1024*1024</code>).',
          }),
      )
      .exactOptional(),
    TaskQueueing: z
      .intersection(
        TaskQueueingSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether tasks should be queued before executing the tasks. The default is <code>ENABLED</code>, which means the tasks will be queued.</p> <p>If you use the same agent to run multiple tasks, you can enable the tasks to run in series. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/run-task.html#queue-task-execution">Queueing task executions</a>.</p>',
          }),
      )
      .exactOptional(),
    LogLevel: z
      .intersection(
        LogLevelSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the type of logs that DataSync publishes to a Amazon CloudWatch Logs log group. To specify the log group, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_CreateTask.html#DataSync-CreateTask-request-CloudWatchLogGroupArn">CloudWatchLogGroupArn</a>.</p> <p>If you set <code>LogLevel</code> to <code>OFF</code>, no logs are published. <code>BASIC</code> publishes logs on errors for individual files transferred. <code>TRANSFER</code> publishes logs for every file or object that is transferred and integrity checked.</p>',
          }),
      )
      .exactOptional(),
    TransferMode: z
      .intersection(
        TransferModeSchema,
        z
          .any()
          .meta({
            description:
              "<p>Determines whether DataSync transfers only the data and metadata that differ between the source and the destination location or transfers all the content from the source (without comparing what's in the destination).</p> <p> <code>CHANGED</code>: DataSync copies only data or metadata that is new or different content from the source location to the destination location.</p> <p> <code>ALL</code>: DataSync copies all source location content to the destination (without comparing what's in the destination).</p>",
          }),
      )
      .exactOptional(),
    SecurityDescriptorCopyFlags: z
      .intersection(
        SmbSecurityDescriptorCopyFlagsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies which components of the SMB security descriptor are copied from source to destination objects. </p> <p>This value is only used for transfers between SMB and Amazon FSx for Windows File Server locations or between two FSx for Windows File Server locations. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/special-files.html">how DataSync handles metadata</a>.</p> <p>Default value: <code>OWNER_DACL</code> </p> <p> <code>OWNER_DACL</code>: For each copied object, DataSync copies the following metadata:</p> <ul> <li> <p>The object owner.</p> </li> <li> <p>NTFS discretionary access control lists (DACLs), which determine whether to grant access to an object.</p> <p>DataSync won\'t copy NTFS system access control lists (SACLs) with this option.</p> </li> </ul> <p> <code>OWNER_DACL_SACL</code>: For each copied object, DataSync copies the following metadata:</p> <ul> <li> <p>The object owner.</p> </li> <li> <p>NTFS discretionary access control lists (DACLs), which determine whether to grant access to an object.</p> </li> <li> <p>SACLs, which are used by administrators to log attempts to access a secured object.</p> <p>Copying SACLs requires granting additional permissions to the Windows user that DataSync uses to access your SMB location. For information about choosing a user that ensures sufficient permissions to files, folders, and metadata, see <a href="create-smb-location.html#SMBuser">user</a>.</p> </li> </ul> <p> <code>NONE</code>: None of the SMB security descriptor components are copied. Destination objects are owned by the user that was provided for accessing the destination location. DACLs and SACLs are set based on the destination server’s configuration. </p>',
          }),
      )
      .exactOptional(),
    ObjectTags: z
      .intersection(
        ObjectTagsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies whether object tags are preserved when transferring between object storage systems. If you want your DataSync task to ignore object tags, specify the <code>NONE</code> value.</p> <p>Default Value: <code>PRESERVE</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Configures your DataSync task settings. These options include how DataSync handles files, objects, and their associated metadata. You also can specify how DataSync verifies data integrity, set bandwidth limits for your task, among other options.</p> <p>Each task setting has a default value. Unless you need to, you don't have to configure any of these <code>Options</code> before starting your task.</p>",
  })

export type Options = z.infer<typeof OptionsSchema>

export const FilterTypeSchema = z.literal('SIMPLE_PATTERN')

export type FilterType = z.infer<typeof FilterTypeSchema>

export const FilterValueSchema = z
  .string()
  .regex(/^[^\x00]+$/)
  .max(102400)

export type FilterValue = z.infer<typeof FilterValueSchema>

export const FilterRuleSchema = z
  .object({
    FilterType: z
      .intersection(
        FilterTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of filter rule to apply. DataSync only supports the SIMPLE_PATTERN rule type.',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        FilterValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>A single filter string that consists of the patterns to include or exclude. The patterns are delimited by "|" (that is, a pipe), for example: <code>/folder1|/folder2</code> </p> <p> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies which files, folders, and objects to include or exclude when transferring files from source to destination.',
  })

export type FilterRule = z.infer<typeof FilterRuleSchema>

export const FilterListSchema = z.array(FilterRuleSchema).min(0).max(1)

export type FilterList = z.infer<typeof FilterListSchema>

export const ScheduleExpressionCronSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\ \_\*\?\,\|\^\-\/\#\s\(\)\+]*$/)
  .max(256)

export type ScheduleExpressionCron = z.infer<typeof ScheduleExpressionCronSchema>

export const TaskScheduleSchema = z
  .object({
    ScheduleExpression: z.intersection(
      ScheduleExpressionCronSchema,
      z
        .any()
        .meta({
          description:
            'A cron expression that specifies when DataSync initiates a scheduled transfer from a source to a destination location. ',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the schedule you want your task to use for repeated executions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a>.',
  })

export type TaskSchedule = z.infer<typeof TaskScheduleSchema>

export const CreateTaskRequestSchema = z
  .object({
    SourceLocationArn: z.intersection(
      LocationArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the source location for the task.',
        }),
    ),
    DestinationLocationArn: z.intersection(
      LocationArnSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of an Amazon Web Services storage resource's location. ",
        }),
    ),
    CloudWatchLogGroupArn: z
      .intersection(
        LogGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that is used to monitor and log events in the task. ',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              'The name of a task. This value is a text reference that is used to identify the task in the console. ',
          }),
      )
      .exactOptional(),
    Options: z
      .intersection(
        OptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the configuration options for a task. Some options include preserving file or object metadata and verifying data integrity.</p> <p>You can also override these options before starting an individual run of a task (also known as a <i>task execution</i>). For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_StartTaskExecution.html">StartTaskExecution</a>.</p>',
          }),
      )
      .exactOptional(),
    Excludes: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        TaskScheduleSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a schedule used to periodically transfer files from a source to a destination location. The schedule should be specified in UTC time. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html">Scheduling your task</a>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        InputTagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the tags that you want to apply to the Amazon Resource Name (ARN) representing the task.</p> <p> <i>Tags</i> are key-value pairs that help you manage, filter, and search for your DataSync resources.</p>',
          }),
      )
      .exactOptional(),
    Includes: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CreateTaskRequest' })

export type CreateTaskRequest = z.infer<typeof CreateTaskRequestSchema>

export const DeleteAgentResponseSchema = z.object({})

export type DeleteAgentResponse = z.infer<typeof DeleteAgentResponseSchema>

export const DeleteAgentRequestSchema = z
  .object({
    AgentArn: z.intersection(
      AgentArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the agent to delete. Use the <code>ListAgents</code> operation to return a list of agents for your account and Amazon Web Services Region.',
        }),
    ),
  })
  .meta({ description: 'DeleteAgentRequest' })

export type DeleteAgentRequest = z.infer<typeof DeleteAgentRequestSchema>

export const DeleteLocationResponseSchema = z.object({})

export type DeleteLocationResponse = z.infer<typeof DeleteLocationResponseSchema>

export const DeleteLocationRequestSchema = z
  .object({
    LocationArn: z.intersection(
      LocationArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the location to delete.' }),
    ),
  })
  .meta({ description: 'DeleteLocation' })

export type DeleteLocationRequest = z.infer<typeof DeleteLocationRequestSchema>

export const DeleteTaskResponseSchema = z.object({})

export type DeleteTaskResponse = z.infer<typeof DeleteTaskResponseSchema>

export const DeleteTaskRequestSchema = z
  .object({
    TaskArn: z.intersection(
      TaskArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the Amazon Resource Name (ARN) of the task that you want to delete.',
        }),
    ),
  })
  .meta({ description: 'DeleteTask' })

export type DeleteTaskRequest = z.infer<typeof DeleteTaskRequestSchema>

export const AgentStatusSchema = z.enum(['ONLINE', 'OFFLINE'])

export type AgentStatus = z.infer<typeof AgentStatusSchema>

export const TimeSchema = z.iso.datetime({ offset: true })

export type Time = z.infer<typeof TimeSchema>

export const EndpointTypeSchema = z.enum(['PUBLIC', 'PRIVATE_LINK', 'FIPS'])

export type EndpointType = z.infer<typeof EndpointTypeSchema>

export const EndpointSchema = z
  .string()
  .regex(/\A(25[0-5]|2[0-4]\d|[0-1]?\d?\d)(\.(25[0-5]|2[0-4]\d|[0-1]?\d?\d)){3}\z/)
  .min(7)
  .max(15)

export type Endpoint = z.infer<typeof EndpointSchema>

export const PrivateLinkConfigSchema = z
  .object({
    VpcEndpointId: z
      .intersection(
        VpcEndpointIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the VPC endpoint that is configured for an agent. An agent that is configured with a VPC endpoint will not be accessible over the public internet.',
          }),
      )
      .exactOptional(),
    PrivateLinkEndpoint: z
      .intersection(
        EndpointSchema,
        z
          .any()
          .meta({
            description:
              'The private endpoint that is configured for an agent that has access to IP addresses in a <a href="https://docs.aws.amazon.com/vpc/latest/userguide/endpoint-service.html">PrivateLink</a>. An agent that is configured with this endpoint will not be accessible over the public internet.',
          }),
      )
      .exactOptional(),
    SubnetArns: z
      .intersection(
        PLSubnetArnListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of the subnets that are configured for an agent activated in a VPC or an agent that has access to a VPC endpoint.',
          }),
      )
      .exactOptional(),
    SecurityGroupArns: z
      .intersection(
        PLSecurityGroupArnListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of the security groups that are configured for the EC2 resource that hosts an agent activated in a VPC or an agent that has access to a VPC endpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The VPC endpoint, subnet, and security group that an agent uses to access IP addresses in a VPC (Virtual Private Cloud).',
  })

export type PrivateLinkConfig = z.infer<typeof PrivateLinkConfigSchema>

export const DescribeAgentResponseSchema = z
  .object({
    AgentArn: z
      .intersection(AgentArnSchema, z.any().meta({ description: 'The ARN of the agent.' }))
      .exactOptional(),
    Name: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The name of the agent.' }))
      .exactOptional(),
    Status: z
      .intersection(
        AgentStatusSchema,
        z
          .any()
          .meta({
            description:
              "The status of the agent. If the status is ONLINE, then the agent is configured properly and is available to use. The Running status is the normal running status for an agent. If the status is OFFLINE, the agent's VM is turned off or the agent is in an unhealthy state. When the issue that caused the unhealthy state is resolved, the agent returns to ONLINE status.",
          }),
      )
      .exactOptional(),
    LastConnectionTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The time that the agent last connected to DataSync.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimeSchema,
        z
          .any()
          .meta({
            description:
              'The time that the agent was activated (that is, created in your account).',
          }),
      )
      .exactOptional(),
    EndpointType: z
      .intersection(
        EndpointTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of endpoint that your agent is connected to. If the endpoint is a VPC endpoint, the agent is not accessible over the public internet. ',
          }),
      )
      .exactOptional(),
    PrivateLinkConfig: z
      .intersection(
        PrivateLinkConfigSchema,
        z
          .any()
          .meta({
            description:
              'The subnet and the security group that DataSync used to access a VPC endpoint.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeAgentResponse' })

export type DescribeAgentResponse = z.infer<typeof DescribeAgentResponseSchema>

export const DescribeAgentRequestSchema = z
  .object({
    AgentArn: z.intersection(
      AgentArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the Amazon Resource Name (ARN) of the DataSync agent to describe.',
        }),
    ),
  })
  .meta({ description: 'DescribeAgent' })

export type DescribeAgentRequest = z.infer<typeof DescribeAgentRequestSchema>

export const LocationUriSchema = z
  .string()
  .regex(/^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+):\/\/[a-zA-Z0-9.:\/\-]+$/)
  .max(4360)

export type LocationUri = z.infer<typeof LocationUriSchema>

export const DescribeLocationEfsResponseSchema = z
  .object({
    LocationArn: z
      .intersection(
        LocationArnSchema,
        z.any().meta({ description: 'The ARN of the Amazon EFS file system location.' }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        LocationUriSchema,
        z.any().meta({ description: 'The URL of the Amazon EFS file system location.' }),
      )
      .exactOptional(),
    Ec2Config: Ec2ConfigSchema.exactOptional(),
    CreationTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The time that the location was created.' }),
      )
      .exactOptional(),
    AccessPointArn: z
      .intersection(
        EfsAccessPointArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the access point that DataSync uses to access the Amazon EFS file system.',
          }),
      )
      .exactOptional(),
    FileSystemAccessRoleArn: z
      .intersection(
        IamRoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The Identity and Access Management (IAM) role that DataSync assumes when mounting the Amazon EFS file system.',
          }),
      )
      .exactOptional(),
    InTransitEncryption: z
      .intersection(
        EfsInTransitEncryptionSchema,
        z
          .any()
          .meta({
            description:
              'Describes whether DataSync uses Transport Layer Security (TLS) encryption when copying data to or from the Amazon EFS file system.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeLocationEfsResponse' })

export type DescribeLocationEfsResponse = z.infer<typeof DescribeLocationEfsResponseSchema>

export const DescribeLocationEfsRequestSchema = z
  .object({
    LocationArn: z.intersection(
      LocationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon EFS file system location that you want information about.',
        }),
    ),
  })
  .meta({ description: 'DescribeLocationEfsRequest' })

export type DescribeLocationEfsRequest = z.infer<typeof DescribeLocationEfsRequestSchema>

export const DescribeLocationFsxLustreResponseSchema = z.object({
  LocationArn: z
    .intersection(
      LocationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the FSx for Lustre location that was described.',
        }),
    )
    .exactOptional(),
  LocationUri: z
    .intersection(
      LocationUriSchema,
      z.any().meta({ description: 'The URI of the FSx for Lustre location that was described.' }),
    )
    .exactOptional(),
  SecurityGroupArns: z
    .intersection(
      Ec2SecurityGroupArnListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Names (ARNs) of the security groups that are configured for the FSx for Lustre file system.',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimeSchema,
      z.any().meta({ description: 'The time that the FSx for Lustre location was created.' }),
    )
    .exactOptional(),
})

export type DescribeLocationFsxLustreResponse = z.infer<
  typeof DescribeLocationFsxLustreResponseSchema
>

export const DescribeLocationFsxLustreRequestSchema = z.object({
  LocationArn: z.intersection(
    LocationArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the FSx for Lustre location to describe. ',
      }),
  ),
})

export type DescribeLocationFsxLustreRequest = z.infer<
  typeof DescribeLocationFsxLustreRequestSchema
>

export const DescribeLocationFsxOntapResponseSchema = z.object({
  CreationTime: z
    .intersection(
      TimeSchema,
      z.any().meta({ description: 'The time that the location was created.' }),
    )
    .exactOptional(),
  LocationArn: z
    .intersection(
      LocationArnSchema,
      z.any().meta({ description: 'The ARN of the FSx for ONTAP file system location.' }),
    )
    .exactOptional(),
  LocationUri: z
    .intersection(
      LocationUriSchema,
      z
        .any()
        .meta({
          description:
            'The uniform resource identifier (URI) of the FSx for ONTAP file system location.',
        }),
    )
    .exactOptional(),
  Protocol: FsxProtocolSchema.exactOptional(),
  SecurityGroupArns: z
    .intersection(
      Ec2SecurityGroupArnListSchema,
      z
        .any()
        .meta({
          description:
            'The security groups that DataSync uses to access your FSx for ONTAP file system.',
        }),
    )
    .exactOptional(),
  StorageVirtualMachineArn: z
    .intersection(
      StorageVirtualMachineArnSchema,
      z
        .any()
        .meta({
          description:
            "The ARN of the storage virtual machine (SVM) on your FSx for ONTAP file system where you're copying data to or from.",
        }),
    )
    .exactOptional(),
  FsxFilesystemArn: z
    .intersection(
      FsxFilesystemArnSchema,
      z.any().meta({ description: 'The ARN of the FSx for ONTAP file system.' }),
    )
    .exactOptional(),
})

export type DescribeLocationFsxOntapResponse = z.infer<
  typeof DescribeLocationFsxOntapResponseSchema
>

export const DescribeLocationFsxOntapRequestSchema = z.object({
  LocationArn: z.intersection(
    LocationArnSchema,
    z
      .any()
      .meta({
        description:
          'Specifies the Amazon Resource Name (ARN) of the FSx for ONTAP file system location that you want information about.',
      }),
  ),
})

export type DescribeLocationFsxOntapRequest = z.infer<typeof DescribeLocationFsxOntapRequestSchema>

export const DescribeLocationFsxOpenZfsResponseSchema = z.object({
  LocationArn: z
    .intersection(
      LocationArnSchema,
      z.any().meta({ description: 'The ARN of the FSx for OpenZFS location that was described.' }),
    )
    .exactOptional(),
  LocationUri: z
    .intersection(
      LocationUriSchema,
      z
        .any()
        .meta({
          description:
            '<p>The uniform resource identifier (URI) of the FSx for OpenZFS location that was described.</p> <p>Example: <code>fsxz://us-west-2.fs-1234567890abcdef02/fsx/folderA/folder</code> </p>',
        }),
    )
    .exactOptional(),
  SecurityGroupArns: z
    .intersection(
      Ec2SecurityGroupArnListSchema,
      z
        .any()
        .meta({
          description:
            'The ARNs of the security groups that are configured for the FSx for OpenZFS file system.',
        }),
    )
    .exactOptional(),
  Protocol: z
    .intersection(
      FsxProtocolSchema,
      z
        .any()
        .meta({
          description: 'The type of protocol that DataSync uses to access your file system.',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimeSchema,
      z.any().meta({ description: 'The time that the FSx for OpenZFS location was created.' }),
    )
    .exactOptional(),
})

export type DescribeLocationFsxOpenZfsResponse = z.infer<
  typeof DescribeLocationFsxOpenZfsResponseSchema
>

export const DescribeLocationFsxOpenZfsRequestSchema = z.object({
  LocationArn: z.intersection(
    LocationArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the FSx for OpenZFS location to describe.',
      }),
  ),
})

export type DescribeLocationFsxOpenZfsRequest = z.infer<
  typeof DescribeLocationFsxOpenZfsRequestSchema
>

export const DescribeLocationFsxWindowsResponseSchema = z.object({
  LocationArn: z
    .intersection(
      LocationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the FSx for Windows File Server location that was described.',
        }),
    )
    .exactOptional(),
  LocationUri: z
    .intersection(
      LocationUriSchema,
      z
        .any()
        .meta({
          description: 'The URL of the FSx for Windows File Server location that was described.',
        }),
    )
    .exactOptional(),
  SecurityGroupArns: z
    .intersection(
      Ec2SecurityGroupArnListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Names (ARNs) of the security groups that are configured for the FSx for Windows File Server file system.',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimeSchema,
      z
        .any()
        .meta({
          description: 'The time that the FSx for Windows File Server location was created.',
        }),
    )
    .exactOptional(),
  User: z
    .intersection(
      SmbUserSchema,
      z
        .any()
        .meta({
          description:
            'The user who has the permissions to access files and folders in the FSx for Windows File Server file system.',
        }),
    )
    .exactOptional(),
  Domain: z
    .intersection(
      SmbDomainSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Windows domain that the FSx for Windows File Server belongs to.',
        }),
    )
    .exactOptional(),
})

export type DescribeLocationFsxWindowsResponse = z.infer<
  typeof DescribeLocationFsxWindowsResponseSchema
>

export const DescribeLocationFsxWindowsRequestSchema = z.object({
  LocationArn: z.intersection(
    LocationArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the FSx for Windows File Server location to describe.',
      }),
  ),
})

export type DescribeLocationFsxWindowsRequest = z.infer<
  typeof DescribeLocationFsxWindowsRequestSchema
>

export const DescribeLocationHdfsResponseSchema = z.object({
  LocationArn: z
    .intersection(
      LocationArnSchema,
      z.any().meta({ description: 'The ARN of the HDFS cluster location.' }),
    )
    .exactOptional(),
  LocationUri: z
    .intersection(
      LocationUriSchema,
      z.any().meta({ description: 'The URI of the HDFS cluster location.' }),
    )
    .exactOptional(),
  NameNodes: z
    .intersection(
      HdfsNameNodeListSchema,
      z.any().meta({ description: 'The NameNode that manage the HDFS namespace. ' }),
    )
    .exactOptional(),
  BlockSize: z
    .intersection(
      HdfsBlockSizeSchema,
      z.any().meta({ description: 'The size of the data blocks to write into the HDFS cluster. ' }),
    )
    .exactOptional(),
  ReplicationFactor: z
    .intersection(
      HdfsReplicationFactorSchema,
      z
        .any()
        .meta({
          description:
            'The number of DataNodes to replicate the data to when writing to the HDFS cluster. ',
        }),
    )
    .exactOptional(),
  KmsKeyProviderUri: z
    .intersection(
      KmsKeyProviderUriSchema,
      z.any().meta({ description: " The URI of the HDFS cluster's Key Management Server (KMS). " }),
    )
    .exactOptional(),
  QopConfiguration: z
    .intersection(
      QopConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer protection settings configured on the Hadoop Distributed File System (HDFS) cluster. ',
        }),
    )
    .exactOptional(),
  AuthenticationType: z
    .intersection(
      HdfsAuthenticationTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of authentication used to determine the identity of the user. ',
        }),
    )
    .exactOptional(),
  SimpleUser: z
    .intersection(
      HdfsUserSchema,
      z
        .any()
        .meta({
          description:
            'The user name used to identify the client on the host operating system. This parameter is used if the <code>AuthenticationType</code> is defined as <code>SIMPLE</code>.',
        }),
    )
    .exactOptional(),
  KerberosPrincipal: z
    .intersection(
      KerberosPrincipalSchema,
      z
        .any()
        .meta({
          description:
            'The Kerberos principal with access to the files and folders on the HDFS cluster. This parameter is used if the <code>AuthenticationType</code> is defined as <code>KERBEROS</code>.',
        }),
    )
    .exactOptional(),
  AgentArns: z
    .intersection(
      AgentArnListSchema,
      z
        .any()
        .meta({
          description: 'The ARNs of the agents that are used to connect to the HDFS cluster. ',
        }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimeSchema,
      z.any().meta({ description: 'The time that the HDFS location was created.' }),
    )
    .exactOptional(),
})

export type DescribeLocationHdfsResponse = z.infer<typeof DescribeLocationHdfsResponseSchema>

export const DescribeLocationHdfsRequestSchema = z.object({
  LocationArn: z.intersection(
    LocationArnSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the HDFS cluster location to describe.',
      }),
  ),
})

export type DescribeLocationHdfsRequest = z.infer<typeof DescribeLocationHdfsRequestSchema>

export const DescribeLocationNfsResponseSchema = z
  .object({
    LocationArn: z
      .intersection(
        LocationArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the NFS location that was described.',
          }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        LocationUriSchema,
        z.any().meta({ description: 'The URL of the source NFS location that was described.' }),
      )
      .exactOptional(),
    OnPremConfig: OnPremConfigSchema.exactOptional(),
    MountOptions: z
      .intersection(
        NfsMountOptionsSchema,
        z
          .any()
          .meta({
            description: 'The NFS mount options that DataSync used to mount your NFS share.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The time that the NFS location was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeLocationNfsResponse' })

export type DescribeLocationNfsResponse = z.infer<typeof DescribeLocationNfsResponseSchema>

export const DescribeLocationNfsRequestSchema = z
  .object({
    LocationArn: z.intersection(
      LocationArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the NFS location to describe.' }),
    ),
  })
  .meta({ description: 'DescribeLocationNfsRequest' })

export type DescribeLocationNfsRequest = z.infer<typeof DescribeLocationNfsRequestSchema>

export const DescribeLocationObjectStorageResponseSchema = z
  .object({
    LocationArn: z
      .intersection(
        LocationArnSchema,
        z.any().meta({ description: 'The ARN of the object storage system location.' }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        LocationUriSchema,
        z.any().meta({ description: 'The URL of the object storage system location.' }),
      )
      .exactOptional(),
    AccessKey: z
      .intersection(
        ObjectStorageAccessKeySchema,
        z
          .any()
          .meta({
            description:
              'The access key (for example, a user name) required to authenticate with the object storage system.',
          }),
      )
      .exactOptional(),
    ServerPort: z
      .intersection(
        ObjectStorageServerPortSchema,
        z
          .any()
          .meta({
            description:
              'The port that your object storage server accepts inbound network traffic on (for example, port 443).',
          }),
      )
      .exactOptional(),
    ServerProtocol: z
      .intersection(
        ObjectStorageServerProtocolSchema,
        z
          .any()
          .meta({
            description: 'The protocol that your object storage system uses to communicate.',
          }),
      )
      .exactOptional(),
    AgentArns: z
      .intersection(
        AgentArnListSchema,
        z
          .any()
          .meta({
            description:
              'The ARNs of the DataSync agents that can securely connect with your location.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The time that the location was created.' }),
      )
      .exactOptional(),
    ServerCertificate: z
      .intersection(
        ObjectStorageCertificateSchema,
        z
          .any()
          .meta({
            description:
              'The self-signed certificate that DataSync uses to securely authenticate with your object storage system.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeLocationObjectStorageResponse' })

export type DescribeLocationObjectStorageResponse = z.infer<
  typeof DescribeLocationObjectStorageResponseSchema
>

export const DescribeLocationObjectStorageRequestSchema = z
  .object({
    LocationArn: z.intersection(
      LocationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the object storage system location that you want information about.',
        }),
    ),
  })
  .meta({ description: 'DescribeLocationObjectStorageRequest' })

export type DescribeLocationObjectStorageRequest = z.infer<
  typeof DescribeLocationObjectStorageRequestSchema
>

export const DescribeLocationS3ResponseSchema = z
  .object({
    LocationArn: z
      .intersection(
        LocationArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the Amazon S3 bucket or access point.',
          }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        LocationUriSchema,
        z.any().meta({ description: 'The URL of the Amazon S3 location that was described.' }),
      )
      .exactOptional(),
    S3StorageClass: z
      .intersection(
        S3StorageClassSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon S3 storage class that you chose to store your files in when this location is used as a task destination. For more information about S3 storage classes, see <a href="http://aws.amazon.com/s3/storage-classes/">Amazon S3 Storage Classes</a>. Some storage classes have behaviors that can affect your S3 storage cost. For detailed information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-s3-location.html#using-storage-classes">Considerations when working with S3 storage classes in DataSync</a>.',
          }),
      )
      .exactOptional(),
    S3Config: S3ConfigSchema.exactOptional(),
    AgentArns: z
      .intersection(
        AgentArnListSchema,
        z
          .any()
          .meta({
            description:
              'If you are using DataSync on an Amazon Web Services Outpost, the Amazon Resource Name (ARNs) of the EC2 agents deployed on your Outpost. For more information about launching a DataSync agent on an Amazon Web Services Outpost, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/deploy-agents.html#outposts-agent">Deploy your DataSync agent on Outposts</a>.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The time that the Amazon S3 bucket location was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeLocationS3Response' })

export type DescribeLocationS3Response = z.infer<typeof DescribeLocationS3ResponseSchema>

export const DescribeLocationS3RequestSchema = z
  .object({
    LocationArn: z.intersection(
      LocationArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Amazon S3 bucket location to describe.',
        }),
    ),
  })
  .meta({ description: 'DescribeLocationS3Request' })

export type DescribeLocationS3Request = z.infer<typeof DescribeLocationS3RequestSchema>

export const DescribeLocationSmbResponseSchema = z
  .object({
    LocationArn: z
      .intersection(
        LocationArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the SMB location that was described.',
          }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        LocationUriSchema,
        z.any().meta({ description: 'The URL of the source SMB location that was described.' }),
      )
      .exactOptional(),
    AgentArns: z
      .intersection(
        AgentArnListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the source SMB file system location that is created.',
          }),
      )
      .exactOptional(),
    User: z
      .intersection(
        SmbUserSchema,
        z
          .any()
          .meta({
            description:
              'The user who can mount the share, has the permissions to access files and folders in the SMB share.',
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        SmbDomainSchema,
        z
          .any()
          .meta({ description: 'The name of the Windows domain that the SMB server belongs to.' }),
      )
      .exactOptional(),
    MountOptions: z
      .intersection(
        SmbMountOptionsSchema,
        z
          .any()
          .meta({
            description:
              'The mount options that are available for DataSync to use to access an SMB location.',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The time that the SMB location was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeLocationSmbResponse' })

export type DescribeLocationSmbResponse = z.infer<typeof DescribeLocationSmbResponseSchema>

export const DescribeLocationSmbRequestSchema = z
  .object({
    LocationArn: z.intersection(
      LocationArnSchema,
      z
        .any()
        .meta({ description: 'The Amazon Resource Name (ARN) of the SMB location to describe.' }),
    ),
  })
  .meta({ description: 'DescribeLocationSmbRequest' })

export type DescribeLocationSmbRequest = z.infer<typeof DescribeLocationSmbRequestSchema>

export const TaskStatusSchema = z.enum([
  'AVAILABLE',
  'CREATING',
  'QUEUED',
  'RUNNING',
  'UNAVAILABLE',
])

export type TaskStatus = z.infer<typeof TaskStatusSchema>

export const NetworkInterfaceArnSchema = z
  .string()
  .regex(/^arn:aws[\-a-z]{0,}:ec2:[a-z\-0-9]*:[0-9]{12}:network-interface\/eni-[0-9a-f]+$/)
  .max(128)

export type NetworkInterfaceArn = z.infer<typeof NetworkInterfaceArnSchema>

export const SourceNetworkInterfaceArnsSchema = z.array(NetworkInterfaceArnSchema)

export type SourceNetworkInterfaceArns = z.infer<typeof SourceNetworkInterfaceArnsSchema>

export const DestinationNetworkInterfaceArnsSchema = z.array(NetworkInterfaceArnSchema)

export type DestinationNetworkInterfaceArns = z.infer<typeof DestinationNetworkInterfaceArnsSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const DescribeTaskResponseSchema = z
  .object({
    TaskArn: z
      .intersection(
        TaskArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the task that was described.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TaskStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the task that was described.</p> <p>For detailed information about task execution statuses, see Understanding Task Statuses in the <i>DataSync User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        TagValueSchema,
        z.any().meta({ description: 'The name of the task that was described.' }),
      )
      .exactOptional(),
    CurrentTaskExecutionArn: z
      .intersection(
        TaskExecutionArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the task execution that is transferring files.',
          }),
      )
      .exactOptional(),
    SourceLocationArn: z
      .intersection(
        LocationArnSchema,
        z
          .any()
          .meta({
            description: "The Amazon Resource Name (ARN) of the source file system's location.",
          }),
      )
      .exactOptional(),
    DestinationLocationArn: z
      .intersection(
        LocationArnSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the Amazon Web Services storage resource's location.",
          }),
      )
      .exactOptional(),
    CloudWatchLogGroupArn: z
      .intersection(
        LogGroupArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that was used to monitor and log events in the task.</p> <p>For more information on these groups, see Working with Log Groups and Log Streams in the <i>Amazon CloudWatch User Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    SourceNetworkInterfaceArns: z
      .intersection(
        SourceNetworkInterfaceArnsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of the network interfaces created for your source location. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">Network interface requirements</a>.',
          }),
      )
      .exactOptional(),
    DestinationNetworkInterfaceArns: z
      .intersection(
        DestinationNetworkInterfaceArnsSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Names (ARNs) of the network interfaces created for your destination location. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/datasync-network.html#required-network-interfaces">Network interface requirements</a>.',
          }),
      )
      .exactOptional(),
    Options: z
      .intersection(
        OptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The configuration options that control the behavior of the <code>StartTaskExecution</code> operation. Some options include preserving file or object metadata and verifying data integrity.</p> <p>You can override these options for each task execution. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_StartTaskExecution.html">StartTaskExecution</a>.</p>',
          }),
      )
      .exactOptional(),
    Excludes: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              'A list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        TaskScheduleSchema,
        z
          .any()
          .meta({
            description:
              'The schedule used to periodically transfer files from a source to a destination location.',
          }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Errors that DataSync encountered during execution of the task. You can use this error code to help troubleshoot issues.',
          }),
      )
      .exactOptional(),
    ErrorDetail: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Detailed description of an error that was encountered during the task execution. You can use this information to help troubleshoot issues. ',
          }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The time that the task was created.' }),
      )
      .exactOptional(),
    Includes: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              'A list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeTaskResponse' })

export type DescribeTaskResponse = z.infer<typeof DescribeTaskResponseSchema>

export const DescribeTaskRequestSchema = z
  .object({
    TaskArn: z.intersection(
      TaskArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the task to describe.' }),
    ),
  })
  .meta({ description: 'DescribeTaskRequest' })

export type DescribeTaskRequest = z.infer<typeof DescribeTaskRequestSchema>

export const TaskExecutionStatusSchema = z.enum([
  'QUEUED',
  'LAUNCHING',
  'PREPARING',
  'TRANSFERRING',
  'VERIFYING',
  'SUCCESS',
  'ERROR',
])

export type TaskExecutionStatus = z.infer<typeof TaskExecutionStatusSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const DurationSchema = z.int().min(0)

export type Duration = z.infer<typeof DurationSchema>

export const PhaseStatusSchema = z.enum(['PENDING', 'SUCCESS', 'ERROR'])

export type PhaseStatus = z.infer<typeof PhaseStatusSchema>

export const TaskExecutionResultDetailSchema = z
  .object({
    PrepareDuration: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'The total time in milliseconds that DataSync spent in the PREPARING phase. ',
          }),
      )
      .exactOptional(),
    PrepareStatus: z
      .intersection(
        PhaseStatusSchema,
        z.any().meta({ description: 'The status of the PREPARING phase.' }),
      )
      .exactOptional(),
    TotalDuration: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'The total time in milliseconds that DataSync took to transfer the file from the source to the destination location.',
          }),
      )
      .exactOptional(),
    TransferDuration: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'The total time in milliseconds that DataSync spent in the TRANSFERRING phase.',
          }),
      )
      .exactOptional(),
    TransferStatus: z
      .intersection(
        PhaseStatusSchema,
        z.any().meta({ description: 'The status of the TRANSFERRING phase.' }),
      )
      .exactOptional(),
    VerifyDuration: z
      .intersection(
        DurationSchema,
        z
          .any()
          .meta({
            description:
              'The total time in milliseconds that DataSync spent in the VERIFYING phase.',
          }),
      )
      .exactOptional(),
    VerifyStatus: z
      .intersection(
        PhaseStatusSchema,
        z.any().meta({ description: 'The status of the VERIFYING phase.' }),
      )
      .exactOptional(),
    ErrorCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Errors that DataSync encountered during execution of the task. You can use this error code to help troubleshoot issues.',
          }),
      )
      .exactOptional(),
    ErrorDetail: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Detailed description of an error that was encountered during the task execution. You can use this information to help troubleshoot issues. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the detailed result of a <code>TaskExecution</code> operation. This result includes the time in milliseconds spent in each phase, the status of the task execution, and the errors encountered.',
  })

export type TaskExecutionResultDetail = z.infer<typeof TaskExecutionResultDetailSchema>

export const DescribeTaskExecutionResponseSchema = z
  .object({
    TaskExecutionArn: z
      .intersection(
        TaskExecutionArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the task execution that was described. <code>TaskExecutionArn</code> is hierarchical and includes <code>TaskArn</code> for the task that was executed. </p> <p>For example, a <code>TaskExecution</code> value with the ARN <code>arn:aws:datasync:us-east-1:111222333444:task/task-0208075f79cedf4a2/execution/exec-08ef1e88ec491019b</code> executed the task with the ARN <code>arn:aws:datasync:us-east-1:111222333444:task/task-0208075f79cedf4a2</code>. </p>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TaskExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of the task execution. </p> <p>For detailed information about task execution statuses, see Understanding Task Statuses in the <i>DataSync User Guide.</i> </p>',
          }),
      )
      .exactOptional(),
    Options: OptionsSchema.exactOptional(),
    Excludes: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              'A list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          }),
      )
      .exactOptional(),
    Includes: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              'A list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          }),
      )
      .exactOptional(),
    StartTime: z
      .intersection(
        TimeSchema,
        z.any().meta({ description: 'The time that the task execution was started.' }),
      )
      .exactOptional(),
    EstimatedFilesToTransfer: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The expected number of files that is to be transferred over the network. This value is calculated during the <code>PREPARING</code> phase before the <code>TRANSFERRING</code> phase of the task execution. This value is the expected number of files to be transferred. It's calculated based on comparing the content of the source and destination locations and finding the delta that needs to be transferred. ",
          }),
      )
      .exactOptional(),
    EstimatedBytesToTransfer: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The estimated physical number of bytes that is to be transferred over the network.',
          }),
      )
      .exactOptional(),
    FilesTransferred: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "<p>The actual number of files that was transferred over the network. This value is calculated and updated on an ongoing basis during the <code>TRANSFERRING</code> phase of the task execution. It's updated periodically when each file is read from the source and sent over the network. </p> <p>If failures occur during a transfer, this value can be less than <code>EstimatedFilesToTransfer</code>. In some cases, this value can also be greater than <code>EstimatedFilesToTransfer</code>. This element is implementation-specific for some location types, so don't use it as an indicator for a correct file number or to monitor your task execution.</p>",
          }),
      )
      .exactOptional(),
    BytesWritten: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The number of logical bytes written to the destination Amazon Web Services storage resource.',
          }),
      )
      .exactOptional(),
    BytesTransferred: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              'The total number of bytes that are involved in the transfer. For the number of bytes sent over the network, see <code>BytesCompressed</code>. ',
          }),
      )
      .exactOptional(),
    Result: z
      .intersection(
        TaskExecutionResultDetailSchema,
        z.any().meta({ description: 'The result of the task execution.' }),
      )
      .exactOptional(),
    BytesCompressed: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              "The physical number of bytes transferred over the network after compression was applied. In most cases, this number is less than <code>BytesTransferred</code> unless the data isn't compressible.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'DescribeTaskExecutionResponse' })

export type DescribeTaskExecutionResponse = z.infer<typeof DescribeTaskExecutionResponseSchema>

export const DescribeTaskExecutionRequestSchema = z
  .object({
    TaskExecutionArn: z.intersection(
      TaskExecutionArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the task that is being executed.',
        }),
    ),
  })
  .meta({ description: 'DescribeTaskExecutionRequest' })

export type DescribeTaskExecutionRequest = z.infer<typeof DescribeTaskExecutionRequestSchema>

export const AgentListEntrySchema = z
  .object({
    AgentArn: z
      .intersection(
        AgentArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of a DataSync agent.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The name of an agent.' }))
      .exactOptional(),
    Status: z
      .intersection(
        AgentStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status of an agent. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/understand-agent-statuses.html">DataSync agent statuses</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single entry in a list (or array) of DataSync agents when you call the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListAgents.html">ListAgents</a> operation.',
  })

export type AgentListEntry = z.infer<typeof AgentListEntrySchema>

export const AgentListSchema = z.array(AgentListEntrySchema)

export type AgentList = z.infer<typeof AgentListSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9=_-]+/)
  .max(65535)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListAgentsResponseSchema = z
  .object({
    Agents: z
      .intersection(
        AgentListSchema,
        z
          .any()
          .meta({
            description:
              "A list of DataSync agents in your Amazon Web Services account in the Amazon Web Services Region specified in the request. The list is ordered by the agents' Amazon Resource Names (ARNs).",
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
              'The opaque string that indicates the position to begin the next list of results in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListAgentsResponse' })

export type ListAgentsResponse = z.infer<typeof ListAgentsResponseSchema>

export const MaxResultsSchema = z.int().min(0).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAgentsRequestSchema = z
  .object({
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the maximum number of DataSync agents to list in a response. By default, a response shows a maximum of 100 agents.',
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
              'Specifies an opaque string that indicates the position to begin the next list of results in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListAgentsRequest' })

export type ListAgentsRequest = z.infer<typeof ListAgentsRequestSchema>

export const LocationListEntrySchema = z
  .object({
    LocationArn: z
      .intersection(
        LocationArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the location. For Network File System (NFS) or Amazon EFS, the location is the export path. For Amazon S3, the location is the prefix path that you want to mount and use as the root of the location.',
          }),
      )
      .exactOptional(),
    LocationUri: z
      .intersection(
        LocationUriSchema,
        z
          .any()
          .meta({
            description:
              '<p>Represents a list of URIs of a location. <code>LocationUri</code> returns an array that contains a list of locations when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListLocations.html">ListLocations</a> operation is called.</p> <p>Format: <code>TYPE://GLOBAL_ID/SUBDIR</code>.</p> <p>TYPE designates the type of location (for example, <code>nfs</code> or <code>s3</code>).</p> <p>GLOBAL_ID is the globally unique identifier of the resource that backs the location. An example for EFS is <code>us-east-2.fs-abcd1234</code>. An example for Amazon S3 is the bucket name, such as <code>myBucket</code>. An example for NFS is a valid IPv4 address or a hostname that is compliant with Domain Name Service (DNS).</p> <p>SUBDIR is a valid file system path, delimited by forward slashes as is the *nix convention. For NFS and Amazon EFS, it\'s the export path to mount the location. For Amazon S3, it\'s the prefix path that you mount to and treat as the root of the location.</p> <p/>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single entry in a list of locations. <code>LocationListEntry</code> returns an array that contains a list of locations when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListLocations.html">ListLocations</a> operation is called.',
  })

export type LocationListEntry = z.infer<typeof LocationListEntrySchema>

export const LocationListSchema = z.array(LocationListEntrySchema)

export type LocationList = z.infer<typeof LocationListSchema>

export const ListLocationsResponseSchema = z
  .object({
    Locations: z
      .intersection(
        LocationListSchema,
        z.any().meta({ description: 'An array that contains a list of locations.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to begin returning the next list of locations.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListLocationsResponse' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const LocationFilterNameSchema = z.enum(['LocationUri', 'LocationType', 'CreationTime'])

export type LocationFilterName = z.infer<typeof LocationFilterNameSchema>

export const FilterAttributeValueSchema = z
  .string()
  .regex(/^[0-9a-zA-Z_\ \-\:\*\.\\/\?-]*$/)
  .min(1)
  .max(255)

export type FilterAttributeValue = z.infer<typeof FilterAttributeValueSchema>

export const FilterValuesSchema = z.array(FilterAttributeValueSchema)

export type FilterValues = z.infer<typeof FilterValuesSchema>

export const OperatorSchema = z.enum([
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

export type Operator = z.infer<typeof OperatorSchema>

export const LocationFilterSchema = z
  .object({
    Name: z.intersection(
      LocationFilterNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the filter being used. Each API call supports a list of filters that are available for it (for example, <code>LocationType</code> for <code>ListLocations</code>).',
        }),
    ),
    Values: z.intersection(
      FilterValuesSchema,
      z
        .any()
        .meta({
          description:
            'The values that you want to filter for. For example, you might want to display only Amazon S3 locations.',
        }),
    ),
    Operator: z.intersection(
      OperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator that is used to compare filter values (for example, <code>Equals</code> or <code>Contains</code>).',
        }),
    ),
  })
  .meta({
    description:
      '<p>Narrow down the list of resources returned by <code>ListLocations</code>. For example, to see all your Amazon S3 locations, create a filter using <code>"Name": "LocationType"</code>, <code>"Operator": "Equals"</code>, and <code>"Values": "S3"</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/query-resources.html">filtering resources</a>.</p>',
  })

export type LocationFilter = z.infer<typeof LocationFilterSchema>

export const LocationFiltersSchema = z.array(LocationFilterSchema)

export type LocationFilters = z.infer<typeof LocationFiltersSchema>

export const ListLocationsRequestSchema = z
  .object({
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of locations to return.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to begin the next list of locations.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        LocationFiltersSchema,
        z
          .any()
          .meta({
            description:
              'You can use API filters to narrow down the list of resources returned by <code>ListLocations</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListLocations</code> with filter name <code>LocationType S3</code> and <code>Operator Equals</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListLocationsRequest' })

export type ListLocationsRequest = z.infer<typeof ListLocationsRequestSchema>

export const OutputTagListSchema = z.array(TagListEntrySchema).min(0).max(55)

export type OutputTagList = z.infer<typeof OutputTagListSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        OutputTagListSchema,
        z.any().meta({ description: 'An array of tags applied to the specified resource.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'The opaque string that indicates the position to begin the next list of results in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TaggableResourceArnSchema = z
  .string()
  .regex(
    /^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\-0-9]+:[0-9]{12}:(agent|task|location)\/(agent|task|loc)-[a-f0-9]{17}(\/execution\/exec-[a-f0-9]{17})?$/,
  )
  .max(128)

export type TaggableResourceArn = z.infer<typeof TaggableResourceArnSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      TaggableResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the Amazon Resource Name (ARN) of the resource that you want tag information on.',
        }),
    ),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'Specifies how many results that you want in the response.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'Specifies an opaque string that indicates the position to begin the next list of results in the response.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TaskExecutionListEntrySchema = z
  .object({
    TaskExecutionArn: z
      .intersection(
        TaskExecutionArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the task that was executed.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        TaskExecutionStatusSchema,
        z.any().meta({ description: 'The status of a task execution.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single entry in a list of task executions. <code>TaskExecutionListEntry</code> returns an array that contains a list of specific invocations of a task when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListTaskExecutions.html">ListTaskExecutions</a> operation is called.',
  })

export type TaskExecutionListEntry = z.infer<typeof TaskExecutionListEntrySchema>

export const TaskExecutionListSchema = z.array(TaskExecutionListEntrySchema)

export type TaskExecutionList = z.infer<typeof TaskExecutionListSchema>

export const ListTaskExecutionsResponseSchema = z
  .object({
    TaskExecutions: z
      .intersection(
        TaskExecutionListSchema,
        z.any().meta({ description: 'A list of executed tasks.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to begin returning the next list of executed tasks.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListTaskExecutionsResponse' })

export type ListTaskExecutionsResponse = z.infer<typeof ListTaskExecutionsResponseSchema>

export const ListTaskExecutionsRequestSchema = z
  .object({
    TaskArn: z
      .intersection(
        TaskArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the task whose tasks you want to list.',
          }),
      )
      .exactOptional(),
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of executed tasks to list.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to begin the next list of the executed tasks.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListTaskExecutions' })

export type ListTaskExecutionsRequest = z.infer<typeof ListTaskExecutionsRequestSchema>

export const TaskListEntrySchema = z
  .object({
    TaskArn: z
      .intersection(
        TaskArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the task.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(TaskStatusSchema, z.any().meta({ description: 'The status of the task.' }))
      .exactOptional(),
    Name: z
      .intersection(TagValueSchema, z.any().meta({ description: 'The name of the task.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single entry in a list of tasks. <code>TaskListEntry</code> returns an array that contains a list of tasks when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListTasks.html">ListTasks</a> operation is called. A task includes the source and destination file systems to sync and the options to use for the tasks.',
  })

export type TaskListEntry = z.infer<typeof TaskListEntrySchema>

export const TaskListSchema = z.array(TaskListEntrySchema)

export type TaskList = z.infer<typeof TaskListSchema>

export const ListTasksResponseSchema = z
  .object({
    Tasks: z
      .intersection(
        TaskListSchema,
        z.any().meta({ description: 'A list of all the tasks that are returned.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to begin returning the next list of tasks.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListTasksResponse' })

export type ListTasksResponse = z.infer<typeof ListTasksResponseSchema>

export const TaskFilterNameSchema = z.enum(['LocationId', 'CreationTime'])

export type TaskFilterName = z.infer<typeof TaskFilterNameSchema>

export const TaskFilterSchema = z
  .object({
    Name: z.intersection(
      TaskFilterNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the filter being used. Each API call supports a list of filters that are available for it. For example, <code>LocationId</code> for <code>ListTasks</code>.',
        }),
    ),
    Values: z.intersection(
      FilterValuesSchema,
      z
        .any()
        .meta({
          description:
            'The values that you want to filter for. For example, you might want to display only tasks for a specific destination location.',
        }),
    ),
    Operator: z.intersection(
      OperatorSchema,
      z
        .any()
        .meta({
          description:
            'The operator that is used to compare filter values (for example, <code>Equals</code> or <code>Contains</code>).',
        }),
    ),
  })
  .meta({
    description:
      '<p>You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/query-resources.html">filtering DataSync resources</a>.</p>',
  })

export type TaskFilter = z.infer<typeof TaskFilterSchema>

export const TaskFiltersSchema = z.array(TaskFilterSchema)

export type TaskFilters = z.infer<typeof TaskFiltersSchema>

export const ListTasksRequestSchema = z
  .object({
    MaxResults: z
      .intersection(
        MaxResultsSchema,
        z.any().meta({ description: 'The maximum number of tasks to return.' }),
      )
      .exactOptional(),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'An opaque string that indicates the position at which to begin the next list of tasks.',
          }),
      )
      .exactOptional(),
    Filters: z
      .intersection(
        TaskFiltersSchema,
        z
          .any()
          .meta({
            description:
              'You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a specific source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ListTasksRequest' })

export type ListTasksRequest = z.infer<typeof ListTasksRequestSchema>

export const StartTaskExecutionResponseSchema = z
  .object({
    TaskExecutionArn: z
      .intersection(
        TaskExecutionArnSchema,
        z.any().meta({ description: 'The ARN of the running task execution.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'StartTaskExecutionResponse' })

export type StartTaskExecutionResponse = z.infer<typeof StartTaskExecutionResponseSchema>

export const StartTaskExecutionRequestSchema = z
  .object({
    TaskArn: z.intersection(
      TaskArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the Amazon Resource Name (ARN) of the task that you want to start.',
        }),
    ),
    OverrideOptions: OptionsSchema.exactOptional(),
    Includes: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a list of filter rules that determines which files to include when running a task. The pattern should contain a single filter string that consists of the patterns to include. The patterns are delimited by "|" (that is, a pipe), for example, <code>"/folder1|/folder2"</code>. ',
          }),
      )
      .exactOptional(),
    Excludes: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a list of filter rules that determines which files to exclude from a task. The list contains a single filter string that consists of the patterns to exclude. The patterns are delimited by "|" (that is, a pipe), for example, <code>"/folder1|/folder2"</code>. ',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        InputTagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the tags that you want to apply to the Amazon Resource Name (ARN) representing the task execution.</p> <p> <i>Tags</i> are key-value pairs that help you manage, filter, and search for your DataSync resources.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'StartTaskExecutionRequest' })

export type StartTaskExecutionRequest = z.infer<typeof StartTaskExecutionRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      TaggableResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the Amazon Resource Name (ARN) of the resource to apply the tag to.',
        }),
    ),
    Tags: z.intersection(
      InputTagListSchema,
      z.any().meta({ description: 'Specifies the tags that you want to apply to the resource.' }),
    ),
  })
  .meta({ description: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UntagResourceRequestSchema = z
  .object({
    ResourceArn: z.intersection(
      TaggableResourceArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the Amazon Resource Name (ARN) of the resource to remove the tags from.',
        }),
    ),
    Keys: z.intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'Specifies the keys in the tags that you want to remove.' }),
    ),
  })
  .meta({ description: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAgentResponseSchema = z.object({})

export type UpdateAgentResponse = z.infer<typeof UpdateAgentResponseSchema>

export const UpdateAgentRequestSchema = z
  .object({
    AgentArn: z.intersection(
      AgentArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the agent to update.' }),
    ),
    Name: z
      .intersection(
        TagValueSchema,
        z.any().meta({ description: 'The name that you want to use to configure the agent.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'UpdateAgentRequest' })

export type UpdateAgentRequest = z.infer<typeof UpdateAgentRequestSchema>

export const UpdateLocationHdfsResponseSchema = z.object({})

export type UpdateLocationHdfsResponse = z.infer<typeof UpdateLocationHdfsResponseSchema>

export const UpdateLocationHdfsRequestSchema = z.object({
  LocationArn: z.intersection(
    LocationArnSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the source HDFS cluster location.' }),
  ),
  Subdirectory: z
    .intersection(
      HdfsSubdirectorySchema,
      z
        .any()
        .meta({
          description:
            'A subdirectory in the HDFS cluster. This subdirectory is used to read data from or write data to the HDFS cluster.',
        }),
    )
    .exactOptional(),
  NameNodes: z
    .intersection(
      HdfsNameNodeListSchema,
      z
        .any()
        .meta({
          description:
            'The NameNode that manages the HDFS namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes. You can use only one NameNode.',
        }),
    )
    .exactOptional(),
  BlockSize: z
    .intersection(
      HdfsBlockSizeSchema,
      z.any().meta({ description: 'The size of the data blocks to write into the HDFS cluster. ' }),
    )
    .exactOptional(),
  ReplicationFactor: z
    .intersection(
      HdfsReplicationFactorSchema,
      z
        .any()
        .meta({
          description:
            'The number of DataNodes to replicate the data to when writing to the HDFS cluster. ',
        }),
    )
    .exactOptional(),
  KmsKeyProviderUri: z
    .intersection(
      KmsKeyProviderUriSchema,
      z.any().meta({ description: "The URI of the HDFS cluster's Key Management Server (KMS). " }),
    )
    .exactOptional(),
  QopConfiguration: z
    .intersection(
      QopConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer privacy settings configured on the Hadoop Distributed File System (HDFS) cluster. ',
        }),
    )
    .exactOptional(),
  AuthenticationType: z
    .intersection(
      HdfsAuthenticationTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of authentication used to determine the identity of the user. ',
        }),
    )
    .exactOptional(),
  SimpleUser: z
    .intersection(
      HdfsUserSchema,
      z
        .any()
        .meta({
          description: 'The user name used to identify the client on the host operating system.',
        }),
    )
    .exactOptional(),
  KerberosPrincipal: z
    .intersection(
      KerberosPrincipalSchema,
      z
        .any()
        .meta({
          description:
            'The Kerberos principal with access to the files and folders on the HDFS cluster. ',
        }),
    )
    .exactOptional(),
  KerberosKeytab: z
    .intersection(
      KerberosKeytabFileSchema,
      z
        .any()
        .meta({
          description:
            "The Kerberos key table (keytab) that contains mappings between the defined Kerberos principal and the encrypted keys. You can load the keytab from a file by providing the file's address. If you use the CLI, it performs base64 encoding for you. Otherwise, provide the base64-encoded text.",
        }),
    )
    .exactOptional(),
  KerberosKrb5Conf: z
    .intersection(
      KerberosKrb5ConfFileSchema,
      z
        .any()
        .meta({
          description:
            "The <code>krb5.conf</code> file that contains the Kerberos configuration information. You can load the <code>krb5.conf</code> file by providing the file's address. If you're using the CLI, it performs the base64 encoding for you. Otherwise, provide the base64-encoded text.",
        }),
    )
    .exactOptional(),
  AgentArns: z
    .intersection(
      AgentArnListSchema,
      z
        .any()
        .meta({
          description: 'The ARNs of the agents that are used to connect to the HDFS cluster. ',
        }),
    )
    .exactOptional(),
})

export type UpdateLocationHdfsRequest = z.infer<typeof UpdateLocationHdfsRequestSchema>

export const UpdateLocationNfsResponseSchema = z.object({})

export type UpdateLocationNfsResponse = z.infer<typeof UpdateLocationNfsResponseSchema>

export const UpdateLocationNfsRequestSchema = z.object({
  LocationArn: z.intersection(
    LocationArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the NFS location to update.' }),
  ),
  Subdirectory: z
    .intersection(
      NfsSubdirectorySchema,
      z
        .any()
        .meta({
          description:
            '<p>The subdirectory in the NFS file system that is used to read data from the NFS source location or write data to the NFS destination. The NFS path should be a path that\'s exported by the NFS server, or a subdirectory of that path. The path should be such that it can be mounted by other NFS clients in your network.</p> <p>To see all the paths exported by your NFS server, run "<code>showmount -e nfs-server-name</code>" from an NFS client that has access to your server. You can specify any directory that appears in the results, and any subdirectory of that directory. Ensure that the NFS export is accessible without Kerberos authentication. </p> <p>To transfer all the data in the folder that you specified, DataSync must have permissions to read all the data. To ensure this, either configure the NFS export with <code>no_root_squash</code>, or ensure that the files you want DataSync to access have permissions that allow read access for all users. Doing either option enables the agent to read the files. For the agent to access directories, you must additionally enable all execute access.</p> <p>If you are copying data to or from your Snowcone device, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-nfs-location.html#nfs-on-snowcone">NFS Server on Snowcone</a> for more information.</p> <p>For information about NFS export configuration, see 18.7. The /etc/exports Configuration File in the Red Hat Enterprise Linux documentation.</p>',
        }),
    )
    .exactOptional(),
  OnPremConfig: OnPremConfigSchema.exactOptional(),
  MountOptions: NfsMountOptionsSchema.exactOptional(),
})

export type UpdateLocationNfsRequest = z.infer<typeof UpdateLocationNfsRequestSchema>

export const UpdateLocationObjectStorageResponseSchema = z.object({})

export type UpdateLocationObjectStorageResponse = z.infer<
  typeof UpdateLocationObjectStorageResponseSchema
>

export const UpdateLocationObjectStorageRequestSchema = z.object({
  LocationArn: z.intersection(
    LocationArnSchema,
    z
      .any()
      .meta({
        description:
          "Specifies the ARN of the object storage system location that you're updating.",
      }),
  ),
  ServerPort: z
    .intersection(
      ObjectStorageServerPortSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the port that your object storage server accepts inbound network traffic on (for example, port 443).',
        }),
    )
    .exactOptional(),
  ServerProtocol: z
    .intersection(
      ObjectStorageServerProtocolSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the protocol that your object storage server uses to communicate.',
        }),
    )
    .exactOptional(),
  Subdirectory: z
    .intersection(
      S3SubdirectorySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the object prefix for your object storage server. If this is a source location, DataSync only copies objects with this prefix. If this is a destination location, DataSync writes all objects with this prefix.',
        }),
    )
    .exactOptional(),
  AccessKey: z
    .intersection(
      ObjectStorageAccessKeySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the access key (for example, a user name) if credentials are required to authenticate with the object storage server.',
        }),
    )
    .exactOptional(),
  SecretKey: z
    .intersection(
      ObjectStorageSecretKeySchema,
      z
        .any()
        .meta({
          description:
            'Specifies the secret key (for example, a password) if credentials are required to authenticate with the object storage server.',
        }),
    )
    .exactOptional(),
  AgentArns: z
    .intersection(
      AgentArnListSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the Amazon Resource Names (ARNs) of the DataSync agents that can securely connect with your location.',
        }),
    )
    .exactOptional(),
  ServerCertificate: z
    .intersection(
      ObjectStorageCertificateSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies a certificate to authenticate with an object storage system that uses a private or self-signed certificate authority (CA). You must specify a Base64-encoded <code>.pem</code> file (for example, <code>file:///home/user/.ssh/storage_sys_certificate.pem</code>). The certificate can be up to 32768 bytes (before Base64 encoding).</p> <p>To use this parameter, configure <code>ServerProtocol</code> to <code>HTTPS</code>.</p> <p>Updating the certificate doesn't interfere with tasks that you have in progress.</p>",
        }),
    )
    .exactOptional(),
})

export type UpdateLocationObjectStorageRequest = z.infer<
  typeof UpdateLocationObjectStorageRequestSchema
>

export const UpdateLocationSmbResponseSchema = z.object({})

export type UpdateLocationSmbResponse = z.infer<typeof UpdateLocationSmbResponseSchema>

export const UpdateLocationSmbRequestSchema = z.object({
  LocationArn: z.intersection(
    LocationArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the SMB location to update.' }),
  ),
  Subdirectory: z
    .intersection(
      SmbSubdirectorySchema,
      z
        .any()
        .meta({
          description:
            "<p>The subdirectory in the SMB file system that is used to read data from the SMB source location or write data to the SMB destination. The SMB path should be a path that's exported by the SMB server, or a subdirectory of that path. The path should be such that it can be mounted by other SMB clients in your network.</p> <note> <p> <code>Subdirectory</code> must be specified with forward slashes. For example, <code>/path/to/folder</code>.</p> </note> <p>To transfer all the data in the folder that you specified, DataSync must have permissions to mount the SMB share and to access all the data in that share. To ensure this, do either of the following:</p> <ul> <li> <p>Ensure that the user/password specified belongs to the user who can mount the share and who has the appropriate permissions for all of the files and directories that you want DataSync to access.</p> </li> <li> <p>Use credentials of a member of the Backup Operators group to mount the share. </p> </li> </ul> <p>Doing either of these options enables the agent to access the data. For the agent to access directories, you must also enable all execute access.</p>",
        }),
    )
    .exactOptional(),
  User: z
    .intersection(
      SmbUserSchema,
      z
        .any()
        .meta({
          description:
            'The user who can mount the share has the permissions to access files and folders in the SMB share.',
        }),
    )
    .exactOptional(),
  Domain: z
    .intersection(
      SmbDomainSchema,
      z
        .any()
        .meta({ description: 'The name of the Windows domain that the SMB server belongs to.' }),
    )
    .exactOptional(),
  Password: z
    .intersection(
      SmbPasswordSchema,
      z
        .any()
        .meta({
          description:
            'The password of the user who can mount the share has the permissions to access files and folders in the SMB share.',
        }),
    )
    .exactOptional(),
  AgentArns: z
    .intersection(
      AgentArnListSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Names (ARNs) of agents to use for a Simple Message Block (SMB) location.',
        }),
    )
    .exactOptional(),
  MountOptions: SmbMountOptionsSchema.exactOptional(),
})

export type UpdateLocationSmbRequest = z.infer<typeof UpdateLocationSmbRequestSchema>

export const UpdateTaskResponseSchema = z.object({})

export type UpdateTaskResponse = z.infer<typeof UpdateTaskResponseSchema>

export const UpdateTaskRequestSchema = z
  .object({
    TaskArn: z.intersection(
      TaskArnSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the resource name of the task to update.',
        }),
    ),
    Options: OptionsSchema.exactOptional(),
    Excludes: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a list of filter rules that exclude specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          }),
      )
      .exactOptional(),
    Schedule: z
      .intersection(
        TaskScheduleSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a schedule used to periodically transfer files from a source to a destination location. You can configure your task to execute hourly, daily, weekly or on specific days of the week. You control when in the day or hour you want the task to execute. The time you specify is UTC time. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/task-scheduling.html">Scheduling your task</a>.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        TagValueSchema,
        z.any().meta({ description: 'The name of the task to update.' }),
      )
      .exactOptional(),
    CloudWatchLogGroupArn: z
      .intersection(
        LogGroupArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource name of the Amazon CloudWatch log group.',
          }),
      )
      .exactOptional(),
    Includes: z
      .intersection(
        FilterListSchema,
        z
          .any()
          .meta({
            description:
              'Specifies a list of filter rules that include specific data during your transfer. For more information and examples, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/filtering.html">Filtering data transferred by DataSync</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'UpdateTaskResponse' })

export type UpdateTaskRequest = z.infer<typeof UpdateTaskRequestSchema>

export const UpdateTaskExecutionResponseSchema = z.object({})

export type UpdateTaskExecutionResponse = z.infer<typeof UpdateTaskExecutionResponseSchema>

export const UpdateTaskExecutionRequestSchema = z.object({
  TaskExecutionArn: z.intersection(
    TaskExecutionArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the specific task execution that is being updated. ',
      }),
  ),
  Options: OptionsSchema,
})

export type UpdateTaskExecutionRequest = z.infer<typeof UpdateTaskExecutionRequestSchema>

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

export const postXAmzTargetFmrsServiceCancelTaskExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CancelTaskExecution'),
  }),
  json: CancelTaskExecutionRequestSchema,
  response: CancelTaskExecutionResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateAgentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateAgent'),
  }),
  json: CreateAgentRequestSchema,
  response: CreateAgentResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationEfsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateLocationEfs'),
  }),
  json: CreateLocationEfsRequestSchema,
  response: CreateLocationEfsResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationFsxLustreHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateLocationFsxLustre'),
  }),
  json: CreateLocationFsxLustreRequestSchema,
  response: CreateLocationFsxLustreResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationFsxOntapHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateLocationFsxOntap'),
  }),
  json: CreateLocationFsxOntapRequestSchema,
  response: CreateLocationFsxOntapResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationFsxOpenZfsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateLocationFsxOpenZfs'),
  }),
  json: CreateLocationFsxOpenZfsRequestSchema,
  response: CreateLocationFsxOpenZfsResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationFsxWindowsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateLocationFsxWindows'),
  }),
  json: CreateLocationFsxWindowsRequestSchema,
  response: CreateLocationFsxWindowsResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationHdfsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateLocationHdfs'),
  }),
  json: CreateLocationHdfsRequestSchema,
  response: CreateLocationHdfsResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationNfsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateLocationNfs'),
  }),
  json: CreateLocationNfsRequestSchema,
  response: CreateLocationNfsResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationObjectStorageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateLocationObjectStorage'),
  }),
  json: CreateLocationObjectStorageRequestSchema,
  response: CreateLocationObjectStorageResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationS3Handler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateLocationS3'),
  }),
  json: CreateLocationS3RequestSchema,
  response: CreateLocationS3ResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateLocationSmbHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateLocationSmb'),
  }),
  json: CreateLocationSmbRequestSchema,
  response: CreateLocationSmbResponseSchema,
})

export const postXAmzTargetFmrsServiceCreateTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.CreateTask'),
  }),
  json: CreateTaskRequestSchema,
  response: CreateTaskResponseSchema,
})

export const postXAmzTargetFmrsServiceDeleteAgentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DeleteAgent'),
  }),
  json: DeleteAgentRequestSchema,
  response: DeleteAgentResponseSchema,
})

export const postXAmzTargetFmrsServiceDeleteLocationHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DeleteLocation'),
  }),
  json: DeleteLocationRequestSchema,
  response: DeleteLocationResponseSchema,
})

export const postXAmzTargetFmrsServiceDeleteTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DeleteTask'),
  }),
  json: DeleteTaskRequestSchema,
  response: DeleteTaskResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeAgentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeAgent'),
  }),
  json: DescribeAgentRequestSchema,
  response: DescribeAgentResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationEfsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeLocationEfs'),
  }),
  json: DescribeLocationEfsRequestSchema,
  response: DescribeLocationEfsResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxLustreHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeLocationFsxLustre'),
  }),
  json: DescribeLocationFsxLustreRequestSchema,
  response: DescribeLocationFsxLustreResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxOntapHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeLocationFsxOntap'),
  }),
  json: DescribeLocationFsxOntapRequestSchema,
  response: DescribeLocationFsxOntapResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxOpenZfsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeLocationFsxOpenZfs'),
  }),
  json: DescribeLocationFsxOpenZfsRequestSchema,
  response: DescribeLocationFsxOpenZfsResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationFsxWindowsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeLocationFsxWindows'),
  }),
  json: DescribeLocationFsxWindowsRequestSchema,
  response: DescribeLocationFsxWindowsResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationHdfsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeLocationHdfs'),
  }),
  json: DescribeLocationHdfsRequestSchema,
  response: DescribeLocationHdfsResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationNfsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeLocationNfs'),
  }),
  json: DescribeLocationNfsRequestSchema,
  response: DescribeLocationNfsResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationObjectStorageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeLocationObjectStorage'),
  }),
  json: DescribeLocationObjectStorageRequestSchema,
  response: DescribeLocationObjectStorageResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationS3Handler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeLocationS3'),
  }),
  json: DescribeLocationS3RequestSchema,
  response: DescribeLocationS3ResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeLocationSmbHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeLocationSmb'),
  }),
  json: DescribeLocationSmbRequestSchema,
  response: DescribeLocationSmbResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeTask'),
  }),
  json: DescribeTaskRequestSchema,
  response: DescribeTaskResponseSchema,
})

export const postXAmzTargetFmrsServiceDescribeTaskExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.DescribeTaskExecution'),
  }),
  json: DescribeTaskExecutionRequestSchema,
  response: DescribeTaskExecutionResponseSchema,
})

export const postXAmzTargetFmrsServiceListAgentsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.ListAgents'),
  }),
  json: ListAgentsRequestSchema,
  response: ListAgentsResponseSchema,
})

export const postXAmzTargetFmrsServiceListLocationsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.ListLocations'),
  }),
  json: ListLocationsRequestSchema,
  response: ListLocationsResponseSchema,
})

export const postXAmzTargetFmrsServiceListTagsForResourceHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetFmrsServiceListTaskExecutionsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.ListTaskExecutions'),
  }),
  json: ListTaskExecutionsRequestSchema,
  response: ListTaskExecutionsResponseSchema,
})

export const postXAmzTargetFmrsServiceListTasksHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.ListTasks'),
  }),
  json: ListTasksRequestSchema,
  response: ListTasksResponseSchema,
})

export const postXAmzTargetFmrsServiceStartTaskExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.StartTaskExecution'),
  }),
  json: StartTaskExecutionRequestSchema,
  response: StartTaskExecutionResponseSchema,
})

export const postXAmzTargetFmrsServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetFmrsServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateAgentHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.UpdateAgent'),
  }),
  json: UpdateAgentRequestSchema,
  response: UpdateAgentResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateLocationHdfsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.UpdateLocationHdfs'),
  }),
  json: UpdateLocationHdfsRequestSchema,
  response: UpdateLocationHdfsResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateLocationNfsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.UpdateLocationNfs'),
  }),
  json: UpdateLocationNfsRequestSchema,
  response: UpdateLocationNfsResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateLocationObjectStorageHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.UpdateLocationObjectStorage'),
  }),
  json: UpdateLocationObjectStorageRequestSchema,
  response: UpdateLocationObjectStorageResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateLocationSmbHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.UpdateLocationSmb'),
  }),
  json: UpdateLocationSmbRequestSchema,
  response: UpdateLocationSmbResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateTaskHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.UpdateTask'),
  }),
  json: UpdateTaskRequestSchema,
  response: UpdateTaskResponseSchema,
})

export const postXAmzTargetFmrsServiceUpdateTaskExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('FmrsService.UpdateTaskExecution'),
  }),
  json: UpdateTaskExecutionRequestSchema,
  response: UpdateTaskExecutionResponseSchema,
})
