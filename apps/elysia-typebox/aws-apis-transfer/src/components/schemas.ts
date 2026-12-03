import { t } from 'elysia'

export const ServerIdSchema = t.String({
  pattern: '^s-([0-9a-f]{17})$',
  minLength: 19,
  maxLength: 19,
})

export const ExternalIdSchema = t.String({ pattern: '^S-1-[\\d-]+$', minLength: 1, maxLength: 256 })

export const CreateAccessResponseSchema = t.Object({
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  ExternalId: t.Intersect([ExternalIdSchema, t.Unknown()]),
})

export const HomeDirectorySchema = t.String({ pattern: '^$|/.*', maxLength: 1024 })

export const HomeDirectoryTypeSchema = t.UnionEnum(['PATH', 'LOGICAL'], { default: undefined })

export const MapEntrySchema = t.String({ pattern: '^/.*', maxLength: 1024 })

export const MapTargetSchema = t.String({ pattern: '^/.*', maxLength: 1024 })

export const HomeDirectoryMapEntrySchema = t.Object(
  {
    Entry: t.Intersect([MapEntrySchema, t.Unknown()]),
    Target: t.Intersect([MapTargetSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Represents an object that contains entries and targets for <code>HomeDirectoryMappings</code>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
  },
)

export const HomeDirectoryMappingsSchema = t.Array(HomeDirectoryMapEntrySchema, {
  minItems: 1,
  maxItems: 50,
})

export const PolicySchema = t.String({ maxLength: 2048 })

export const PosixIdSchema = t.Integer({ minimum: 0, maximum: 4294967295 })

export const SecondaryGidsSchema = t.Array(PosixIdSchema, { minItems: 0, maxItems: 16 })

export const PosixProfileSchema = t.Object(
  {
    Uid: t.Intersect([PosixIdSchema, t.Unknown()]),
    Gid: t.Intersect([PosixIdSchema, t.Unknown()]),
    SecondaryGids: t.Optional(t.Intersect([SecondaryGidsSchema, t.Unknown()])),
  },
  {
    description:
      "The full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon EFS file systems. The POSIX permissions that are set on files and directories in your file system determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
  },
)

export const RoleSchema = t.String({ pattern: 'arn:.*role/.*', minLength: 20, maxLength: 2048 })

export const CreateAccessRequestSchema = t.Object(
  {
    HomeDirectory: t.Optional(t.Intersect([HomeDirectorySchema, t.Unknown()])),
    HomeDirectoryType: t.Optional(t.Intersect([HomeDirectoryTypeSchema, t.Unknown()])),
    HomeDirectoryMappings: t.Optional(t.Intersect([HomeDirectoryMappingsSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
    PosixProfile: t.Optional(PosixProfileSchema),
    Role: t.Intersect([RoleSchema, t.Unknown()]),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    ExternalId: t.Intersect([ExternalIdSchema, t.Unknown()]),
  },
  { title: 'CreateAccessRequest' },
)

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const InternalServiceErrorSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const ResourceExistsExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const AgreementIdSchema = t.String({
  pattern: '^a-([0-9a-f]{17})$',
  minLength: 19,
  maxLength: 19,
})

export const CreateAgreementResponseSchema = t.Object({
  AgreementId: t.Intersect([AgreementIdSchema, t.Unknown()]),
})

export const DescriptionSchema = t.String({
  pattern: '^[\\p{Graph}]+',
  minLength: 1,
  maxLength: 200,
})

export const ProfileIdSchema = t.String({
  pattern: '^p-([0-9a-f]{17})$',
  minLength: 19,
  maxLength: 19,
})

export const AgreementStatusTypeSchema = t.UnionEnum(['ACTIVE', 'INACTIVE'], { default: undefined })

export const TagKeySchema = t.String({ maxLength: 128 })

export const TagValueSchema = t.String({ maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'Creates a key-value pair for a specific resource. Tags are metadata that you can use to search for and group a resource for various purposes. You can apply tags to servers, users, and roles. A tag key can take more than one value. For example, to group servers for accounting purposes, you might create a tag called <code>Group</code> and assign the values <code>Research</code> and <code>Accounting</code> to that group.',
  },
)

export const TagsSchema = t.Array(TagSchema, { minItems: 1, maxItems: 50 })

export const CreateAgreementRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    LocalProfileId: t.Intersect([ProfileIdSchema, t.Unknown()]),
    PartnerProfileId: t.Intersect([ProfileIdSchema, t.Unknown()]),
    BaseDirectory: t.Intersect([HomeDirectorySchema, t.Unknown()]),
    AccessRole: t.Intersect([RoleSchema, t.Unknown()]),
    Status: t.Optional(t.Intersect([AgreementStatusTypeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateAgreementRequest' },
)

export const ThrottlingExceptionSchema = t.Unknown()

export const ConnectorIdSchema = t.String({
  pattern: '^c-([0-9a-f]{17})$',
  minLength: 19,
  maxLength: 19,
})

export const CreateConnectorResponseSchema = t.Object({
  ConnectorId: t.Intersect([ConnectorIdSchema, t.Unknown()]),
})

export const UrlSchema = t.String({ maxLength: 255 })

export const MessageSubjectSchema = t.String({
  pattern: '^[\\p{Print}\\p{Blank}]+',
  minLength: 1,
  maxLength: 1024,
})

export const CompressionEnumSchema = t.UnionEnum(['ZLIB', 'DISABLED'], { default: undefined })

export const EncryptionAlgSchema = t.UnionEnum(['AES128_CBC', 'AES192_CBC', 'AES256_CBC', 'NONE'], {
  default: undefined,
})

export const SigningAlgSchema = t.UnionEnum(['SHA256', 'SHA384', 'SHA512', 'SHA1', 'NONE'], {
  default: undefined,
})

export const MdnSigningAlgSchema = t.UnionEnum(
  ['SHA256', 'SHA384', 'SHA512', 'SHA1', 'NONE', 'DEFAULT'],
  { default: undefined },
)

export const MdnResponseSchema = t.UnionEnum(['SYNC', 'NONE'], { default: undefined })

export const As2ConnectorConfigSchema = t.Object(
  {
    LocalProfileId: t.Optional(t.Intersect([ProfileIdSchema, t.Unknown()])),
    PartnerProfileId: t.Optional(t.Intersect([ProfileIdSchema, t.Unknown()])),
    MessageSubject: t.Optional(t.Intersect([MessageSubjectSchema, t.Unknown()])),
    Compression: t.Optional(t.Intersect([CompressionEnumSchema, t.Unknown()])),
    EncryptionAlgorithm: t.Optional(t.Intersect([EncryptionAlgSchema, t.Unknown()])),
    SigningAlgorithm: t.Optional(t.Intersect([SigningAlgSchema, t.Unknown()])),
    MdnSigningAlgorithm: t.Optional(t.Intersect([MdnSigningAlgSchema, t.Unknown()])),
    MdnResponse: t.Optional(t.Intersect([MdnResponseSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the details for a connector object. The connector object is used for AS2 outbound processes, to connect the Transfer Family customer with the trading partner.',
  },
)

export const CreateConnectorRequestSchema = t.Object(
  {
    Url: t.Intersect([UrlSchema, t.Unknown()]),
    As2Config: t.Intersect([As2ConnectorConfigSchema, t.Unknown()]),
    AccessRole: t.Intersect([RoleSchema, t.Unknown()]),
    LoggingRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateConnectorRequest' },
)

export const CreateProfileResponseSchema = t.Object({
  ProfileId: t.Intersect([ProfileIdSchema, t.Unknown()]),
})

export const As2IdSchema = t.String({ pattern: '^[\\p{Print}\\s]*', minLength: 1, maxLength: 128 })

export const ProfileTypeSchema = t.UnionEnum(['LOCAL', 'PARTNER'], { default: undefined })

export const CertificateIdSchema = t.String({
  pattern: '^cert-([0-9a-f]{17})$',
  minLength: 22,
  maxLength: 22,
})

export const CertificateIdsSchema = t.Array(CertificateIdSchema)

export const CreateProfileRequestSchema = t.Object(
  {
    As2Id: t.Intersect([As2IdSchema, t.Unknown()]),
    ProfileType: t.Intersect([ProfileTypeSchema, t.Unknown()]),
    CertificateIds: t.Optional(t.Intersect([CertificateIdsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateProfileRequest' },
)

export const CreateServerResponseSchema = t.Object({
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
})

export const CertificateSchema = t.String({ maxLength: 1600 })

export const DomainSchema = t.UnionEnum(['S3', 'EFS'], { default: undefined })

export const AddressAllocationIdSchema = t.String()

export const AddressAllocationIdsSchema = t.Array(AddressAllocationIdSchema)

export const SubnetIdSchema = t.String()

export const SubnetIdsSchema = t.Array(SubnetIdSchema)

export const VpcEndpointIdSchema = t.String({
  pattern: '^vpce-[0-9a-f]{17}$',
  minLength: 22,
  maxLength: 22,
})

export const VpcIdSchema = t.String()

export const SecurityGroupIdSchema = t.String({
  pattern: '^sg-[0-9a-f]{8,17}$',
  minLength: 11,
  maxLength: 20,
})

export const SecurityGroupIdsSchema = t.Array(SecurityGroupIdSchema)

export const EndpointDetailsSchema = t.Object(
  {
    AddressAllocationIds: t.Optional(t.Intersect([AddressAllocationIdsSchema, t.Unknown()])),
    SubnetIds: t.Optional(t.Intersect([SubnetIdsSchema, t.Unknown()])),
    VpcEndpointId: t.Optional(t.Intersect([VpcEndpointIdSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([VpcIdSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([SecurityGroupIdsSchema, t.Unknown()])),
  },
  {
    description:
      "<p>The virtual private cloud (VPC) endpoint settings that are configured for your file transfer protocol-enabled server. With a VPC endpoint, you can restrict access to your server and resources only within your VPC. To control incoming internet traffic, invoke the <code>UpdateServer</code> API and attach an Elastic IP address to your server's endpoint.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> </note>",
  },
)

export const EndpointTypeSchema = t.UnionEnum(['PUBLIC', 'VPC', 'VPC_ENDPOINT'], {
  default: undefined,
})

export const HostKeySchema = t.String({ maxLength: 4096 })

export const DirectoryIdSchema = t.String({
  pattern: '^d-[0-9a-f]{10}$',
  minLength: 12,
  maxLength: 12,
})

export const FunctionSchema = t.String({
  pattern: '^arn:[a-z-]+:lambda:.*$',
  minLength: 1,
  maxLength: 170,
})

export const IdentityProviderDetailsSchema = t.Object(
  {
    Url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    InvocationRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    DirectoryId: t.Optional(t.Intersect([DirectoryIdSchema, t.Unknown()])),
    Function: t.Optional(t.Intersect([FunctionSchema, t.Unknown()])),
  },
  {
    description:
      "Returns information related to the type of user authentication that is in use for a file transfer protocol-enabled server's users. A server can have only one method of authentication.",
  },
)

export const IdentityProviderTypeSchema = t.UnionEnum(
  ['SERVICE_MANAGED', 'API_GATEWAY', 'AWS_DIRECTORY_SERVICE', 'AWS_LAMBDA'],
  {
    description:
      "Returns information related to the type of user authentication that is in use for a file transfer protocol-enabled server's users. For <code>AWS_DIRECTORY_SERVICE</code> or <code>SERVICE_MANAGED</code> authentication, the Secure Shell (SSH) public keys are stored with a user on the server instance. For <code>API_GATEWAY</code> authentication, your custom authentication method is implemented by using an API call. The server can have only one method of authentication.",
    default: undefined,
  },
)

export const PostAuthenticationLoginBannerSchema = t.String({
  pattern: '[\\x09-\\x0D\\x20-\\x7E]*',
  maxLength: 512,
})

export const PreAuthenticationLoginBannerSchema = t.String({
  pattern: '[\\x09-\\x0D\\x20-\\x7E]*',
  maxLength: 512,
})

export const ProtocolSchema = t.UnionEnum(['SFTP', 'FTP', 'FTPS', 'AS2'], { default: undefined })

export const ProtocolsSchema = t.Array(ProtocolSchema, { minItems: 1, maxItems: 4 })

export const PassiveIpSchema = t.String({ maxLength: 15 })

export const TlsSessionResumptionModeSchema = t.UnionEnum(['DISABLED', 'ENABLED', 'ENFORCED'], {
  default: undefined,
})

export const SetStatOptionSchema = t.UnionEnum(['DEFAULT', 'ENABLE_NO_OP'], { default: undefined })

export const As2TransportSchema = t.Literal('HTTP')

export const As2TransportsSchema = t.Array(As2TransportSchema, { minItems: 1, maxItems: 1 })

export const ProtocolDetailsSchema = t.Object(
  {
    PassiveIp: t.Optional(t.Intersect([PassiveIpSchema, t.Unknown()])),
    TlsSessionResumptionMode: t.Optional(
      t.Intersect([TlsSessionResumptionModeSchema, t.Unknown()]),
    ),
    SetStatOption: t.Optional(t.Intersect([SetStatOptionSchema, t.Unknown()])),
    As2Transports: t.Optional(t.Intersect([As2TransportsSchema, t.Unknown()])),
  },
  { description: ' The protocol settings that are configured for your server. ' },
)

export const SecurityPolicyNameSchema = t.String({
  pattern: 'TransferSecurityPolicy-.+',
  maxLength: 100,
})

export const WorkflowIdSchema = t.String({
  pattern: '^w-([a-z0-9]{17})$',
  minLength: 19,
  maxLength: 19,
})

export const WorkflowDetailSchema = t.Object(
  {
    WorkflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    ExecutionRole: t.Intersect([RoleSchema, t.Unknown()]),
  },
  {
    description:
      "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
  },
)

export const OnUploadWorkflowDetailsSchema = t.Array(WorkflowDetailSchema, { maxItems: 1 })

export const OnPartialUploadWorkflowDetailsSchema = t.Array(WorkflowDetailSchema, { maxItems: 1 })

export const WorkflowDetailsSchema = t.Object(
  {
    OnUpload: t.Optional(t.Intersect([OnUploadWorkflowDetailsSchema, t.Unknown()])),
    OnPartialUpload: t.Optional(t.Intersect([OnPartialUploadWorkflowDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Container for the <code>WorkflowDetail</code> data type. It is used by actions that trigger a workflow to begin execution.',
  },
)

export const CreateServerRequestSchema = t.Object(
  {
    Certificate: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
    EndpointDetails: t.Optional(t.Intersect([EndpointDetailsSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([EndpointTypeSchema, t.Unknown()])),
    HostKey: t.Optional(t.Intersect([HostKeySchema, t.Unknown()])),
    IdentityProviderDetails: t.Optional(t.Intersect([IdentityProviderDetailsSchema, t.Unknown()])),
    IdentityProviderType: t.Optional(t.Intersect([IdentityProviderTypeSchema, t.Unknown()])),
    LoggingRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    PostAuthenticationLoginBanner: t.Optional(
      t.Intersect([PostAuthenticationLoginBannerSchema, t.Unknown()]),
    ),
    PreAuthenticationLoginBanner: t.Optional(
      t.Intersect([PreAuthenticationLoginBannerSchema, t.Unknown()]),
    ),
    Protocols: t.Optional(t.Intersect([ProtocolsSchema, t.Unknown()])),
    ProtocolDetails: t.Optional(t.Intersect([ProtocolDetailsSchema, t.Unknown()])),
    SecurityPolicyName: t.Optional(t.Intersect([SecurityPolicyNameSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    WorkflowDetails: t.Optional(t.Intersect([WorkflowDetailsSchema, t.Unknown()])),
  },
  { title: 'CreateServerRequest' },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const UserNameSchema = t.String({
  pattern: '^[\\w][\\w@.-]{2,99}$',
  minLength: 3,
  maxLength: 100,
})

export const CreateUserResponseSchema = t.Object({
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  UserName: t.Intersect([UserNameSchema, t.Unknown()]),
})

export const SshPublicKeyBodySchema = t.String({ maxLength: 2048 })

export const CreateUserRequestSchema = t.Object(
  {
    HomeDirectory: t.Optional(t.Intersect([HomeDirectorySchema, t.Unknown()])),
    HomeDirectoryType: t.Optional(t.Intersect([HomeDirectoryTypeSchema, t.Unknown()])),
    HomeDirectoryMappings: t.Optional(t.Intersect([HomeDirectoryMappingsSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
    PosixProfile: t.Optional(t.Intersect([PosixProfileSchema, t.Unknown()])),
    Role: t.Intersect([RoleSchema, t.Unknown()]),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    SshPublicKeyBody: t.Optional(t.Intersect([SshPublicKeyBodySchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
  },
  { title: 'CreateUserRequest' },
)

export const CreateWorkflowResponseSchema = t.Object({
  WorkflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
})

export const WorkflowDescriptionSchema = t.String({ pattern: '^[\\w- ]*$', maxLength: 256 })

export const WorkflowStepTypeSchema = t.UnionEnum(['COPY', 'CUSTOM', 'TAG', 'DELETE', 'DECRYPT'], {
  default: undefined,
})

export const WorkflowStepNameSchema = t.String({ pattern: '^[\\w-]*$', maxLength: 30 })

export const S3BucketSchema = t.String({
  pattern: '^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$',
  minLength: 3,
  maxLength: 63,
})

export const S3KeySchema = t.String({ pattern: '[\\P{M}\\p{M}]*', maxLength: 1024 })

export const S3InputFileLocationSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
  },
  {
    description:
      '<p>Specifies the customer input Amazon S3 file location. If it is used inside <code>copyStepDetails.DestinationFileLocation</code>, it should be the S3 copy destination.</p> <p> You need to provide the bucket and key. The key can represent either a path or a file. This is determined by whether or not you end the key value with the forward slash (/) character. If the final character is "/", then your file is copied to the folder, and its name does not change. If, rather, the final character is alphanumeric, your uploaded file is renamed to the path value. In this case, if a file with that name already exists, it is overwritten. </p> <p>For example, if your path is <code>shared-files/bob/</code>, your uploaded files are copied to the <code>shared-files/bob/</code>, folder. If your path is <code>shared-files/today</code>, each uploaded file is copied to the <code>shared-files</code> folder and named <code>today</code>: each upload overwrites the previous version of the <i>bob</i> file.</p>',
  },
)

export const EfsFileSystemIdSchema = t.String({
  pattern:
    '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point/fsap|file-system/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$',
  maxLength: 128,
})

export const EfsPathSchema = t.String({ pattern: '^[^\\x00]+$', minLength: 1, maxLength: 65536 })

export const EfsFileLocationSchema = t.Object(
  {
    FileSystemId: t.Optional(t.Intersect([EfsFileSystemIdSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([EfsPathSchema, t.Unknown()])),
  },
  {
    description:
      "<p>Specifies the details for the file location for the file that's being used in the workflow. Only applicable if you are using Amazon Elastic File Systems (Amazon EFS) for storage.</p> <p> </p>",
  },
)

export const InputFileLocationSchema = t.Object(
  {
    S3FileLocation: t.Optional(t.Intersect([S3InputFileLocationSchema, t.Unknown()])),
    EfsFileLocation: t.Optional(t.Intersect([EfsFileLocationSchema, t.Unknown()])),
  },
  { description: "Specifies the location for the file that's being processed." },
)

export const OverwriteExistingSchema = t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })

export const SourceFileLocationSchema = t.String({
  pattern: '^\\$\\{(\\w+.)+\\w+\\}$',
  maxLength: 256,
})

export const CopyStepDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([WorkflowStepNameSchema, t.Unknown()])),
    DestinationFileLocation: t.Optional(t.Intersect([InputFileLocationSchema, t.Unknown()])),
    OverwriteExisting: t.Optional(t.Intersect([OverwriteExistingSchema, t.Unknown()])),
    SourceFileLocation: t.Optional(t.Intersect([SourceFileLocationSchema, t.Unknown()])),
  },
  { description: 'Each step type has its own <code>StepDetails</code> structure.' },
)

export const CustomStepTargetSchema = t.String({
  pattern: 'arn:[a-z-]+:lambda:.*$',
  maxLength: 170,
})

export const CustomStepTimeoutSecondsSchema = t.Integer({ minimum: 1, maximum: 1800 })

export const CustomStepDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([WorkflowStepNameSchema, t.Unknown()])),
    Target: t.Optional(t.Intersect([CustomStepTargetSchema, t.Unknown()])),
    TimeoutSeconds: t.Optional(t.Intersect([CustomStepTimeoutSecondsSchema, t.Unknown()])),
    SourceFileLocation: t.Optional(t.Intersect([SourceFileLocationSchema, t.Unknown()])),
  },
  { description: 'Each step type has its own <code>StepDetails</code> structure.' },
)

export const DeleteStepDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([WorkflowStepNameSchema, t.Unknown()])),
    SourceFileLocation: t.Optional(t.Intersect([SourceFileLocationSchema, t.Unknown()])),
  },
  { description: 'The name of the step, used to identify the delete step.' },
)

export const S3TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const S3TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export const S3TagSchema = t.Object(
  {
    Key: t.Intersect([S3TagKeySchema, t.Unknown()]),
    Value: t.Intersect([S3TagValueSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the key-value pair that are assigned to a file during the execution of a Tagging step.',
  },
)

export const S3TagsSchema = t.Array(S3TagSchema, { minItems: 1, maxItems: 10 })

export const TagStepDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([WorkflowStepNameSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([S3TagsSchema, t.Unknown()])),
    SourceFileLocation: t.Optional(t.Intersect([SourceFileLocationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Each step type has its own <code>StepDetails</code> structure.</p> <p>The key/value pairs used to tag a file during the execution of a workflow step.</p>',
  },
)

export const EncryptionTypeSchema = t.Literal('PGP')

export const DecryptStepDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([WorkflowStepNameSchema, t.Unknown()])),
    Type: t.Intersect([EncryptionTypeSchema, t.Unknown()]),
    SourceFileLocation: t.Optional(t.Intersect([SourceFileLocationSchema, t.Unknown()])),
    OverwriteExisting: t.Optional(t.Intersect([OverwriteExistingSchema, t.Unknown()])),
    DestinationFileLocation: InputFileLocationSchema,
  },
  { description: 'Each step type has its own <code>StepDetails</code> structure.' },
)

export const WorkflowStepSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([WorkflowStepTypeSchema, t.Unknown()])),
    CopyStepDetails: t.Optional(t.Intersect([CopyStepDetailsSchema, t.Unknown()])),
    CustomStepDetails: t.Optional(t.Intersect([CustomStepDetailsSchema, t.Unknown()])),
    DeleteStepDetails: t.Optional(t.Intersect([DeleteStepDetailsSchema, t.Unknown()])),
    TagStepDetails: t.Optional(t.Intersect([TagStepDetailsSchema, t.Unknown()])),
    DecryptStepDetails: t.Optional(t.Intersect([DecryptStepDetailsSchema, t.Unknown()])),
  },
  { description: 'The basic building block of a workflow.' },
)

export const WorkflowStepsSchema = t.Array(WorkflowStepSchema, { maxItems: 8 })

export const CreateWorkflowRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([WorkflowDescriptionSchema, t.Unknown()])),
    Steps: t.Intersect([WorkflowStepsSchema, t.Unknown()]),
    OnExceptionSteps: t.Optional(t.Intersect([WorkflowStepsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateWorkflowRequest' },
)

export const DeleteAccessRequestSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    ExternalId: t.Intersect([ExternalIdSchema, t.Unknown()]),
  },
  { title: 'DeleteAccessRequest' },
)

export const DeleteAgreementRequestSchema = t.Object(
  {
    AgreementId: t.Intersect([AgreementIdSchema, t.Unknown()]),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  },
  { title: 'DeleteAgreementRequest' },
)

export const DeleteCertificateRequestSchema = t.Object(
  { CertificateId: t.Intersect([CertificateIdSchema, t.Unknown()]) },
  { title: 'DeleteCertificateRequest' },
)

export const DeleteConnectorRequestSchema = t.Object(
  { ConnectorId: t.Intersect([ConnectorIdSchema, t.Unknown()]) },
  { title: 'DeleteConnectorRequest' },
)

export const HostKeyIdSchema = t.String({
  pattern: '^hostkey-[0-9a-f]{17}$',
  minLength: 25,
  maxLength: 25,
})

export const DeleteHostKeyRequestSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    HostKeyId: t.Intersect([HostKeyIdSchema, t.Unknown()]),
  },
  { title: 'DeleteHostKeyRequest' },
)

export const DeleteProfileRequestSchema = t.Object(
  { ProfileId: t.Intersect([ProfileIdSchema, t.Unknown()]) },
  { title: 'DeleteProfileRequest' },
)

export const DeleteServerRequestSchema = t.Object(
  { ServerId: t.Intersect([ServerIdSchema, t.Unknown()]) },
  { title: 'DeleteServerRequest' },
)

export const SshPublicKeyIdSchema = t.String({
  pattern: '^key-[0-9a-f]{17}$',
  minLength: 21,
  maxLength: 21,
})

export const DeleteSshPublicKeyRequestSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    SshPublicKeyId: t.Intersect([SshPublicKeyIdSchema, t.Unknown()]),
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
  },
  { title: 'DeleteSshPublicKeyRequest' },
)

export const DeleteUserRequestSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
  },
  { title: 'DeleteUserRequest' },
)

export const DeleteWorkflowRequestSchema = t.Object(
  { WorkflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]) },
  { title: 'DeleteWorkflowRequest' },
)

export const DescribedAccessSchema = t.Object(
  {
    HomeDirectory: t.Optional(t.Intersect([HomeDirectorySchema, t.Unknown()])),
    HomeDirectoryMappings: t.Optional(t.Intersect([HomeDirectoryMappingsSchema, t.Unknown()])),
    HomeDirectoryType: t.Optional(t.Intersect([HomeDirectoryTypeSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
    PosixProfile: t.Optional(PosixProfileSchema),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    ExternalId: t.Optional(t.Intersect([ExternalIdSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of the access that was specified.' },
)

export const DescribeAccessResponseSchema = t.Object({
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  Access: t.Intersect([DescribedAccessSchema, t.Unknown()]),
})

export const DescribeAccessRequestSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    ExternalId: t.Intersect([ExternalIdSchema, t.Unknown()]),
  },
  { title: 'DescribeAccessRequest' },
)

export const ArnSchema = t.String({ pattern: 'arn:.*', minLength: 20, maxLength: 1600 })

export const DescribedAgreementSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    AgreementId: t.Optional(t.Intersect([AgreementIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AgreementStatusTypeSchema, t.Unknown()])),
    ServerId: t.Optional(t.Intersect([ServerIdSchema, t.Unknown()])),
    LocalProfileId: t.Optional(t.Intersect([ProfileIdSchema, t.Unknown()])),
    PartnerProfileId: t.Optional(t.Intersect([ProfileIdSchema, t.Unknown()])),
    BaseDirectory: t.Optional(t.Intersect([HomeDirectorySchema, t.Unknown()])),
    AccessRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of an agreement.' },
)

export const DescribeAgreementResponseSchema = t.Object({
  Agreement: t.Intersect([DescribedAgreementSchema, t.Unknown()]),
})

export const DescribeAgreementRequestSchema = t.Object(
  {
    AgreementId: t.Intersect([AgreementIdSchema, t.Unknown()]),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  },
  { title: 'DescribeAgreementRequest' },
)

export const CertificateUsageTypeSchema = t.UnionEnum(['SIGNING', 'ENCRYPTION'], {
  default: undefined,
})

export const CertificateStatusTypeSchema = t.UnionEnum(['ACTIVE', 'PENDING_ROTATION', 'INACTIVE'], {
  default: undefined,
})

export const CertificateBodyTypeSchema = t.String({
  pattern: '^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*',
  minLength: 1,
  maxLength: 16384,
})

export const CertificateChainTypeSchema = t.String({
  pattern: '^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*',
  minLength: 1,
  maxLength: 2097152,
})

export const CertDateSchema = t.Date()

export const CertSerialSchema = t.String({
  pattern: '^[\\p{XDigit}{2}:?]*',
  minLength: 0,
  maxLength: 48,
})

export const CertificateTypeSchema = t.UnionEnum(['CERTIFICATE', 'CERTIFICATE_WITH_PRIVATE_KEY'], {
  default: undefined,
})

export const DescribedCertificateSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    CertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    Usage: t.Optional(t.Intersect([CertificateUsageTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CertificateStatusTypeSchema, t.Unknown()])),
    Certificate: t.Optional(t.Intersect([CertificateBodyTypeSchema, t.Unknown()])),
    CertificateChain: t.Optional(t.Intersect([CertificateChainTypeSchema, t.Unknown()])),
    ActiveDate: t.Optional(t.Intersect([CertDateSchema, t.Unknown()])),
    InactiveDate: t.Optional(t.Intersect([CertDateSchema, t.Unknown()])),
    Serial: t.Optional(t.Intersect([CertSerialSchema, t.Unknown()])),
    NotBeforeDate: t.Optional(t.Intersect([CertDateSchema, t.Unknown()])),
    NotAfterDate: t.Optional(t.Intersect([CertDateSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([CertificateTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of a certificate.' },
)

export const DescribeCertificateResponseSchema = t.Object({
  Certificate: t.Intersect([DescribedCertificateSchema, t.Unknown()]),
})

export const DescribeCertificateRequestSchema = t.Object(
  { CertificateId: t.Intersect([CertificateIdSchema, t.Unknown()]) },
  { title: 'DescribeCertificateRequest' },
)

export const DescribedConnectorSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    ConnectorId: t.Optional(t.Intersect([ConnectorIdSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    As2Config: t.Optional(t.Intersect([As2ConnectorConfigSchema, t.Unknown()])),
    AccessRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    LoggingRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the parameters for the connector, as identified by the <code>ConnectorId</code>.',
  },
)

export const DescribeConnectorResponseSchema = t.Object({
  Connector: t.Intersect([DescribedConnectorSchema, t.Unknown()]),
})

export const DescribeConnectorRequestSchema = t.Object(
  { ConnectorId: t.Intersect([ConnectorIdSchema, t.Unknown()]) },
  { title: 'DescribeConnectorRequest' },
)

export const ExecutionIdSchema = t.String({
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export const S3VersionIdSchema = t.String({ pattern: '^.+$', minLength: 1, maxLength: 1024 })

export const S3EtagSchema = t.String({ pattern: '^.+$', minLength: 1, maxLength: 65536 })

export const S3FileLocationSchema = t.Object(
  {
    Bucket: t.Optional(t.Intersect([S3BucketSchema, t.Unknown()])),
    Key: t.Optional(t.Intersect([S3KeySchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([S3VersionIdSchema, t.Unknown()])),
    Etag: t.Optional(t.Intersect([S3EtagSchema, t.Unknown()])),
  },
  {
    description:
      "Specifies the details for the file location for the file that's being used in the workflow. Only applicable if you are using S3 storage.",
  },
)

export const FileLocationSchema = t.Object(
  {
    S3FileLocation: t.Optional(t.Intersect([S3FileLocationSchema, t.Unknown()])),
    EfsFileLocation: t.Optional(t.Intersect([EfsFileLocationSchema, t.Unknown()])),
  },
  { description: 'Specifies the Amazon S3 or EFS file details to be used in the step.' },
)

export const SessionIdSchema = t.String({ pattern: '^[\\w-]*$', minLength: 3, maxLength: 32 })

export const UserDetailsSchema = t.Object(
  {
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    SessionId: t.Optional(t.Intersect([SessionIdSchema, t.Unknown()])),
  },
  { description: 'Specifies the user name, server ID, and session ID for a workflow.' },
)

export const ServiceMetadataSchema = t.Object(
  { UserDetails: t.Intersect([UserDetailsSchema, t.Unknown()]) },
  {
    description: 'A container object for the session details that are associated with a workflow.',
  },
)

export const LogGroupNameSchema = t.String({
  pattern: '[\\.\\-_/#A-Za-z0-9]*',
  minLength: 1,
  maxLength: 512,
})

export const LoggingConfigurationSchema = t.Object(
  {
    LoggingRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    LogGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
  },
  { description: 'Consists of the logging role and the log group name.' },
)

export const ExecutionStatusSchema = t.UnionEnum(
  ['IN_PROGRESS', 'COMPLETED', 'EXCEPTION', 'HANDLING_EXCEPTION'],
  { default: undefined },
)

export const StepResultOutputsJsonSchema = t.String({ maxLength: 65536 })

export const ExecutionErrorTypeSchema = t.UnionEnum(
  [
    'PERMISSION_DENIED',
    'CUSTOM_STEP_FAILED',
    'THROTTLED',
    'ALREADY_EXISTS',
    'NOT_FOUND',
    'BAD_REQUEST',
    'TIMEOUT',
    'INTERNAL_SERVER_ERROR',
  ],
  { default: undefined },
)

export const ExecutionErrorMessageSchema = t.String()

export const ExecutionErrorSchema = t.Object(
  {
    Type: t.Intersect([ExecutionErrorTypeSchema, t.Unknown()]),
    Message: t.Intersect([ExecutionErrorMessageSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the error message and type, for an error that occurs during the execution of the workflow.',
  },
)

export const ExecutionStepResultSchema = t.Object(
  {
    StepType: t.Optional(t.Intersect([WorkflowStepTypeSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([StepResultOutputsJsonSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ExecutionErrorSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the following details for the step: error (if any), outputs (if any), and the step type.',
  },
)

export const ExecutionStepResultsSchema = t.Array(ExecutionStepResultSchema, {
  minItems: 1,
  maxItems: 50,
})

export const ExecutionResultsSchema = t.Object(
  {
    Steps: t.Optional(t.Intersect([ExecutionStepResultsSchema, t.Unknown()])),
    OnExceptionSteps: t.Optional(t.Intersect([ExecutionStepResultsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the steps in the workflow, as well as the steps to execute in case of any errors during workflow execution.',
  },
)

export const DescribedExecutionSchema = t.Object(
  {
    ExecutionId: t.Optional(t.Intersect([ExecutionIdSchema, t.Unknown()])),
    InitialFileLocation: t.Optional(t.Intersect([FileLocationSchema, t.Unknown()])),
    ServiceMetadata: t.Optional(t.Intersect([ServiceMetadataSchema, t.Unknown()])),
    ExecutionRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    LoggingConfiguration: t.Optional(t.Intersect([LoggingConfigurationSchema, t.Unknown()])),
    PosixProfile: t.Optional(PosixProfileSchema),
    Status: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
    Results: t.Optional(t.Intersect([ExecutionResultsSchema, t.Unknown()])),
  },
  { description: 'The details for an execution object.' },
)

export const DescribeExecutionResponseSchema = t.Object({
  WorkflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
  Execution: t.Intersect([DescribedExecutionSchema, t.Unknown()]),
})

export const DescribeExecutionRequestSchema = t.Object(
  {
    ExecutionId: t.Intersect([ExecutionIdSchema, t.Unknown()]),
    WorkflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
  },
  { title: 'DescribeExecutionRequest' },
)

export const HostKeyFingerprintSchema = t.String()

export const HostKeyDescriptionSchema = t.String({
  pattern: '^[\\p{Print}]*$',
  minLength: 0,
  maxLength: 200,
})

export const HostKeyTypeSchema = t.String()

export const DateImportedSchema = t.Date()

export const DescribedHostKeySchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    HostKeyId: t.Optional(t.Intersect([HostKeyIdSchema, t.Unknown()])),
    HostKeyFingerprint: t.Optional(t.Intersect([HostKeyFingerprintSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([HostKeyDescriptionSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([HostKeyTypeSchema, t.Unknown()])),
    DateImported: t.Optional(t.Intersect([DateImportedSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'The details for a server host key.' },
)

export const DescribeHostKeyResponseSchema = t.Object({
  HostKey: t.Intersect([DescribedHostKeySchema, t.Unknown()]),
})

export const DescribeHostKeyRequestSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    HostKeyId: t.Intersect([HostKeyIdSchema, t.Unknown()]),
  },
  { title: 'DescribeHostKeyRequest' },
)

export const DescribedProfileSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    ProfileId: t.Optional(t.Intersect([ProfileIdSchema, t.Unknown()])),
    ProfileType: t.Optional(t.Intersect([ProfileTypeSchema, t.Unknown()])),
    As2Id: t.Optional(t.Intersect([As2IdSchema, t.Unknown()])),
    CertificateIds: t.Optional(t.Intersect([CertificateIdsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'The details for a local or partner AS2 profile. ' },
)

export const DescribeProfileResponseSchema = t.Object({
  Profile: t.Intersect([DescribedProfileSchema, t.Unknown()]),
})

export const DescribeProfileRequestSchema = t.Object(
  { ProfileId: t.Intersect([ProfileIdSchema, t.Unknown()]) },
  { title: 'DescribeProfileRequest' },
)

export const FipsSchema = t.Boolean()

export const SecurityPolicyOptionSchema = t.String({ maxLength: 50 })

export const SecurityPolicyOptionsSchema = t.Array(SecurityPolicyOptionSchema)

export const DescribedSecurityPolicySchema = t.Object(
  {
    Fips: t.Optional(t.Intersect([FipsSchema, t.Unknown()])),
    SecurityPolicyName: t.Intersect([SecurityPolicyNameSchema, t.Unknown()]),
    SshCiphers: t.Optional(t.Intersect([SecurityPolicyOptionsSchema, t.Unknown()])),
    SshKexs: t.Optional(t.Intersect([SecurityPolicyOptionsSchema, t.Unknown()])),
    SshMacs: t.Optional(t.Intersect([SecurityPolicyOptionsSchema, t.Unknown()])),
    TlsCiphers: t.Optional(t.Intersect([SecurityPolicyOptionsSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the properties of a security policy that was specified. For more information about security policies, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html">Working with security policies</a>.',
  },
)

export const DescribeSecurityPolicyResponseSchema = t.Object({
  SecurityPolicy: t.Intersect([DescribedSecurityPolicySchema, t.Unknown()]),
})

export const DescribeSecurityPolicyRequestSchema = t.Object(
  { SecurityPolicyName: t.Intersect([SecurityPolicyNameSchema, t.Unknown()]) },
  { title: 'DescribeSecurityPolicyRequest' },
)

export const StateSchema = t.UnionEnum(
  ['OFFLINE', 'ONLINE', 'STARTING', 'STOPPING', 'START_FAILED', 'STOP_FAILED'],
  {
    description:
      "<p>Describes the condition of a file transfer protocol-enabled server with respect to its ability to perform file operations. There are six possible states: <code>OFFLINE</code>, <code>ONLINE</code>, <code>STARTING</code>, <code>STOPPING</code>, <code>START_FAILED</code>, and <code>STOP_FAILED</code>.</p> <p> <code>OFFLINE</code> indicates that the server exists, but that it is not available for file operations. <code>ONLINE</code> indicates that the server is available to perform file operations. <code>STARTING</code> indicates that the server's was instantiated, but the server is not yet available to perform file operations. Under normal conditions, it can take a couple of minutes for the server to be completely operational. Both <code>START_FAILED</code> and <code>STOP_FAILED</code> are error conditions.</p>",
    default: undefined,
  },
)

export const UserCountSchema = t.Integer({ maximum: 9007199254740991 })

export const DescribedServerSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    Certificate: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])),
    ProtocolDetails: t.Optional(t.Intersect([ProtocolDetailsSchema, t.Unknown()])),
    Domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
    EndpointDetails: t.Optional(t.Intersect([EndpointDetailsSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([EndpointTypeSchema, t.Unknown()])),
    HostKeyFingerprint: t.Optional(t.Intersect([HostKeyFingerprintSchema, t.Unknown()])),
    IdentityProviderDetails: t.Optional(t.Intersect([IdentityProviderDetailsSchema, t.Unknown()])),
    IdentityProviderType: t.Optional(t.Intersect([IdentityProviderTypeSchema, t.Unknown()])),
    LoggingRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    PostAuthenticationLoginBanner: t.Optional(
      t.Intersect([PostAuthenticationLoginBannerSchema, t.Unknown()]),
    ),
    PreAuthenticationLoginBanner: t.Optional(
      t.Intersect([PreAuthenticationLoginBannerSchema, t.Unknown()]),
    ),
    Protocols: t.Optional(t.Intersect([ProtocolsSchema, t.Unknown()])),
    SecurityPolicyName: t.Optional(t.Intersect([SecurityPolicyNameSchema, t.Unknown()])),
    ServerId: t.Optional(t.Intersect([ServerIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    UserCount: t.Optional(t.Intersect([UserCountSchema, t.Unknown()])),
    WorkflowDetails: t.Optional(t.Intersect([WorkflowDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Describes the properties of a file transfer protocol-enabled server that was specified.',
  },
)

export const DescribeServerResponseSchema = t.Object({
  Server: t.Intersect([DescribedServerSchema, t.Unknown()]),
})

export const DescribeServerRequestSchema = t.Object(
  { ServerId: t.Intersect([ServerIdSchema, t.Unknown()]) },
  { title: 'DescribeServerRequest' },
)

export const SshPublicKeySchema = t.Object(
  {
    DateImported: t.Intersect([DateImportedSchema, t.Unknown()]),
    SshPublicKeyBody: t.Intersect([SshPublicKeyBodySchema, t.Unknown()]),
    SshPublicKeyId: t.Intersect([SshPublicKeyIdSchema, t.Unknown()]),
  },
  {
    description:
      'Provides information about the public Secure Shell (SSH) key that is associated with a user account for the specific file transfer protocol-enabled server (as identified by <code>ServerId</code>). The information returned includes the date the key was imported, the public key contents, and the public key ID. A user can store more than one SSH public key associated with their user name on a specific server.',
  },
)

export const SshPublicKeysSchema = t.Array(SshPublicKeySchema, { maxItems: 5 })

export const DescribedUserSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    HomeDirectory: t.Optional(t.Intersect([HomeDirectorySchema, t.Unknown()])),
    HomeDirectoryMappings: t.Optional(t.Intersect([HomeDirectoryMappingsSchema, t.Unknown()])),
    HomeDirectoryType: t.Optional(t.Intersect([HomeDirectoryTypeSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
    PosixProfile: t.Optional(t.Intersect([PosixProfileSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    SshPublicKeys: t.Optional(t.Intersect([SshPublicKeysSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of a user that was specified.' },
)

export const DescribeUserResponseSchema = t.Object({
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  User: t.Intersect([DescribedUserSchema, t.Unknown()]),
})

export const DescribeUserRequestSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
  },
  { title: 'DescribeUserRequest' },
)

export const DescribedWorkflowSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([WorkflowDescriptionSchema, t.Unknown()])),
    Steps: t.Optional(t.Intersect([WorkflowStepsSchema, t.Unknown()])),
    OnExceptionSteps: t.Optional(t.Intersect([WorkflowStepsSchema, t.Unknown()])),
    WorkflowId: t.Optional(t.Intersect([WorkflowIdSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of the specified workflow' },
)

export const DescribeWorkflowResponseSchema = t.Object({
  Workflow: t.Intersect([DescribedWorkflowSchema, t.Unknown()]),
})

export const DescribeWorkflowRequestSchema = t.Object(
  { WorkflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]) },
  { title: 'DescribeWorkflowRequest' },
)

export const ImportCertificateResponseSchema = t.Object({
  CertificateId: t.Intersect([CertificateIdSchema, t.Unknown()]),
})

export const PrivateKeyTypeSchema = t.String({
  pattern: '^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*',
  minLength: 1,
  maxLength: 16384,
})

export const ImportCertificateRequestSchema = t.Object(
  {
    Usage: t.Intersect([CertificateUsageTypeSchema, t.Unknown()]),
    Certificate: t.Intersect([CertificateBodyTypeSchema, t.Unknown()]),
    CertificateChain: t.Optional(t.Intersect([CertificateChainTypeSchema, t.Unknown()])),
    PrivateKey: t.Optional(t.Intersect([PrivateKeyTypeSchema, t.Unknown()])),
    ActiveDate: t.Optional(t.Intersect([CertDateSchema, t.Unknown()])),
    InactiveDate: t.Optional(t.Intersect([CertDateSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'ImportCertificateRequest' },
)

export const ImportHostKeyResponseSchema = t.Object({
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  HostKeyId: t.Intersect([HostKeyIdSchema, t.Unknown()]),
})

export const ImportHostKeyRequestSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    HostKeyBody: t.Intersect([HostKeySchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([HostKeyDescriptionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'ImportHostKeyRequest' },
)

export const ImportSshPublicKeyResponseSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    SshPublicKeyId: t.Intersect([SshPublicKeyIdSchema, t.Unknown()]),
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
  },
  {
    description:
      'Identifies the user, the server they belong to, and the identifier of the SSH public key associated with that user. A user can have more than one key on each server that they are associated with.',
  },
)

export const ImportSshPublicKeyRequestSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    SshPublicKeyBody: t.Intersect([SshPublicKeyBodySchema, t.Unknown()]),
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
  },
  { title: 'ImportSshPublicKeyRequest' },
)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 6144 })

export const ListedAccessSchema = t.Object(
  {
    HomeDirectory: t.Optional(t.Intersect([HomeDirectorySchema, t.Unknown()])),
    HomeDirectoryType: t.Optional(t.Intersect([HomeDirectoryTypeSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    ExternalId: t.Optional(t.Intersect([ExternalIdSchema, t.Unknown()])),
  },
  { description: 'Lists the properties for one or more specified associated accesses.' },
)

export const ListedAccessesSchema = t.Array(ListedAccessSchema)

export const ListAccessesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  Accesses: t.Intersect([ListedAccessesSchema, t.Unknown()]),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListAccessesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  },
  { title: 'ListAccessesRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ListedAgreementSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    AgreementId: t.Optional(t.Intersect([AgreementIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AgreementStatusTypeSchema, t.Unknown()])),
    ServerId: t.Optional(t.Intersect([ServerIdSchema, t.Unknown()])),
    LocalProfileId: t.Optional(t.Intersect([ProfileIdSchema, t.Unknown()])),
    PartnerProfileId: t.Optional(t.Intersect([ProfileIdSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of an agreement.' },
)

export const ListedAgreementsSchema = t.Array(ListedAgreementSchema)

export const ListAgreementsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Agreements: t.Intersect([ListedAgreementsSchema, t.Unknown()]),
})

export const ListAgreementsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  },
  { title: 'ListAgreementsRequest' },
)

export const ListedCertificateSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    CertificateId: t.Optional(t.Intersect([CertificateIdSchema, t.Unknown()])),
    Usage: t.Optional(t.Intersect([CertificateUsageTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CertificateStatusTypeSchema, t.Unknown()])),
    ActiveDate: t.Optional(t.Intersect([CertDateSchema, t.Unknown()])),
    InactiveDate: t.Optional(t.Intersect([CertDateSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([CertificateTypeSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { description: 'Describes the properties of a certificate.' },
)

export const ListedCertificatesSchema = t.Array(ListedCertificateSchema)

export const ListCertificatesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Certificates: t.Intersect([ListedCertificatesSchema, t.Unknown()]),
})

export const ListCertificatesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListCertificatesRequest' },
)

export const ListedConnectorSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ConnectorId: t.Optional(t.Intersect([ConnectorIdSchema, t.Unknown()])),
    Url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
  },
  { description: 'Returns details of the connector that is specified.' },
)

export const ListedConnectorsSchema = t.Array(ListedConnectorSchema)

export const ListConnectorsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Connectors: t.Intersect([ListedConnectorsSchema, t.Unknown()]),
})

export const ListConnectorsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListConnectorsRequest' },
)

export const ListedExecutionSchema = t.Object(
  {
    ExecutionId: t.Optional(t.Intersect([ExecutionIdSchema, t.Unknown()])),
    InitialFileLocation: t.Optional(t.Intersect([FileLocationSchema, t.Unknown()])),
    ServiceMetadata: t.Optional(t.Intersect([ServiceMetadataSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([ExecutionStatusSchema, t.Unknown()])),
  },
  { description: 'Returns properties of the execution that is specified.' },
)

export const ListedExecutionsSchema = t.Array(ListedExecutionSchema)

export const ListExecutionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  WorkflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
  Executions: t.Intersect([ListedExecutionsSchema, t.Unknown()]),
})

export const ListExecutionsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    WorkflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
  },
  { title: 'ListExecutionsRequest' },
)

export const ListedHostKeySchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    HostKeyId: t.Optional(t.Intersect([HostKeyIdSchema, t.Unknown()])),
    Fingerprint: t.Optional(t.Intersect([HostKeyFingerprintSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([HostKeyDescriptionSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([HostKeyTypeSchema, t.Unknown()])),
    DateImported: t.Optional(t.Intersect([DateImportedSchema, t.Unknown()])),
  },
  { description: "Returns properties of the host key that's specified." },
)

export const ListedHostKeysSchema = t.Array(ListedHostKeySchema)

export const ListHostKeysResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  HostKeys: t.Intersect([ListedHostKeysSchema, t.Unknown()]),
})

export const ListHostKeysRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  },
  { title: 'ListHostKeysRequest' },
)

export const ListedProfileSchema = t.Object(
  {
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    ProfileId: t.Optional(t.Intersect([ProfileIdSchema, t.Unknown()])),
    As2Id: t.Optional(t.Intersect([As2IdSchema, t.Unknown()])),
    ProfileType: t.Optional(t.Intersect([ProfileTypeSchema, t.Unknown()])),
  },
  { description: 'Returns the properties of the profile that was specified.' },
)

export const ListedProfilesSchema = t.Array(ListedProfileSchema)

export const ListProfilesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Profiles: t.Intersect([ListedProfilesSchema, t.Unknown()]),
})

export const ListProfilesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ProfileType: t.Optional(t.Intersect([ProfileTypeSchema, t.Unknown()])),
  },
  { title: 'ListProfilesRequest' },
)

export const SecurityPolicyNamesSchema = t.Array(SecurityPolicyNameSchema)

export const ListSecurityPoliciesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  SecurityPolicyNames: t.Intersect([SecurityPolicyNamesSchema, t.Unknown()]),
})

export const ListSecurityPoliciesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListSecurityPoliciesRequest' },
)

export const ListedServerSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    Domain: t.Optional(t.Intersect([DomainSchema, t.Unknown()])),
    IdentityProviderType: t.Optional(t.Intersect([IdentityProviderTypeSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([EndpointTypeSchema, t.Unknown()])),
    LoggingRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    ServerId: t.Optional(t.Intersect([ServerIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
    UserCount: t.Optional(t.Intersect([UserCountSchema, t.Unknown()])),
  },
  {
    description:
      'Returns properties of a file transfer protocol-enabled server that was specified.',
  },
)

export const ListedServersSchema = t.Array(ListedServerSchema)

export const ListServersResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Servers: t.Intersect([ListedServersSchema, t.Unknown()]),
})

export const ListServersRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListServersRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ListTagsForResourceRequestSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListTagsForResourceRequest' },
)

export const SshPublicKeyCountSchema = t.Integer({ maximum: 9007199254740991 })

export const ListedUserSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    HomeDirectory: t.Optional(t.Intersect([HomeDirectorySchema, t.Unknown()])),
    HomeDirectoryType: t.Optional(t.Intersect([HomeDirectoryTypeSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    SshPublicKeyCount: t.Optional(t.Intersect([SshPublicKeyCountSchema, t.Unknown()])),
    UserName: t.Optional(t.Intersect([UserNameSchema, t.Unknown()])),
  },
  { description: 'Returns properties of the user that you specify.' },
)

export const ListedUsersSchema = t.Array(ListedUserSchema)

export const ListUsersResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  Users: t.Intersect([ListedUsersSchema, t.Unknown()]),
})

export const ListUsersRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  },
  { title: 'ListUsersRequest' },
)

export const ListedWorkflowSchema = t.Object(
  {
    WorkflowId: t.Optional(t.Intersect([WorkflowIdSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([WorkflowDescriptionSchema, t.Unknown()])),
    Arn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the identifier, text description, and Amazon Resource Name (ARN) for the workflow.',
  },
)

export const ListedWorkflowsSchema = t.Array(ListedWorkflowSchema)

export const ListWorkflowsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Workflows: t.Intersect([ListedWorkflowsSchema, t.Unknown()]),
})

export const ListWorkflowsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'ListWorkflowsRequest' },
)

export const SendWorkflowStepStateResponseSchema = t.Object({})

export const CallbackTokenSchema = t.String({ pattern: '\\w+', minLength: 1, maxLength: 64 })

export const CustomStepStatusSchema = t.UnionEnum(['SUCCESS', 'FAILURE'], { default: undefined })

export const SendWorkflowStepStateRequestSchema = t.Object(
  {
    WorkflowId: t.Intersect([WorkflowIdSchema, t.Unknown()]),
    ExecutionId: t.Intersect([ExecutionIdSchema, t.Unknown()]),
    Token: t.Intersect([CallbackTokenSchema, t.Unknown()]),
    Status: t.Intersect([CustomStepStatusSchema, t.Unknown()]),
  },
  { title: 'SendWorkflowStepStateRequest' },
)

export const TransferIdSchema = t.String({
  pattern: '^[0-9a-zA-Z./-]+$',
  minLength: 1,
  maxLength: 512,
})

export const StartFileTransferResponseSchema = t.Object({
  TransferId: t.Intersect([TransferIdSchema, t.Unknown()]),
})

export const FilePathSchema = t.String({ pattern: '^(.)+', minLength: 1, maxLength: 1024 })

export const FilePathsSchema = t.Array(FilePathSchema, { minItems: 1, maxItems: 10 })

export const StartFileTransferRequestSchema = t.Object(
  {
    ConnectorId: t.Intersect([ConnectorIdSchema, t.Unknown()]),
    SendFilePaths: t.Intersect([FilePathsSchema, t.Unknown()]),
  },
  { title: 'StartFileTransferRequest' },
)

export const StartServerRequestSchema = t.Object(
  { ServerId: t.Intersect([ServerIdSchema, t.Unknown()]) },
  { title: 'StartServerRequest' },
)

export const StopServerRequestSchema = t.Object(
  { ServerId: t.Intersect([ServerIdSchema, t.Unknown()]) },
  { title: 'StopServerRequest' },
)

export const TagResourceRequestSchema = t.Object(
  { Arn: t.Intersect([ArnSchema, t.Unknown()]), Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const ResponseSchema = t.String()

export const StatusCodeSchema = t.Integer({ maximum: 9007199254740991 })

export const MessageSchema = t.String()

export const TestIdentityProviderResponseSchema = t.Object({
  Response: t.Optional(t.Intersect([ResponseSchema, t.Unknown()])),
  StatusCode: t.Intersect([StatusCodeSchema, t.Unknown()]),
  Message: t.Optional(t.Intersect([MessageSchema, t.Unknown()])),
  Url: t.Intersect([UrlSchema, t.Unknown()]),
})

export const SourceIpSchema = t.String({
  pattern: '^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$',
  maxLength: 32,
})

export const UserPasswordSchema = t.String({ maxLength: 1024 })

export const TestIdentityProviderRequestSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    ServerProtocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    SourceIp: t.Optional(t.Intersect([SourceIpSchema, t.Unknown()])),
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
    UserPassword: t.Optional(t.Intersect([UserPasswordSchema, t.Unknown()])),
  },
  { title: 'TestIdentityProviderRequest' },
)

export const TagKeysSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    Arn: t.Intersect([ArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAccessResponseSchema = t.Object({
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  ExternalId: t.Intersect([ExternalIdSchema, t.Unknown()]),
})

export const UpdateAccessRequestSchema = t.Object(
  {
    HomeDirectory: t.Optional(t.Intersect([HomeDirectorySchema, t.Unknown()])),
    HomeDirectoryType: t.Optional(t.Intersect([HomeDirectoryTypeSchema, t.Unknown()])),
    HomeDirectoryMappings: t.Optional(t.Intersect([HomeDirectoryMappingsSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
    PosixProfile: t.Optional(PosixProfileSchema),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    ExternalId: t.Intersect([ExternalIdSchema, t.Unknown()]),
  },
  { title: 'UpdateAccessRequest' },
)

export const UpdateAgreementResponseSchema = t.Object({
  AgreementId: t.Intersect([AgreementIdSchema, t.Unknown()]),
})

export const UpdateAgreementRequestSchema = t.Object(
  {
    AgreementId: t.Intersect([AgreementIdSchema, t.Unknown()]),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AgreementStatusTypeSchema, t.Unknown()])),
    LocalProfileId: t.Optional(t.Intersect([ProfileIdSchema, t.Unknown()])),
    PartnerProfileId: t.Optional(t.Intersect([ProfileIdSchema, t.Unknown()])),
    BaseDirectory: t.Optional(t.Intersect([HomeDirectorySchema, t.Unknown()])),
    AccessRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
  },
  { title: 'UpdateAgreementRequest' },
)

export const UpdateCertificateResponseSchema = t.Object({
  CertificateId: t.Intersect([CertificateIdSchema, t.Unknown()]),
})

export const UpdateCertificateRequestSchema = t.Object(
  {
    CertificateId: t.Intersect([CertificateIdSchema, t.Unknown()]),
    ActiveDate: t.Optional(t.Intersect([CertDateSchema, t.Unknown()])),
    InactiveDate: t.Optional(t.Intersect([CertDateSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionSchema, t.Unknown()])),
  },
  { title: 'UpdateCertificateRequest' },
)

export const UpdateConnectorResponseSchema = t.Object({
  ConnectorId: t.Intersect([ConnectorIdSchema, t.Unknown()]),
})

export const UpdateConnectorRequestSchema = t.Object(
  {
    ConnectorId: t.Intersect([ConnectorIdSchema, t.Unknown()]),
    Url: t.Optional(t.Intersect([UrlSchema, t.Unknown()])),
    As2Config: t.Optional(t.Intersect([As2ConnectorConfigSchema, t.Unknown()])),
    AccessRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    LoggingRole: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
  },
  { title: 'UpdateConnectorRequest' },
)

export const UpdateHostKeyResponseSchema = t.Object({
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
  HostKeyId: t.Intersect([HostKeyIdSchema, t.Unknown()]),
})

export const UpdateHostKeyRequestSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    HostKeyId: t.Intersect([HostKeyIdSchema, t.Unknown()]),
    Description: t.Intersect([HostKeyDescriptionSchema, t.Unknown()]),
  },
  { title: 'UpdateHostKeyRequest' },
)

export const UpdateProfileResponseSchema = t.Object({
  ProfileId: t.Intersect([ProfileIdSchema, t.Unknown()]),
})

export const UpdateProfileRequestSchema = t.Object(
  {
    ProfileId: t.Intersect([ProfileIdSchema, t.Unknown()]),
    CertificateIds: t.Optional(t.Intersect([CertificateIdsSchema, t.Unknown()])),
  },
  { title: 'UpdateProfileRequest' },
)

export const UpdateServerResponseSchema = t.Object({
  ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
})

export const NullableRoleSchema = t.String({ pattern: '^$|arn:.*role/.*', maxLength: 2048 })

export const UpdateServerRequestSchema = t.Object(
  {
    Certificate: t.Optional(t.Intersect([CertificateSchema, t.Unknown()])),
    ProtocolDetails: t.Optional(t.Intersect([ProtocolDetailsSchema, t.Unknown()])),
    EndpointDetails: t.Optional(t.Intersect([EndpointDetailsSchema, t.Unknown()])),
    EndpointType: t.Optional(t.Intersect([EndpointTypeSchema, t.Unknown()])),
    HostKey: t.Optional(t.Intersect([HostKeySchema, t.Unknown()])),
    IdentityProviderDetails: t.Optional(t.Intersect([IdentityProviderDetailsSchema, t.Unknown()])),
    LoggingRole: t.Optional(t.Intersect([NullableRoleSchema, t.Unknown()])),
    PostAuthenticationLoginBanner: t.Optional(
      t.Intersect([PostAuthenticationLoginBannerSchema, t.Unknown()]),
    ),
    PreAuthenticationLoginBanner: t.Optional(
      t.Intersect([PreAuthenticationLoginBannerSchema, t.Unknown()]),
    ),
    Protocols: t.Optional(t.Intersect([ProtocolsSchema, t.Unknown()])),
    SecurityPolicyName: t.Optional(t.Intersect([SecurityPolicyNameSchema, t.Unknown()])),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    WorkflowDetails: t.Optional(t.Intersect([WorkflowDetailsSchema, t.Unknown()])),
  },
  { title: 'UpdateServerRequest' },
)

export const ConflictExceptionSchema = t.Unknown()

export const UpdateUserResponseSchema = t.Object(
  {
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
  },
  {
    description:
      " <code>UpdateUserResponse</code> returns the user name and identifier for the request to update a user's properties.",
  },
)

export const UpdateUserRequestSchema = t.Object(
  {
    HomeDirectory: t.Optional(t.Intersect([HomeDirectorySchema, t.Unknown()])),
    HomeDirectoryType: t.Optional(t.Intersect([HomeDirectoryTypeSchema, t.Unknown()])),
    HomeDirectoryMappings: t.Optional(t.Intersect([HomeDirectoryMappingsSchema, t.Unknown()])),
    Policy: t.Optional(t.Intersect([PolicySchema, t.Unknown()])),
    PosixProfile: t.Optional(t.Intersect([PosixProfileSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    ServerId: t.Intersect([ServerIdSchema, t.Unknown()]),
    UserName: t.Intersect([UserNameSchema, t.Unknown()]),
  },
  { title: 'UpdateUserRequest' },
)
