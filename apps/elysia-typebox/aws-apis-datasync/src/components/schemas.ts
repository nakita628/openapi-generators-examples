import { t } from 'elysia'

export const CancelTaskExecutionResponseSchema = t.Object({})

export const TaskExecutionArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]*:[0-9]{12}:task/task-[0-9a-f]{17}/execution/exec-[0-9a-f]{17}$',
  maxLength: 128,
})

export const CancelTaskExecutionRequestSchema = t.Object(
  { TaskExecutionArn: t.Intersect([TaskExecutionArnSchema, t.Unknown()]) },
  { title: 'CancelTaskExecutionRequest', description: 'CancelTaskExecutionRequest' },
)

export const InvalidRequestExceptionSchema = t.Unknown()

export const InternalExceptionSchema = t.Unknown()

export const AgentArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent/agent-[0-9a-z]{17}$',
  maxLength: 128,
})

export const CreateAgentResponseSchema = t.Object(
  { AgentArn: t.Optional(t.Intersect([AgentArnSchema, t.Unknown()])) },
  { description: 'CreateAgentResponse' },
)

export const ActivationKeySchema = t.String({
  pattern: '[A-Z0-9]{5}(-[A-Z0-9]{5}){4}',
  maxLength: 29,
})

export const TagValueSchema = t.String({
  pattern: '^[a-zA-Z0-9\\s+=._:@/-]+$',
  minLength: 1,
  maxLength: 256,
})

export const TagKeySchema = t.String({
  pattern: '^[a-zA-Z0-9\\s+=._:/-]+$',
  minLength: 1,
  maxLength: 256,
})

export const TagListEntrySchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      "A key-value pair representing a single tag that's been applied to an Amazon Web Services resource.",
  },
)

export const InputTagListSchema = t.Array(TagListEntrySchema, { minItems: 0, maxItems: 50 })

export const VpcEndpointIdSchema = t.String({ pattern: '^vpce-[0-9a-f]{17}$' })

export const Ec2SubnetArnSchema = t.String({
  pattern: '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet/.*$',
  maxLength: 128,
})

export const PLSubnetArnListSchema = t.Array(Ec2SubnetArnSchema, { minItems: 1, maxItems: 1 })

export const Ec2SecurityGroupArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group/.*$',
  maxLength: 128,
})

export const PLSecurityGroupArnListSchema = t.Array(Ec2SecurityGroupArnSchema, {
  minItems: 1,
  maxItems: 1,
})

export const CreateAgentRequestSchema = t.Object(
  {
    ActivationKey: t.Intersect([ActivationKeySchema, t.Unknown()]),
    AgentName: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
    VpcEndpointId: t.Optional(t.Intersect([VpcEndpointIdSchema, t.Unknown()])),
    SubnetArns: t.Optional(t.Intersect([PLSubnetArnListSchema, t.Unknown()])),
    SecurityGroupArns: t.Optional(t.Intersect([PLSecurityGroupArnListSchema, t.Unknown()])),
  },
  { title: 'CreateAgentRequest', description: 'CreateAgentRequest' },
)

export const LocationArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:location/loc-[0-9a-z]{17}$',
  maxLength: 128,
})

export const CreateLocationEfsResponseSchema = t.Object(
  { LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])) },
  { description: 'CreateLocationEfs' },
)

export const EfsSubdirectorySchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$',
  maxLength: 4096,
})

export const EfsFilesystemArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]*:[0-9]{12}:file-system/fs-.*$',
  maxLength: 128,
})

export const Ec2SecurityGroupArnListSchema = t.Array(Ec2SecurityGroupArnSchema, {
  minItems: 1,
  maxItems: 5,
})

export const Ec2ConfigSchema = t.Object(
  {
    SubnetArn: t.Intersect([Ec2SubnetArnSchema, t.Unknown()]),
    SecurityGroupArns: t.Intersect([Ec2SecurityGroupArnListSchema, t.Unknown()]),
  },
  {
    description:
      'The subnet and security groups that DataSync uses to access your Amazon EFS file system.',
  },
)

export const EfsAccessPointArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):elasticfilesystem:[a-z\\-0-9]+:[0-9]{12}:access-point/fsap-[0-9a-f]{8,40}$',
  maxLength: 128,
})

export const IamRoleArnSchema = t.String({
  pattern: '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):iam::[0-9]{12}:role/.*$',
  maxLength: 2048,
})

export const EfsInTransitEncryptionSchema = t.UnionEnum(['NONE', 'TLS1_2'], { default: undefined })

export const CreateLocationEfsRequestSchema = t.Object(
  {
    Subdirectory: t.Optional(t.Intersect([EfsSubdirectorySchema, t.Unknown()])),
    EfsFilesystemArn: t.Intersect([EfsFilesystemArnSchema, t.Unknown()]),
    Ec2Config: t.Intersect([Ec2ConfigSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
    AccessPointArn: t.Optional(t.Intersect([EfsAccessPointArnSchema, t.Unknown()])),
    FileSystemAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    InTransitEncryption: t.Optional(t.Intersect([EfsInTransitEncryptionSchema, t.Unknown()])),
  },
  { title: 'CreateLocationEfsRequest', description: 'CreateLocationEfsRequest' },
)

export const CreateLocationFsxLustreResponseSchema = t.Object({
  LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
})

export const FsxFilesystemArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]*:[0-9]{12}:file-system/fs-.*$',
  maxLength: 128,
})

export const FsxLustreSubdirectorySchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$',
  maxLength: 4096,
})

export const CreateLocationFsxLustreRequestSchema = t.Object(
  {
    FsxFilesystemArn: t.Intersect([FsxFilesystemArnSchema, t.Unknown()]),
    SecurityGroupArns: t.Intersect([Ec2SecurityGroupArnListSchema, t.Unknown()]),
    Subdirectory: t.Optional(t.Intersect([FsxLustreSubdirectorySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
  },
  { title: 'CreateLocationFsxLustreRequest' },
)

export const CreateLocationFsxOntapResponseSchema = t.Object({
  LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
})

export const NfsVersionSchema = t.UnionEnum(['AUTOMATIC', 'NFS3', 'NFS4_0', 'NFS4_1'], {
  default: undefined,
})

export const NfsMountOptionsSchema = t.Object(
  { Version: t.Optional(t.Intersect([NfsVersionSchema, t.Unknown()])) },
  { description: 'Specifies how DataSync can access a location using the NFS protocol.' },
)

export const FsxProtocolNfsSchema = t.Object(
  { MountOptions: t.Optional(NfsMountOptionsSchema) },
  {
    description:
      'Specifies the Network File System (NFS) protocol configuration that DataSync uses to access your Amazon FSx for OpenZFS or Amazon FSx for NetApp ONTAP file system.',
  },
)

export const SmbDomainSchema = t.String({
  pattern: '^[A-Za-z0-9]((\\.|-+)?[A-Za-z0-9]){0,252}$',
  maxLength: 253,
})

export const SmbVersionSchema = t.UnionEnum(['AUTOMATIC', 'SMB2', 'SMB3', 'SMB1', 'SMB2_0'], {
  default: undefined,
})

export const SmbMountOptionsSchema = t.Object(
  { Version: t.Optional(t.Intersect([SmbVersionSchema, t.Unknown()])) },
  {
    description:
      'Specifies the version of the Server Message Block (SMB) protocol that DataSync uses to access an SMB file server.',
  },
)

export const SmbPasswordSchema = t.String({ pattern: '^.{0,104}$', maxLength: 104 })

export const SmbUserSchema = t.String({
  pattern: '^[^\\x5B\\x5D\\\\/:;|=,+*?]{1,104}$',
  maxLength: 104,
})

export const FsxProtocolSmbSchema = t.Object(
  {
    Domain: t.Optional(t.Intersect([SmbDomainSchema, t.Unknown()])),
    MountOptions: t.Optional(SmbMountOptionsSchema),
    Password: t.Intersect([SmbPasswordSchema, t.Unknown()]),
    User: t.Intersect([SmbUserSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the Server Message Block (SMB) protocol configuration that DataSync uses to access your Amazon FSx for NetApp ONTAP file system. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-ontap-location.html#create-ontap-location-access">Accessing FSx for ONTAP file systems</a>.',
  },
)

export const FsxProtocolSchema = t.Object(
  {
    NFS: t.Optional(t.Intersect([FsxProtocolNfsSchema, t.Unknown()])),
    SMB: t.Optional(t.Intersect([FsxProtocolSmbSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the data transfer protocol that DataSync uses to access your Amazon FSx file system.',
  },
)

export const StorageVirtualMachineArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):fsx:[a-z\\-0-9]+:[0-9]{12}:storage-virtual-machine/fs-[0-9a-f]+/svm-[0-9a-f]{17,}$',
  maxLength: 162,
})

export const FsxOntapSubdirectorySchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,255}$',
  maxLength: 255,
})

export const CreateLocationFsxOntapRequestSchema = t.Object(
  {
    Protocol: FsxProtocolSchema,
    SecurityGroupArns: t.Intersect([Ec2SecurityGroupArnListSchema, t.Unknown()]),
    StorageVirtualMachineArn: t.Intersect([StorageVirtualMachineArnSchema, t.Unknown()]),
    Subdirectory: t.Optional(t.Intersect([FsxOntapSubdirectorySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
  },
  { title: 'CreateLocationFsxOntapRequest' },
)

export const CreateLocationFsxOpenZfsResponseSchema = t.Object({
  LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
})

export const FsxOpenZfsSubdirectorySchema = t.String({
  pattern: '^[^\\u0000\\u0085\\u2028\\u2029\\r\\n]{1,4096}$',
  maxLength: 4096,
})

export const CreateLocationFsxOpenZfsRequestSchema = t.Object(
  {
    FsxFilesystemArn: t.Intersect([FsxFilesystemArnSchema, t.Unknown()]),
    Protocol: t.Intersect([FsxProtocolSchema, t.Unknown()]),
    SecurityGroupArns: t.Intersect([Ec2SecurityGroupArnListSchema, t.Unknown()]),
    Subdirectory: t.Optional(t.Intersect([FsxOpenZfsSubdirectorySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
  },
  { title: 'CreateLocationFsxOpenZfsRequest' },
)

export const CreateLocationFsxWindowsResponseSchema = t.Object({
  LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
})

export const FsxWindowsSubdirectorySchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$',
  maxLength: 4096,
})

export const CreateLocationFsxWindowsRequestSchema = t.Object(
  {
    Subdirectory: t.Optional(t.Intersect([FsxWindowsSubdirectorySchema, t.Unknown()])),
    FsxFilesystemArn: t.Intersect([FsxFilesystemArnSchema, t.Unknown()]),
    SecurityGroupArns: t.Intersect([Ec2SecurityGroupArnListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
    User: t.Intersect([SmbUserSchema, t.Unknown()]),
    Domain: t.Optional(t.Intersect([SmbDomainSchema, t.Unknown()])),
    Password: t.Intersect([SmbPasswordSchema, t.Unknown()]),
  },
  { title: 'CreateLocationFsxWindowsRequest' },
)

export const CreateLocationHdfsResponseSchema = t.Object({
  LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
})

export const HdfsSubdirectorySchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$',
  maxLength: 4096,
})

export const HdfsServerHostnameSchema = t.String({
  pattern: '^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$',
  minLength: 1,
  maxLength: 255,
})

export const HdfsServerPortSchema = t.Integer({ minimum: 1, maximum: 65536 })

export const HdfsNameNodeSchema = t.Object(
  {
    Hostname: t.Intersect([HdfsServerHostnameSchema, t.Unknown()]),
    Port: t.Intersect([HdfsServerPortSchema, t.Unknown()]),
  },
  {
    description:
      "The NameNode of the Hadoop Distributed File System (HDFS). The NameNode manages the file system's namespace. The NameNode performs operations such as opening, closing, and renaming files and directories. The NameNode contains the information to map blocks of data to the DataNodes.",
  },
)

export const HdfsNameNodeListSchema = t.Array(HdfsNameNodeSchema, { minItems: 1 })

export const HdfsBlockSizeSchema = t.Integer({ minimum: 1048576, maximum: 1073741824 })

export const HdfsReplicationFactorSchema = t.Integer({ minimum: 1, maximum: 512 })

export const KmsKeyProviderUriSchema = t.String({
  pattern:
    '^kms:\\/\\/http[s]?@(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(;(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9]))*:[0-9]{1,5}\\/kms$',
  minLength: 1,
  maxLength: 255,
})

export const HdfsRpcProtectionSchema = t.UnionEnum(
  ['DISABLED', 'AUTHENTICATION', 'INTEGRITY', 'PRIVACY'],
  { default: undefined },
)

export const HdfsDataTransferProtectionSchema = t.UnionEnum(
  ['DISABLED', 'AUTHENTICATION', 'INTEGRITY', 'PRIVACY'],
  { default: undefined },
)

export const QopConfigurationSchema = t.Object(
  {
    RpcProtection: t.Optional(t.Intersect([HdfsRpcProtectionSchema, t.Unknown()])),
    DataTransferProtection: t.Optional(
      t.Intersect([HdfsDataTransferProtectionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'The Quality of Protection (QOP) configuration specifies the Remote Procedure Call (RPC) and data transfer privacy settings configured on the Hadoop Distributed File System (HDFS) cluster.',
  },
)

export const HdfsAuthenticationTypeSchema = t.UnionEnum(['SIMPLE', 'KERBEROS'], {
  default: undefined,
})

export const HdfsUserSchema = t.String({
  pattern: '^[_.A-Za-z0-9][-_.A-Za-z0-9]*$',
  minLength: 1,
  maxLength: 256,
})

export const KerberosPrincipalSchema = t.String({ pattern: '^.+$', minLength: 1, maxLength: 256 })

export const KerberosKeytabFileSchema = t.String({ maxLength: 65536 })

export const KerberosKrb5ConfFileSchema = t.String({ maxLength: 131072 })

export const AgentArnListSchema = t.Array(AgentArnSchema, { minItems: 1, maxItems: 4 })

export const CreateLocationHdfsRequestSchema = t.Object(
  {
    Subdirectory: t.Optional(t.Intersect([HdfsSubdirectorySchema, t.Unknown()])),
    NameNodes: t.Intersect([HdfsNameNodeListSchema, t.Unknown()]),
    BlockSize: t.Optional(t.Intersect([HdfsBlockSizeSchema, t.Unknown()])),
    ReplicationFactor: t.Optional(t.Intersect([HdfsReplicationFactorSchema, t.Unknown()])),
    KmsKeyProviderUri: t.Optional(t.Intersect([KmsKeyProviderUriSchema, t.Unknown()])),
    QopConfiguration: t.Optional(t.Intersect([QopConfigurationSchema, t.Unknown()])),
    AuthenticationType: t.Intersect([HdfsAuthenticationTypeSchema, t.Unknown()]),
    SimpleUser: t.Optional(t.Intersect([HdfsUserSchema, t.Unknown()])),
    KerberosPrincipal: t.Optional(t.Intersect([KerberosPrincipalSchema, t.Unknown()])),
    KerberosKeytab: t.Optional(t.Intersect([KerberosKeytabFileSchema, t.Unknown()])),
    KerberosKrb5Conf: t.Optional(t.Intersect([KerberosKrb5ConfFileSchema, t.Unknown()])),
    AgentArns: t.Intersect([AgentArnListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
  },
  { title: 'CreateLocationHdfsRequest' },
)

export const CreateLocationNfsResponseSchema = t.Object(
  { LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])) },
  { description: 'CreateLocationNfsResponse' },
)

export const NfsSubdirectorySchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]+$',
  maxLength: 4096,
})

export const ServerHostnameSchema = t.String({
  pattern: '^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$',
  maxLength: 255,
})

export const OnPremConfigSchema = t.Object(
  { AgentArns: t.Intersect([AgentArnListSchema, t.Unknown()]) },
  {
    description:
      'A list of Amazon Resource Names (ARNs) of agents to use for a Network File System (NFS) location.',
  },
)

export const CreateLocationNfsRequestSchema = t.Object(
  {
    Subdirectory: t.Intersect([NfsSubdirectorySchema, t.Unknown()]),
    ServerHostname: t.Intersect([ServerHostnameSchema, t.Unknown()]),
    OnPremConfig: t.Intersect([OnPremConfigSchema, t.Unknown()]),
    MountOptions: t.Optional(t.Intersect([NfsMountOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
  },
  { title: 'CreateLocationNfsRequest', description: 'CreateLocationNfsRequest' },
)

export const CreateLocationObjectStorageResponseSchema = t.Object(
  { LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])) },
  { description: 'CreateLocationObjectStorageResponse' },
)

export const ObjectStorageServerPortSchema = t.Integer({ minimum: 1, maximum: 65536 })

export const ObjectStorageServerProtocolSchema = t.UnionEnum(['HTTPS', 'HTTP'], {
  default: undefined,
})

export const S3SubdirectorySchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\p{Zs}]*$',
  maxLength: 4096,
})

export const ObjectStorageBucketNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$',
  minLength: 3,
  maxLength: 63,
})

export const ObjectStorageAccessKeySchema = t.String({
  pattern: '^.+$',
  minLength: 1,
  maxLength: 200,
})

export const ObjectStorageSecretKeySchema = t.String({
  pattern: '^.+$',
  minLength: 1,
  maxLength: 200,
})

export const ObjectStorageCertificateSchema = t.String({ maxLength: 32768 })

export const CreateLocationObjectStorageRequestSchema = t.Object(
  {
    ServerHostname: t.Intersect([ServerHostnameSchema, t.Unknown()]),
    ServerPort: t.Optional(t.Intersect([ObjectStorageServerPortSchema, t.Unknown()])),
    ServerProtocol: t.Optional(t.Intersect([ObjectStorageServerProtocolSchema, t.Unknown()])),
    Subdirectory: t.Optional(t.Intersect([S3SubdirectorySchema, t.Unknown()])),
    BucketName: t.Intersect([ObjectStorageBucketNameSchema, t.Unknown()]),
    AccessKey: t.Optional(t.Intersect([ObjectStorageAccessKeySchema, t.Unknown()])),
    SecretKey: t.Optional(t.Intersect([ObjectStorageSecretKeySchema, t.Unknown()])),
    AgentArns: t.Intersect([AgentArnListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
    ServerCertificate: t.Optional(t.Intersect([ObjectStorageCertificateSchema, t.Unknown()])),
  },
  {
    title: 'CreateLocationObjectStorageRequest',
    description: 'CreateLocationObjectStorageRequest',
  },
)

export const CreateLocationS3ResponseSchema = t.Object(
  { LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])) },
  { description: 'CreateLocationS3Response' },
)

export const S3BucketArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):(s3|s3-outposts):[a-z\\-0-9]*:[0-9]*:.*$',
  maxLength: 156,
})

export const S3StorageClassSchema = t.UnionEnum(
  [
    'STANDARD',
    'STANDARD_IA',
    'ONEZONE_IA',
    'INTELLIGENT_TIERING',
    'GLACIER',
    'DEEP_ARCHIVE',
    'OUTPOSTS',
    'GLACIER_INSTANT_RETRIEVAL',
  ],
  { default: undefined },
)

export const S3ConfigSchema = t.Object(
  { BucketAccessRoleArn: t.Intersect([IamRoleArnSchema, t.Unknown()]) },
  {
    description:
      '<p>The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role used to access an Amazon S3 bucket.</p> <p>For detailed information about using such a role, see Creating a Location for Amazon S3 in the <i>DataSync User Guide</i>.</p>',
  },
)

export const CreateLocationS3RequestSchema = t.Object(
  {
    Subdirectory: t.Optional(t.Intersect([S3SubdirectorySchema, t.Unknown()])),
    S3BucketArn: t.Intersect([S3BucketArnSchema, t.Unknown()]),
    S3StorageClass: t.Optional(t.Intersect([S3StorageClassSchema, t.Unknown()])),
    S3Config: S3ConfigSchema,
    AgentArns: t.Optional(t.Intersect([AgentArnListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
  },
  { title: 'CreateLocationS3Request', description: 'CreateLocationS3Request' },
)

export const CreateLocationSmbResponseSchema = t.Object(
  { LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])) },
  { description: 'CreateLocationSmbResponse' },
)

export const SmbSubdirectorySchema = t.String({
  pattern: '^[a-zA-Z0-9_\\-\\+\\./\\(\\)\\$\\p{Zs}]+$',
  maxLength: 4096,
})

export const CreateLocationSmbRequestSchema = t.Object(
  {
    Subdirectory: t.Intersect([SmbSubdirectorySchema, t.Unknown()]),
    ServerHostname: t.Intersect([ServerHostnameSchema, t.Unknown()]),
    User: t.Intersect([SmbUserSchema, t.Unknown()]),
    Domain: t.Optional(t.Intersect([SmbDomainSchema, t.Unknown()])),
    Password: t.Intersect([SmbPasswordSchema, t.Unknown()]),
    AgentArns: t.Intersect([AgentArnListSchema, t.Unknown()]),
    MountOptions: t.Optional(t.Intersect([SmbMountOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
  },
  { title: 'CreateLocationSmbRequest', description: 'CreateLocationSmbRequest' },
)

export const TaskArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]*:[0-9]{12}:task/task-[0-9a-f]{17}$',
  maxLength: 128,
})

export const CreateTaskResponseSchema = t.Object(
  { TaskArn: t.Optional(t.Intersect([TaskArnSchema, t.Unknown()])) },
  { description: 'CreateTaskResponse' },
)

export const LogGroupArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):logs:[a-z\\-0-9]*:[0-9]{12}:log-group:([^:\\*]*)(:\\*)?$',
  maxLength: 562,
})

export const VerifyModeSchema = t.UnionEnum(
  ['POINT_IN_TIME_CONSISTENT', 'ONLY_FILES_TRANSFERRED', 'NONE'],
  { default: undefined },
)

export const OverwriteModeSchema = t.UnionEnum(['ALWAYS', 'NEVER'], { default: undefined })

export const AtimeSchema = t.UnionEnum(['NONE', 'BEST_EFFORT'], { default: undefined })

export const MtimeSchema = t.UnionEnum(['NONE', 'PRESERVE'], { default: undefined })

export const UidSchema = t.UnionEnum(['NONE', 'INT_VALUE', 'NAME', 'BOTH'], { default: undefined })

export const GidSchema = t.UnionEnum(['NONE', 'INT_VALUE', 'NAME', 'BOTH'], { default: undefined })

export const PreserveDeletedFilesSchema = t.UnionEnum(['PRESERVE', 'REMOVE'], {
  default: undefined,
})

export const PreserveDevicesSchema = t.UnionEnum(['NONE', 'PRESERVE'], { default: undefined })

export const PosixPermissionsSchema = t.UnionEnum(['NONE', 'PRESERVE'], { default: undefined })

export const BytesPerSecondSchema = t.Integer({ minimum: -1, maximum: 9007199254740991 })

export const TaskQueueingSchema = t.UnionEnum(['ENABLED', 'DISABLED'], { default: undefined })

export const LogLevelSchema = t.UnionEnum(['OFF', 'BASIC', 'TRANSFER'], { default: undefined })

export const TransferModeSchema = t.UnionEnum(['CHANGED', 'ALL'], { default: undefined })

export const SmbSecurityDescriptorCopyFlagsSchema = t.UnionEnum(
  ['NONE', 'OWNER_DACL', 'OWNER_DACL_SACL'],
  { default: undefined },
)

export const ObjectTagsSchema = t.UnionEnum(['PRESERVE', 'NONE'], { default: undefined })

export const OptionsSchema = t.Object(
  {
    VerifyMode: t.Optional(t.Intersect([VerifyModeSchema, t.Unknown()])),
    OverwriteMode: t.Optional(t.Intersect([OverwriteModeSchema, t.Unknown()])),
    Atime: t.Optional(t.Intersect([AtimeSchema, t.Unknown()])),
    Mtime: t.Optional(t.Intersect([MtimeSchema, t.Unknown()])),
    Uid: t.Optional(t.Intersect([UidSchema, t.Unknown()])),
    Gid: t.Optional(t.Intersect([GidSchema, t.Unknown()])),
    PreserveDeletedFiles: t.Optional(t.Intersect([PreserveDeletedFilesSchema, t.Unknown()])),
    PreserveDevices: t.Optional(t.Intersect([PreserveDevicesSchema, t.Unknown()])),
    PosixPermissions: t.Optional(t.Intersect([PosixPermissionsSchema, t.Unknown()])),
    BytesPerSecond: t.Optional(t.Intersect([BytesPerSecondSchema, t.Unknown()])),
    TaskQueueing: t.Optional(t.Intersect([TaskQueueingSchema, t.Unknown()])),
    LogLevel: t.Optional(t.Intersect([LogLevelSchema, t.Unknown()])),
    TransferMode: t.Optional(t.Intersect([TransferModeSchema, t.Unknown()])),
    SecurityDescriptorCopyFlags: t.Optional(
      t.Intersect([SmbSecurityDescriptorCopyFlagsSchema, t.Unknown()]),
    ),
    ObjectTags: t.Optional(t.Intersect([ObjectTagsSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Configures your DataSync task settings. These options include how DataSync handles files, objects, and their associated metadata. You also can specify how DataSync verifies data integrity, set bandwidth limits for your task, among other options.</p> <p>Each task setting has a default value. Unless you need to, you don't have to configure any of these <code>Options</code> before starting your task.</p>",
  },
)

export const FilterTypeSchema = t.Literal('SIMPLE_PATTERN')

export const FilterValueSchema = t.String({ pattern: '^[^\\x00]+$', maxLength: 102400 })

export const FilterRuleSchema = t.Object(
  {
    FilterType: t.Optional(t.Intersect([FilterTypeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([FilterValueSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies which files, folders, and objects to include or exclude when transferring files from source to destination.',
  },
)

export const FilterListSchema = t.Array(FilterRuleSchema, { minItems: 0, maxItems: 1 })

export const ScheduleExpressionCronSchema = t.String({
  pattern: '^[a-zA-Z0-9\\ \\_\\*\\?\\,\\|\\^\\-\\/\\#\\s\\(\\)\\+]*$',
  maxLength: 256,
})

export const TaskScheduleSchema = t.Object(
  { ScheduleExpression: t.Intersect([ScheduleExpressionCronSchema, t.Unknown()]) },
  {
    description:
      'Specifies the schedule you want your task to use for repeated executions. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a>.',
  },
)

export const CreateTaskRequestSchema = t.Object(
  {
    SourceLocationArn: t.Intersect([LocationArnSchema, t.Unknown()]),
    DestinationLocationArn: t.Intersect([LocationArnSchema, t.Unknown()]),
    CloudWatchLogGroupArn: t.Optional(t.Intersect([LogGroupArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    Options: t.Optional(t.Intersect([OptionsSchema, t.Unknown()])),
    Excludes: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([TaskScheduleSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
    Includes: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'CreateTaskRequest', description: 'CreateTaskRequest' },
)

export const DeleteAgentResponseSchema = t.Object({})

export const DeleteAgentRequestSchema = t.Object(
  { AgentArn: t.Intersect([AgentArnSchema, t.Unknown()]) },
  { title: 'DeleteAgentRequest', description: 'DeleteAgentRequest' },
)

export const DeleteLocationResponseSchema = t.Object({})

export const DeleteLocationRequestSchema = t.Object(
  { LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]) },
  { title: 'DeleteLocationRequest', description: 'DeleteLocation' },
)

export const DeleteTaskResponseSchema = t.Object({})

export const DeleteTaskRequestSchema = t.Object(
  { TaskArn: t.Intersect([TaskArnSchema, t.Unknown()]) },
  { title: 'DeleteTaskRequest', description: 'DeleteTask' },
)

export const AgentStatusSchema = t.UnionEnum(['ONLINE', 'OFFLINE'], { default: undefined })

export const TimeSchema = t.Date()

export const EndpointTypeSchema = t.UnionEnum(['PUBLIC', 'PRIVATE_LINK', 'FIPS'], {
  default: undefined,
})

export const EndpointSchema = t.String({
  pattern: '\\A(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}\\z',
  minLength: 7,
  maxLength: 15,
})

export const PrivateLinkConfigSchema = t.Object(
  {
    VpcEndpointId: t.Optional(t.Intersect([VpcEndpointIdSchema, t.Unknown()])),
    PrivateLinkEndpoint: t.Optional(t.Intersect([EndpointSchema, t.Unknown()])),
    SubnetArns: t.Optional(t.Intersect([PLSubnetArnListSchema, t.Unknown()])),
    SecurityGroupArns: t.Optional(t.Intersect([PLSecurityGroupArnListSchema, t.Unknown()])),
  },
  {
    description:
      'The VPC endpoint, subnet, and security group that an agent uses to access IP addresses in a VPC (Virtual Private Cloud).',
  },
)

export const DescribeAgentResponseSchema = t.Object(
  {
    AgentArn: t.Optional(t.Intersect([AgentArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AgentStatusSchema, t.Unknown()])),
    LastConnectionTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([EndpointTypeSchema, t.Unknown()])),
    PrivateLinkConfig: t.Optional(t.Intersect([PrivateLinkConfigSchema, t.Unknown()])),
  },
  { description: 'DescribeAgentResponse' },
)

export const DescribeAgentRequestSchema = t.Object(
  { AgentArn: t.Intersect([AgentArnSchema, t.Unknown()]) },
  { title: 'DescribeAgentRequest', description: 'DescribeAgent' },
)

export const LocationUriSchema = t.String({
  pattern: '^(efs|nfs|s3|smb|hdfs|fsx[a-z0-9-]+)://[a-zA-Z0-9.:/\\-]+$',
  maxLength: 4360,
})

export const DescribeLocationEfsResponseSchema = t.Object(
  {
    LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
    LocationUri: t.Optional(t.Intersect([LocationUriSchema, t.Unknown()])),
    Ec2Config: t.Optional(Ec2ConfigSchema),
    CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    AccessPointArn: t.Optional(t.Intersect([EfsAccessPointArnSchema, t.Unknown()])),
    FileSystemAccessRoleArn: t.Optional(t.Intersect([IamRoleArnSchema, t.Unknown()])),
    InTransitEncryption: t.Optional(t.Intersect([EfsInTransitEncryptionSchema, t.Unknown()])),
  },
  { description: 'DescribeLocationEfsResponse' },
)

export const DescribeLocationEfsRequestSchema = t.Object(
  { LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]) },
  { title: 'DescribeLocationEfsRequest', description: 'DescribeLocationEfsRequest' },
)

export const DescribeLocationFsxLustreResponseSchema = t.Object({
  LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
  LocationUri: t.Optional(t.Intersect([LocationUriSchema, t.Unknown()])),
  SecurityGroupArns: t.Optional(t.Intersect([Ec2SecurityGroupArnListSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
})

export const DescribeLocationFsxLustreRequestSchema = t.Object(
  { LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]) },
  { title: 'DescribeLocationFsxLustreRequest' },
)

export const DescribeLocationFsxOntapResponseSchema = t.Object({
  CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
  LocationUri: t.Optional(t.Intersect([LocationUriSchema, t.Unknown()])),
  Protocol: t.Optional(FsxProtocolSchema),
  SecurityGroupArns: t.Optional(t.Intersect([Ec2SecurityGroupArnListSchema, t.Unknown()])),
  StorageVirtualMachineArn: t.Optional(t.Intersect([StorageVirtualMachineArnSchema, t.Unknown()])),
  FsxFilesystemArn: t.Optional(t.Intersect([FsxFilesystemArnSchema, t.Unknown()])),
})

export const DescribeLocationFsxOntapRequestSchema = t.Object(
  { LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]) },
  { title: 'DescribeLocationFsxOntapRequest' },
)

export const DescribeLocationFsxOpenZfsResponseSchema = t.Object({
  LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
  LocationUri: t.Optional(t.Intersect([LocationUriSchema, t.Unknown()])),
  SecurityGroupArns: t.Optional(t.Intersect([Ec2SecurityGroupArnListSchema, t.Unknown()])),
  Protocol: t.Optional(t.Intersect([FsxProtocolSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
})

export const DescribeLocationFsxOpenZfsRequestSchema = t.Object(
  { LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]) },
  { title: 'DescribeLocationFsxOpenZfsRequest' },
)

export const DescribeLocationFsxWindowsResponseSchema = t.Object({
  LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
  LocationUri: t.Optional(t.Intersect([LocationUriSchema, t.Unknown()])),
  SecurityGroupArns: t.Optional(t.Intersect([Ec2SecurityGroupArnListSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  User: t.Optional(t.Intersect([SmbUserSchema, t.Unknown()])),
  Domain: t.Optional(t.Intersect([SmbDomainSchema, t.Unknown()])),
})

export const DescribeLocationFsxWindowsRequestSchema = t.Object(
  { LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]) },
  { title: 'DescribeLocationFsxWindowsRequest' },
)

export const DescribeLocationHdfsResponseSchema = t.Object({
  LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
  LocationUri: t.Optional(t.Intersect([LocationUriSchema, t.Unknown()])),
  NameNodes: t.Optional(t.Intersect([HdfsNameNodeListSchema, t.Unknown()])),
  BlockSize: t.Optional(t.Intersect([HdfsBlockSizeSchema, t.Unknown()])),
  ReplicationFactor: t.Optional(t.Intersect([HdfsReplicationFactorSchema, t.Unknown()])),
  KmsKeyProviderUri: t.Optional(t.Intersect([KmsKeyProviderUriSchema, t.Unknown()])),
  QopConfiguration: t.Optional(t.Intersect([QopConfigurationSchema, t.Unknown()])),
  AuthenticationType: t.Optional(t.Intersect([HdfsAuthenticationTypeSchema, t.Unknown()])),
  SimpleUser: t.Optional(t.Intersect([HdfsUserSchema, t.Unknown()])),
  KerberosPrincipal: t.Optional(t.Intersect([KerberosPrincipalSchema, t.Unknown()])),
  AgentArns: t.Optional(t.Intersect([AgentArnListSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
})

export const DescribeLocationHdfsRequestSchema = t.Object(
  { LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]) },
  { title: 'DescribeLocationHdfsRequest' },
)

export const DescribeLocationNfsResponseSchema = t.Object(
  {
    LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
    LocationUri: t.Optional(t.Intersect([LocationUriSchema, t.Unknown()])),
    OnPremConfig: t.Optional(OnPremConfigSchema),
    MountOptions: t.Optional(t.Intersect([NfsMountOptionsSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  },
  { description: 'DescribeLocationNfsResponse' },
)

export const DescribeLocationNfsRequestSchema = t.Object(
  { LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]) },
  { title: 'DescribeLocationNfsRequest', description: 'DescribeLocationNfsRequest' },
)

export const DescribeLocationObjectStorageResponseSchema = t.Object(
  {
    LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
    LocationUri: t.Optional(t.Intersect([LocationUriSchema, t.Unknown()])),
    AccessKey: t.Optional(t.Intersect([ObjectStorageAccessKeySchema, t.Unknown()])),
    ServerPort: t.Optional(t.Intersect([ObjectStorageServerPortSchema, t.Unknown()])),
    ServerProtocol: t.Optional(t.Intersect([ObjectStorageServerProtocolSchema, t.Unknown()])),
    AgentArns: t.Optional(t.Intersect([AgentArnListSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    ServerCertificate: t.Optional(t.Intersect([ObjectStorageCertificateSchema, t.Unknown()])),
  },
  { description: 'DescribeLocationObjectStorageResponse' },
)

export const DescribeLocationObjectStorageRequestSchema = t.Object(
  { LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]) },
  {
    title: 'DescribeLocationObjectStorageRequest',
    description: 'DescribeLocationObjectStorageRequest',
  },
)

export const DescribeLocationS3ResponseSchema = t.Object(
  {
    LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
    LocationUri: t.Optional(t.Intersect([LocationUriSchema, t.Unknown()])),
    S3StorageClass: t.Optional(t.Intersect([S3StorageClassSchema, t.Unknown()])),
    S3Config: t.Optional(S3ConfigSchema),
    AgentArns: t.Optional(t.Intersect([AgentArnListSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  },
  { description: 'DescribeLocationS3Response' },
)

export const DescribeLocationS3RequestSchema = t.Object(
  { LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]) },
  { title: 'DescribeLocationS3Request', description: 'DescribeLocationS3Request' },
)

export const DescribeLocationSmbResponseSchema = t.Object(
  {
    LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
    LocationUri: t.Optional(t.Intersect([LocationUriSchema, t.Unknown()])),
    AgentArns: t.Optional(t.Intersect([AgentArnListSchema, t.Unknown()])),
    User: t.Optional(t.Intersect([SmbUserSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([SmbDomainSchema, t.Unknown()])),
    MountOptions: t.Optional(t.Intersect([SmbMountOptionsSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
  },
  { description: 'DescribeLocationSmbResponse' },
)

export const DescribeLocationSmbRequestSchema = t.Object(
  { LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]) },
  { title: 'DescribeLocationSmbRequest', description: 'DescribeLocationSmbRequest' },
)

export const TaskStatusSchema = t.UnionEnum(
  ['AVAILABLE', 'CREATING', 'QUEUED', 'RUNNING', 'UNAVAILABLE'],
  { default: undefined },
)

export const NetworkInterfaceArnSchema = t.String({
  pattern: '^arn:aws[\\-a-z]{0,}:ec2:[a-z\\-0-9]*:[0-9]{12}:network-interface/eni-[0-9a-f]+$',
  maxLength: 128,
})

export const SourceNetworkInterfaceArnsSchema = t.Array(NetworkInterfaceArnSchema)

export const DestinationNetworkInterfaceArnsSchema = t.Array(NetworkInterfaceArnSchema)

export const StringSchema = t.String()

export const DescribeTaskResponseSchema = t.Object(
  {
    TaskArn: t.Optional(t.Intersect([TaskArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TaskStatusSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    CurrentTaskExecutionArn: t.Optional(t.Intersect([TaskExecutionArnSchema, t.Unknown()])),
    SourceLocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
    DestinationLocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
    CloudWatchLogGroupArn: t.Optional(t.Intersect([LogGroupArnSchema, t.Unknown()])),
    SourceNetworkInterfaceArns: t.Optional(
      t.Intersect([SourceNetworkInterfaceArnsSchema, t.Unknown()]),
    ),
    DestinationNetworkInterfaceArns: t.Optional(
      t.Intersect([DestinationNetworkInterfaceArnsSchema, t.Unknown()]),
    ),
    Options: t.Optional(t.Intersect([OptionsSchema, t.Unknown()])),
    Excludes: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([TaskScheduleSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorDetail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    Includes: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { description: 'DescribeTaskResponse' },
)

export const DescribeTaskRequestSchema = t.Object(
  { TaskArn: t.Intersect([TaskArnSchema, t.Unknown()]) },
  { title: 'DescribeTaskRequest', description: 'DescribeTaskRequest' },
)

export const TaskExecutionStatusSchema = t.UnionEnum(
  ['QUEUED', 'LAUNCHING', 'PREPARING', 'TRANSFERRING', 'VERIFYING', 'SUCCESS', 'ERROR'],
  { default: undefined },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const DurationSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const PhaseStatusSchema = t.UnionEnum(['PENDING', 'SUCCESS', 'ERROR'], {
  default: undefined,
})

export const TaskExecutionResultDetailSchema = t.Object(
  {
    PrepareDuration: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
    PrepareStatus: t.Optional(t.Intersect([PhaseStatusSchema, t.Unknown()])),
    TotalDuration: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
    TransferDuration: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
    TransferStatus: t.Optional(t.Intersect([PhaseStatusSchema, t.Unknown()])),
    VerifyDuration: t.Optional(t.Intersect([DurationSchema, t.Unknown()])),
    VerifyStatus: t.Optional(t.Intersect([PhaseStatusSchema, t.Unknown()])),
    ErrorCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorDetail: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the detailed result of a <code>TaskExecution</code> operation. This result includes the time in milliseconds spent in each phase, the status of the task execution, and the errors encountered.',
  },
)

export const DescribeTaskExecutionResponseSchema = t.Object(
  {
    TaskExecutionArn: t.Optional(t.Intersect([TaskExecutionArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TaskExecutionStatusSchema, t.Unknown()])),
    Options: t.Optional(OptionsSchema),
    Excludes: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Includes: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimeSchema, t.Unknown()])),
    EstimatedFilesToTransfer: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    EstimatedBytesToTransfer: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    FilesTransferred: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    BytesWritten: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    BytesTransferred: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Result: t.Optional(t.Intersect([TaskExecutionResultDetailSchema, t.Unknown()])),
    BytesCompressed: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'DescribeTaskExecutionResponse' },
)

export const DescribeTaskExecutionRequestSchema = t.Object(
  { TaskExecutionArn: t.Intersect([TaskExecutionArnSchema, t.Unknown()]) },
  { title: 'DescribeTaskExecutionRequest', description: 'DescribeTaskExecutionRequest' },
)

export const AgentListEntrySchema = t.Object(
  {
    AgentArn: t.Optional(t.Intersect([AgentArnSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AgentStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a single entry in a list (or array) of DataSync agents when you call the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListAgents.html">ListAgents</a> operation.',
  },
)

export const AgentListSchema = t.Array(AgentListEntrySchema)

export const NextTokenSchema = t.String({ pattern: '[a-zA-Z0-9=_-]+', maxLength: 65535 })

export const ListAgentsResponseSchema = t.Object(
  {
    Agents: t.Optional(t.Intersect([AgentListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'ListAgentsResponse' },
)

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ListAgentsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListAgentsRequest', description: 'ListAgentsRequest' },
)

export const LocationListEntrySchema = t.Object(
  {
    LocationArn: t.Optional(t.Intersect([LocationArnSchema, t.Unknown()])),
    LocationUri: t.Optional(t.Intersect([LocationUriSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a single entry in a list of locations. <code>LocationListEntry</code> returns an array that contains a list of locations when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListLocations.html">ListLocations</a> operation is called.',
  },
)

export const LocationListSchema = t.Array(LocationListEntrySchema)

export const ListLocationsResponseSchema = t.Object(
  {
    Locations: t.Optional(t.Intersect([LocationListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'ListLocationsResponse' },
)

export const LocationFilterNameSchema = t.UnionEnum(
  ['LocationUri', 'LocationType', 'CreationTime'],
  { default: undefined },
)

export const FilterAttributeValueSchema = t.String({
  pattern: '^[0-9a-zA-Z_\\ \\-\\:\\*\\.\\\\/\\?-]*$',
  minLength: 1,
  maxLength: 255,
})

export const FilterValuesSchema = t.Array(FilterAttributeValueSchema)

export const OperatorSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LocationFilterSchema = t.Object(
  {
    Name: t.Intersect([LocationFilterNameSchema, t.Unknown()]),
    Values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    Operator: t.Intersect([OperatorSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Narrow down the list of resources returned by <code>ListLocations</code>. For example, to see all your Amazon S3 locations, create a filter using <code>"Name": "LocationType"</code>, <code>"Operator": "Equals"</code>, and <code>"Values": "S3"</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/query-resources.html">filtering resources</a>.</p>',
  },
)

export const LocationFiltersSchema = t.Array(LocationFilterSchema)

export const ListLocationsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([LocationFiltersSchema, t.Unknown()])),
  },
  { title: 'ListLocationsRequest', description: 'ListLocationsRequest' },
)

export const OutputTagListSchema = t.Array(TagListEntrySchema, { minItems: 0, maxItems: 55 })

export const ListTagsForResourceResponseSchema = t.Object(
  {
    Tags: t.Optional(t.Intersect([OutputTagListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'ListTagsForResourceResponse' },
)

export const TaggableResourceArnSchema = t.String({
  pattern:
    '^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:(agent|task|location)/(agent|task|loc)-[a-f0-9]{17}(/execution/exec-[a-f0-9]{17})?$',
  maxLength: 128,
})

export const ListTagsForResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([TaggableResourceArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest', description: 'ListTagsForResourceRequest' },
)

export const TaskExecutionListEntrySchema = t.Object(
  {
    TaskExecutionArn: t.Optional(t.Intersect([TaskExecutionArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TaskExecutionStatusSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a single entry in a list of task executions. <code>TaskExecutionListEntry</code> returns an array that contains a list of specific invocations of a task when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListTaskExecutions.html">ListTaskExecutions</a> operation is called.',
  },
)

export const TaskExecutionListSchema = t.Array(TaskExecutionListEntrySchema)

export const ListTaskExecutionsResponseSchema = t.Object(
  {
    TaskExecutions: t.Optional(t.Intersect([TaskExecutionListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'ListTaskExecutionsResponse' },
)

export const ListTaskExecutionsRequestSchema = t.Object(
  {
    TaskArn: t.Optional(t.Intersect([TaskArnSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTaskExecutionsRequest', description: 'ListTaskExecutions' },
)

export const TaskListEntrySchema = t.Object(
  {
    TaskArn: t.Optional(t.Intersect([TaskArnSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TaskStatusSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a single entry in a list of tasks. <code>TaskListEntry</code> returns an array that contains a list of tasks when the <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_ListTasks.html">ListTasks</a> operation is called. A task includes the source and destination file systems to sync and the options to use for the tasks.',
  },
)

export const TaskListSchema = t.Array(TaskListEntrySchema)

export const ListTasksResponseSchema = t.Object(
  {
    Tasks: t.Optional(t.Intersect([TaskListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { description: 'ListTasksResponse' },
)

export const TaskFilterNameSchema = t.UnionEnum(['LocationId', 'CreationTime'], {
  default: undefined,
})

export const TaskFilterSchema = t.Object(
  {
    Name: t.Intersect([TaskFilterNameSchema, t.Unknown()]),
    Values: t.Intersect([FilterValuesSchema, t.Unknown()]),
    Operator: t.Intersect([OperatorSchema, t.Unknown()]),
  },
  {
    description:
      '<p>You can use API filters to narrow down the list of resources returned by <code>ListTasks</code>. For example, to retrieve all tasks on a source location, you can use <code>ListTasks</code> with filter name <code>LocationId</code> and <code>Operator Equals</code> with the ARN for the location.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/query-resources.html">filtering DataSync resources</a>.</p>',
  },
)

export const TaskFiltersSchema = t.Array(TaskFilterSchema)

export const ListTasksRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([TaskFiltersSchema, t.Unknown()])),
  },
  { title: 'ListTasksRequest', description: 'ListTasksRequest' },
)

export const StartTaskExecutionResponseSchema = t.Object(
  { TaskExecutionArn: t.Optional(t.Intersect([TaskExecutionArnSchema, t.Unknown()])) },
  { description: 'StartTaskExecutionResponse' },
)

export const StartTaskExecutionRequestSchema = t.Object(
  {
    TaskArn: t.Intersect([TaskArnSchema, t.Unknown()]),
    OverrideOptions: t.Optional(OptionsSchema),
    Includes: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Excludes: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([InputTagListSchema, t.Unknown()])),
  },
  { title: 'StartTaskExecutionRequest', description: 'StartTaskExecutionRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([TaggableResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([InputTagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest', description: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([TaggableResourceArnSchema, t.Unknown()]),
    Keys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest', description: 'UntagResourceRequest' },
)

export const UpdateAgentResponseSchema = t.Object({})

export const UpdateAgentRequestSchema = t.Object(
  {
    AgentArn: t.Intersect([AgentArnSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { title: 'UpdateAgentRequest', description: 'UpdateAgentRequest' },
)

export const UpdateLocationHdfsResponseSchema = t.Object({})

export const UpdateLocationHdfsRequestSchema = t.Object(
  {
    LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]),
    Subdirectory: t.Optional(t.Intersect([HdfsSubdirectorySchema, t.Unknown()])),
    NameNodes: t.Optional(t.Intersect([HdfsNameNodeListSchema, t.Unknown()])),
    BlockSize: t.Optional(t.Intersect([HdfsBlockSizeSchema, t.Unknown()])),
    ReplicationFactor: t.Optional(t.Intersect([HdfsReplicationFactorSchema, t.Unknown()])),
    KmsKeyProviderUri: t.Optional(t.Intersect([KmsKeyProviderUriSchema, t.Unknown()])),
    QopConfiguration: t.Optional(t.Intersect([QopConfigurationSchema, t.Unknown()])),
    AuthenticationType: t.Optional(t.Intersect([HdfsAuthenticationTypeSchema, t.Unknown()])),
    SimpleUser: t.Optional(t.Intersect([HdfsUserSchema, t.Unknown()])),
    KerberosPrincipal: t.Optional(t.Intersect([KerberosPrincipalSchema, t.Unknown()])),
    KerberosKeytab: t.Optional(t.Intersect([KerberosKeytabFileSchema, t.Unknown()])),
    KerberosKrb5Conf: t.Optional(t.Intersect([KerberosKrb5ConfFileSchema, t.Unknown()])),
    AgentArns: t.Optional(t.Intersect([AgentArnListSchema, t.Unknown()])),
  },
  { title: 'UpdateLocationHdfsRequest' },
)

export const UpdateLocationNfsResponseSchema = t.Object({})

export const UpdateLocationNfsRequestSchema = t.Object(
  {
    LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]),
    Subdirectory: t.Optional(t.Intersect([NfsSubdirectorySchema, t.Unknown()])),
    OnPremConfig: t.Optional(OnPremConfigSchema),
    MountOptions: t.Optional(NfsMountOptionsSchema),
  },
  { title: 'UpdateLocationNfsRequest' },
)

export const UpdateLocationObjectStorageResponseSchema = t.Object({})

export const UpdateLocationObjectStorageRequestSchema = t.Object(
  {
    LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]),
    ServerPort: t.Optional(t.Intersect([ObjectStorageServerPortSchema, t.Unknown()])),
    ServerProtocol: t.Optional(t.Intersect([ObjectStorageServerProtocolSchema, t.Unknown()])),
    Subdirectory: t.Optional(t.Intersect([S3SubdirectorySchema, t.Unknown()])),
    AccessKey: t.Optional(t.Intersect([ObjectStorageAccessKeySchema, t.Unknown()])),
    SecretKey: t.Optional(t.Intersect([ObjectStorageSecretKeySchema, t.Unknown()])),
    AgentArns: t.Optional(t.Intersect([AgentArnListSchema, t.Unknown()])),
    ServerCertificate: t.Optional(t.Intersect([ObjectStorageCertificateSchema, t.Unknown()])),
  },
  { title: 'UpdateLocationObjectStorageRequest' },
)

export const UpdateLocationSmbResponseSchema = t.Object({})

export const UpdateLocationSmbRequestSchema = t.Object(
  {
    LocationArn: t.Intersect([LocationArnSchema, t.Unknown()]),
    Subdirectory: t.Optional(t.Intersect([SmbSubdirectorySchema, t.Unknown()])),
    User: t.Optional(t.Intersect([SmbUserSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([SmbDomainSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([SmbPasswordSchema, t.Unknown()])),
    AgentArns: t.Optional(t.Intersect([AgentArnListSchema, t.Unknown()])),
    MountOptions: t.Optional(SmbMountOptionsSchema),
  },
  { title: 'UpdateLocationSmbRequest' },
)

export const UpdateTaskResponseSchema = t.Object({})

export const UpdateTaskRequestSchema = t.Object(
  {
    TaskArn: t.Intersect([TaskArnSchema, t.Unknown()]),
    Options: t.Optional(OptionsSchema),
    Excludes: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([TaskScheduleSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
    CloudWatchLogGroupArn: t.Optional(t.Intersect([LogGroupArnSchema, t.Unknown()])),
    Includes: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
  },
  { title: 'UpdateTaskRequest', description: 'UpdateTaskResponse' },
)

export const UpdateTaskExecutionResponseSchema = t.Object({})

export const UpdateTaskExecutionRequestSchema = t.Object(
  { TaskExecutionArn: t.Intersect([TaskExecutionArnSchema, t.Unknown()]), Options: OptionsSchema },
  { title: 'UpdateTaskExecutionRequest' },
)
