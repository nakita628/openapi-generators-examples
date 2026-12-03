import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ServerIdSchema = type('string')
  .and(/^s-([0-9a-f]{17})$/)
  .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))

export type ServerId = typeof ServerIdSchema.infer

export const ExternalIdSchema = type('string')
  .and(/^S-1-[\d-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ExternalId = typeof ExternalIdSchema.infer

export const CreateAccessResponseSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('The identifier of the server that the user is attached to.'),
  ),
  ExternalId: type(ExternalIdSchema).and(
    type('unknown').describe(
      'The external identifier of the group whose users have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family.',
    ),
  ),
})

export type CreateAccessResponse = typeof CreateAccessResponseSchema.infer

export const HomeDirectorySchema = type('string')
  .and(/^$|\/.*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type HomeDirectory = typeof HomeDirectorySchema.infer

export const HomeDirectoryTypeSchema = type("'PATH' | 'LOGICAL'")

export type HomeDirectoryType = typeof HomeDirectoryTypeSchema.infer

export const MapEntrySchema = type('string')
  .and(/^\/.*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type MapEntry = typeof MapEntrySchema.infer

export const MapTargetSchema = type('string')
  .and(/^\/.*/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type MapTarget = typeof MapTargetSchema.infer

export const HomeDirectoryMapEntrySchema = type({
  Entry: type(MapEntrySchema).and(
    type('unknown').describe('Represents an entry for <code>HomeDirectoryMappings</code>.'),
  ),
  Target: type(MapTargetSchema).and(
    type('unknown').describe(
      'Represents the map target that is used in a <code>HomeDirectorymapEntry</code>.',
    ),
  ),
}).describe(
  '<p>Represents an object that contains entries and targets for <code>HomeDirectoryMappings</code>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
)

export type HomeDirectoryMapEntry = typeof HomeDirectoryMapEntrySchema.infer

export const HomeDirectoryMappingsSchema = type(type(HomeDirectoryMapEntrySchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type HomeDirectoryMappings = typeof HomeDirectoryMappingsSchema.infer

export const PolicySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type Policy = typeof PolicySchema.infer

export const PosixIdSchema = type('number.integer >= 0 & number.integer <= 4294967295')

export type PosixId = typeof PosixIdSchema.infer

export const SecondaryGidsSchema = type(type(PosixIdSchema).array()).and(
  type('0 <= unknown[] <= 16'),
)

export type SecondaryGids = typeof SecondaryGidsSchema.infer

export const PosixProfileSchema = type({
  Uid: type(PosixIdSchema).and(
    type('unknown').describe('The POSIX user ID used for all EFS operations by this user.'),
  ),
  Gid: type(PosixIdSchema).and(
    type('unknown').describe('The POSIX group ID used for all EFS operations by this user.'),
  ),
  'SecondaryGids?': type(SecondaryGidsSchema).and(
    type('unknown').describe(
      'The secondary POSIX group IDs used for all EFS operations by this user.',
    ),
  ),
}).describe(
  "The full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon EFS file systems. The POSIX permissions that are set on files and directories in your file system determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
)

export type PosixProfile = typeof PosixProfileSchema.infer

export const RoleSchema = type('string')
  .and(/arn:.*role\/.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type Role = typeof RoleSchema.infer

export const CreateAccessRequestSchema = type({
  'HomeDirectory?': type(HomeDirectorySchema).and(
    type('unknown').describe(
      '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
    ),
  ),
  'HomeDirectoryType?': type(HomeDirectoryTypeSchema).and(
    type('unknown').describe(
      "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
    ),
  ),
  'HomeDirectoryMappings?': type(HomeDirectoryMappingsSchema).and(
    type('unknown').describe(
      '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
    ),
  ),
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Security Token Service API Reference</i>.</p> </note>',
    ),
  ),
  'PosixProfile?': PosixProfileSchema,
  Role: type(RoleSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
    ),
  ),
  ExternalId: type(ExternalIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
    ),
  ),
})

export type CreateAccessRequest = typeof CreateAccessRequestSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const InternalServiceErrorSchema = type('unknown')

export type InternalServiceError = typeof InternalServiceErrorSchema.infer

export const InvalidRequestExceptionSchema = type('unknown')

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const ResourceExistsExceptionSchema = type('unknown')

export type ResourceExistsException = typeof ResourceExistsExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const AgreementIdSchema = type('string')
  .and(/^a-([0-9a-f]{17})$/)
  .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))

export type AgreementId = typeof AgreementIdSchema.infer

export const CreateAgreementResponseSchema = type({
  AgreementId: type(AgreementIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the agreement. Use this ID for deleting, or updating an agreement, as well as in any other API calls that require that you specify the agreement ID.',
    ),
  ),
})

export type CreateAgreementResponse = typeof CreateAgreementResponseSchema.infer

export const DescriptionSchema = type('string')
  .and(/^[\p{Graph}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type Description = typeof DescriptionSchema.infer

export const ProfileIdSchema = type('string')
  .and(/^p-([0-9a-f]{17})$/)
  .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))

export type ProfileId = typeof ProfileIdSchema.infer

export const AgreementStatusTypeSchema = type("'ACTIVE' | 'INACTIVE'")

export type AgreementStatusType = typeof AgreementStatusTypeSchema.infer

export const TagKeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe('The name assigned to the tag that you create.'),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'Contains one or more values that you assigned to the key name you create.',
    ),
  ),
}).describe(
  'Creates a key-value pair for a specific resource. Tags are metadata that you can use to search for and group a resource for various purposes. You can apply tags to servers, users, and roles. A tag key can take more than one value. For example, to group servers for accounting purposes, you might create a tag called <code>Group</code> and assign the values <code>Research</code> and <code>Accounting</code> to that group.',
)

export type Tag = typeof TagSchema.infer

export const TagsSchema = type(type(TagSchema).array()).and(type('1 <= unknown[] <= 50'))

export type Tags = typeof TagsSchema.infer

export const CreateAgreementRequestSchema = type({
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A name or short description to identify the agreement. '),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server instance. This is the specific server that the agreement uses.',
    ),
  ),
  LocalProfileId: type(ProfileIdSchema).and(
    type('unknown').describe('A unique identifier for the AS2 local profile.'),
  ),
  PartnerProfileId: type(ProfileIdSchema).and(
    type('unknown').describe('A unique identifier for the partner profile used in the agreement.'),
  ),
  BaseDirectory: type(HomeDirectorySchema).and(
    type('unknown').describe(
      '<p>The landing directory (folder) for files transferred by using the AS2 protocol.</p> <p>A <code>BaseDirectory</code> example is <code>/DOC-EXAMPLE-BUCKET/home/mydirectory</code>.</p>',
    ),
  ),
  AccessRole: type(RoleSchema).and(
    type('unknown').describe(
      'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
    ),
  ),
  'Status?': type(AgreementStatusTypeSchema).and(
    type('unknown').describe(
      'The status of the agreement. The agreement can be either <code>ACTIVE</code> or <code>INACTIVE</code>.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that can be used to group and search for agreements.',
    ),
  ),
})

export type CreateAgreementRequest = typeof CreateAgreementRequestSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ConnectorIdSchema = type('string')
  .and(/^c-([0-9a-f]{17})$/)
  .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))

export type ConnectorId = typeof ConnectorIdSchema.infer

export const CreateConnectorResponseSchema = type({
  ConnectorId: type(ConnectorIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the connector, returned after the API call succeeds.',
    ),
  ),
})

export type CreateConnectorResponse = typeof CreateConnectorResponseSchema.infer

export const UrlSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type Url = typeof UrlSchema.infer

export const MessageSubjectSchema = type('string')
  .and(/^[\p{Print}\p{Blank}]+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type MessageSubject = typeof MessageSubjectSchema.infer

export const CompressionEnumSchema = type("'ZLIB' | 'DISABLED'")

export type CompressionEnum = typeof CompressionEnumSchema.infer

export const EncryptionAlgSchema = type("'AES128_CBC' | 'AES192_CBC' | 'AES256_CBC' | 'NONE'")

export type EncryptionAlg = typeof EncryptionAlgSchema.infer

export const SigningAlgSchema = type("'SHA256' | 'SHA384' | 'SHA512' | 'SHA1' | 'NONE'")

export type SigningAlg = typeof SigningAlgSchema.infer

export const MdnSigningAlgSchema = type(
  "'SHA256' | 'SHA384' | 'SHA512' | 'SHA1' | 'NONE' | 'DEFAULT'",
)

export type MdnSigningAlg = typeof MdnSigningAlgSchema.infer

export const MdnResponseSchema = type("'SYNC' | 'NONE'")

export type MdnResponse = typeof MdnResponseSchema.infer

export const As2ConnectorConfigSchema = type({
  'LocalProfileId?': type(ProfileIdSchema).and(
    type('unknown').describe('A unique identifier for the AS2 local profile.'),
  ),
  'PartnerProfileId?': type(ProfileIdSchema).and(
    type('unknown').describe('A unique identifier for the partner profile for the connector.'),
  ),
  'MessageSubject?': type(MessageSubjectSchema).and(
    type('unknown').describe(
      'Used as the <code>Subject</code> HTTP header attribute in AS2 messages that are being sent with the connector.',
    ),
  ),
  'Compression?': type(CompressionEnumSchema).and(
    type('unknown').describe('Specifies whether the AS2 file is compressed.'),
  ),
  'EncryptionAlgorithm?': type(EncryptionAlgSchema).and(
    type('unknown').describe(
      '<p>The algorithm that is used to encrypt the file.</p> <note> <p>You can only specify <code>NONE</code> if the URL for your connector uses HTTPS. This ensures that no traffic is sent in clear text.</p> </note>',
    ),
  ),
  'SigningAlgorithm?': type(SigningAlgSchema).and(
    type('unknown').describe(
      'The algorithm that is used to sign the AS2 messages sent with the connector.',
    ),
  ),
  'MdnSigningAlgorithm?': type(MdnSigningAlgSchema).and(
    type('unknown').describe(
      '<p>The signing algorithm for the MDN response.</p> <note> <p>If set to DEFAULT (or not set at all), the value for <code>SigningAlgorithm</code> is used.</p> </note>',
    ),
  ),
  'MdnResponse?': type(MdnResponseSchema).and(
    type('unknown').describe(
      '<p>Used for outbound requests (from an Transfer Family server to a partner AS2 server) to determine whether the partner response for transfers is synchronous or asynchronous. Specify either of the following values:</p> <ul> <li> <p> <code>SYNC</code>: The system expects a synchronous MDN response, confirming that the file was transferred successfully (or not).</p> </li> <li> <p> <code>NONE</code>: Specifies that no MDN response is required.</p> </li> </ul>',
    ),
  ),
}).describe(
  'Contains the details for a connector object. The connector object is used for AS2 outbound processes, to connect the Transfer Family customer with the trading partner.',
)

export type As2ConnectorConfig = typeof As2ConnectorConfigSchema.infer

export const CreateConnectorRequestSchema = type({
  Url: type(UrlSchema).and(type('unknown').describe("The URL of the partner's AS2 endpoint.")),
  As2Config: type(As2ConnectorConfigSchema).and(
    type('unknown').describe('A structure that contains the parameters for a connector object.'),
  ),
  AccessRole: type(RoleSchema).and(
    type('unknown').describe(
      'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
    ),
  ),
  'LoggingRole?': type(RoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that can be used to group and search for connectors. Tags are metadata attached to connectors for any purpose.',
    ),
  ),
})

export type CreateConnectorRequest = typeof CreateConnectorRequestSchema.infer

export const CreateProfileResponseSchema = type({
  ProfileId: type(ProfileIdSchema).and(
    type('unknown').describe(
      'The unique identifier for the AS2 profile, returned after the API call succeeds.',
    ),
  ),
})

export type CreateProfileResponse = typeof CreateProfileResponseSchema.infer

export const As2IdSchema = type('string')
  .and(/^[\p{Print}\s]*/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type As2Id = typeof As2IdSchema.infer

export const ProfileTypeSchema = type("'LOCAL' | 'PARTNER'")

export type ProfileType = typeof ProfileTypeSchema.infer

export const CertificateIdSchema = type('string')
  .and(/^cert-([0-9a-f]{17})$/)
  .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))

export type CertificateId = typeof CertificateIdSchema.infer

export const CertificateIdsSchema = type(CertificateIdSchema).array()

export type CertificateIds = typeof CertificateIdsSchema.infer

export const CreateProfileRequestSchema = type({
  As2Id: type(As2IdSchema).and(
    type('unknown').describe(
      'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
    ),
  ),
  ProfileType: type(ProfileTypeSchema).and(
    type('unknown').describe(
      '<p>Determines the type of profile to create:</p> <ul> <li> <p>Specify <code>LOCAL</code> to create a local profile. A local profile represents the AS2-enabled Transfer Family server organization or party.</p> </li> <li> <p>Specify <code>PARTNER</code> to create a partner profile. A partner profile represents a remote organization, external to Transfer Family.</p> </li> </ul>',
    ),
  ),
  'CertificateIds?': type(CertificateIdsSchema).and(
    type('unknown').describe(
      'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that can be used to group and search for AS2 profiles.',
    ),
  ),
})

export type CreateProfileRequest = typeof CreateProfileRequestSchema.infer

export const CreateServerResponseSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('The service-assigned identifier of the server that is created.'),
  ),
})

export type CreateServerResponse = typeof CreateServerResponseSchema.infer

export const CertificateSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'),
)

export type Certificate = typeof CertificateSchema.infer

export const DomainSchema = type("'S3' | 'EFS'")

export type Domain = typeof DomainSchema.infer

export const AddressAllocationIdSchema = type('string')

export type AddressAllocationId = typeof AddressAllocationIdSchema.infer

export const AddressAllocationIdsSchema = type(AddressAllocationIdSchema).array()

export type AddressAllocationIds = typeof AddressAllocationIdsSchema.infer

export const SubnetIdSchema = type('string')

export type SubnetId = typeof SubnetIdSchema.infer

export const SubnetIdsSchema = type(SubnetIdSchema).array()

export type SubnetIds = typeof SubnetIdsSchema.infer

export const VpcEndpointIdSchema = type('string')
  .and(/^vpce-[0-9a-f]{17}$/)
  .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))

export type VpcEndpointId = typeof VpcEndpointIdSchema.infer

export const VpcIdSchema = type('string')

export type VpcId = typeof VpcIdSchema.infer

export const SecurityGroupIdSchema = type('string')
  .and(/^sg-[0-9a-f]{8,17}$/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))

export type SecurityGroupId = typeof SecurityGroupIdSchema.infer

export const SecurityGroupIdsSchema = type(SecurityGroupIdSchema).array()

export type SecurityGroupIds = typeof SecurityGroupIdsSchema.infer

export const EndpointDetailsSchema = type({
  'AddressAllocationIds?': type(AddressAllocationIdsSchema).and(
    type('unknown').describe(
      "<p>A list of address allocation IDs that are required to attach an Elastic IP address to your server's endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code> and it is only valid in the <code>UpdateServer</code> API.</p> </note>",
    ),
  ),
  'SubnetIds?': type(SubnetIdsSchema).and(
    type('unknown').describe(
      '<p>A list of subnet IDs that are required to host your server endpoint in your VPC.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> </note>',
    ),
  ),
  'VpcEndpointId?': type(VpcEndpointIdSchema).and(
    type('unknown').describe(
      '<p>The identifier of the VPC endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC_ENDPOINT</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> </note>',
    ),
  ),
  'VpcId?': type(VpcIdSchema).and(
    type('unknown').describe(
      "<p>The VPC identifier of the VPC in which a server's endpoint will be hosted.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> </note>",
    ),
  ),
  'SecurityGroupIds?': type(SecurityGroupIdsSchema).and(
    type('unknown').describe(
      '<p>A list of security groups IDs that are available to attach to your server\'s endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> <p>You can edit the <code>SecurityGroupIds</code> property in the <a href="https://docs.aws.amazon.com/transfer/latest/userguide/API_UpdateServer.html">UpdateServer</a> API only if you are changing the <code>EndpointType</code> from <code>PUBLIC</code> or <code>VPC_ENDPOINT</code> to <code>VPC</code>. To change security groups associated with your server\'s VPC endpoint after creation, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyVpcEndpoint.html">ModifyVpcEndpoint</a> API.</p> </note>',
    ),
  ),
}).describe(
  "<p>The virtual private cloud (VPC) endpoint settings that are configured for your file transfer protocol-enabled server. With a VPC endpoint, you can restrict access to your server and resources only within your VPC. To control incoming internet traffic, invoke the <code>UpdateServer</code> API and attach an Elastic IP address to your server's endpoint.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> </note>",
)

export type EndpointDetails = typeof EndpointDetailsSchema.infer

export const EndpointTypeSchema = type("'PUBLIC' | 'VPC' | 'VPC_ENDPOINT'")

export type EndpointType = typeof EndpointTypeSchema.infer

export const HostKeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
)

export type HostKey = typeof HostKeySchema.infer

export const DirectoryIdSchema = type('string')
  .and(/^d-[0-9a-f]{10}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type DirectoryId = typeof DirectoryIdSchema.infer

export const FunctionSchema = type('string')
  .and(/^arn:[a-z-]+:lambda:.*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters'))

export type Function = typeof FunctionSchema.infer

export const IdentityProviderDetailsSchema = type({
  'Url?': type(UrlSchema).and(
    type('unknown').describe(
      'Provides the location of the service endpoint used to authenticate users.',
    ),
  ),
  'InvocationRole?': type(RoleSchema).and(
    type('unknown').describe(
      'Provides the type of <code>InvocationRole</code> used to authenticate the user account.',
    ),
  ),
  'DirectoryId?': type(DirectoryIdSchema).and(
    type('unknown').describe(
      'The identifier of the Directory Service directory that you want to stop sharing.',
    ),
  ),
  'Function?': type(FunctionSchema).and(
    type('unknown').describe('The ARN for a lambda function to use for the Identity provider.'),
  ),
}).describe(
  "Returns information related to the type of user authentication that is in use for a file transfer protocol-enabled server's users. A server can have only one method of authentication.",
)

export type IdentityProviderDetails = typeof IdentityProviderDetailsSchema.infer

export const IdentityProviderTypeSchema = type(
  "'SERVICE_MANAGED' | 'API_GATEWAY' | 'AWS_DIRECTORY_SERVICE' | 'AWS_LAMBDA'",
).describe(
  "Returns information related to the type of user authentication that is in use for a file transfer protocol-enabled server's users. For <code>AWS_DIRECTORY_SERVICE</code> or <code>SERVICE_MANAGED</code> authentication, the Secure Shell (SSH) public keys are stored with a user on the server instance. For <code>API_GATEWAY</code> authentication, your custom authentication method is implemented by using an API call. The server can have only one method of authentication.",
)

export type IdentityProviderType = typeof IdentityProviderTypeSchema.infer

export const PostAuthenticationLoginBannerSchema = type('string')
  .and(/[\x09-\x0D\x20-\x7E]*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PostAuthenticationLoginBanner = typeof PostAuthenticationLoginBannerSchema.infer

export const PreAuthenticationLoginBannerSchema = type('string')
  .and(/[\x09-\x0D\x20-\x7E]*/)
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type PreAuthenticationLoginBanner = typeof PreAuthenticationLoginBannerSchema.infer

export const ProtocolSchema = type("'SFTP' | 'FTP' | 'FTPS' | 'AS2'")

export type Protocol = typeof ProtocolSchema.infer

export const ProtocolsSchema = type(type(ProtocolSchema).array()).and(type('1 <= unknown[] <= 4'))

export type Protocols = typeof ProtocolsSchema.infer

export const PassiveIpSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
)

export type PassiveIp = typeof PassiveIpSchema.infer

export const TlsSessionResumptionModeSchema = type("'DISABLED' | 'ENABLED' | 'ENFORCED'")

export type TlsSessionResumptionMode = typeof TlsSessionResumptionModeSchema.infer

export const SetStatOptionSchema = type("'DEFAULT' | 'ENABLE_NO_OP'")

export type SetStatOption = typeof SetStatOptionSchema.infer

export const As2TransportSchema = type("'HTTP'")

export type As2Transport = typeof As2TransportSchema.infer

export const As2TransportsSchema = type(type(As2TransportSchema).array()).and(
  type('unknown[] == 1'),
)

export type As2Transports = typeof As2TransportsSchema.infer

export const ProtocolDetailsSchema = type({
  'PassiveIp?': type(PassiveIpSchema).and(
    type('unknown').describe(
      '<p> Indicates passive mode, for FTP and FTPS protocols. Enter a single IPv4 address, such as the public IP address of a firewall, router, or load balancer. For example: </p> <p> <code>aws transfer update-server --protocol-details PassiveIp=0.0.0.0</code> </p> <p>Replace <code>0.0.0.0</code> in the example above with the actual IP address you want to use.</p> <note> <p> If you change the <code>PassiveIp</code> value, you must stop and then restart your Transfer Family server for the change to take effect. For details on using passive mode (PASV) in a NAT environment, see <a href="http://aws.amazon.com/blogs/storage/configuring-your-ftps-server-behind-a-firewall-or-nat-with-aws-transfer-family/">Configuring your FTPS server behind a firewall or NAT with Transfer Family</a>. </p> </note> <p> <i>Special values</i> </p> <p>The <code>AUTO</code> and <code>0.0.0.0</code> are special values for the <code>PassiveIp</code> parameter. The value <code>PassiveIp=AUTO</code> is assigned by default to FTP and FTPS type servers. In this case, the server automatically responds with one of the endpoint IPs within the PASV response. <code>PassiveIp=0.0.0.0</code> has a more unique application for its usage. For example, if you have a High Availability (HA) Network Load Balancer (NLB) environment, where you have 3 subnets, you can only specify a single IP address using the <code>PassiveIp</code> parameter. This reduces the effectiveness of having High Availability. In this case, you can specify <code>PassiveIp=0.0.0.0</code>. This tells the client to use the same IP address as the Control connection and utilize all AZs for their connections. Note, however, that not all FTP clients support the <code>PassiveIp=0.0.0.0</code> response. FileZilla and WinSCP do support it. If you are using other clients, check to see if your client supports the <code>PassiveIp=0.0.0.0</code> response.</p>',
    ),
  ),
  'TlsSessionResumptionMode?': type(TlsSessionResumptionModeSchema).and(
    type('unknown').describe(
      "<p>A property used with Transfer Family servers that use the FTPS protocol. TLS Session Resumption provides a mechanism to resume or share a negotiated secret key between the control and data connection for an FTPS session. <code>TlsSessionResumptionMode</code> determines whether or not the server resumes recent, negotiated sessions through a unique session ID. This property is available during <code>CreateServer</code> and <code>UpdateServer</code> calls. If a <code>TlsSessionResumptionMode</code> value is not specified during <code>CreateServer</code>, it is set to <code>ENFORCED</code> by default.</p> <ul> <li> <p> <code>DISABLED</code>: the server does not process TLS session resumption client requests and creates a new TLS session for each request. </p> </li> <li> <p> <code>ENABLED</code>: the server processes and accepts clients that are performing TLS session resumption. The server doesn't reject client data connections that do not perform the TLS session resumption client processing.</p> </li> <li> <p> <code>ENFORCED</code>: the server processes and accepts clients that are performing TLS session resumption. The server rejects client data connections that do not perform the TLS session resumption client processing. Before you set the value to <code>ENFORCED</code>, test your clients.</p> <note> <p>Not all FTPS clients perform TLS session resumption. So, if you choose to enforce TLS session resumption, you prevent any connections from FTPS clients that don't perform the protocol negotiation. To determine whether or not you can use the <code>ENFORCED</code> value, you need to test your clients.</p> </note> </li> </ul>",
    ),
  ),
  'SetStatOption?': type(SetStatOptionSchema).and(
    type('unknown').describe(
      '<p>Use the <code>SetStatOption</code> to ignore the error that is generated when the client attempts to use <code>SETSTAT</code> on a file you are uploading to an S3 bucket.</p> <p>Some SFTP file transfer clients can attempt to change the attributes of remote files, including timestamp and permissions, using commands, such as <code>SETSTAT</code> when uploading the file. However, these commands are not compatible with object storage systems, such as Amazon S3. Due to this incompatibility, file uploads from these clients can result in errors even when the file is otherwise successfully uploaded.</p> <p>Set the value to <code>ENABLE_NO_OP</code> to have the Transfer Family server ignore the <code>SETSTAT</code> command, and upload files without needing to make any changes to your SFTP client. While the <code>SetStatOption</code> <code>ENABLE_NO_OP</code> setting ignores the error, it does generate a log entry in Amazon CloudWatch Logs, so you can determine when the client is making a <code>SETSTAT</code> call.</p> <note> <p>If you want to preserve the original timestamp for your file, and modify other file attributes using <code>SETSTAT</code>, you can use Amazon EFS as backend storage with Transfer Family.</p> </note>',
    ),
  ),
  'As2Transports?': type(As2TransportsSchema).and(
    type('unknown').describe(
      'Indicates the transport method for the AS2 messages. Currently, only HTTP is supported.',
    ),
  ),
}).describe(' The protocol settings that are configured for your server. ')

export type ProtocolDetails = typeof ProtocolDetailsSchema.infer

export const SecurityPolicyNameSchema = type('string')
  .and(/TransferSecurityPolicy-.+/)
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type SecurityPolicyName = typeof SecurityPolicyNameSchema.infer

export const WorkflowIdSchema = type('string')
  .and(/^w-([a-z0-9]{17})$/)
  .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))

export type WorkflowId = typeof WorkflowIdSchema.infer

export const WorkflowDetailSchema = type({
  WorkflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow.'),
  ),
  ExecutionRole: type(RoleSchema).and(
    type('unknown').describe(
      'Includes the necessary permissions for S3, EFS, and Lambda operations that Transfer can assume, so that all workflow steps can operate on the required resources',
    ),
  ),
}).describe(
  "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
)

export type WorkflowDetail = typeof WorkflowDetailSchema.infer

export const OnUploadWorkflowDetailsSchema = type(type(WorkflowDetailSchema).array()).and(
  type('unknown[] <= 1'),
)

export type OnUploadWorkflowDetails = typeof OnUploadWorkflowDetailsSchema.infer

export const OnPartialUploadWorkflowDetailsSchema = type(type(WorkflowDetailSchema).array()).and(
  type('unknown[] <= 1'),
)

export type OnPartialUploadWorkflowDetails = typeof OnPartialUploadWorkflowDetailsSchema.infer

export const WorkflowDetailsSchema = type({
  'OnUpload?': type(OnUploadWorkflowDetailsSchema).and(
    type('unknown').describe(
      '<p>A trigger that starts a workflow: the workflow begins to execute after a file is uploaded.</p> <p>To remove an associated workflow from a server, you can provide an empty <code>OnUpload</code> object, as in the following example.</p> <p> <code>aws transfer update-server --server-id s-01234567890abcdef --workflow-details \'{"OnUpload":[]}\'</code> </p>',
    ),
  ),
  'OnPartialUpload?': type(OnPartialUploadWorkflowDetailsSchema).and(
    type('unknown').describe(
      '<p>A trigger that starts a workflow if a file is only partially uploaded. You can attach a workflow to a server that executes whenever there is a partial upload.</p> <p>A <i>partial upload</i> occurs when a file is open when the session disconnects.</p>',
    ),
  ),
}).describe(
  'Container for the <code>WorkflowDetail</code> data type. It is used by actions that trigger a workflow to begin execution.',
)

export type WorkflowDetails = typeof WorkflowDetailsSchema.infer

export const CreateServerRequestSchema = type({
  'Certificate?': type(CertificateSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Certificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.</p> <p>To request a new public certificate, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate</a> in the <i>Certificate Manager User Guide</i>.</p> <p>To import an existing certificate into ACM, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates into ACM</a> in the <i>Certificate Manager User Guide</i>.</p> <p>To request a private certificate to use FTPS through private IP addresses, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-private.html">Request a private certificate</a> in the <i>Certificate Manager User Guide</i>.</p> <p>Certificates with the following cryptographic algorithms and key sizes are supported:</p> <ul> <li> <p>2048-bit RSA (RSA_2048)</p> </li> <li> <p>4096-bit RSA (RSA_4096)</p> </li> <li> <p>Elliptic Prime Curve 256 bit (EC_prime256v1)</p> </li> <li> <p>Elliptic Prime Curve 384 bit (EC_secp384r1)</p> </li> <li> <p>Elliptic Prime Curve 521 bit (EC_secp521r1)</p> </li> </ul> <note> <p>The certificate must be a valid SSL/TLS X.509 version 3 certificate with FQDN or IP address specified and information about the issuer.</p> </note>',
    ),
  ),
  'Domain?': type(DomainSchema).and(
    type('unknown').describe(
      '<p>The domain of the storage system that is used for file transfers. There are two domains available: Amazon Simple Storage Service (Amazon S3) and Amazon Elastic File System (Amazon EFS). The default value is S3.</p> <note> <p>After the server is created, the domain cannot be changed.</p> </note>',
    ),
  ),
  'EndpointDetails?': type(EndpointDetailsSchema).and(
    type('unknown').describe(
      "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
    ),
  ),
  'EndpointType?': type(EndpointTypeSchema).and(
    type('unknown').describe(
      "<p>The type of endpoint that you want your server to use. You can choose to make your server's endpoint publicly accessible (PUBLIC) or host it inside your VPC. With an endpoint that is hosted in a VPC, you can restrict access to your server and resources only within your VPC or choose to make it internet facing by attaching Elastic IP addresses directly to it.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Services account if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Services account on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> <p>It is recommended that you use <code>VPC</code> as the <code>EndpointType</code>. With this endpoint type, you have the option to directly associate up to three Elastic IPv4 addresses (BYO IP included) with your server's endpoint and use VPC security groups to restrict traffic by the client's public IP address. This is not possible with <code>EndpointType</code> set to <code>VPC_ENDPOINT</code>.</p> </note>",
    ),
  ),
  'HostKey?': type(HostKeySchema).and(
    type('unknown').describe(
      '<p>The RSA, ECDSA, or ED25519 private key to use for your SFTP-enabled server. You can add multiple host keys, in case you want to rotate keys, or have a set of active keys that use different algorithms.</p> <p>Use the following command to generate an RSA 2048 bit key with no passphrase:</p> <p> <code>ssh-keygen -t rsa -b 2048 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Use a minimum value of 2048 for the <code>-b</code> option. You can create a stronger key by using 3072 or 4096.</p> <p>Use the following command to generate an ECDSA 256 bit key with no passphrase:</p> <p> <code>ssh-keygen -t ecdsa -b 256 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Valid values for the <code>-b</code> option for ECDSA are 256, 384, and 521.</p> <p>Use the following command to generate an ED25519 key with no passphrase:</p> <p> <code>ssh-keygen -t ed25519 -N "" -f my-new-server-key</code>.</p> <p>For all of these commands, you can replace <i>my-new-server-key</i> with a string of your choice.</p> <important> <p>If you aren\'t planning to migrate existing users from an existing SFTP-enabled server to a new server, don\'t update the host key. Accidentally changing a server\'s host key can be disruptive.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/edit-server-config.html#configuring-servers-change-host-key">Manage host keys for your SFTP-enabled server</a> in the <i>Transfer Family User Guide</i>.</p>',
    ),
  ),
  'IdentityProviderDetails?': type(IdentityProviderDetailsSchema).and(
    type('unknown').describe(
      'Required when <code>IdentityProviderType</code> is set to <code>AWS_DIRECTORY_SERVICE</code> or <code>API_GATEWAY</code>. Accepts an array containing all of the information required to use a directory in <code>AWS_DIRECTORY_SERVICE</code> or invoke a customer-supplied authentication API, including the API Gateway URL. Not required when <code>IdentityProviderType</code> is set to <code>SERVICE_MANAGED</code>.',
    ),
  ),
  'IdentityProviderType?': type(IdentityProviderTypeSchema).and(
    type('unknown').describe(
      '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
    ),
  ),
  'LoggingRole?': type(RoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
    ),
  ),
  'PostAuthenticationLoginBanner?': type(PostAuthenticationLoginBannerSchema).and(
    type('unknown').describe(
      '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
    ),
  ),
  'PreAuthenticationLoginBanner?': type(PreAuthenticationLoginBannerSchema).and(
    type('unknown').describe(
      '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
    ),
  ),
  'Protocols?': type(ProtocolsSchema).and(
    type('unknown').describe(
      "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
    ),
  ),
  'ProtocolDetails?': type(ProtocolDetailsSchema).and(
    type('unknown').describe(
      '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
    ),
  ),
  'SecurityPolicyName?': type(SecurityPolicyNameSchema).and(
    type('unknown').describe(
      'Specifies the name of the security policy that is attached to the server.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Key-value pairs that can be used to group and search for servers.'),
  ),
  'WorkflowDetails?': type(WorkflowDetailsSchema).and(
    type('unknown').describe(
      "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
    ),
  ),
})

export type CreateServerRequest = typeof CreateServerRequestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const UserNameSchema = type('string')
  .and(/^[\w][\w@.-]{2,99}$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type UserName = typeof UserNameSchema.infer

export const CreateUserResponseSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('The identifier of the server that the user is attached to.'),
  ),
  UserName: type(UserNameSchema).and(
    type('unknown').describe(
      'A unique string that identifies a user account associated with a server.',
    ),
  ),
})

export type CreateUserResponse = typeof CreateUserResponseSchema.infer

export const SshPublicKeyBodySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type SshPublicKeyBody = typeof SshPublicKeyBodySchema.infer

export const CreateUserRequestSchema = type({
  'HomeDirectory?': type(HomeDirectorySchema).and(
    type('unknown').describe(
      '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
    ),
  ),
  'HomeDirectoryType?': type(HomeDirectoryTypeSchema).and(
    type('unknown').describe(
      "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
    ),
  ),
  'HomeDirectoryMappings?': type(HomeDirectoryMappingsSchema).and(
    type('unknown').describe(
      '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock your user down to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the HomeDirectory parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
    ),
  ),
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web Services Security Token Service API Reference</i>.</p> </note>',
    ),
  ),
  'PosixProfile?': type(PosixProfileSchema).and(
    type('unknown').describe(
      "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon EFS file systems. The POSIX permissions that are set on files and directories in Amazon EFS determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
    ),
  ),
  Role: type(RoleSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
    ),
  ),
  'SshPublicKeyBody?': type(SshPublicKeyBodySchema).and(
    type('unknown').describe(
      '<p>The public portion of the Secure Shell (SSH) key used to authenticate the user to the server.</p> <p>The three standard SSH public key format elements are <code>&lt;key type&gt;</code>, <code>&lt;body base64&gt;</code>, and an optional <code>&lt;comment&gt;</code>, with spaces between each element.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p> <ul> <li> <p>For RSA keys, the key type is <code>ssh-rsa</code>.</p> </li> <li> <p>For ED25519 keys, the key type is <code>ssh-ed25519</code>.</p> </li> <li> <p>For ECDSA keys, the key type is either <code>ecdsa-sha2-nistp256</code>, <code>ecdsa-sha2-nistp384</code>, or <code>ecdsa-sha2-nistp521</code>, depending on the size of the key you generated.</p> </li> </ul>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that can be used to group and search for users. Tags are metadata attached to users for any purpose.',
    ),
  ),
  UserName: type(UserNameSchema).and(
    type('unknown').describe(
      "A unique string that identifies a user and is associated with a <code>ServerId</code>. This user name must be a minimum of 3 and a maximum of 100 characters long. The following are valid characters: a-z, A-Z, 0-9, underscore '_', hyphen '-', period '.', and at sign '@'. The user name can't start with a hyphen, period, or at sign.",
    ),
  ),
})

export type CreateUserRequest = typeof CreateUserRequestSchema.infer

export const CreateWorkflowResponseSchema = type({
  WorkflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow.'),
  ),
})

export type CreateWorkflowResponse = typeof CreateWorkflowResponseSchema.infer

export const WorkflowDescriptionSchema = type('string')
  .and(/^[\w- ]*$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type WorkflowDescription = typeof WorkflowDescriptionSchema.infer

export const WorkflowStepTypeSchema = type("'COPY' | 'CUSTOM' | 'TAG' | 'DELETE' | 'DECRYPT'")

export type WorkflowStepType = typeof WorkflowStepTypeSchema.infer

export const WorkflowStepNameSchema = type('string')
  .and(/^[\w-]*$/)
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type WorkflowStepName = typeof WorkflowStepNameSchema.infer

export const S3BucketSchema = type('string')
  .and(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type S3Bucket = typeof S3BucketSchema.infer

export const S3KeySchema = type('string')
  .and(/[\P{M}\p{M}]*/u)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3Key = typeof S3KeySchema.infer

export const S3InputFileLocationSchema = type({
  'Bucket?': type(S3BucketSchema).and(
    type('unknown').describe('Specifies the S3 bucket for the customer input file.'),
  ),
  'Key?': type(S3KeySchema).and(
    type('unknown').describe(
      'The name assigned to the file when it was created in Amazon S3. You use the object key to retrieve the object.',
    ),
  ),
}).describe(
  '<p>Specifies the customer input Amazon S3 file location. If it is used inside <code>copyStepDetails.DestinationFileLocation</code>, it should be the S3 copy destination.</p> <p> You need to provide the bucket and key. The key can represent either a path or a file. This is determined by whether or not you end the key value with the forward slash (/) character. If the final character is "/", then your file is copied to the folder, and its name does not change. If, rather, the final character is alphanumeric, your uploaded file is renamed to the path value. In this case, if a file with that name already exists, it is overwritten. </p> <p>For example, if your path is <code>shared-files/bob/</code>, your uploaded files are copied to the <code>shared-files/bob/</code>, folder. If your path is <code>shared-files/today</code>, each uploaded file is copied to the <code>shared-files</code> folder and named <code>today</code>: each upload overwrites the previous version of the <i>bob</i> file.</p>',
)

export type S3InputFileLocation = typeof S3InputFileLocationSchema.infer

export const EfsFileSystemIdSchema = type('string')
  .and(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\/fsap|file-system\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$/,
  )
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type EfsFileSystemId = typeof EfsFileSystemIdSchema.infer

export const EfsPathSchema = type('string')
  .and(/^[^\x00]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))

export type EfsPath = typeof EfsPathSchema.infer

export const EfsFileLocationSchema = type({
  'FileSystemId?': type(EfsFileSystemIdSchema).and(
    type('unknown').describe('The identifier of the file system, assigned by Amazon EFS.'),
  ),
  'Path?': type(EfsPathSchema).and(
    type('unknown').describe('The pathname for the folder being used by a workflow.'),
  ),
}).describe(
  "<p>Specifies the details for the file location for the file that's being used in the workflow. Only applicable if you are using Amazon Elastic File Systems (Amazon EFS) for storage.</p> <p> </p>",
)

export type EfsFileLocation = typeof EfsFileLocationSchema.infer

export const InputFileLocationSchema = type({
  'S3FileLocation?': type(S3InputFileLocationSchema).and(
    type('unknown').describe(
      "Specifies the details for the Amazon S3 file that's being copied or decrypted.",
    ),
  ),
  'EfsFileLocation?': type(EfsFileLocationSchema).and(
    type('unknown').describe(
      "Specifies the details for the Amazon Elastic File System (Amazon EFS) file that's being decrypted.",
    ),
  ),
}).describe("Specifies the location for the file that's being processed.")

export type InputFileLocation = typeof InputFileLocationSchema.infer

export const OverwriteExistingSchema = type("'TRUE' | 'FALSE'")

export type OverwriteExisting = typeof OverwriteExistingSchema.infer

export const SourceFileLocationSchema = type('string')
  .and(/^\$\{(\w+.)+\w+\}$/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type SourceFileLocation = typeof SourceFileLocationSchema.infer

export const CopyStepDetailsSchema = type({
  'Name?': type(WorkflowStepNameSchema).and(
    type('unknown').describe('The name of the step, used as an identifier.'),
  ),
  'DestinationFileLocation?': type(InputFileLocationSchema).and(
    type('unknown').describe(
      '<p>Specifies the location for the file being copied. Use <code>${Transfer:username}</code> or <code>${Transfer:UploadDate}</code> in this field to parametrize the destination prefix by username or uploaded date.</p> <ul> <li> <p>Set the value of <code>DestinationFileLocation</code> to <code>${Transfer:username}</code> to copy uploaded files to an Amazon S3 bucket that is prefixed with the name of the Transfer Family user that uploaded the file.</p> </li> <li> <p>Set the value of <code>DestinationFileLocation</code> to <code>${Transfer:UploadDate}</code> to copy uploaded files to an Amazon S3 bucket that is prefixed with the date of the upload.</p> <note> <p>The system resolves <code>UploadDate</code> to a date format of <i>YYYY-MM-DD</i>, based on the date the file is uploaded.</p> </note> </li> </ul>',
    ),
  ),
  'OverwriteExisting?': type(OverwriteExistingSchema).and(
    type('unknown').describe(
      'A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.',
    ),
  ),
  'SourceFileLocation?': type(SourceFileLocationSchema).and(
    type('unknown').describe(
      '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
    ),
  ),
}).describe('Each step type has its own <code>StepDetails</code> structure.')

export type CopyStepDetails = typeof CopyStepDetailsSchema.infer

export const CustomStepTargetSchema = type('string')
  .and(/arn:[a-z-]+:lambda:.*$/)
  .narrow((data, ctx) => [...data].length <= 170 || ctx.mustBe('at most 170 characters'))

export type CustomStepTarget = typeof CustomStepTargetSchema.infer

export const CustomStepTimeoutSecondsSchema = type('number.integer >= 1 & number.integer <= 1800')

export type CustomStepTimeoutSeconds = typeof CustomStepTimeoutSecondsSchema.infer

export const CustomStepDetailsSchema = type({
  'Name?': type(WorkflowStepNameSchema).and(
    type('unknown').describe('The name of the step, used as an identifier.'),
  ),
  'Target?': type(CustomStepTargetSchema).and(
    type('unknown').describe('The ARN for the lambda function that is being called.'),
  ),
  'TimeoutSeconds?': type(CustomStepTimeoutSecondsSchema).and(
    type('unknown').describe('Timeout, in seconds, for the step.'),
  ),
  'SourceFileLocation?': type(SourceFileLocationSchema).and(
    type('unknown').describe(
      '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
    ),
  ),
}).describe('Each step type has its own <code>StepDetails</code> structure.')

export type CustomStepDetails = typeof CustomStepDetailsSchema.infer

export const DeleteStepDetailsSchema = type({
  'Name?': type(WorkflowStepNameSchema).and(
    type('unknown').describe('The name of the step, used as an identifier.'),
  ),
  'SourceFileLocation?': type(SourceFileLocationSchema).and(
    type('unknown').describe(
      '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
    ),
  ),
}).describe('The name of the step, used to identify the delete step.')

export type DeleteStepDetails = typeof DeleteStepDetailsSchema.infer

export const S3TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type S3TagKey = typeof S3TagKeySchema.infer

export const S3TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type S3TagValue = typeof S3TagValueSchema.infer

export const S3TagSchema = type({
  Key: type(S3TagKeySchema).and(
    type('unknown').describe('The name assigned to the tag that you create.'),
  ),
  Value: type(S3TagValueSchema).and(
    type('unknown').describe('The value that corresponds to the key.'),
  ),
}).describe(
  'Specifies the key-value pair that are assigned to a file during the execution of a Tagging step.',
)

export type S3Tag = typeof S3TagSchema.infer

export const S3TagsSchema = type(type(S3TagSchema).array()).and(type('1 <= unknown[] <= 10'))

export type S3Tags = typeof S3TagsSchema.infer

export const TagStepDetailsSchema = type({
  'Name?': type(WorkflowStepNameSchema).and(
    type('unknown').describe('The name of the step, used as an identifier.'),
  ),
  'Tags?': type(S3TagsSchema).and(
    type('unknown').describe('Array that contains from 1 to 10 key/value pairs.'),
  ),
  'SourceFileLocation?': type(SourceFileLocationSchema).and(
    type('unknown').describe(
      '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>Each step type has its own <code>StepDetails</code> structure.</p> <p>The key/value pairs used to tag a file during the execution of a workflow step.</p>',
)

export type TagStepDetails = typeof TagStepDetailsSchema.infer

export const EncryptionTypeSchema = type("'PGP'")

export type EncryptionType = typeof EncryptionTypeSchema.infer

export const DecryptStepDetailsSchema = type({
  'Name?': type(WorkflowStepNameSchema).and(
    type('unknown').describe('The name of the step, used as an identifier.'),
  ),
  Type: type(EncryptionTypeSchema).and(
    type('unknown').describe(
      'The type of encryption used. Currently, this value must be <code>PGP</code>.',
    ),
  ),
  'SourceFileLocation?': type(SourceFileLocationSchema).and(
    type('unknown').describe(
      '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
    ),
  ),
  'OverwriteExisting?': type(OverwriteExistingSchema).and(
    type('unknown').describe(
      'A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.',
    ),
  ),
  DestinationFileLocation: InputFileLocationSchema,
}).describe('Each step type has its own <code>StepDetails</code> structure.')

export type DecryptStepDetails = typeof DecryptStepDetailsSchema.infer

export const WorkflowStepSchema = type({
  'Type?': type(WorkflowStepTypeSchema).and(
    type('unknown').describe(
      '<p> Currently, the following step types are supported. </p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul>',
    ),
  ),
  'CopyStepDetails?': type(CopyStepDetailsSchema).and(
    type('unknown').describe(
      '<p>Details for a step that performs a file copy.</p> <p> Consists of the following values: </p> <ul> <li> <p>A description</p> </li> <li> <p>An Amazon S3 location for the destination of the file copy.</p> </li> <li> <p>A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.</p> </li> </ul>',
    ),
  ),
  'CustomStepDetails?': type(CustomStepDetailsSchema).and(
    type('unknown').describe(
      "<p>Details for a step that invokes an Lambda function.</p> <p>Consists of the Lambda function's name, target, and timeout (in seconds). </p>",
    ),
  ),
  'DeleteStepDetails?': type(DeleteStepDetailsSchema).and(
    type('unknown').describe('Details for a step that deletes the file.'),
  ),
  'TagStepDetails?': type(TagStepDetailsSchema).and(
    type('unknown').describe(
      '<p>Details for a step that creates one or more tags.</p> <p>You specify one or more tags. Each tag contains a key-value pair.</p>',
    ),
  ),
  'DecryptStepDetails?': type(DecryptStepDetailsSchema).and(
    type('unknown').describe(
      "<p>Details for a step that decrypts an encrypted file.</p> <p>Consists of the following values:</p> <ul> <li> <p>A descriptive name</p> </li> <li> <p>An Amazon S3 or Amazon Elastic File System (Amazon EFS) location for the source file to decrypt.</p> </li> <li> <p>An S3 or Amazon EFS location for the destination of the file decryption.</p> </li> <li> <p>A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.</p> </li> <li> <p>The type of encryption that's used. Currently, only PGP encryption is supported.</p> </li> </ul>",
    ),
  ),
}).describe('The basic building block of a workflow.')

export type WorkflowStep = typeof WorkflowStepSchema.infer

export const WorkflowStepsSchema = type(type(WorkflowStepSchema).array()).and(
  type('unknown[] <= 8'),
)

export type WorkflowSteps = typeof WorkflowStepsSchema.infer

export const CreateWorkflowRequestSchema = type({
  'Description?': type(WorkflowDescriptionSchema).and(
    type('unknown').describe('A textual description for the workflow.'),
  ),
  Steps: type(WorkflowStepsSchema).and(
    type('unknown').describe(
      '<p>Specifies the details for the steps that are in the specified workflow.</p> <p> The <code>TYPE</code> specifies which of the following actions is being taken for this step. </p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul> <note> <p> Currently, copying and tagging are supported only on S3. </p> </note> <p> For file location, you specify either the Amazon S3 bucket and key, or the Amazon EFS file system ID and path. </p>',
    ),
  ),
  'OnExceptionSteps?': type(WorkflowStepsSchema).and(
    type('unknown').describe(
      '<p>Specifies the steps (actions) to take if errors are encountered during execution of the workflow.</p> <note> <p>For custom steps, the lambda function needs to send <code>FAILURE</code> to the call back API to kick off the exception steps. Additionally, if the lambda does not send <code>SUCCESS</code> before it times out, the exception steps are executed.</p> </note>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that can be used to group and search for workflows. Tags are metadata attached to workflows for any purpose.',
    ),
  ),
})

export type CreateWorkflowRequest = typeof CreateWorkflowRequestSchema.infer

export const DeleteAccessRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server that has this user assigned.',
    ),
  ),
  ExternalId: type(ExternalIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
    ),
  ),
})

export type DeleteAccessRequest = typeof DeleteAccessRequestSchema.infer

export const DeleteAgreementRequestSchema = type({
  AgreementId: type(AgreementIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'The server identifier associated with the agreement that you are deleting.',
    ),
  ),
})

export type DeleteAgreementRequest = typeof DeleteAgreementRequestSchema.infer

export const DeleteCertificateRequestSchema = type({
  CertificateId: type(CertificateIdSchema).and(
    type('unknown').describe('The identifier of the certificate object that you are deleting.'),
  ),
})

export type DeleteCertificateRequest = typeof DeleteCertificateRequestSchema.infer

export const DeleteConnectorRequestSchema = type({
  ConnectorId: type(ConnectorIdSchema).and(
    type('unknown').describe('The unique identifier for the connector.'),
  ),
})

export type DeleteConnectorRequest = typeof DeleteConnectorRequestSchema.infer

export const HostKeyIdSchema = type('string')
  .and(/^hostkey-[0-9a-f]{17}$/)
  .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))

export type HostKeyId = typeof HostKeyIdSchema.infer

export const DeleteHostKeyRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'The identifier of the server that contains the host key that you are deleting.',
    ),
  ),
  HostKeyId: type(HostKeyIdSchema).and(
    type('unknown').describe('The identifier of the host key that you are deleting.'),
  ),
})

export type DeleteHostKeyRequest = typeof DeleteHostKeyRequestSchema.infer

export const DeleteProfileRequestSchema = type({
  ProfileId: type(ProfileIdSchema).and(
    type('unknown').describe('The identifier of the profile that you are deleting.'),
  ),
})

export type DeleteProfileRequest = typeof DeleteProfileRequestSchema.infer

export const DeleteServerRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('A unique system-assigned identifier for a server instance.'),
  ),
})

export type DeleteServerRequest = typeof DeleteServerRequestSchema.infer

export const SshPublicKeyIdSchema = type('string')
  .and(/^key-[0-9a-f]{17}$/)
  .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))

export type SshPublicKeyId = typeof SshPublicKeyIdSchema.infer

export const DeleteSshPublicKeyRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a file transfer protocol-enabled server instance that has the user assigned to it.',
    ),
  ),
  SshPublicKeyId: type(SshPublicKeyIdSchema).and(
    type('unknown').describe("A unique identifier used to reference your user's specific SSH key."),
  ),
  UserName: type(UserNameSchema).and(
    type('unknown').describe(
      'A unique string that identifies a user whose public key is being deleted.',
    ),
  ),
})

export type DeleteSshPublicKeyRequest = typeof DeleteSshPublicKeyRequestSchema.infer

export const DeleteUserRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server instance that has the user assigned to it.',
    ),
  ),
  UserName: type(UserNameSchema).and(
    type('unknown').describe(
      'A unique string that identifies a user that is being deleted from a server.',
    ),
  ),
})

export type DeleteUserRequest = typeof DeleteUserRequestSchema.infer

export const DeleteWorkflowRequestSchema = type({
  WorkflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow.'),
  ),
})

export type DeleteWorkflowRequest = typeof DeleteWorkflowRequestSchema.infer

export const DescribedAccessSchema = type({
  'HomeDirectory?': type(HomeDirectorySchema).and(
    type('unknown').describe(
      '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
    ),
  ),
  'HomeDirectoryMappings?': type(HomeDirectoryMappingsSchema).and(
    type('unknown').describe(
      '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>In most cases, you can use this value instead of the session policy to lock down the associated access to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p>',
    ),
  ),
  'HomeDirectoryType?': type(HomeDirectoryTypeSchema).and(
    type('unknown').describe(
      "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
    ),
  ),
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      "A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user's access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.",
    ),
  ),
  'PosixProfile?': PosixProfileSchema,
  'Role?': type(RoleSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
    ),
  ),
  'ExternalId?': type(ExternalIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
    ),
  ),
}).describe('Describes the properties of the access that was specified.')

export type DescribedAccess = typeof DescribedAccessSchema.infer

export const DescribeAccessResponseSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server that has this access assigned.',
    ),
  ),
  Access: type(DescribedAccessSchema).and(
    type('unknown').describe(
      'The external identifier of the server that the access is attached to.',
    ),
  ),
})

export type DescribeAccessResponse = typeof DescribeAccessResponseSchema.infer

export const DescribeAccessRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server that has this access assigned.',
    ),
  ),
  ExternalId: type(ExternalIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
    ),
  ),
})

export type DescribeAccessRequest = typeof DescribeAccessRequestSchema.infer

export const ArnSchema = type('string')
  .and(/arn:.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type Arn = typeof ArnSchema.infer

export const DescribedAgreementSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The unique Amazon Resource Name (ARN) for the agreement.'),
  ),
  'AgreementId?': type(AgreementIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      "The name or short description that's used to identify the agreement.",
    ),
  ),
  'Status?': type(AgreementStatusTypeSchema).and(
    type('unknown').describe(
      'The current status of the agreement, either <code>ACTIVE</code> or <code>INACTIVE</code>.',
    ),
  ),
  'ServerId?': type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server instance. This identifier indicates the specific server that the agreement uses.',
    ),
  ),
  'LocalProfileId?': type(ProfileIdSchema).and(
    type('unknown').describe('A unique identifier for the AS2 local profile.'),
  ),
  'PartnerProfileId?': type(ProfileIdSchema).and(
    type('unknown').describe('A unique identifier for the partner profile used in the agreement.'),
  ),
  'BaseDirectory?': type(HomeDirectorySchema).and(
    type('unknown').describe(
      'The landing directory (folder) for files that are transferred by using the AS2 protocol.',
    ),
  ),
  'AccessRole?': type(RoleSchema).and(
    type('unknown').describe(
      'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that can be used to group and search for agreements.',
    ),
  ),
}).describe('Describes the properties of an agreement.')

export type DescribedAgreement = typeof DescribedAgreementSchema.infer

export const DescribeAgreementResponseSchema = type({
  Agreement: type(DescribedAgreementSchema).and(
    type('unknown').describe(
      'The details for the specified agreement, returned as a <code>DescribedAgreement</code> object.',
    ),
  ),
})

export type DescribeAgreementResponse = typeof DescribeAgreementResponseSchema.infer

export const DescribeAgreementRequestSchema = type({
  AgreementId: type(AgreementIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe("The server identifier that's associated with the agreement."),
  ),
})

export type DescribeAgreementRequest = typeof DescribeAgreementRequestSchema.infer

export const CertificateUsageTypeSchema = type("'SIGNING' | 'ENCRYPTION'")

export type CertificateUsageType = typeof CertificateUsageTypeSchema.infer

export const CertificateStatusTypeSchema = type("'ACTIVE' | 'PENDING_ROTATION' | 'INACTIVE'")

export type CertificateStatusType = typeof CertificateStatusTypeSchema.infer

export const CertificateBodyTypeSchema = type('string')
  .and(/^[\u0009\u000A\u000D\u0020-\u00FF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type CertificateBodyType = typeof CertificateBodyTypeSchema.infer

export const CertificateChainTypeSchema = type('string')
  .and(/^[\u0009\u000A\u000D\u0020-\u00FF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2097152 || ctx.mustBe('at most 2097152 characters'))

export type CertificateChainType = typeof CertificateChainTypeSchema.infer

export const CertDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type CertDate = typeof CertDateSchema.infer

export const CertSerialSchema = type('string')
  .and(/^[\p{XDigit}{2}:?]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))

export type CertSerial = typeof CertSerialSchema.infer

export const CertificateTypeSchema = type("'CERTIFICATE' | 'CERTIFICATE_WITH_PRIVATE_KEY'")

export type CertificateType = typeof CertificateTypeSchema.infer

export const DescribedCertificateSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The unique Amazon Resource Name (ARN) for the certificate.'),
  ),
  'CertificateId?': type(CertificateIdSchema).and(
    type('unknown').describe(
      'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
    ),
  ),
  'Usage?': type(CertificateUsageTypeSchema).and(
    type('unknown').describe(
      'Specifies whether this certificate is used for signing or encryption.',
    ),
  ),
  'Status?': type(CertificateStatusTypeSchema).and(
    type('unknown').describe(
      'The certificate can be either <code>ACTIVE</code>, <code>PENDING_ROTATION</code>, or <code>INACTIVE</code>. <code>PENDING_ROTATION</code> means that this certificate will replace the current certificate when it expires.',
    ),
  ),
  'Certificate?': type(CertificateBodyTypeSchema).and(
    type('unknown').describe('The file name for the certificate.'),
  ),
  'CertificateChain?': type(CertificateChainTypeSchema).and(
    type('unknown').describe(
      'The list of certificates that make up the chain for the certificate.',
    ),
  ),
  'ActiveDate?': type(CertDateSchema).and(
    type('unknown').describe(
      'An optional date that specifies when the certificate becomes active.',
    ),
  ),
  'InactiveDate?': type(CertDateSchema).and(
    type('unknown').describe(
      'An optional date that specifies when the certificate becomes inactive.',
    ),
  ),
  'Serial?': type(CertSerialSchema).and(
    type('unknown').describe('The serial number for the certificate.'),
  ),
  'NotBeforeDate?': type(CertDateSchema).and(
    type('unknown').describe('The earliest date that the certificate is valid.'),
  ),
  'NotAfterDate?': type(CertDateSchema).and(
    type('unknown').describe('The final date that the certificate is valid.'),
  ),
  'Type?': type(CertificateTypeSchema).and(
    type('unknown').describe(
      'If a private key has been specified for the certificate, its type is <code>CERTIFICATE_WITH_PRIVATE_KEY</code>. If there is no private key, the type is <code>CERTIFICATE</code>.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe("The name or description that's used to identity the certificate. "),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that can be used to group and search for certificates.',
    ),
  ),
}).describe('Describes the properties of a certificate.')

export type DescribedCertificate = typeof DescribedCertificateSchema.infer

export const DescribeCertificateResponseSchema = type({
  Certificate: type(DescribedCertificateSchema).and(
    type('unknown').describe('The details for the specified certificate, returned as an object.'),
  ),
})

export type DescribeCertificateResponse = typeof DescribeCertificateResponseSchema.infer

export const DescribeCertificateRequestSchema = type({
  CertificateId: type(CertificateIdSchema).and(
    type('unknown').describe(
      'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
    ),
  ),
})

export type DescribeCertificateRequest = typeof DescribeCertificateRequestSchema.infer

export const DescribedConnectorSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The unique Amazon Resource Name (ARN) for the connector.'),
  ),
  'ConnectorId?': type(ConnectorIdSchema).and(
    type('unknown').describe('The unique identifier for the connector.'),
  ),
  'Url?': type(UrlSchema).and(type('unknown').describe("The URL of the partner's AS2 endpoint.")),
  'As2Config?': type(As2ConnectorConfigSchema).and(
    type('unknown').describe('A structure that contains the parameters for a connector object.'),
  ),
  'AccessRole?': type(RoleSchema).and(
    type('unknown').describe(
      'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
    ),
  ),
  'LoggingRole?': type(RoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that can be used to group and search for connectors.',
    ),
  ),
}).describe(
  'Describes the parameters for the connector, as identified by the <code>ConnectorId</code>.',
)

export type DescribedConnector = typeof DescribedConnectorSchema.infer

export const DescribeConnectorResponseSchema = type({
  Connector: type(DescribedConnectorSchema).and(
    type('unknown').describe('The structure that contains the details of the connector.'),
  ),
})

export type DescribeConnectorResponse = typeof DescribeConnectorResponseSchema.infer

export const DescribeConnectorRequestSchema = type({
  ConnectorId: type(ConnectorIdSchema).and(
    type('unknown').describe('The unique identifier for the connector.'),
  ),
})

export type DescribeConnectorRequest = typeof DescribeConnectorRequestSchema.infer

export const ExecutionIdSchema = type('string')
  .and(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type ExecutionId = typeof ExecutionIdSchema.infer

export const S3VersionIdSchema = type('string')
  .and(/^.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type S3VersionId = typeof S3VersionIdSchema.infer

export const S3EtagSchema = type('string')
  .and(/^.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'))

export type S3Etag = typeof S3EtagSchema.infer

export const S3FileLocationSchema = type({
  'Bucket?': type(S3BucketSchema).and(
    type('unknown').describe('Specifies the S3 bucket that contains the file being used.'),
  ),
  'Key?': type(S3KeySchema).and(
    type('unknown').describe(
      'The name assigned to the file when it was created in Amazon S3. You use the object key to retrieve the object.',
    ),
  ),
  'VersionId?': type(S3VersionIdSchema).and(
    type('unknown').describe('Specifies the file version.'),
  ),
  'Etag?': type(S3EtagSchema).and(
    type('unknown').describe(
      'The entity tag is a hash of the object. The ETag reflects changes only to the contents of an object, not its metadata.',
    ),
  ),
}).describe(
  "Specifies the details for the file location for the file that's being used in the workflow. Only applicable if you are using S3 storage.",
)

export type S3FileLocation = typeof S3FileLocationSchema.infer

export const FileLocationSchema = type({
  'S3FileLocation?': type(S3FileLocationSchema).and(
    type('unknown').describe(
      'Specifies the S3 details for the file being used, such as bucket, ETag, and so forth.',
    ),
  ),
  'EfsFileLocation?': type(EfsFileLocationSchema).and(
    type('unknown').describe(
      'Specifies the Amazon EFS identifier and the path for the file being used.',
    ),
  ),
}).describe('Specifies the Amazon S3 or EFS file details to be used in the step.')

export type FileLocation = typeof FileLocationSchema.infer

export const SessionIdSchema = type('string')
  .and(/^[\w-]*$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type SessionId = typeof SessionIdSchema.infer

export const UserDetailsSchema = type({
  UserName: type(UserNameSchema).and(
    type('unknown').describe(
      'A unique string that identifies a user account associated with a server.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'The system-assigned unique identifier for a Transfer server instance. ',
    ),
  ),
  'SessionId?': type(SessionIdSchema).and(
    type('unknown').describe(
      'The system-assigned unique identifier for a session that corresponds to the workflow.',
    ),
  ),
}).describe('Specifies the user name, server ID, and session ID for a workflow.')

export type UserDetails = typeof UserDetailsSchema.infer

export const ServiceMetadataSchema = type({
  UserDetails: type(UserDetailsSchema).and(
    type('unknown').describe(
      'The Server ID (<code>ServerId</code>), Session ID (<code>SessionId</code>) and user (<code>UserName</code>) make up the <code>UserDetails</code>.',
    ),
  ),
}).describe('A container object for the session details that are associated with a workflow.')

export type ServiceMetadata = typeof ServiceMetadataSchema.infer

export const LogGroupNameSchema = type('string')
  .and(/[\.\-_\/#A-Za-z0-9]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type LogGroupName = typeof LogGroupNameSchema.infer

export const LoggingConfigurationSchema = type({
  'LoggingRole?': type(RoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
    ),
  ),
  'LogGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      'The name of the CloudWatch logging group for the Transfer Family server to which this workflow belongs.',
    ),
  ),
}).describe('Consists of the logging role and the log group name.')

export type LoggingConfiguration = typeof LoggingConfigurationSchema.infer

export const ExecutionStatusSchema = type(
  "'IN_PROGRESS' | 'COMPLETED' | 'EXCEPTION' | 'HANDLING_EXCEPTION'",
)

export type ExecutionStatus = typeof ExecutionStatusSchema.infer

export const StepResultOutputsJsonSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
)

export type StepResultOutputsJson = typeof StepResultOutputsJsonSchema.infer

export const ExecutionErrorTypeSchema = type(
  "'PERMISSION_DENIED' | 'CUSTOM_STEP_FAILED' | 'THROTTLED' | 'ALREADY_EXISTS' | 'NOT_FOUND' | 'BAD_REQUEST' | 'TIMEOUT' | 'INTERNAL_SERVER_ERROR'",
)

export type ExecutionErrorType = typeof ExecutionErrorTypeSchema.infer

export const ExecutionErrorMessageSchema = type('string')

export type ExecutionErrorMessage = typeof ExecutionErrorMessageSchema.infer

export const ExecutionErrorSchema = type({
  Type: type(ExecutionErrorTypeSchema).and(
    type('unknown').describe(
      '<p>Specifies the error type.</p> <ul> <li> <p> <code>ALREADY_EXISTS</code>: occurs for a copy step, if the overwrite option is not selected and a file with the same name already exists in the target location.</p> </li> <li> <p> <code>BAD_REQUEST</code>: a general bad request: for example, a step that attempts to tag an EFS file returns <code>BAD_REQUEST</code>, as only S3 files can be tagged.</p> </li> <li> <p> <code>CUSTOM_STEP_FAILED</code>: occurs when the custom step provided a callback that indicates failure.</p> </li> <li> <p> <code>INTERNAL_SERVER_ERROR</code>: a catch-all error that can occur for a variety of reasons.</p> </li> <li> <p> <code>NOT_FOUND</code>: occurs when a requested entity, for example a source file for a copy step, does not exist.</p> </li> <li> <p> <code>PERMISSION_DENIED</code>: occurs if your policy does not contain the correct permissions to complete one or more of the steps in the workflow.</p> </li> <li> <p> <code>TIMEOUT</code>: occurs when the execution times out.</p> <note> <p> You can set the <code>TimeoutSeconds</code> for a custom step, anywhere from 1 second to 1800 seconds (30 minutes). </p> </note> </li> <li> <p> <code>THROTTLED</code>: occurs if you exceed the new execution refill rate of one workflow per second.</p> </li> </ul>',
    ),
  ),
  Message: type(ExecutionErrorMessageSchema).and(
    type('unknown').describe(
      'Specifies the descriptive message that corresponds to the <code>ErrorType</code>.',
    ),
  ),
}).describe(
  'Specifies the error message and type, for an error that occurs during the execution of the workflow.',
)

export type ExecutionError = typeof ExecutionErrorSchema.infer

export const ExecutionStepResultSchema = type({
  'StepType?': type(WorkflowStepTypeSchema).and(
    type('unknown').describe(
      '<p>One of the available step types.</p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul>',
    ),
  ),
  'Outputs?': type(StepResultOutputsJsonSchema).and(
    type('unknown').describe(
      'The values for the key/value pair applied as a tag to the file. Only applicable if the step type is <code>TAG</code>.',
    ),
  ),
  'Error?': type(ExecutionErrorSchema).and(
    type('unknown').describe(
      'Specifies the details for an error, if it occurred during execution of the specified workflow step.',
    ),
  ),
}).describe(
  'Specifies the following details for the step: error (if any), outputs (if any), and the step type.',
)

export type ExecutionStepResult = typeof ExecutionStepResultSchema.infer

export const ExecutionStepResultsSchema = type(type(ExecutionStepResultSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type ExecutionStepResults = typeof ExecutionStepResultsSchema.infer

export const ExecutionResultsSchema = type({
  'Steps?': type(ExecutionStepResultsSchema).and(
    type('unknown').describe(
      'Specifies the details for the steps that are in the specified workflow.',
    ),
  ),
  'OnExceptionSteps?': type(ExecutionStepResultsSchema).and(
    type('unknown').describe(
      'Specifies the steps (actions) to take if errors are encountered during execution of the workflow.',
    ),
  ),
}).describe(
  'Specifies the steps in the workflow, as well as the steps to execute in case of any errors during workflow execution.',
)

export type ExecutionResults = typeof ExecutionResultsSchema.infer

export const DescribedExecutionSchema = type({
  'ExecutionId?': type(ExecutionIdSchema).and(
    type('unknown').describe('A unique identifier for the execution of a workflow.'),
  ),
  'InitialFileLocation?': type(FileLocationSchema).and(
    type('unknown').describe(
      'A structure that describes the Amazon S3 or EFS file location. This is the file location when the execution begins: if the file is being copied, this is the initial (as opposed to destination) file location.',
    ),
  ),
  'ServiceMetadata?': type(ServiceMetadataSchema).and(
    type('unknown').describe(
      'A container object for the session details that are associated with a workflow.',
    ),
  ),
  'ExecutionRole?': type(RoleSchema).and(
    type('unknown').describe('The IAM role associated with the execution.'),
  ),
  'LoggingConfiguration?': type(LoggingConfigurationSchema).and(
    type('unknown').describe('The IAM logging role associated with the execution.'),
  ),
  'PosixProfile?': PosixProfileSchema,
  'Status?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      'The status is one of the execution. Can be in progress, completed, exception encountered, or handling the exception. ',
    ),
  ),
  'Results?': type(ExecutionResultsSchema).and(
    type('unknown').describe(
      'A structure that describes the execution results. This includes a list of the steps along with the details of each step, error type and message (if any), and the <code>OnExceptionSteps</code> structure.',
    ),
  ),
}).describe('The details for an execution object.')

export type DescribedExecution = typeof DescribedExecutionSchema.infer

export const DescribeExecutionResponseSchema = type({
  WorkflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow.'),
  ),
  Execution: type(DescribedExecutionSchema).and(
    type('unknown').describe("The structure that contains the details of the workflow' execution."),
  ),
})

export type DescribeExecutionResponse = typeof DescribeExecutionResponseSchema.infer

export const DescribeExecutionRequestSchema = type({
  ExecutionId: type(ExecutionIdSchema).and(
    type('unknown').describe('A unique identifier for the execution of a workflow.'),
  ),
  WorkflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow.'),
  ),
})

export type DescribeExecutionRequest = typeof DescribeExecutionRequestSchema.infer

export const HostKeyFingerprintSchema = type('string')

export type HostKeyFingerprint = typeof HostKeyFingerprintSchema.infer

export const HostKeyDescriptionSchema = type('string')
  .and(/^[\p{Print}]*$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))

export type HostKeyDescription = typeof HostKeyDescriptionSchema.infer

export const HostKeyTypeSchema = type('string')

export type HostKeyType = typeof HostKeyTypeSchema.infer

export const DateImportedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateImported = typeof DateImportedSchema.infer

export const DescribedHostKeySchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The unique Amazon Resource Name (ARN) for the host key.'),
  ),
  'HostKeyId?': type(HostKeyIdSchema).and(
    type('unknown').describe('A unique identifier for the host key.'),
  ),
  'HostKeyFingerprint?': type(HostKeyFingerprintSchema).and(
    type('unknown').describe(
      'The public key fingerprint, which is a short sequence of bytes used to identify the longer public key.',
    ),
  ),
  'Description?': type(HostKeyDescriptionSchema).and(
    type('unknown').describe('The text description for this host key.'),
  ),
  'Type?': type(HostKeyTypeSchema).and(
    type('unknown').describe(
      '<p>The encryption algorithm that is used for the host key. The <code>Type</code> parameter is specified by using one of the following values:</p> <ul> <li> <p> <code>ssh-rsa</code> </p> </li> <li> <p> <code>ssh-ed25519</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp256</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp384</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp521</code> </p> </li> </ul>',
    ),
  ),
  'DateImported?': type(DateImportedSchema).and(
    type('unknown').describe('The date on which the host key was added to the server.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Key-value pairs that can be used to group and search for host keys.'),
  ),
}).describe('The details for a server host key.')

export type DescribedHostKey = typeof DescribedHostKeySchema.infer

export const DescribeHostKeyResponseSchema = type({
  HostKey: type(DescribedHostKeySchema).and(
    type('unknown').describe('Returns the details for the specified host key.'),
  ),
})

export type DescribeHostKeyResponse = typeof DescribeHostKeyResponseSchema.infer

export const DescribeHostKeyRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'The identifier of the server that contains the host key that you want described.',
    ),
  ),
  HostKeyId: type(HostKeyIdSchema).and(
    type('unknown').describe('The identifier of the host key that you want described.'),
  ),
})

export type DescribeHostKeyRequest = typeof DescribeHostKeyRequestSchema.infer

export const DescribedProfileSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The unique Amazon Resource Name (ARN) for the profile.'),
  ),
  'ProfileId?': type(ProfileIdSchema).and(
    type('unknown').describe('A unique identifier for the local or partner AS2 profile.'),
  ),
  'ProfileType?': type(ProfileTypeSchema).and(
    type('unknown').describe(
      'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
    ),
  ),
  'As2Id?': type(As2IdSchema).and(
    type('unknown').describe(
      'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
    ),
  ),
  'CertificateIds?': type(CertificateIdsSchema).and(
    type('unknown').describe(
      'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Key-value pairs that can be used to group and search for profiles.'),
  ),
}).describe('The details for a local or partner AS2 profile. ')

export type DescribedProfile = typeof DescribedProfileSchema.infer

export const DescribeProfileResponseSchema = type({
  Profile: type(DescribedProfileSchema).and(
    type('unknown').describe('The details of the specified profile, returned as an object.'),
  ),
})

export type DescribeProfileResponse = typeof DescribeProfileResponseSchema.infer

export const DescribeProfileRequestSchema = type({
  ProfileId: type(ProfileIdSchema).and(
    type('unknown').describe('The identifier of the profile that you want described.'),
  ),
})

export type DescribeProfileRequest = typeof DescribeProfileRequestSchema.infer

export const FipsSchema = type('boolean')

export type Fips = typeof FipsSchema.infer

export const SecurityPolicyOptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
)

export type SecurityPolicyOption = typeof SecurityPolicyOptionSchema.infer

export const SecurityPolicyOptionsSchema = type(SecurityPolicyOptionSchema).array()

export type SecurityPolicyOptions = typeof SecurityPolicyOptionsSchema.infer

export const DescribedSecurityPolicySchema = type({
  'Fips?': type(FipsSchema).and(
    type('unknown').describe(
      'Specifies whether this policy enables Federal Information Processing Standards (FIPS).',
    ),
  ),
  SecurityPolicyName: type(SecurityPolicyNameSchema).and(
    type('unknown').describe(
      'Specifies the name of the security policy that is attached to the server.',
    ),
  ),
  'SshCiphers?': type(SecurityPolicyOptionsSchema).and(
    type('unknown').describe(
      'Specifies the enabled Secure Shell (SSH) cipher encryption algorithms in the security policy that is attached to the server.',
    ),
  ),
  'SshKexs?': type(SecurityPolicyOptionsSchema).and(
    type('unknown').describe(
      'Specifies the enabled SSH key exchange (KEX) encryption algorithms in the security policy that is attached to the server.',
    ),
  ),
  'SshMacs?': type(SecurityPolicyOptionsSchema).and(
    type('unknown').describe(
      'Specifies the enabled SSH message authentication code (MAC) encryption algorithms in the security policy that is attached to the server.',
    ),
  ),
  'TlsCiphers?': type(SecurityPolicyOptionsSchema).and(
    type('unknown').describe(
      'Specifies the enabled Transport Layer Security (TLS) cipher encryption algorithms in the security policy that is attached to the server.',
    ),
  ),
}).describe(
  'Describes the properties of a security policy that was specified. For more information about security policies, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html">Working with security policies</a>.',
)

export type DescribedSecurityPolicy = typeof DescribedSecurityPolicySchema.infer

export const DescribeSecurityPolicyResponseSchema = type({
  SecurityPolicy: type(DescribedSecurityPolicySchema).and(
    type('unknown').describe('An array containing the properties of the security policy.'),
  ),
})

export type DescribeSecurityPolicyResponse = typeof DescribeSecurityPolicyResponseSchema.infer

export const DescribeSecurityPolicyRequestSchema = type({
  SecurityPolicyName: type(SecurityPolicyNameSchema).and(
    type('unknown').describe(
      'Specifies the name of the security policy that is attached to the server.',
    ),
  ),
})

export type DescribeSecurityPolicyRequest = typeof DescribeSecurityPolicyRequestSchema.infer

export const StateSchema = type(
  "'OFFLINE' | 'ONLINE' | 'STARTING' | 'STOPPING' | 'START_FAILED' | 'STOP_FAILED'",
).describe(
  "<p>Describes the condition of a file transfer protocol-enabled server with respect to its ability to perform file operations. There are six possible states: <code>OFFLINE</code>, <code>ONLINE</code>, <code>STARTING</code>, <code>STOPPING</code>, <code>START_FAILED</code>, and <code>STOP_FAILED</code>.</p> <p> <code>OFFLINE</code> indicates that the server exists, but that it is not available for file operations. <code>ONLINE</code> indicates that the server is available to perform file operations. <code>STARTING</code> indicates that the server's was instantiated, but the server is not yet available to perform file operations. Under normal conditions, it can take a couple of minutes for the server to be completely operational. Both <code>START_FAILED</code> and <code>STOP_FAILED</code> are error conditions.</p>",
)

export type State = typeof StateSchema.infer

export const UserCountSchema = type('number.integer')

export type UserCount = typeof UserCountSchema.infer

export const DescribedServerSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('Specifies the unique Amazon Resource Name (ARN) of the server.'),
  ),
  'Certificate?': type(CertificateSchema).and(
    type('unknown').describe(
      'Specifies the ARN of the Amazon Web ServicesCertificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.',
    ),
  ),
  'ProtocolDetails?': type(ProtocolDetailsSchema).and(
    type('unknown').describe(
      '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
    ),
  ),
  'Domain?': type(DomainSchema).and(
    type('unknown').describe(
      'Specifies the domain of the storage system that is used for file transfers.',
    ),
  ),
  'EndpointDetails?': type(EndpointDetailsSchema).and(
    type('unknown').describe(
      "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
    ),
  ),
  'EndpointType?': type(EndpointTypeSchema).and(
    type('unknown').describe(
      "Defines the type of endpoint that your server is connected to. If your server is connected to a VPC endpoint, your server isn't accessible over the public internet.",
    ),
  ),
  'HostKeyFingerprint?': type(HostKeyFingerprintSchema).and(
    type('unknown').describe(
      "Specifies the Base64-encoded SHA256 fingerprint of the server's host key. This value is equivalent to the output of the <code>ssh-keygen -l -f my-new-server-key</code> command.",
    ),
  ),
  'IdentityProviderDetails?': type(IdentityProviderDetailsSchema).and(
    type('unknown').describe(
      'Specifies information to call a customer-supplied authentication API. This field is not populated when the <code>IdentityProviderType</code> of a server is <code>AWS_DIRECTORY_SERVICE</code> or <code>SERVICE_MANAGED</code>.',
    ),
  ),
  'IdentityProviderType?': type(IdentityProviderTypeSchema).and(
    type('unknown').describe(
      '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
    ),
  ),
  'LoggingRole?': type(RoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
    ),
  ),
  'PostAuthenticationLoginBanner?': type(PostAuthenticationLoginBannerSchema).and(
    type('unknown').describe(
      '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
    ),
  ),
  'PreAuthenticationLoginBanner?': type(PreAuthenticationLoginBannerSchema).and(
    type('unknown').describe(
      '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
    ),
  ),
  'Protocols?': type(ProtocolsSchema).and(
    type('unknown').describe(
      "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
    ),
  ),
  'SecurityPolicyName?': type(SecurityPolicyNameSchema).and(
    type('unknown').describe(
      'Specifies the name of the security policy that is attached to the server.',
    ),
  ),
  'ServerId?': type(ServerIdSchema).and(
    type('unknown').describe(
      'Specifies the unique system-assigned identifier for a server that you instantiate.',
    ),
  ),
  'State?': type(StateSchema).and(
    type('unknown').describe(
      '<p>The condition of the server that was described. A value of <code>ONLINE</code> indicates that the server can accept jobs and transfer files. A <code>State</code> value of <code>OFFLINE</code> means that the server cannot perform file transfer operations.</p> <p>The states of <code>STARTING</code> and <code>STOPPING</code> indicate that the server is in an intermediate state, either not fully able to respond, or not fully offline. The values of <code>START_FAILED</code> or <code>STOP_FAILED</code> can indicate an error condition.</p>',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Specifies the key-value pairs that you can use to search for and group servers that were assigned to the server that was described.',
    ),
  ),
  'UserCount?': type(UserCountSchema).and(
    type('unknown').describe(
      'Specifies the number of users that are assigned to a server you specified with the <code>ServerId</code>.',
    ),
  ),
  'WorkflowDetails?': type(WorkflowDetailsSchema).and(
    type('unknown').describe(
      "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
    ),
  ),
}).describe(
  'Describes the properties of a file transfer protocol-enabled server that was specified.',
)

export type DescribedServer = typeof DescribedServerSchema.infer

export const DescribeServerResponseSchema = type({
  Server: type(DescribedServerSchema).and(
    type('unknown').describe(
      'An array containing the properties of a server with the <code>ServerID</code> you specified.',
    ),
  ),
})

export type DescribeServerResponse = typeof DescribeServerResponseSchema.infer

export const DescribeServerRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('A system-assigned unique identifier for a server.'),
  ),
})

export type DescribeServerRequest = typeof DescribeServerRequestSchema.infer

export const SshPublicKeySchema = type({
  DateImported: type(DateImportedSchema).and(
    type('unknown').describe(
      'Specifies the date that the public key was added to the user account.',
    ),
  ),
  SshPublicKeyBody: type(SshPublicKeyBodySchema).and(
    type('unknown').describe(
      '<p>Specifies the content of the SSH public key as specified by the <code>PublicKeyId</code>.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
    ),
  ),
  SshPublicKeyId: type(SshPublicKeyIdSchema).and(
    type('unknown').describe(
      'Specifies the <code>SshPublicKeyId</code> parameter contains the identifier of the public key.',
    ),
  ),
}).describe(
  'Provides information about the public Secure Shell (SSH) key that is associated with a user account for the specific file transfer protocol-enabled server (as identified by <code>ServerId</code>). The information returned includes the date the key was imported, the public key contents, and the public key ID. A user can store more than one SSH public key associated with their user name on a specific server.',
)

export type SshPublicKey = typeof SshPublicKeySchema.infer

export const SshPublicKeysSchema = type(type(SshPublicKeySchema).array()).and(
  type('unknown[] <= 5'),
)

export type SshPublicKeys = typeof SshPublicKeysSchema.infer

export const DescribedUserSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'Specifies the unique Amazon Resource Name (ARN) for the user that was requested to be described.',
    ),
  ),
  'HomeDirectory?': type(HomeDirectorySchema).and(
    type('unknown').describe(
      '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
    ),
  ),
  'HomeDirectoryMappings?': type(HomeDirectoryMappingsSchema).and(
    type('unknown').describe(
      '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>In most cases, you can use this value instead of the session policy to lock your user down to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the HomeDirectory parameter value.</p>',
    ),
  ),
  'HomeDirectoryType?': type(HomeDirectoryTypeSchema).and(
    type('unknown').describe(
      "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
    ),
  ),
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      "A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user's access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.",
    ),
  ),
  'PosixProfile?': type(PosixProfileSchema).and(
    type('unknown').describe(
      "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon Elastic File System (Amazon EFS) file systems. The POSIX permissions that are set on files and directories in your file system determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
    ),
  ),
  'Role?': type(RoleSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
    ),
  ),
  'SshPublicKeys?': type(SshPublicKeysSchema).and(
    type('unknown').describe(
      'Specifies the public key portion of the Secure Shell (SSH) keys stored for the described user.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Specifies the key-value pairs for the user requested. Tag can be used to search for and group users for a variety of purposes.',
    ),
  ),
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      'Specifies the name of the user that was requested to be described. User names are used for authentication purposes. This is the string that will be used by your user when they log in to your server.',
    ),
  ),
}).describe('Describes the properties of a user that was specified.')

export type DescribedUser = typeof DescribedUserSchema.infer

export const DescribeUserResponseSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server that has this user assigned.',
    ),
  ),
  User: type(DescribedUserSchema).and(
    type('unknown').describe(
      'An array containing the properties of the user account for the <code>ServerID</code> value that you specified.',
    ),
  ),
})

export type DescribeUserResponse = typeof DescribeUserResponseSchema.infer

export const DescribeUserRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server that has this user assigned.',
    ),
  ),
  UserName: type(UserNameSchema).and(
    type('unknown').describe(
      'The name of the user assigned to one or more servers. User names are part of the sign-in credentials to use the Transfer Family service and perform file transfer tasks.',
    ),
  ),
})

export type DescribeUserRequest = typeof DescribeUserRequestSchema.infer

export const DescribedWorkflowSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('Specifies the unique Amazon Resource Name (ARN) for the workflow.'),
  ),
  'Description?': type(WorkflowDescriptionSchema).and(
    type('unknown').describe('Specifies the text description for the workflow.'),
  ),
  'Steps?': type(WorkflowStepsSchema).and(
    type('unknown').describe(
      'Specifies the details for the steps that are in the specified workflow.',
    ),
  ),
  'OnExceptionSteps?': type(WorkflowStepsSchema).and(
    type('unknown').describe(
      'Specifies the steps (actions) to take if errors are encountered during execution of the workflow.',
    ),
  ),
  'WorkflowId?': type(WorkflowIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that can be used to group and search for workflows. Tags are metadata attached to workflows for any purpose.',
    ),
  ),
}).describe('Describes the properties of the specified workflow')

export type DescribedWorkflow = typeof DescribedWorkflowSchema.infer

export const DescribeWorkflowResponseSchema = type({
  Workflow: type(DescribedWorkflowSchema).and(
    type('unknown').describe('The structure that contains the details of the workflow.'),
  ),
})

export type DescribeWorkflowResponse = typeof DescribeWorkflowResponseSchema.infer

export const DescribeWorkflowRequestSchema = type({
  WorkflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow.'),
  ),
})

export type DescribeWorkflowRequest = typeof DescribeWorkflowRequestSchema.infer

export const ImportCertificateResponseSchema = type({
  CertificateId: type(CertificateIdSchema).and(
    type('unknown').describe(
      'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
    ),
  ),
})

export type ImportCertificateResponse = typeof ImportCertificateResponseSchema.infer

export const PrivateKeyTypeSchema = type('string')
  .and(/^[\u0009\u000A\u000D\u0020-\u00FF]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'))

export type PrivateKeyType = typeof PrivateKeyTypeSchema.infer

export const ImportCertificateRequestSchema = type({
  Usage: type(CertificateUsageTypeSchema).and(
    type('unknown').describe(
      'Specifies whether this certificate is used for signing or encryption.',
    ),
  ),
  Certificate: type(CertificateBodyTypeSchema).and(
    type('unknown').describe(
      '<ul> <li> <p>For the CLI, provide a file path for a certificate in URI format. For example, <code>--certificate file://encryption-cert.pem</code>. Alternatively, you can provide the raw content.</p> </li> <li> <p>For the SDK, specify the raw content of a certificate file. For example, <code>--certificate "`cat encryption-cert.pem`"</code>.</p> </li> </ul>',
    ),
  ),
  'CertificateChain?': type(CertificateChainTypeSchema).and(
    type('unknown').describe(
      "An optional list of certificates that make up the chain for the certificate that's being imported.",
    ),
  ),
  'PrivateKey?': type(PrivateKeyTypeSchema).and(
    type('unknown').describe(
      '<ul> <li> <p>For the CLI, provide a file path for a private key in URI format.For example, <code>--private-key file://encryption-key.pem</code>. Alternatively, you can provide the raw content of the private key file.</p> </li> <li> <p>For the SDK, specify the raw content of a private key file. For example, <code>--private-key "`cat encryption-key.pem`"</code> </p> </li> </ul>',
    ),
  ),
  'ActiveDate?': type(CertDateSchema).and(
    type('unknown').describe(
      'An optional date that specifies when the certificate becomes active.',
    ),
  ),
  'InactiveDate?': type(CertDateSchema).and(
    type('unknown').describe(
      'An optional date that specifies when the certificate becomes inactive.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A short description that helps identify the certificate. '),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that can be used to group and search for certificates.',
    ),
  ),
})

export type ImportCertificateRequest = typeof ImportCertificateRequestSchema.infer

export const ImportHostKeyResponseSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('Returns the server identifier that contains the imported key.'),
  ),
  HostKeyId: type(HostKeyIdSchema).and(
    type('unknown').describe('Returns the host key identifier for the imported key.'),
  ),
})

export type ImportHostKeyResponse = typeof ImportHostKeyResponseSchema.infer

export const ImportHostKeyRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'The identifier of the server that contains the host key that you are importing.',
    ),
  ),
  HostKeyBody: type(HostKeySchema).and(
    type('unknown').describe(
      '<p>The private key portion of an SSH key pair.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
    ),
  ),
  'Description?': type(HostKeyDescriptionSchema).and(
    type('unknown').describe('The text description that identifies this host key.'),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe('Key-value pairs that can be used to group and search for host keys.'),
  ),
})

export type ImportHostKeyRequest = typeof ImportHostKeyRequestSchema.infer

export const ImportSshPublicKeyResponseSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('A system-assigned unique identifier for a server.'),
  ),
  SshPublicKeyId: type(SshPublicKeyIdSchema).and(
    type('unknown').describe('The name given to a public key by the system that was imported.'),
  ),
  UserName: type(UserNameSchema).and(
    type('unknown').describe(
      'A user name assigned to the <code>ServerID</code> value that you specified.',
    ),
  ),
}).describe(
  'Identifies the user, the server they belong to, and the identifier of the SSH public key associated with that user. A user can have more than one key on each server that they are associated with.',
)

export type ImportSshPublicKeyResponse = typeof ImportSshPublicKeyResponseSchema.infer

export const ImportSshPublicKeyRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('A system-assigned unique identifier for a server.'),
  ),
  SshPublicKeyBody: type(SshPublicKeyBodySchema).and(
    type('unknown').describe(
      '<p>The public key portion of an SSH key pair.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
    ),
  ),
  UserName: type(UserNameSchema).and(
    type('unknown').describe(
      'The name of the user account that is assigned to one or more servers.',
    ),
  ),
})

export type ImportSshPublicKeyRequest = typeof ImportSshPublicKeyRequestSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 6144 || ctx.mustBe('at most 6144 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const ListedAccessSchema = type({
  'HomeDirectory?': type(HomeDirectorySchema).and(
    type('unknown').describe(
      '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
    ),
  ),
  'HomeDirectoryType?': type(HomeDirectoryTypeSchema).and(
    type('unknown').describe(
      "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
    ),
  ),
  'Role?': type(RoleSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
    ),
  ),
  'ExternalId?': type(ExternalIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
    ),
  ),
}).describe('Lists the properties for one or more specified associated accesses.')

export type ListedAccess = typeof ListedAccessSchema.infer

export const ListedAccessesSchema = type(ListedAccessSchema).array()

export type ListedAccesses = typeof ListedAccessesSchema.infer

export const ListAccessesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When you can get additional results from the <code>ListAccesses</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional accesses.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server that has users assigned to it.',
    ),
  ),
  Accesses: type(ListedAccessesSchema).and(
    type('unknown').describe(
      'Returns the accesses and their properties for the <code>ServerId</code> value that you specify.',
    ),
  ),
})

export type ListAccessesResponse = typeof ListAccessesResponseSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListAccessesRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('Specifies the maximum number of access SIDs to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When you can get additional results from the <code>ListAccesses</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional accesses.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server that has users assigned to it.',
    ),
  ),
})

export type ListAccessesRequest = typeof ListAccessesRequestSchema.infer

export const InvalidNextTokenExceptionSchema = type('unknown')

export type InvalidNextTokenException = typeof InvalidNextTokenExceptionSchema.infer

export const ListedAgreementSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the specified agreement.'),
  ),
  'AgreementId?': type(AgreementIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'The current description for the agreement. You can change it by calling the <code>UpdateAgreement</code> operation and providing a new description. ',
    ),
  ),
  'Status?': type(AgreementStatusTypeSchema).and(
    type('unknown').describe(
      'The agreement can be either <code>ACTIVE</code> or <code>INACTIVE</code>.',
    ),
  ),
  'ServerId?': type(ServerIdSchema).and(
    type('unknown').describe('The unique identifier for the agreement.'),
  ),
  'LocalProfileId?': type(ProfileIdSchema).and(
    type('unknown').describe('A unique identifier for the AS2 local profile.'),
  ),
  'PartnerProfileId?': type(ProfileIdSchema).and(
    type('unknown').describe('A unique identifier for the partner profile.'),
  ),
}).describe('Describes the properties of an agreement.')

export type ListedAgreement = typeof ListedAgreementSchema.infer

export const ListedAgreementsSchema = type(ListedAgreementSchema).array()

export type ListedAgreements = typeof ListedAgreementsSchema.infer

export const ListAgreementsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Returns a token that you can use to call <code>ListAgreements</code> again and receive additional results, if there are any.',
    ),
  ),
  Agreements: type(ListedAgreementsSchema).and(
    type('unknown').describe(
      'Returns an array, where each item contains the details of an agreement.',
    ),
  ),
})

export type ListAgreementsResponse = typeof ListAgreementsResponseSchema.infer

export const ListAgreementsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of agreements to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When you can get additional results from the <code>ListAgreements</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional agreements.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'The identifier of the server for which you want a list of agreements.',
    ),
  ),
})

export type ListAgreementsRequest = typeof ListAgreementsRequestSchema.infer

export const ListedCertificateSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the specified certificate.'),
  ),
  'CertificateId?': type(CertificateIdSchema).and(
    type('unknown').describe(
      'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
    ),
  ),
  'Usage?': type(CertificateUsageTypeSchema).and(
    type('unknown').describe(
      'Specifies whether this certificate is used for signing or encryption.',
    ),
  ),
  'Status?': type(CertificateStatusTypeSchema).and(
    type('unknown').describe(
      'The certificate can be either <code>ACTIVE</code>, <code>PENDING_ROTATION</code>, or <code>INACTIVE</code>. <code>PENDING_ROTATION</code> means that this certificate will replace the current certificate when it expires.',
    ),
  ),
  'ActiveDate?': type(CertDateSchema).and(
    type('unknown').describe(
      'An optional date that specifies when the certificate becomes active.',
    ),
  ),
  'InactiveDate?': type(CertDateSchema).and(
    type('unknown').describe(
      'An optional date that specifies when the certificate becomes inactive.',
    ),
  ),
  'Type?': type(CertificateTypeSchema).and(
    type('unknown').describe(
      'The type for the certificate. If a private key has been specified for the certificate, its type is <code>CERTIFICATE_WITH_PRIVATE_KEY</code>. If there is no private key, the type is <code>CERTIFICATE</code>.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      "The name or short description that's used to identify the certificate.",
    ),
  ),
}).describe('Describes the properties of a certificate.')

export type ListedCertificate = typeof ListedCertificateSchema.infer

export const ListedCertificatesSchema = type(ListedCertificateSchema).array()

export type ListedCertificates = typeof ListedCertificatesSchema.infer

export const ListCertificatesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Returns the next token, which you can use to list the next certificate.',
    ),
  ),
  Certificates: type(ListedCertificatesSchema).and(
    type('unknown').describe(
      'Returns an array of the certificates that are specified in the <code>ListCertificates</code> call.',
    ),
  ),
})

export type ListCertificatesResponse = typeof ListCertificatesResponseSchema.infer

export const ListCertificatesRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of certificates to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When you can get additional results from the <code>ListCertificates</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional certificates.',
    ),
  ),
})

export type ListCertificatesRequest = typeof ListCertificatesRequestSchema.infer

export const ListedConnectorSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the specified connector.'),
  ),
  'ConnectorId?': type(ConnectorIdSchema).and(
    type('unknown').describe('The unique identifier for the connector.'),
  ),
  'Url?': type(UrlSchema).and(type('unknown').describe("The URL of the partner's AS2 endpoint.")),
}).describe('Returns details of the connector that is specified.')

export type ListedConnector = typeof ListedConnectorSchema.infer

export const ListedConnectorsSchema = type(ListedConnectorSchema).array()

export type ListedConnectors = typeof ListedConnectorsSchema.infer

export const ListConnectorsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Returns a token that you can use to call <code>ListConnectors</code> again and receive additional results, if there are any.',
    ),
  ),
  Connectors: type(ListedConnectorsSchema).and(
    type('unknown').describe(
      'Returns an array, where each item contains the details of a connector.',
    ),
  ),
})

export type ListConnectorsResponse = typeof ListConnectorsResponseSchema.infer

export const ListConnectorsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of connectors to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When you can get additional results from the <code>ListConnectors</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional connectors.',
    ),
  ),
})

export type ListConnectorsRequest = typeof ListConnectorsRequestSchema.infer

export const ListedExecutionSchema = type({
  'ExecutionId?': type(ExecutionIdSchema).and(
    type('unknown').describe('A unique identifier for the execution of a workflow.'),
  ),
  'InitialFileLocation?': type(FileLocationSchema).and(
    type('unknown').describe(
      'A structure that describes the Amazon S3 or EFS file location. This is the file location when the execution begins: if the file is being copied, this is the initial (as opposed to destination) file location.',
    ),
  ),
  'ServiceMetadata?': type(ServiceMetadataSchema).and(
    type('unknown').describe(
      'A container object for the session details that are associated with a workflow.',
    ),
  ),
  'Status?': type(ExecutionStatusSchema).and(
    type('unknown').describe(
      'The status is one of the execution. Can be in progress, completed, exception encountered, or handling the exception.',
    ),
  ),
}).describe('Returns properties of the execution that is specified.')

export type ListedExecution = typeof ListedExecutionSchema.infer

export const ListedExecutionsSchema = type(ListedExecutionSchema).array()

export type ListedExecutions = typeof ListedExecutionsSchema.infer

export const ListExecutionsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' <code>ListExecutions</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional executions.',
    ),
  ),
  WorkflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow.'),
  ),
  Executions: type(ListedExecutionsSchema).and(
    type('unknown').describe(
      '<p>Returns the details for each execution.</p> <ul> <li> <p> <b>NextToken</b>: returned from a call to several APIs, you can use pass it to a subsequent command to continue listing additional executions.</p> </li> <li> <p> <b>StartTime</b>: timestamp indicating when the execution began.</p> </li> <li> <p> <b>Executions</b>: details of the execution, including the execution ID, initial file location, and Service metadata.</p> </li> <li> <p> <b>Status</b>: one of the following values: <code>IN_PROGRESS</code>, <code>COMPLETED</code>, <code>EXCEPTION</code>, <code>HANDLING_EXEPTION</code>. </p> </li> </ul>',
    ),
  ),
})

export type ListExecutionsResponse = typeof ListExecutionsResponseSchema.infer

export const ListExecutionsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('Specifies the maximum number of executions to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      '<p> <code>ListExecutions</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional executions.</p> <p> This is useful for pagination, for instance. If you have 100 executions for a workflow, you might only want to list first 10. If so, call the API by specifying the <code>max-results</code>: </p> <p> <code>aws transfer list-executions --max-results 10</code> </p> <p> This returns details for the first 10 executions, as well as the pointer (<code>NextToken</code>) to the eleventh execution. You can now call the API again, supplying the <code>NextToken</code> value you received: </p> <p> <code>aws transfer list-executions --max-results 10 --next-token $somePointerReturnedFromPreviousListResult</code> </p> <p> This call returns the next 10 executions, the 11th through the 20th. You can then repeat the call until the details for all 100 executions have been returned. </p>',
    ),
  ),
  WorkflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow.'),
  ),
})

export type ListExecutionsRequest = typeof ListExecutionsRequestSchema.infer

export const ListedHostKeySchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe('The unique Amazon Resource Name (ARN) of the host key.'),
  ),
  'HostKeyId?': type(HostKeyIdSchema).and(
    type('unknown').describe('A unique identifier for the host key.'),
  ),
  'Fingerprint?': type(HostKeyFingerprintSchema).and(
    type('unknown').describe(
      'The public key fingerprint, which is a short sequence of bytes used to identify the longer public key.',
    ),
  ),
  'Description?': type(HostKeyDescriptionSchema).and(
    type('unknown').describe(
      'The current description for the host key. You can change it by calling the <code>UpdateHostKey</code> operation and providing a new description.',
    ),
  ),
  'Type?': type(HostKeyTypeSchema).and(
    type('unknown').describe(
      '<p>The encryption algorithm that is used for the host key. The <code>Type</code> parameter is specified by using one of the following values:</p> <ul> <li> <p> <code>ssh-rsa</code> </p> </li> <li> <p> <code>ssh-ed25519</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp256</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp384</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp521</code> </p> </li> </ul>',
    ),
  ),
  'DateImported?': type(DateImportedSchema).and(
    type('unknown').describe('The date on which the host key was added to the server.'),
  ),
}).describe("Returns properties of the host key that's specified.")

export type ListedHostKey = typeof ListedHostKeySchema.infer

export const ListedHostKeysSchema = type(ListedHostKeySchema).array()

export type ListedHostKeys = typeof ListedHostKeysSchema.infer

export const ListHostKeysResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Returns a token that you can use to call <code>ListHostKeys</code> again and receive additional results, if there are any.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('Returns the server identifier that contains the listed host keys.'),
  ),
  HostKeys: type(ListedHostKeysSchema).and(
    type('unknown').describe(
      'Returns an array, where each item contains the details of a host key.',
    ),
  ),
})

export type ListHostKeysResponse = typeof ListHostKeysResponseSchema.infer

export const ListHostKeysRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of host keys to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When there are additional results that were not returned, a <code>NextToken</code> parameter is returned. You can use that value for a subsequent call to <code>ListHostKeys</code> to continue listing results.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'The identifier of the server that contains the host keys that you want to view.',
    ),
  ),
})

export type ListHostKeysRequest = typeof ListHostKeysRequestSchema.infer

export const ListedProfileSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the specified profile.'),
  ),
  'ProfileId?': type(ProfileIdSchema).and(
    type('unknown').describe('A unique identifier for the local or partner AS2 profile.'),
  ),
  'As2Id?': type(As2IdSchema).and(
    type('unknown').describe(
      'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
    ),
  ),
  'ProfileType?': type(ProfileTypeSchema).and(
    type('unknown').describe(
      'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
    ),
  ),
}).describe('Returns the properties of the profile that was specified.')

export type ListedProfile = typeof ListedProfileSchema.infer

export const ListedProfilesSchema = type(ListedProfileSchema).array()

export type ListedProfiles = typeof ListedProfilesSchema.infer

export const ListProfilesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'Returns a token that you can use to call <code>ListProfiles</code> again and receive additional results, if there are any.',
    ),
  ),
  Profiles: type(ListedProfilesSchema).and(
    type('unknown').describe(
      'Returns an array, where each item contains the details of a profile.',
    ),
  ),
})

export type ListProfilesResponse = typeof ListProfilesResponseSchema.infer

export const ListProfilesRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of profiles to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When there are additional results that were not returned, a <code>NextToken</code> parameter is returned. You can use that value for a subsequent call to <code>ListProfiles</code> to continue listing results.',
    ),
  ),
  'ProfileType?': type(ProfileTypeSchema).and(
    type('unknown').describe(
      'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
    ),
  ),
})

export type ListProfilesRequest = typeof ListProfilesRequestSchema.infer

export const SecurityPolicyNamesSchema = type(SecurityPolicyNameSchema).array()

export type SecurityPolicyNames = typeof SecurityPolicyNamesSchema.infer

export const ListSecurityPoliciesResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When you can get additional results from the <code>ListSecurityPolicies</code> operation, a <code>NextToken</code> parameter is returned in the output. In a following command, you can pass in the <code>NextToken</code> parameter to continue listing security policies.',
    ),
  ),
  SecurityPolicyNames: type(SecurityPolicyNamesSchema).and(
    type('unknown').describe('An array of security policies that were listed.'),
  ),
})

export type ListSecurityPoliciesResponse = typeof ListSecurityPoliciesResponseSchema.infer

export const ListSecurityPoliciesRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the number of security policies to return as a response to the <code>ListSecurityPolicies</code> query.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When additional results are obtained from the <code>ListSecurityPolicies</code> command, a <code>NextToken</code> parameter is returned in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional security policies.',
    ),
  ),
})

export type ListSecurityPoliciesRequest = typeof ListSecurityPoliciesRequestSchema.infer

export const ListedServerSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'Specifies the unique Amazon Resource Name (ARN) for a server to be listed.',
    ),
  ),
  'Domain?': type(DomainSchema).and(
    type('unknown').describe(
      'Specifies the domain of the storage system that is used for file transfers.',
    ),
  ),
  'IdentityProviderType?': type(IdentityProviderTypeSchema).and(
    type('unknown').describe(
      '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
    ),
  ),
  'EndpointType?': type(EndpointTypeSchema).and(
    type('unknown').describe(
      "Specifies the type of VPC endpoint that your server is connected to. If your server is connected to a VPC endpoint, your server isn't accessible over the public internet.",
    ),
  ),
  'LoggingRole?': type(RoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
    ),
  ),
  'ServerId?': type(ServerIdSchema).and(
    type('unknown').describe(
      'Specifies the unique system assigned identifier for the servers that were listed.',
    ),
  ),
  'State?': type(StateSchema).and(
    type('unknown').describe(
      '<p>The condition of the server that was described. A value of <code>ONLINE</code> indicates that the server can accept jobs and transfer files. A <code>State</code> value of <code>OFFLINE</code> means that the server cannot perform file transfer operations.</p> <p>The states of <code>STARTING</code> and <code>STOPPING</code> indicate that the server is in an intermediate state, either not fully able to respond, or not fully offline. The values of <code>START_FAILED</code> or <code>STOP_FAILED</code> can indicate an error condition.</p>',
    ),
  ),
  'UserCount?': type(UserCountSchema).and(
    type('unknown').describe(
      'Specifies the number of users that are assigned to a server you specified with the <code>ServerId</code>.',
    ),
  ),
}).describe('Returns properties of a file transfer protocol-enabled server that was specified.')

export type ListedServer = typeof ListedServerSchema.infer

export const ListedServersSchema = type(ListedServerSchema).array()

export type ListedServers = typeof ListedServersSchema.infer

export const ListServersResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When you can get additional results from the <code>ListServers</code> operation, a <code>NextToken</code> parameter is returned in the output. In a following command, you can pass in the <code>NextToken</code> parameter to continue listing additional servers.',
    ),
  ),
  Servers: type(ListedServersSchema).and(
    type('unknown').describe('An array of servers that were listed.'),
  ),
})

export type ListServersResponse = typeof ListServersResponseSchema.infer

export const ListServersRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the number of servers to return as a response to the <code>ListServers</code> query.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When additional results are obtained from the <code>ListServers</code> command, a <code>NextToken</code> parameter is returned in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional servers.',
    ),
  ),
})

export type ListServersRequest = typeof ListServersRequestSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('The ARN you specified to list the tags of.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When you can get additional results from the <code>ListTagsForResource</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional tags.',
    ),
  ),
  'Tags?': type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs that are assigned to a resource, usually for the purpose of grouping and searching for items. Tags are metadata that you define.',
    ),
  ),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ListTagsForResourceRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'Requests the tags associated with a particular Amazon Resource Name (ARN). An ARN is an identifier for a specific Amazon Web Services resource, such as a server, user, or role.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the number of tags to return as a response to the <code>ListTagsForResource</code> request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When you request additional results from the <code>ListTagsForResource</code> operation, a <code>NextToken</code> parameter is returned in the input. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional tags.',
    ),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const SshPublicKeyCountSchema = type('number.integer')

export type SshPublicKeyCount = typeof SshPublicKeyCountSchema.infer

export const ListedUserSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'Provides the unique Amazon Resource Name (ARN) for the user that you want to learn about.',
    ),
  ),
  'HomeDirectory?': type(HomeDirectorySchema).and(
    type('unknown').describe(
      '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
    ),
  ),
  'HomeDirectoryType?': type(HomeDirectoryTypeSchema).and(
    type('unknown').describe(
      "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
    ),
  ),
  'Role?': type(RoleSchema).and(
    type('unknown').describe(
      "<p>The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.</p> <note> <p>The IAM role that controls your users' access to your Amazon S3 bucket for servers with <code>Domain=S3</code>, or your EFS file system for servers with <code>Domain=EFS</code>. </p> <p>The policies attached to this role determine the level of access you want to provide your users when transferring files into and out of your S3 buckets or EFS file systems.</p> </note>",
    ),
  ),
  'SshPublicKeyCount?': type(SshPublicKeyCountSchema).and(
    type('unknown').describe(
      'Specifies the number of SSH public keys stored for the user you specified.',
    ),
  ),
  'UserName?': type(UserNameSchema).and(
    type('unknown').describe(
      'Specifies the name of the user whose ARN was specified. User names are used for authentication purposes.',
    ),
  ),
}).describe('Returns properties of the user that you specify.')

export type ListedUser = typeof ListedUserSchema.infer

export const ListedUsersSchema = type(ListedUserSchema).array()

export type ListedUsers = typeof ListedUsersSchema.infer

export const ListUsersResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When you can get additional results from the <code>ListUsers</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional users.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server that the users are assigned to.',
    ),
  ),
  Users: type(ListedUsersSchema).and(
    type('unknown').describe(
      'Returns the user accounts and their properties for the <code>ServerId</code> value that you specify.',
    ),
  ),
})

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const ListUsersRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'Specifies the number of users to return as a response to the <code>ListUsers</code> request.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'When you can get additional results from the <code>ListUsers</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional users.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server that has users assigned to it.',
    ),
  ),
})

export type ListUsersRequest = typeof ListUsersRequestSchema.infer

export const ListedWorkflowSchema = type({
  'WorkflowId?': type(WorkflowIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow.'),
  ),
  'Description?': type(WorkflowDescriptionSchema).and(
    type('unknown').describe('Specifies the text description for the workflow.'),
  ),
  'Arn?': type(ArnSchema).and(
    type('unknown').describe('Specifies the unique Amazon Resource Name (ARN) for the workflow.'),
  ),
}).describe(
  'Contains the identifier, text description, and Amazon Resource Name (ARN) for the workflow.',
)

export type ListedWorkflow = typeof ListedWorkflowSchema.infer

export const ListedWorkflowsSchema = type(ListedWorkflowSchema).array()

export type ListedWorkflows = typeof ListedWorkflowsSchema.infer

export const ListWorkflowsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' <code>ListWorkflows</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional workflows.',
    ),
  ),
  Workflows: type(ListedWorkflowsSchema).and(
    type('unknown').describe(
      'Returns the <code>Arn</code>, <code>WorkflowId</code>, and <code>Description</code> for each workflow.',
    ),
  ),
})

export type ListWorkflowsResponse = typeof ListWorkflowsResponseSchema.infer

export const ListWorkflowsRequestSchema = type({
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('Specifies the maximum number of workflows to return.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' <code>ListWorkflows</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional workflows.',
    ),
  ),
})

export type ListWorkflowsRequest = typeof ListWorkflowsRequestSchema.infer

export const SendWorkflowStepStateResponseSchema = type({})

export type SendWorkflowStepStateResponse = typeof SendWorkflowStepStateResponseSchema.infer

export const CallbackTokenSchema = type('string')
  .and(/\w+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type CallbackToken = typeof CallbackTokenSchema.infer

export const CustomStepStatusSchema = type("'SUCCESS' | 'FAILURE'")

export type CustomStepStatus = typeof CustomStepStatusSchema.infer

export const SendWorkflowStepStateRequestSchema = type({
  WorkflowId: type(WorkflowIdSchema).and(
    type('unknown').describe('A unique identifier for the workflow.'),
  ),
  ExecutionId: type(ExecutionIdSchema).and(
    type('unknown').describe('A unique identifier for the execution of a workflow.'),
  ),
  Token: type(CallbackTokenSchema).and(
    type('unknown').describe(
      'Used to distinguish between multiple callbacks for multiple Lambda steps within the same execution.',
    ),
  ),
  Status: type(CustomStepStatusSchema).and(
    type('unknown').describe('Indicates whether the specified step succeeded or failed.'),
  ),
})

export type SendWorkflowStepStateRequest = typeof SendWorkflowStepStateRequestSchema.infer

export const TransferIdSchema = type('string')
  .and(/^[0-9a-zA-Z.\/-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type TransferId = typeof TransferIdSchema.infer

export const StartFileTransferResponseSchema = type({
  TransferId: type(TransferIdSchema).and(
    type('unknown').describe('Returns the unique identifier for this file transfer. '),
  ),
})

export type StartFileTransferResponse = typeof StartFileTransferResponseSchema.infer

export const FilePathSchema = type('string')
  .and(/^(.)+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type FilePath = typeof FilePathSchema.infer

export const FilePathsSchema = type(type(FilePathSchema).array()).and(type('1 <= unknown[] <= 10'))

export type FilePaths = typeof FilePathsSchema.infer

export const StartFileTransferRequestSchema = type({
  ConnectorId: type(ConnectorIdSchema).and(
    type('unknown').describe('The unique identifier for the connector. '),
  ),
  SendFilePaths: type(FilePathsSchema).and(
    type('unknown').describe(
      'An array of strings. Each string represents the absolute path for one outbound file transfer. For example, <code> <i>DOC-EXAMPLE-BUCKET</i>/<i>myfile.txt</i> </code>. ',
    ),
  ),
})

export type StartFileTransferRequest = typeof StartFileTransferRequestSchema.infer

export const StartServerRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('A system-assigned unique identifier for a server that you start.'),
  ),
})

export type StartServerRequest = typeof StartServerRequestSchema.infer

export const StopServerRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('A system-assigned unique identifier for a server that you stopped.'),
  ),
})

export type StopServerRequest = typeof StopServerRequestSchema.infer

export const TagResourceRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'An Amazon Resource Name (ARN) for a specific Amazon Web Services resource, such as a server, user, or role.',
    ),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'Key-value pairs assigned to ARNs that you can use to group and search for resources by type. You can attach this metadata to user accounts for any purpose.',
    ),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const ResponseSchema = type('string')

export type Response = typeof ResponseSchema.infer

export const StatusCodeSchema = type('number.integer')

export type StatusCode = typeof StatusCodeSchema.infer

export const MessageSchema = type('string')

export type Message = typeof MessageSchema.infer

export const TestIdentityProviderResponseSchema = type({
  'Response?': type(ResponseSchema).and(
    type('unknown').describe('The response that is returned from your API Gateway.'),
  ),
  StatusCode: type(StatusCodeSchema).and(
    type('unknown').describe('The HTTP status code that is the response from your API Gateway.'),
  ),
  'Message?': type(MessageSchema).and(
    type('unknown').describe(
      '<p>A message that indicates whether the test was successful or not.</p> <note> <p>If an empty string is returned, the most likely cause is that the authentication failed due to an incorrect username or password.</p> </note>',
    ),
  ),
  Url: type(UrlSchema).and(
    type('unknown').describe('The endpoint of the service used to authenticate a user.'),
  ),
})

export type TestIdentityProviderResponse = typeof TestIdentityProviderResponseSchema.infer

export const SourceIpSchema = type('string')
  .and(/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/)
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type SourceIp = typeof SourceIpSchema.infer

export const UserPasswordSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type UserPassword = typeof UserPasswordSchema.infer

export const TestIdentityProviderRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      "A system-assigned identifier for a specific server. That server's user authentication method is tested with a user name and password.",
    ),
  ),
  'ServerProtocol?': type(ProtocolSchema).and(
    type('unknown').describe(
      '<p>The type of file transfer protocol to be tested.</p> <p>The available protocols are:</p> <ul> <li> <p>Secure Shell (SSH) File Transfer Protocol (SFTP)</p> </li> <li> <p>File Transfer Protocol Secure (FTPS)</p> </li> <li> <p>File Transfer Protocol (FTP)</p> </li> </ul>',
    ),
  ),
  'SourceIp?': type(SourceIpSchema).and(
    type('unknown').describe('The source IP address of the user account to be tested.'),
  ),
  UserName: type(UserNameSchema).and(
    type('unknown').describe('The name of the user account to be tested.'),
  ),
  'UserPassword?': type(UserPasswordSchema).and(
    type('unknown').describe('The password of the user account to be tested.'),
  ),
})

export type TestIdentityProviderRequest = typeof TestIdentityProviderRequestSchema.infer

export const TagKeysSchema = type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 50'))

export type TagKeys = typeof TagKeysSchema.infer

export const UntagResourceRequestSchema = type({
  Arn: type(ArnSchema).and(
    type('unknown').describe(
      'The value of the resource that will have the tag removed. An Amazon Resource Name (ARN) is an identifier for a specific Amazon Web Services resource, such as a server, user, or role.',
    ),
  ),
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe(
      'TagKeys are key-value pairs assigned to ARNs that can be used to group and search for resources by type. This metadata can be attached to resources for any purpose.',
    ),
  ),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateAccessResponseSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe('The identifier of the server that the user is attached to.'),
  ),
  ExternalId: type(ExternalIdSchema).and(
    type('unknown').describe(
      'The external identifier of the group whose users have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Amazon Web ServicesTransfer Family.',
    ),
  ),
})

export type UpdateAccessResponse = typeof UpdateAccessResponseSchema.infer

export const UpdateAccessRequestSchema = type({
  'HomeDirectory?': type(HomeDirectorySchema).and(
    type('unknown').describe(
      '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
    ),
  ),
  'HomeDirectoryType?': type(HomeDirectoryTypeSchema).and(
    type('unknown').describe(
      "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
    ),
  ),
  'HomeDirectoryMappings?': type(HomeDirectoryMappingsSchema).and(
    type('unknown').describe(
      '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
    ),
  ),
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web ServicesSecurity Token Service API Reference</i>.</p> </note>',
    ),
  ),
  'PosixProfile?': PosixProfileSchema,
  'Role?': type(RoleSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
    ),
  ),
  ExternalId: type(ExternalIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
    ),
  ),
})

export type UpdateAccessRequest = typeof UpdateAccessRequestSchema.infer

export const UpdateAgreementResponseSchema = type({
  AgreementId: type(AgreementIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
    ),
  ),
})

export type UpdateAgreementResponse = typeof UpdateAgreementResponseSchema.infer

export const UpdateAgreementRequestSchema = type({
  AgreementId: type(AgreementIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server instance. This is the specific server that the agreement uses.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe(
      'To replace the existing description, provide a short description for the agreement. ',
    ),
  ),
  'Status?': type(AgreementStatusTypeSchema).and(
    type('unknown').describe(
      'You can update the status for the agreement, either activating an inactive agreement or the reverse.',
    ),
  ),
  'LocalProfileId?': type(ProfileIdSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for the AS2 local profile.</p> <p>To change the local profile identifier, provide a new value here.</p>',
    ),
  ),
  'PartnerProfileId?': type(ProfileIdSchema).and(
    type('unknown').describe(
      'A unique identifier for the partner profile. To change the partner profile identifier, provide a new value here.',
    ),
  ),
  'BaseDirectory?': type(HomeDirectorySchema).and(
    type('unknown').describe(
      'To change the landing directory (folder) for files that are transferred, provide the bucket folder that you want to use; for example, <code>/<i>DOC-EXAMPLE-BUCKET</i>/<i>home</i>/<i>mydirectory</i> </code>.',
    ),
  ),
  'AccessRole?': type(RoleSchema).and(
    type('unknown').describe(
      'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
    ),
  ),
})

export type UpdateAgreementRequest = typeof UpdateAgreementRequestSchema.infer

export const UpdateCertificateResponseSchema = type({
  CertificateId: type(CertificateIdSchema).and(
    type('unknown').describe(
      'Returns the identifier of the certificate object that you are updating.',
    ),
  ),
})

export type UpdateCertificateResponse = typeof UpdateCertificateResponseSchema.infer

export const UpdateCertificateRequestSchema = type({
  CertificateId: type(CertificateIdSchema).and(
    type('unknown').describe('The identifier of the certificate object that you are updating.'),
  ),
  'ActiveDate?': type(CertDateSchema).and(
    type('unknown').describe(
      'An optional date that specifies when the certificate becomes active.',
    ),
  ),
  'InactiveDate?': type(CertDateSchema).and(
    type('unknown').describe(
      'An optional date that specifies when the certificate becomes inactive.',
    ),
  ),
  'Description?': type(DescriptionSchema).and(
    type('unknown').describe('A short description to help identify the certificate.'),
  ),
})

export type UpdateCertificateRequest = typeof UpdateCertificateRequestSchema.infer

export const UpdateConnectorResponseSchema = type({
  ConnectorId: type(ConnectorIdSchema).and(
    type('unknown').describe(
      'Returns the identifier of the connector object that you are updating.',
    ),
  ),
})

export type UpdateConnectorResponse = typeof UpdateConnectorResponseSchema.infer

export const UpdateConnectorRequestSchema = type({
  ConnectorId: type(ConnectorIdSchema).and(
    type('unknown').describe('The unique identifier for the connector.'),
  ),
  'Url?': type(UrlSchema).and(type('unknown').describe("The URL of the partner's AS2 endpoint.")),
  'As2Config?': type(As2ConnectorConfigSchema).and(
    type('unknown').describe('A structure that contains the parameters for a connector object.'),
  ),
  'AccessRole?': type(RoleSchema).and(
    type('unknown').describe(
      'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
    ),
  ),
  'LoggingRole?': type(RoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
    ),
  ),
})

export type UpdateConnectorRequest = typeof UpdateConnectorRequestSchema.infer

export const UpdateHostKeyResponseSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'Returns the server identifier for the server that contains the updated host key.',
    ),
  ),
  HostKeyId: type(HostKeyIdSchema).and(
    type('unknown').describe('Returns the host key identifier for the updated host key.'),
  ),
})

export type UpdateHostKeyResponse = typeof UpdateHostKeyResponseSchema.infer

export const UpdateHostKeyRequestSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'The identifier of the server that contains the host key that you are updating.',
    ),
  ),
  HostKeyId: type(HostKeyIdSchema).and(
    type('unknown').describe('The identifier of the host key that you are updating.'),
  ),
  Description: type(HostKeyDescriptionSchema).and(
    type('unknown').describe('An updated description for the host key.'),
  ),
})

export type UpdateHostKeyRequest = typeof UpdateHostKeyRequestSchema.infer

export const UpdateProfileResponseSchema = type({
  ProfileId: type(ProfileIdSchema).and(
    type('unknown').describe("Returns the identifier for the profile that's being updated."),
  ),
})

export type UpdateProfileResponse = typeof UpdateProfileResponseSchema.infer

export const UpdateProfileRequestSchema = type({
  ProfileId: type(ProfileIdSchema).and(
    type('unknown').describe('The identifier of the profile object that you are updating.'),
  ),
  'CertificateIds?': type(CertificateIdsSchema).and(
    type('unknown').describe(
      'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
    ),
  ),
})

export type UpdateProfileRequest = typeof UpdateProfileRequestSchema.infer

export const UpdateServerResponseSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server that the user account is assigned to.',
    ),
  ),
})

export type UpdateServerResponse = typeof UpdateServerResponseSchema.infer

export const NullableRoleSchema = type('string')
  .and(/^$|arn:.*role\/.*/)
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type NullableRole = typeof NullableRoleSchema.infer

export const UpdateServerRequestSchema = type({
  'Certificate?': type(CertificateSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of the Amazon Web ServicesCertificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.</p> <p>To request a new public certificate, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>To import an existing certificate into ACM, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates into ACM</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>To request a private certificate to use FTPS through private IP addresses, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-private.html">Request a private certificate</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>Certificates with the following cryptographic algorithms and key sizes are supported:</p> <ul> <li> <p>2048-bit RSA (RSA_2048)</p> </li> <li> <p>4096-bit RSA (RSA_4096)</p> </li> <li> <p>Elliptic Prime Curve 256 bit (EC_prime256v1)</p> </li> <li> <p>Elliptic Prime Curve 384 bit (EC_secp384r1)</p> </li> <li> <p>Elliptic Prime Curve 521 bit (EC_secp521r1)</p> </li> </ul> <note> <p>The certificate must be a valid SSL/TLS X.509 version 3 certificate with FQDN or IP address specified and information about the issuer.</p> </note>',
    ),
  ),
  'ProtocolDetails?': type(ProtocolDetailsSchema).and(
    type('unknown').describe(
      '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
    ),
  ),
  'EndpointDetails?': type(EndpointDetailsSchema).and(
    type('unknown').describe(
      "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
    ),
  ),
  'EndpointType?': type(EndpointTypeSchema).and(
    type('unknown').describe(
      "<p>The type of endpoint that you want your server to use. You can choose to make your server's endpoint publicly accessible (PUBLIC) or host it inside your VPC. With an endpoint that is hosted in a VPC, you can restrict access to your server and resources only within your VPC or choose to make it internet facing by attaching Elastic IP addresses directly to it.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> <p>It is recommended that you use <code>VPC</code> as the <code>EndpointType</code>. With this endpoint type, you have the option to directly associate up to three Elastic IPv4 addresses (BYO IP included) with your server's endpoint and use VPC security groups to restrict traffic by the client's public IP address. This is not possible with <code>EndpointType</code> set to <code>VPC_ENDPOINT</code>.</p> </note>",
    ),
  ),
  'HostKey?': type(HostKeySchema).and(
    type('unknown').describe(
      '<p>The RSA, ECDSA, or ED25519 private key to use for your SFTP-enabled server. You can add multiple host keys, in case you want to rotate keys, or have a set of active keys that use different algorithms.</p> <p>Use the following command to generate an RSA 2048 bit key with no passphrase:</p> <p> <code>ssh-keygen -t rsa -b 2048 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Use a minimum value of 2048 for the <code>-b</code> option. You can create a stronger key by using 3072 or 4096.</p> <p>Use the following command to generate an ECDSA 256 bit key with no passphrase:</p> <p> <code>ssh-keygen -t ecdsa -b 256 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Valid values for the <code>-b</code> option for ECDSA are 256, 384, and 521.</p> <p>Use the following command to generate an ED25519 key with no passphrase:</p> <p> <code>ssh-keygen -t ed25519 -N "" -f my-new-server-key</code>.</p> <p>For all of these commands, you can replace <i>my-new-server-key</i> with a string of your choice.</p> <important> <p>If you aren\'t planning to migrate existing users from an existing SFTP-enabled server to a new server, don\'t update the host key. Accidentally changing a server\'s host key can be disruptive.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/edit-server-config.html#configuring-servers-change-host-key">Manage host keys for your SFTP-enabled server</a> in the <i>Transfer Family User Guide</i>.</p>',
    ),
  ),
  'IdentityProviderDetails?': type(IdentityProviderDetailsSchema).and(
    type('unknown').describe(
      "An array containing all of the information required to call a customer's authentication API method.",
    ),
  ),
  'LoggingRole?': type(NullableRoleSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
    ),
  ),
  'PostAuthenticationLoginBanner?': type(PostAuthenticationLoginBannerSchema).and(
    type('unknown').describe(
      '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
    ),
  ),
  'PreAuthenticationLoginBanner?': type(PreAuthenticationLoginBannerSchema).and(
    type('unknown').describe(
      '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
    ),
  ),
  'Protocols?': type(ProtocolsSchema).and(
    type('unknown').describe(
      "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
    ),
  ),
  'SecurityPolicyName?': type(SecurityPolicyNameSchema).and(
    type('unknown').describe(
      'Specifies the name of the security policy that is attached to the server.',
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server instance that the user account is assigned to.',
    ),
  ),
  'WorkflowDetails?': type(WorkflowDetailsSchema).and(
    type('unknown').describe(
      "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p> <p>To remove an associated workflow from a server, you can provide an empty <code>OnUpload</code> object, as in the following example.</p> <p> <code>aws transfer update-server --server-id s-01234567890abcdef --workflow-details '{\"OnUpload\":[]}'</code> </p>",
    ),
  ),
})

export type UpdateServerRequest = typeof UpdateServerRequestSchema.infer

export const ConflictExceptionSchema = type('unknown')

export type ConflictException = typeof ConflictExceptionSchema.infer

export const UpdateUserResponseSchema = type({
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server instance that the user account is assigned to.',
    ),
  ),
  UserName: type(UserNameSchema).and(
    type('unknown').describe(
      'The unique identifier for a user that is assigned to a server instance that was specified in the request.',
    ),
  ),
}).describe(
  " <code>UpdateUserResponse</code> returns the user name and identifier for the request to update a user's properties.",
)

export type UpdateUserResponse = typeof UpdateUserResponseSchema.infer

export const UpdateUserRequestSchema = type({
  'HomeDirectory?': type(HomeDirectorySchema).and(
    type('unknown').describe(
      '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
    ),
  ),
  'HomeDirectoryType?': type(HomeDirectoryTypeSchema).and(
    type('unknown').describe(
      "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
    ),
  ),
  'HomeDirectoryMappings?': type(HomeDirectoryMappingsSchema).and(
    type('unknown').describe(
      '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the HomeDirectory parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
    ),
  ),
  'Policy?': type(PolicySchema).and(
    type('unknown').describe(
      '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy">Creating a session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web Services Security Token Service API Reference</i>.</p> </note>',
    ),
  ),
  'PosixProfile?': type(PosixProfileSchema).and(
    type('unknown').describe(
      "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon Elastic File Systems (Amazon EFS). The POSIX permissions that are set on files and directories in your file system determines the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
    ),
  ),
  'Role?': type(RoleSchema).and(
    type('unknown').describe(
      "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
    ),
  ),
  ServerId: type(ServerIdSchema).and(
    type('unknown').describe(
      'A system-assigned unique identifier for a server instance that the user account is assigned to.',
    ),
  ),
  UserName: type(UserNameSchema).and(
    type('unknown').describe(
      "A unique string that identifies a user and is associated with a server as specified by the <code>ServerId</code>. This user name must be a minimum of 3 and a maximum of 100 characters long. The following are valid characters: a-z, A-Z, 0-9, underscore '_', hyphen '-', period '.', and at sign '@'. The user name can't start with a hyphen, period, or at sign.",
    ),
  ),
})

export type UpdateUserRequest = typeof UpdateUserRequestSchema.infer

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

export const postXAmzTargetTransferServiceCreateAccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.CreateAccess'",
    })['~standard'],
  },
  json: { '~standard': CreateAccessRequestSchema['~standard'] },
  response: { '~standard': CreateAccessResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceCreateAgreementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.CreateAgreement'",
    })['~standard'],
  },
  json: { '~standard': CreateAgreementRequestSchema['~standard'] },
  response: { '~standard': CreateAgreementResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceCreateConnectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.CreateConnector'",
    })['~standard'],
  },
  json: { '~standard': CreateConnectorRequestSchema['~standard'] },
  response: { '~standard': CreateConnectorResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceCreateProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.CreateProfile'",
    })['~standard'],
  },
  json: { '~standard': CreateProfileRequestSchema['~standard'] },
  response: { '~standard': CreateProfileResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceCreateServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.CreateServer'",
    })['~standard'],
  },
  json: { '~standard': CreateServerRequestSchema['~standard'] },
  response: { '~standard': CreateServerResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceCreateUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.CreateUser'",
    })['~standard'],
  },
  json: { '~standard': CreateUserRequestSchema['~standard'] },
  response: { '~standard': CreateUserResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceCreateWorkflowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.CreateWorkflow'",
    })['~standard'],
  },
  json: { '~standard': CreateWorkflowRequestSchema['~standard'] },
  response: { '~standard': CreateWorkflowResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDeleteAccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DeleteAccess'",
    })['~standard'],
  },
  json: { '~standard': DeleteAccessRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDeleteAgreementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DeleteAgreement'",
    })['~standard'],
  },
  json: { '~standard': DeleteAgreementRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDeleteCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DeleteCertificate'",
    })['~standard'],
  },
  json: { '~standard': DeleteCertificateRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDeleteConnectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DeleteConnector'",
    })['~standard'],
  },
  json: { '~standard': DeleteConnectorRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDeleteHostKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DeleteHostKey'",
    })['~standard'],
  },
  json: { '~standard': DeleteHostKeyRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDeleteProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DeleteProfile'",
    })['~standard'],
  },
  json: { '~standard': DeleteProfileRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDeleteServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DeleteServer'",
    })['~standard'],
  },
  json: { '~standard': DeleteServerRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDeleteSshPublicKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DeleteSshPublicKey'",
    })['~standard'],
  },
  json: { '~standard': DeleteSshPublicKeyRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDeleteUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DeleteUser'",
    })['~standard'],
  },
  json: { '~standard': DeleteUserRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDeleteWorkflowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DeleteWorkflow'",
    })['~standard'],
  },
  json: { '~standard': DeleteWorkflowRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDescribeAccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DescribeAccess'",
    })['~standard'],
  },
  json: { '~standard': DescribeAccessRequestSchema['~standard'] },
  response: { '~standard': DescribeAccessResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDescribeAgreementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DescribeAgreement'",
    })['~standard'],
  },
  json: { '~standard': DescribeAgreementRequestSchema['~standard'] },
  response: { '~standard': DescribeAgreementResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDescribeCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DescribeCertificate'",
    })['~standard'],
  },
  json: { '~standard': DescribeCertificateRequestSchema['~standard'] },
  response: { '~standard': DescribeCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDescribeConnectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DescribeConnector'",
    })['~standard'],
  },
  json: { '~standard': DescribeConnectorRequestSchema['~standard'] },
  response: { '~standard': DescribeConnectorResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDescribeExecutionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DescribeExecution'",
    })['~standard'],
  },
  json: { '~standard': DescribeExecutionRequestSchema['~standard'] },
  response: { '~standard': DescribeExecutionResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDescribeHostKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DescribeHostKey'",
    })['~standard'],
  },
  json: { '~standard': DescribeHostKeyRequestSchema['~standard'] },
  response: { '~standard': DescribeHostKeyResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDescribeProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DescribeProfile'",
    })['~standard'],
  },
  json: { '~standard': DescribeProfileRequestSchema['~standard'] },
  response: { '~standard': DescribeProfileResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDescribeSecurityPolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DescribeSecurityPolicy'",
    })['~standard'],
  },
  json: { '~standard': DescribeSecurityPolicyRequestSchema['~standard'] },
  response: { '~standard': DescribeSecurityPolicyResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDescribeServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DescribeServer'",
    })['~standard'],
  },
  json: { '~standard': DescribeServerRequestSchema['~standard'] },
  response: { '~standard': DescribeServerResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDescribeUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DescribeUser'",
    })['~standard'],
  },
  json: { '~standard': DescribeUserRequestSchema['~standard'] },
  response: { '~standard': DescribeUserResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceDescribeWorkflowHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.DescribeWorkflow'",
    })['~standard'],
  },
  json: { '~standard': DescribeWorkflowRequestSchema['~standard'] },
  response: { '~standard': DescribeWorkflowResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceImportCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.ImportCertificate'",
    })['~standard'],
  },
  json: { '~standard': ImportCertificateRequestSchema['~standard'] },
  response: { '~standard': ImportCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceImportHostKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.ImportHostKey'",
    })['~standard'],
  },
  json: { '~standard': ImportHostKeyRequestSchema['~standard'] },
  response: { '~standard': ImportHostKeyResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceImportSshPublicKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.ImportSshPublicKey'",
    })['~standard'],
  },
  json: { '~standard': ImportSshPublicKeyRequestSchema['~standard'] },
  response: { '~standard': ImportSshPublicKeyResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListAccessesHandler = defineHandler({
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
      'x-amz-target': "'TransferService.ListAccesses'",
    })['~standard'],
  },
  json: { '~standard': ListAccessesRequestSchema['~standard'] },
  response: { '~standard': ListAccessesResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListAgreementsHandler = defineHandler({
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
      'x-amz-target': "'TransferService.ListAgreements'",
    })['~standard'],
  },
  json: { '~standard': ListAgreementsRequestSchema['~standard'] },
  response: { '~standard': ListAgreementsResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListCertificatesHandler = defineHandler({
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
      'x-amz-target': "'TransferService.ListCertificates'",
    })['~standard'],
  },
  json: { '~standard': ListCertificatesRequestSchema['~standard'] },
  response: { '~standard': ListCertificatesResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListConnectorsHandler = defineHandler({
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
      'x-amz-target': "'TransferService.ListConnectors'",
    })['~standard'],
  },
  json: { '~standard': ListConnectorsRequestSchema['~standard'] },
  response: { '~standard': ListConnectorsResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListExecutionsHandler = defineHandler({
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
      'x-amz-target': "'TransferService.ListExecutions'",
    })['~standard'],
  },
  json: { '~standard': ListExecutionsRequestSchema['~standard'] },
  response: { '~standard': ListExecutionsResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListHostKeysHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.ListHostKeys'",
    })['~standard'],
  },
  json: { '~standard': ListHostKeysRequestSchema['~standard'] },
  response: { '~standard': ListHostKeysResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListProfilesHandler = defineHandler({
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
      'x-amz-target': "'TransferService.ListProfiles'",
    })['~standard'],
  },
  json: { '~standard': ListProfilesRequestSchema['~standard'] },
  response: { '~standard': ListProfilesResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListSecurityPoliciesHandler = defineHandler({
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
      'x-amz-target': "'TransferService.ListSecurityPolicies'",
    })['~standard'],
  },
  json: { '~standard': ListSecurityPoliciesRequestSchema['~standard'] },
  response: { '~standard': ListSecurityPoliciesResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListServersHandler = defineHandler({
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
      'x-amz-target': "'TransferService.ListServers'",
    })['~standard'],
  },
  json: { '~standard': ListServersRequestSchema['~standard'] },
  response: { '~standard': ListServersResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListTagsForResourceHandler = defineHandler({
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
      'x-amz-target': "'TransferService.ListTagsForResource'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForResourceRequestSchema['~standard'] },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListUsersHandler = defineHandler({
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
      'x-amz-target': "'TransferService.ListUsers'",
    })['~standard'],
  },
  json: { '~standard': ListUsersRequestSchema['~standard'] },
  response: { '~standard': ListUsersResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceListWorkflowsHandler = defineHandler({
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
      'x-amz-target': "'TransferService.ListWorkflows'",
    })['~standard'],
  },
  json: { '~standard': ListWorkflowsRequestSchema['~standard'] },
  response: { '~standard': ListWorkflowsResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceSendWorkflowStepStateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.SendWorkflowStepState'",
    })['~standard'],
  },
  json: { '~standard': SendWorkflowStepStateRequestSchema['~standard'] },
  response: { '~standard': SendWorkflowStepStateResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceStartFileTransferHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.StartFileTransfer'",
    })['~standard'],
  },
  json: { '~standard': StartFileTransferRequestSchema['~standard'] },
  response: { '~standard': StartFileTransferResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceStartServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.StartServer'",
    })['~standard'],
  },
  json: { '~standard': StartServerRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceStopServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.StopServer'",
    })['~standard'],
  },
  json: { '~standard': StopServerRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.TagResource'",
    })['~standard'],
  },
  json: { '~standard': TagResourceRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceTestIdentityProviderHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.TestIdentityProvider'",
    })['~standard'],
  },
  json: { '~standard': TestIdentityProviderRequestSchema['~standard'] },
  response: { '~standard': TestIdentityProviderResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.UntagResource'",
    })['~standard'],
  },
  json: { '~standard': UntagResourceRequestSchema['~standard'] },
})

export const postXAmzTargetTransferServiceUpdateAccessHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.UpdateAccess'",
    })['~standard'],
  },
  json: { '~standard': UpdateAccessRequestSchema['~standard'] },
  response: { '~standard': UpdateAccessResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceUpdateAgreementHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.UpdateAgreement'",
    })['~standard'],
  },
  json: { '~standard': UpdateAgreementRequestSchema['~standard'] },
  response: { '~standard': UpdateAgreementResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceUpdateCertificateHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.UpdateCertificate'",
    })['~standard'],
  },
  json: { '~standard': UpdateCertificateRequestSchema['~standard'] },
  response: { '~standard': UpdateCertificateResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceUpdateConnectorHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.UpdateConnector'",
    })['~standard'],
  },
  json: { '~standard': UpdateConnectorRequestSchema['~standard'] },
  response: { '~standard': UpdateConnectorResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceUpdateHostKeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.UpdateHostKey'",
    })['~standard'],
  },
  json: { '~standard': UpdateHostKeyRequestSchema['~standard'] },
  response: { '~standard': UpdateHostKeyResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceUpdateProfileHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.UpdateProfile'",
    })['~standard'],
  },
  json: { '~standard': UpdateProfileRequestSchema['~standard'] },
  response: { '~standard': UpdateProfileResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceUpdateServerHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.UpdateServer'",
    })['~standard'],
  },
  json: { '~standard': UpdateServerRequestSchema['~standard'] },
  response: { '~standard': UpdateServerResponseSchema['~standard'] },
})

export const postXAmzTargetTransferServiceUpdateUserHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'TransferService.UpdateUser'",
    })['~standard'],
  },
  json: { '~standard': UpdateUserRequestSchema['~standard'] },
  response: { '~standard': UpdateUserResponseSchema['~standard'] },
})
