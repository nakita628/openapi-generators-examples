import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ServerIdSchema = v.pipe(v.string(), v.regex(/^s-([0-9a-f]{17})$/), v.codePoints(19))

export type ServerId = v.InferOutput<typeof ServerIdSchema>

export const ExternalIdSchema = v.pipe(
  v.string(),
  v.regex(/^S-1-[\d-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type ExternalId = v.InferOutput<typeof ExternalIdSchema>

export const CreateAccessResponseSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(v.any(), v.description('The identifier of the server that the user is attached to.')),
  ]),
  ExternalId: v.intersect([
    ExternalIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The external identifier of the group whose users have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family.',
      ),
    ),
  ]),
})

export type CreateAccessResponse = v.InferOutput<typeof CreateAccessResponseSchema>

export const HomeDirectorySchema = v.pipe(v.string(), v.regex(/^$|\/.*/), v.maxCodePoints(1024))

export type HomeDirectory = v.InferOutput<typeof HomeDirectorySchema>

export const HomeDirectoryTypeSchema = v.picklist(['PATH', 'LOGICAL'])

export type HomeDirectoryType = v.InferOutput<typeof HomeDirectoryTypeSchema>

export const MapEntrySchema = v.pipe(v.string(), v.regex(/^\/.*/), v.maxCodePoints(1024))

export type MapEntry = v.InferOutput<typeof MapEntrySchema>

export const MapTargetSchema = v.pipe(v.string(), v.regex(/^\/.*/), v.maxCodePoints(1024))

export type MapTarget = v.InferOutput<typeof MapTargetSchema>

export const HomeDirectoryMapEntrySchema = v.pipe(
  v.object({
    Entry: v.intersect([
      MapEntrySchema,
      v.pipe(v.any(), v.description('Represents an entry for <code>HomeDirectoryMappings</code>.')),
    ]),
    Target: v.intersect([
      MapTargetSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents the map target that is used in a <code>HomeDirectorymapEntry</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>Represents an object that contains entries and targets for <code>HomeDirectoryMappings</code>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
  ),
)

export type HomeDirectoryMapEntry = v.InferOutput<typeof HomeDirectoryMapEntrySchema>

export const HomeDirectoryMappingsSchema = v.pipe(
  v.array(HomeDirectoryMapEntrySchema),
  v.minLength(1),
  v.maxLength(50),
)

export type HomeDirectoryMappings = v.InferOutput<typeof HomeDirectoryMappingsSchema>

export const PolicySchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type Policy = v.InferOutput<typeof PolicySchema>

export const PosixIdSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295))

export type PosixId = v.InferOutput<typeof PosixIdSchema>

export const SecondaryGidsSchema = v.pipe(v.array(PosixIdSchema), v.minLength(0), v.maxLength(16))

export type SecondaryGids = v.InferOutput<typeof SecondaryGidsSchema>

export const PosixProfileSchema = v.pipe(
  v.object({
    Uid: v.intersect([
      PosixIdSchema,
      v.pipe(v.any(), v.description('The POSIX user ID used for all EFS operations by this user.')),
    ]),
    Gid: v.intersect([
      PosixIdSchema,
      v.pipe(
        v.any(),
        v.description('The POSIX group ID used for all EFS operations by this user.'),
      ),
    ]),
    SecondaryGids: v.optional(
      v.intersect([
        SecondaryGidsSchema,
        v.pipe(
          v.any(),
          v.description('The secondary POSIX group IDs used for all EFS operations by this user.'),
        ),
      ]),
    ),
  }),
  v.description(
    "The full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon EFS file systems. The POSIX permissions that are set on files and directories in your file system determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
  ),
)

export type PosixProfile = v.InferOutput<typeof PosixProfileSchema>

export const RoleSchema = v.pipe(
  v.string(),
  v.regex(/arn:.*role\/.*/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const CreateAccessRequestSchema = v.object({
  HomeDirectory: v.optional(
    v.intersect([
      HomeDirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        ),
      ),
    ]),
  ),
  HomeDirectoryType: v.optional(
    v.intersect([
      HomeDirectoryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        ),
      ),
    ]),
  ),
  HomeDirectoryMappings: v.optional(
    v.intersect([
      HomeDirectoryMappingsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        ),
      ),
    ]),
  ),
  Policy: v.optional(
    v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Security Token Service API Reference</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  PosixProfile: v.optional(PosixProfileSchema),
  Role: v.intersect([
    RoleSchema,
    v.pipe(
      v.any(),
      v.description(
        "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
      ),
    ),
  ]),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
      ),
    ),
  ]),
  ExternalId: v.intersect([
    ExternalIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      ),
    ),
  ]),
})

export type CreateAccessRequest = v.InferOutput<typeof CreateAccessRequestSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const InternalServiceErrorSchema = v.any()

export type InternalServiceError = v.InferOutput<typeof InternalServiceErrorSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const ResourceExistsExceptionSchema = v.any()

export type ResourceExistsException = v.InferOutput<typeof ResourceExistsExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const AgreementIdSchema = v.pipe(v.string(), v.regex(/^a-([0-9a-f]{17})$/), v.codePoints(19))

export type AgreementId = v.InferOutput<typeof AgreementIdSchema>

export const CreateAgreementResponseSchema = v.object({
  AgreementId: v.intersect([
    AgreementIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier for the agreement. Use this ID for deleting, or updating an agreement, as well as in any other API calls that require that you specify the agreement ID.',
      ),
    ),
  ]),
})

export type CreateAgreementResponse = v.InferOutput<typeof CreateAgreementResponseSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^[\p{Graph}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(200),
)

export type Description = v.InferOutput<typeof DescriptionSchema>

export const ProfileIdSchema = v.pipe(v.string(), v.regex(/^p-([0-9a-f]{17})$/), v.codePoints(19))

export type ProfileId = v.InferOutput<typeof ProfileIdSchema>

export const AgreementStatusTypeSchema = v.picklist(['ACTIVE', 'INACTIVE'])

export type AgreementStatusType = v.InferOutput<typeof AgreementStatusTypeSchema>

export const TagKeySchema = v.pipe(v.string(), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      TagKeySchema,
      v.pipe(v.any(), v.description('The name assigned to the tag that you create.')),
    ]),
    Value: v.intersect([
      TagValueSchema,
      v.pipe(
        v.any(),
        v.description('Contains one or more values that you assigned to the key name you create.'),
      ),
    ]),
  }),
  v.description(
    'Creates a key-value pair for a specific resource. Tags are metadata that you can use to search for and group a resource for various purposes. You can apply tags to servers, users, and roles. A tag key can take more than one value. For example, to group servers for accounting purposes, you might create a tag called <code>Group</code> and assign the values <code>Research</code> and <code>Accounting</code> to that group.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50))

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateAgreementRequestSchema = v.object({
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A name or short description to identify the agreement. ')),
    ]),
  ),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server instance. This is the specific server that the agreement uses.',
      ),
    ),
  ]),
  LocalProfileId: v.intersect([
    ProfileIdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the AS2 local profile.')),
  ]),
  PartnerProfileId: v.intersect([
    ProfileIdSchema,
    v.pipe(
      v.any(),
      v.description('A unique identifier for the partner profile used in the agreement.'),
    ),
  ]),
  BaseDirectory: v.intersect([
    HomeDirectorySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The landing directory (folder) for files transferred by using the AS2 protocol.</p> <p>A <code>BaseDirectory</code> example is <code>/DOC-EXAMPLE-BUCKET/home/mydirectory</code>.</p>',
      ),
    ),
  ]),
  AccessRole: v.intersect([
    RoleSchema,
    v.pipe(
      v.any(),
      v.description(
        'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
      ),
    ),
  ]),
  Status: v.optional(
    v.intersect([
      AgreementStatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The status of the agreement. The agreement can be either <code>ACTIVE</code> or <code>INACTIVE</code>.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description('Key-value pairs that can be used to group and search for agreements.'),
      ),
    ]),
  ),
})

export type CreateAgreementRequest = v.InferOutput<typeof CreateAgreementRequestSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ConnectorIdSchema = v.pipe(v.string(), v.regex(/^c-([0-9a-f]{17})$/), v.codePoints(19))

export type ConnectorId = v.InferOutput<typeof ConnectorIdSchema>

export const CreateConnectorResponseSchema = v.object({
  ConnectorId: v.intersect([
    ConnectorIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier for the connector, returned after the API call succeeds.',
      ),
    ),
  ]),
})

export type CreateConnectorResponse = v.InferOutput<typeof CreateConnectorResponseSchema>

export const UrlSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type Url = v.InferOutput<typeof UrlSchema>

export const MessageSubjectSchema = v.pipe(
  v.string(),
  v.regex(/^[\p{Print}\p{Blank}]+/u),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type MessageSubject = v.InferOutput<typeof MessageSubjectSchema>

export const CompressionEnumSchema = v.picklist(['ZLIB', 'DISABLED'])

export type CompressionEnum = v.InferOutput<typeof CompressionEnumSchema>

export const EncryptionAlgSchema = v.picklist(['AES128_CBC', 'AES192_CBC', 'AES256_CBC', 'NONE'])

export type EncryptionAlg = v.InferOutput<typeof EncryptionAlgSchema>

export const SigningAlgSchema = v.picklist(['SHA256', 'SHA384', 'SHA512', 'SHA1', 'NONE'])

export type SigningAlg = v.InferOutput<typeof SigningAlgSchema>

export const MdnSigningAlgSchema = v.picklist([
  'SHA256',
  'SHA384',
  'SHA512',
  'SHA1',
  'NONE',
  'DEFAULT',
])

export type MdnSigningAlg = v.InferOutput<typeof MdnSigningAlgSchema>

export const MdnResponseSchema = v.picklist(['SYNC', 'NONE'])

export type MdnResponse = v.InferOutput<typeof MdnResponseSchema>

export const As2ConnectorConfigSchema = v.pipe(
  v.partial(
    v.object({
      LocalProfileId: v.intersect([
        ProfileIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the AS2 local profile.')),
      ]),
      PartnerProfileId: v.intersect([
        ProfileIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the partner profile for the connector.'),
        ),
      ]),
      MessageSubject: v.intersect([
        MessageSubjectSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used as the <code>Subject</code> HTTP header attribute in AS2 messages that are being sent with the connector.',
          ),
        ),
      ]),
      Compression: v.intersect([
        CompressionEnumSchema,
        v.pipe(v.any(), v.description('Specifies whether the AS2 file is compressed.')),
      ]),
      EncryptionAlgorithm: v.intersect([
        EncryptionAlgSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The algorithm that is used to encrypt the file.</p> <note> <p>You can only specify <code>NONE</code> if the URL for your connector uses HTTPS. This ensures that no traffic is sent in clear text.</p> </note>',
          ),
        ),
      ]),
      SigningAlgorithm: v.intersect([
        SigningAlgSchema,
        v.pipe(
          v.any(),
          v.description(
            'The algorithm that is used to sign the AS2 messages sent with the connector.',
          ),
        ),
      ]),
      MdnSigningAlgorithm: v.intersect([
        MdnSigningAlgSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The signing algorithm for the MDN response.</p> <note> <p>If set to DEFAULT (or not set at all), the value for <code>SigningAlgorithm</code> is used.</p> </note>',
          ),
        ),
      ]),
      MdnResponse: v.intersect([
        MdnResponseSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Used for outbound requests (from an Transfer Family server to a partner AS2 server) to determine whether the partner response for transfers is synchronous or asynchronous. Specify either of the following values:</p> <ul> <li> <p> <code>SYNC</code>: The system expects a synchronous MDN response, confirming that the file was transferred successfully (or not).</p> </li> <li> <p> <code>NONE</code>: Specifies that no MDN response is required.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the details for a connector object. The connector object is used for AS2 outbound processes, to connect the Transfer Family customer with the trading partner.',
  ),
)

export type As2ConnectorConfig = v.InferOutput<typeof As2ConnectorConfigSchema>

export const CreateConnectorRequestSchema = v.object({
  Url: v.intersect([
    UrlSchema,
    v.pipe(v.any(), v.description("The URL of the partner's AS2 endpoint.")),
  ]),
  As2Config: v.intersect([
    As2ConnectorConfigSchema,
    v.pipe(
      v.any(),
      v.description('A structure that contains the parameters for a connector object.'),
    ),
  ]),
  AccessRole: v.intersect([
    RoleSchema,
    v.pipe(
      v.any(),
      v.description(
        'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
      ),
    ),
  ]),
  LoggingRole: v.optional(
    v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Key-value pairs that can be used to group and search for connectors. Tags are metadata attached to connectors for any purpose.',
        ),
      ),
    ]),
  ),
})

export type CreateConnectorRequest = v.InferOutput<typeof CreateConnectorRequestSchema>

export const CreateProfileResponseSchema = v.object({
  ProfileId: v.intersect([
    ProfileIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The unique identifier for the AS2 profile, returned after the API call succeeds.',
      ),
    ),
  ]),
})

export type CreateProfileResponse = v.InferOutput<typeof CreateProfileResponseSchema>

export const As2IdSchema = v.pipe(
  v.string(),
  v.regex(/^[\p{Print}\s]*/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type As2Id = v.InferOutput<typeof As2IdSchema>

export const ProfileTypeSchema = v.picklist(['LOCAL', 'PARTNER'])

export type ProfileType = v.InferOutput<typeof ProfileTypeSchema>

export const CertificateIdSchema = v.pipe(
  v.string(),
  v.regex(/^cert-([0-9a-f]{17})$/),
  v.codePoints(22),
)

export type CertificateId = v.InferOutput<typeof CertificateIdSchema>

export const CertificateIdsSchema = v.array(CertificateIdSchema)

export type CertificateIds = v.InferOutput<typeof CertificateIdsSchema>

export const CreateProfileRequestSchema = v.object({
  As2Id: v.intersect([
    As2IdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
      ),
    ),
  ]),
  ProfileType: v.intersect([
    ProfileTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Determines the type of profile to create:</p> <ul> <li> <p>Specify <code>LOCAL</code> to create a local profile. A local profile represents the AS2-enabled Transfer Family server organization or party.</p> </li> <li> <p>Specify <code>PARTNER</code> to create a partner profile. A partner profile represents a remote organization, external to Transfer Family.</p> </li> </ul>',
      ),
    ),
  ]),
  CertificateIds: v.optional(
    v.intersect([
      CertificateIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description('Key-value pairs that can be used to group and search for AS2 profiles.'),
      ),
    ]),
  ),
})

export type CreateProfileRequest = v.InferOutput<typeof CreateProfileRequestSchema>

export const CreateServerResponseSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description('The service-assigned identifier of the server that is created.'),
    ),
  ]),
})

export type CreateServerResponse = v.InferOutput<typeof CreateServerResponseSchema>

export const CertificateSchema = v.pipe(v.string(), v.maxCodePoints(1600))

export type Certificate = v.InferOutput<typeof CertificateSchema>

export const DomainSchema = v.picklist(['S3', 'EFS'])

export type Domain = v.InferOutput<typeof DomainSchema>

export const AddressAllocationIdSchema = v.string()

export type AddressAllocationId = v.InferOutput<typeof AddressAllocationIdSchema>

export const AddressAllocationIdsSchema = v.array(AddressAllocationIdSchema)

export type AddressAllocationIds = v.InferOutput<typeof AddressAllocationIdsSchema>

export const SubnetIdSchema = v.string()

export type SubnetId = v.InferOutput<typeof SubnetIdSchema>

export const SubnetIdsSchema = v.array(SubnetIdSchema)

export type SubnetIds = v.InferOutput<typeof SubnetIdsSchema>

export const VpcEndpointIdSchema = v.pipe(
  v.string(),
  v.regex(/^vpce-[0-9a-f]{17}$/),
  v.codePoints(22),
)

export type VpcEndpointId = v.InferOutput<typeof VpcEndpointIdSchema>

export const VpcIdSchema = v.string()

export type VpcId = v.InferOutput<typeof VpcIdSchema>

export const SecurityGroupIdSchema = v.pipe(
  v.string(),
  v.regex(/^sg-[0-9a-f]{8,17}$/),
  v.minCodePoints(11),
  v.maxCodePoints(20),
)

export type SecurityGroupId = v.InferOutput<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = v.array(SecurityGroupIdSchema)

export type SecurityGroupIds = v.InferOutput<typeof SecurityGroupIdsSchema>

export const EndpointDetailsSchema = v.pipe(
  v.partial(
    v.object({
      AddressAllocationIds: v.intersect([
        AddressAllocationIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A list of address allocation IDs that are required to attach an Elastic IP address to your server's endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code> and it is only valid in the <code>UpdateServer</code> API.</p> </note>",
          ),
        ),
      ]),
      SubnetIds: v.intersect([
        SubnetIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of subnet IDs that are required to host your server endpoint in your VPC.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> </note>',
          ),
        ),
      ]),
      VpcEndpointId: v.intersect([
        VpcEndpointIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier of the VPC endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC_ENDPOINT</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> </note>',
          ),
        ),
      ]),
      VpcId: v.intersect([
        VpcIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The VPC identifier of the VPC in which a server's endpoint will be hosted.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> </note>",
          ),
        ),
      ]),
      SecurityGroupIds: v.intersect([
        SecurityGroupIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of security groups IDs that are available to attach to your server\'s endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> <p>You can edit the <code>SecurityGroupIds</code> property in the <a href="https://docs.aws.amazon.com/transfer/latest/userguide/API_UpdateServer.html">UpdateServer</a> API only if you are changing the <code>EndpointType</code> from <code>PUBLIC</code> or <code>VPC_ENDPOINT</code> to <code>VPC</code>. To change security groups associated with your server\'s VPC endpoint after creation, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyVpcEndpoint.html">ModifyVpcEndpoint</a> API.</p> </note>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "<p>The virtual private cloud (VPC) endpoint settings that are configured for your file transfer protocol-enabled server. With a VPC endpoint, you can restrict access to your server and resources only within your VPC. To control incoming internet traffic, invoke the <code>UpdateServer</code> API and attach an Elastic IP address to your server's endpoint.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> </note>",
  ),
)

export type EndpointDetails = v.InferOutput<typeof EndpointDetailsSchema>

export const EndpointTypeSchema = v.picklist(['PUBLIC', 'VPC', 'VPC_ENDPOINT'])

export type EndpointType = v.InferOutput<typeof EndpointTypeSchema>

export const HostKeySchema = v.pipe(v.string(), v.maxCodePoints(4096))

export type HostKey = v.InferOutput<typeof HostKeySchema>

export const DirectoryIdSchema = v.pipe(v.string(), v.regex(/^d-[0-9a-f]{10}$/), v.codePoints(12))

export type DirectoryId = v.InferOutput<typeof DirectoryIdSchema>

export const FunctionSchema = v.pipe(
  v.string(),
  v.regex(/^arn:[a-z-]+:lambda:.*$/),
  v.minCodePoints(1),
  v.maxCodePoints(170),
)

export type Function = v.InferOutput<typeof FunctionSchema>

export const IdentityProviderDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Url: v.intersect([
        UrlSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the location of the service endpoint used to authenticate users.',
          ),
        ),
      ]),
      InvocationRole: v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'Provides the type of <code>InvocationRole</code> used to authenticate the user account.',
          ),
        ),
      ]),
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier of the Directory Service directory that you want to stop sharing.',
          ),
        ),
      ]),
      Function: v.intersect([
        FunctionSchema,
        v.pipe(
          v.any(),
          v.description('The ARN for a lambda function to use for the Identity provider.'),
        ),
      ]),
    }),
  ),
  v.description(
    "Returns information related to the type of user authentication that is in use for a file transfer protocol-enabled server's users. A server can have only one method of authentication.",
  ),
)

export type IdentityProviderDetails = v.InferOutput<typeof IdentityProviderDetailsSchema>

export const IdentityProviderTypeSchema = v.pipe(
  v.picklist(['SERVICE_MANAGED', 'API_GATEWAY', 'AWS_DIRECTORY_SERVICE', 'AWS_LAMBDA']),
  v.description(
    "Returns information related to the type of user authentication that is in use for a file transfer protocol-enabled server's users. For <code>AWS_DIRECTORY_SERVICE</code> or <code>SERVICE_MANAGED</code> authentication, the Secure Shell (SSH) public keys are stored with a user on the server instance. For <code>API_GATEWAY</code> authentication, your custom authentication method is implemented by using an API call. The server can have only one method of authentication.",
  ),
)

export type IdentityProviderType = v.InferOutput<typeof IdentityProviderTypeSchema>

export const PostAuthenticationLoginBannerSchema = v.pipe(
  v.string(),
  v.regex(/[\x09-\x0D\x20-\x7E]*/),
  v.maxCodePoints(512),
)

export type PostAuthenticationLoginBanner = v.InferOutput<
  typeof PostAuthenticationLoginBannerSchema
>

export const PreAuthenticationLoginBannerSchema = v.pipe(
  v.string(),
  v.regex(/[\x09-\x0D\x20-\x7E]*/),
  v.maxCodePoints(512),
)

export type PreAuthenticationLoginBanner = v.InferOutput<typeof PreAuthenticationLoginBannerSchema>

export const ProtocolSchema = v.picklist(['SFTP', 'FTP', 'FTPS', 'AS2'])

export type Protocol = v.InferOutput<typeof ProtocolSchema>

export const ProtocolsSchema = v.pipe(v.array(ProtocolSchema), v.minLength(1), v.maxLength(4))

export type Protocols = v.InferOutput<typeof ProtocolsSchema>

export const PassiveIpSchema = v.pipe(v.string(), v.maxCodePoints(15))

export type PassiveIp = v.InferOutput<typeof PassiveIpSchema>

export const TlsSessionResumptionModeSchema = v.picklist(['DISABLED', 'ENABLED', 'ENFORCED'])

export type TlsSessionResumptionMode = v.InferOutput<typeof TlsSessionResumptionModeSchema>

export const SetStatOptionSchema = v.picklist(['DEFAULT', 'ENABLE_NO_OP'])

export type SetStatOption = v.InferOutput<typeof SetStatOptionSchema>

export const As2TransportSchema = v.literal('HTTP')

export type As2Transport = v.InferOutput<typeof As2TransportSchema>

export const As2TransportsSchema = v.pipe(v.array(As2TransportSchema), v.length(1))

export type As2Transports = v.InferOutput<typeof As2TransportsSchema>

export const ProtocolDetailsSchema = v.pipe(
  v.partial(
    v.object({
      PassiveIp: v.intersect([
        PassiveIpSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Indicates passive mode, for FTP and FTPS protocols. Enter a single IPv4 address, such as the public IP address of a firewall, router, or load balancer. For example: </p> <p> <code>aws transfer update-server --protocol-details PassiveIp=0.0.0.0</code> </p> <p>Replace <code>0.0.0.0</code> in the example above with the actual IP address you want to use.</p> <note> <p> If you change the <code>PassiveIp</code> value, you must stop and then restart your Transfer Family server for the change to take effect. For details on using passive mode (PASV) in a NAT environment, see <a href="http://aws.amazon.com/blogs/storage/configuring-your-ftps-server-behind-a-firewall-or-nat-with-aws-transfer-family/">Configuring your FTPS server behind a firewall or NAT with Transfer Family</a>. </p> </note> <p> <i>Special values</i> </p> <p>The <code>AUTO</code> and <code>0.0.0.0</code> are special values for the <code>PassiveIp</code> parameter. The value <code>PassiveIp=AUTO</code> is assigned by default to FTP and FTPS type servers. In this case, the server automatically responds with one of the endpoint IPs within the PASV response. <code>PassiveIp=0.0.0.0</code> has a more unique application for its usage. For example, if you have a High Availability (HA) Network Load Balancer (NLB) environment, where you have 3 subnets, you can only specify a single IP address using the <code>PassiveIp</code> parameter. This reduces the effectiveness of having High Availability. In this case, you can specify <code>PassiveIp=0.0.0.0</code>. This tells the client to use the same IP address as the Control connection and utilize all AZs for their connections. Note, however, that not all FTP clients support the <code>PassiveIp=0.0.0.0</code> response. FileZilla and WinSCP do support it. If you are using other clients, check to see if your client supports the <code>PassiveIp=0.0.0.0</code> response.</p>',
          ),
        ),
      ]),
      TlsSessionResumptionMode: v.intersect([
        TlsSessionResumptionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A property used with Transfer Family servers that use the FTPS protocol. TLS Session Resumption provides a mechanism to resume or share a negotiated secret key between the control and data connection for an FTPS session. <code>TlsSessionResumptionMode</code> determines whether or not the server resumes recent, negotiated sessions through a unique session ID. This property is available during <code>CreateServer</code> and <code>UpdateServer</code> calls. If a <code>TlsSessionResumptionMode</code> value is not specified during <code>CreateServer</code>, it is set to <code>ENFORCED</code> by default.</p> <ul> <li> <p> <code>DISABLED</code>: the server does not process TLS session resumption client requests and creates a new TLS session for each request. </p> </li> <li> <p> <code>ENABLED</code>: the server processes and accepts clients that are performing TLS session resumption. The server doesn't reject client data connections that do not perform the TLS session resumption client processing.</p> </li> <li> <p> <code>ENFORCED</code>: the server processes and accepts clients that are performing TLS session resumption. The server rejects client data connections that do not perform the TLS session resumption client processing. Before you set the value to <code>ENFORCED</code>, test your clients.</p> <note> <p>Not all FTPS clients perform TLS session resumption. So, if you choose to enforce TLS session resumption, you prevent any connections from FTPS clients that don't perform the protocol negotiation. To determine whether or not you can use the <code>ENFORCED</code> value, you need to test your clients.</p> </note> </li> </ul>",
          ),
        ),
      ]),
      SetStatOption: v.intersect([
        SetStatOptionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Use the <code>SetStatOption</code> to ignore the error that is generated when the client attempts to use <code>SETSTAT</code> on a file you are uploading to an S3 bucket.</p> <p>Some SFTP file transfer clients can attempt to change the attributes of remote files, including timestamp and permissions, using commands, such as <code>SETSTAT</code> when uploading the file. However, these commands are not compatible with object storage systems, such as Amazon S3. Due to this incompatibility, file uploads from these clients can result in errors even when the file is otherwise successfully uploaded.</p> <p>Set the value to <code>ENABLE_NO_OP</code> to have the Transfer Family server ignore the <code>SETSTAT</code> command, and upload files without needing to make any changes to your SFTP client. While the <code>SetStatOption</code> <code>ENABLE_NO_OP</code> setting ignores the error, it does generate a log entry in Amazon CloudWatch Logs, so you can determine when the client is making a <code>SETSTAT</code> call.</p> <note> <p>If you want to preserve the original timestamp for your file, and modify other file attributes using <code>SETSTAT</code>, you can use Amazon EFS as backend storage with Transfer Family.</p> </note>',
          ),
        ),
      ]),
      As2Transports: v.intersect([
        As2TransportsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates the transport method for the AS2 messages. Currently, only HTTP is supported.',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The protocol settings that are configured for your server. '),
)

export type ProtocolDetails = v.InferOutput<typeof ProtocolDetailsSchema>

export const SecurityPolicyNameSchema = v.pipe(
  v.string(),
  v.regex(/TransferSecurityPolicy-.+/),
  v.maxCodePoints(100),
)

export type SecurityPolicyName = v.InferOutput<typeof SecurityPolicyNameSchema>

export const WorkflowIdSchema = v.pipe(v.string(), v.regex(/^w-([a-z0-9]{17})$/), v.codePoints(19))

export type WorkflowId = v.InferOutput<typeof WorkflowIdSchema>

export const WorkflowDetailSchema = v.pipe(
  v.object({
    WorkflowId: v.intersect([
      WorkflowIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
    ]),
    ExecutionRole: v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'Includes the necessary permissions for S3, EFS, and Lambda operations that Transfer can assume, so that all workflow steps can operate on the required resources',
        ),
      ),
    ]),
  }),
  v.description(
    "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
  ),
)

export type WorkflowDetail = v.InferOutput<typeof WorkflowDetailSchema>

export const OnUploadWorkflowDetailsSchema = v.pipe(v.array(WorkflowDetailSchema), v.maxLength(1))

export type OnUploadWorkflowDetails = v.InferOutput<typeof OnUploadWorkflowDetailsSchema>

export const OnPartialUploadWorkflowDetailsSchema = v.pipe(
  v.array(WorkflowDetailSchema),
  v.maxLength(1),
)

export type OnPartialUploadWorkflowDetails = v.InferOutput<
  typeof OnPartialUploadWorkflowDetailsSchema
>

export const WorkflowDetailsSchema = v.pipe(
  v.partial(
    v.object({
      OnUpload: v.intersect([
        OnUploadWorkflowDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A trigger that starts a workflow: the workflow begins to execute after a file is uploaded.</p> <p>To remove an associated workflow from a server, you can provide an empty <code>OnUpload</code> object, as in the following example.</p> <p> <code>aws transfer update-server --server-id s-01234567890abcdef --workflow-details \'{"OnUpload":[]}\'</code> </p>',
          ),
        ),
      ]),
      OnPartialUpload: v.intersect([
        OnPartialUploadWorkflowDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A trigger that starts a workflow if a file is only partially uploaded. You can attach a workflow to a server that executes whenever there is a partial upload.</p> <p>A <i>partial upload</i> occurs when a file is open when the session disconnects.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Container for the <code>WorkflowDetail</code> data type. It is used by actions that trigger a workflow to begin execution.',
  ),
)

export type WorkflowDetails = v.InferOutput<typeof WorkflowDetailsSchema>

export const CreateServerRequestSchema = v.partial(
  v.object({
    Certificate: v.intersect([
      CertificateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the Certificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.</p> <p>To request a new public certificate, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate</a> in the <i>Certificate Manager User Guide</i>.</p> <p>To import an existing certificate into ACM, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates into ACM</a> in the <i>Certificate Manager User Guide</i>.</p> <p>To request a private certificate to use FTPS through private IP addresses, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-private.html">Request a private certificate</a> in the <i>Certificate Manager User Guide</i>.</p> <p>Certificates with the following cryptographic algorithms and key sizes are supported:</p> <ul> <li> <p>2048-bit RSA (RSA_2048)</p> </li> <li> <p>4096-bit RSA (RSA_4096)</p> </li> <li> <p>Elliptic Prime Curve 256 bit (EC_prime256v1)</p> </li> <li> <p>Elliptic Prime Curve 384 bit (EC_secp384r1)</p> </li> <li> <p>Elliptic Prime Curve 521 bit (EC_secp521r1)</p> </li> </ul> <note> <p>The certificate must be a valid SSL/TLS X.509 version 3 certificate with FQDN or IP address specified and information about the issuer.</p> </note>',
        ),
      ),
    ]),
    Domain: v.intersect([
      DomainSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The domain of the storage system that is used for file transfers. There are two domains available: Amazon Simple Storage Service (Amazon S3) and Amazon Elastic File System (Amazon EFS). The default value is S3.</p> <note> <p>After the server is created, the domain cannot be changed.</p> </note>',
        ),
      ),
    ]),
    EndpointDetails: v.intersect([
      EndpointDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
        ),
      ),
    ]),
    EndpointType: v.intersect([
      EndpointTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of endpoint that you want your server to use. You can choose to make your server's endpoint publicly accessible (PUBLIC) or host it inside your VPC. With an endpoint that is hosted in a VPC, you can restrict access to your server and resources only within your VPC or choose to make it internet facing by attaching Elastic IP addresses directly to it.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Services account if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Services account on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> <p>It is recommended that you use <code>VPC</code> as the <code>EndpointType</code>. With this endpoint type, you have the option to directly associate up to three Elastic IPv4 addresses (BYO IP included) with your server's endpoint and use VPC security groups to restrict traffic by the client's public IP address. This is not possible with <code>EndpointType</code> set to <code>VPC_ENDPOINT</code>.</p> </note>",
        ),
      ),
    ]),
    HostKey: v.intersect([
      HostKeySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The RSA, ECDSA, or ED25519 private key to use for your SFTP-enabled server. You can add multiple host keys, in case you want to rotate keys, or have a set of active keys that use different algorithms.</p> <p>Use the following command to generate an RSA 2048 bit key with no passphrase:</p> <p> <code>ssh-keygen -t rsa -b 2048 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Use a minimum value of 2048 for the <code>-b</code> option. You can create a stronger key by using 3072 or 4096.</p> <p>Use the following command to generate an ECDSA 256 bit key with no passphrase:</p> <p> <code>ssh-keygen -t ecdsa -b 256 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Valid values for the <code>-b</code> option for ECDSA are 256, 384, and 521.</p> <p>Use the following command to generate an ED25519 key with no passphrase:</p> <p> <code>ssh-keygen -t ed25519 -N "" -f my-new-server-key</code>.</p> <p>For all of these commands, you can replace <i>my-new-server-key</i> with a string of your choice.</p> <important> <p>If you aren\'t planning to migrate existing users from an existing SFTP-enabled server to a new server, don\'t update the host key. Accidentally changing a server\'s host key can be disruptive.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/edit-server-config.html#configuring-servers-change-host-key">Manage host keys for your SFTP-enabled server</a> in the <i>Transfer Family User Guide</i>.</p>',
        ),
      ),
    ]),
    IdentityProviderDetails: v.intersect([
      IdentityProviderDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required when <code>IdentityProviderType</code> is set to <code>AWS_DIRECTORY_SERVICE</code> or <code>API_GATEWAY</code>. Accepts an array containing all of the information required to use a directory in <code>AWS_DIRECTORY_SERVICE</code> or invoke a customer-supplied authentication API, including the API Gateway URL. Not required when <code>IdentityProviderType</code> is set to <code>SERVICE_MANAGED</code>.',
        ),
      ),
    ]),
    IdentityProviderType: v.intersect([
      IdentityProviderTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
        ),
      ),
    ]),
    LoggingRole: v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
        ),
      ),
    ]),
    PostAuthenticationLoginBanner: v.intersect([
      PostAuthenticationLoginBannerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
        ),
      ),
    ]),
    PreAuthenticationLoginBanner: v.intersect([
      PreAuthenticationLoginBannerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
        ),
      ),
    ]),
    Protocols: v.intersect([
      ProtocolsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
        ),
      ),
    ]),
    ProtocolDetails: v.intersect([
      ProtocolDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
        ),
      ),
    ]),
    SecurityPolicyName: v.intersect([
      SecurityPolicyNameSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the name of the security policy that is attached to the server.'),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description('Key-value pairs that can be used to group and search for servers.'),
      ),
    ]),
    WorkflowDetails: v.intersect([
      WorkflowDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
        ),
      ),
    ]),
  }),
)

export type CreateServerRequest = v.InferOutput<typeof CreateServerRequestSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const UserNameSchema = v.pipe(
  v.string(),
  v.regex(/^[\w][\w@.-]{2,99}$/),
  v.minCodePoints(3),
  v.maxCodePoints(100),
)

export type UserName = v.InferOutput<typeof UserNameSchema>

export const CreateUserResponseSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(v.any(), v.description('The identifier of the server that the user is attached to.')),
  ]),
  UserName: v.intersect([
    UserNameSchema,
    v.pipe(
      v.any(),
      v.description('A unique string that identifies a user account associated with a server.'),
    ),
  ]),
})

export type CreateUserResponse = v.InferOutput<typeof CreateUserResponseSchema>

export const SshPublicKeyBodySchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type SshPublicKeyBody = v.InferOutput<typeof SshPublicKeyBodySchema>

export const CreateUserRequestSchema = v.object({
  HomeDirectory: v.optional(
    v.intersect([
      HomeDirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        ),
      ),
    ]),
  ),
  HomeDirectoryType: v.optional(
    v.intersect([
      HomeDirectoryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        ),
      ),
    ]),
  ),
  HomeDirectoryMappings: v.optional(
    v.intersect([
      HomeDirectoryMappingsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock your user down to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the HomeDirectory parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        ),
      ),
    ]),
  ),
  Policy: v.optional(
    v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web Services Security Token Service API Reference</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  PosixProfile: v.optional(
    v.intersect([
      PosixProfileSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon EFS file systems. The POSIX permissions that are set on files and directories in Amazon EFS determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
        ),
      ),
    ]),
  ),
  Role: v.intersect([
    RoleSchema,
    v.pipe(
      v.any(),
      v.description(
        "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
      ),
    ),
  ]),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
      ),
    ),
  ]),
  SshPublicKeyBody: v.optional(
    v.intersect([
      SshPublicKeyBodySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The public portion of the Secure Shell (SSH) key used to authenticate the user to the server.</p> <p>The three standard SSH public key format elements are <code>&lt;key type&gt;</code>, <code>&lt;body base64&gt;</code>, and an optional <code>&lt;comment&gt;</code>, with spaces between each element.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p> <ul> <li> <p>For RSA keys, the key type is <code>ssh-rsa</code>.</p> </li> <li> <p>For ED25519 keys, the key type is <code>ssh-ed25519</code>.</p> </li> <li> <p>For ECDSA keys, the key type is either <code>ecdsa-sha2-nistp256</code>, <code>ecdsa-sha2-nistp384</code>, or <code>ecdsa-sha2-nistp521</code>, depending on the size of the key you generated.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Key-value pairs that can be used to group and search for users. Tags are metadata attached to users for any purpose.',
        ),
      ),
    ]),
  ),
  UserName: v.intersect([
    UserNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "A unique string that identifies a user and is associated with a <code>ServerId</code>. This user name must be a minimum of 3 and a maximum of 100 characters long. The following are valid characters: a-z, A-Z, 0-9, underscore '_', hyphen '-', period '.', and at sign '@'. The user name can't start with a hyphen, period, or at sign.",
      ),
    ),
  ]),
})

export type CreateUserRequest = v.InferOutput<typeof CreateUserRequestSchema>

export const CreateWorkflowResponseSchema = v.object({
  WorkflowId: v.intersect([
    WorkflowIdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
  ]),
})

export type CreateWorkflowResponse = v.InferOutput<typeof CreateWorkflowResponseSchema>

export const WorkflowDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^[\w- ]*$/),
  v.maxCodePoints(256),
)

export type WorkflowDescription = v.InferOutput<typeof WorkflowDescriptionSchema>

export const WorkflowStepTypeSchema = v.picklist(['COPY', 'CUSTOM', 'TAG', 'DELETE', 'DECRYPT'])

export type WorkflowStepType = v.InferOutput<typeof WorkflowStepTypeSchema>

export const WorkflowStepNameSchema = v.pipe(v.string(), v.regex(/^[\w-]*$/), v.maxCodePoints(30))

export type WorkflowStepName = v.InferOutput<typeof WorkflowStepNameSchema>

export const S3BucketSchema = v.pipe(
  v.string(),
  v.regex(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/),
  v.minCodePoints(3),
  v.maxCodePoints(63),
)

export type S3Bucket = v.InferOutput<typeof S3BucketSchema>

export const S3KeySchema = v.pipe(v.string(), v.regex(/[\P{M}\p{M}]*/u), v.maxCodePoints(1024))

export type S3Key = v.InferOutput<typeof S3KeySchema>

export const S3InputFileLocationSchema = v.pipe(
  v.partial(
    v.object({
      Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(v.any(), v.description('Specifies the S3 bucket for the customer input file.')),
      ]),
      Key: v.intersect([
        S3KeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The name assigned to the file when it was created in Amazon S3. You use the object key to retrieve the object.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Specifies the customer input Amazon S3 file location. If it is used inside <code>copyStepDetails.DestinationFileLocation</code>, it should be the S3 copy destination.</p> <p> You need to provide the bucket and key. The key can represent either a path or a file. This is determined by whether or not you end the key value with the forward slash (/) character. If the final character is "/", then your file is copied to the folder, and its name does not change. If, rather, the final character is alphanumeric, your uploaded file is renamed to the path value. In this case, if a file with that name already exists, it is overwritten. </p> <p>For example, if your path is <code>shared-files/bob/</code>, your uploaded files are copied to the <code>shared-files/bob/</code>, folder. If your path is <code>shared-files/today</code>, each uploaded file is copied to the <code>shared-files</code> folder and named <code>today</code>: each upload overwrites the previous version of the <i>bob</i> file.</p>',
  ),
)

export type S3InputFileLocation = v.InferOutput<typeof S3InputFileLocationSchema>

export const EfsFileSystemIdSchema = v.pipe(
  v.string(),
  v.regex(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\/fsap|file-system\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$/,
  ),
  v.maxCodePoints(128),
)

export type EfsFileSystemId = v.InferOutput<typeof EfsFileSystemIdSchema>

export const EfsPathSchema = v.pipe(
  v.string(),
  v.regex(/^[^\x00]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(65536),
)

export type EfsPath = v.InferOutput<typeof EfsPathSchema>

export const EfsFileLocationSchema = v.pipe(
  v.partial(
    v.object({
      FileSystemId: v.intersect([
        EfsFileSystemIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier of the file system, assigned by Amazon EFS.'),
        ),
      ]),
      Path: v.intersect([
        EfsPathSchema,
        v.pipe(v.any(), v.description('The pathname for the folder being used by a workflow.')),
      ]),
    }),
  ),
  v.description(
    "<p>Specifies the details for the file location for the file that's being used in the workflow. Only applicable if you are using Amazon Elastic File Systems (Amazon EFS) for storage.</p> <p> </p>",
  ),
)

export type EfsFileLocation = v.InferOutput<typeof EfsFileLocationSchema>

export const InputFileLocationSchema = v.pipe(
  v.partial(
    v.object({
      S3FileLocation: v.intersect([
        S3InputFileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the details for the Amazon S3 file that's being copied or decrypted.",
          ),
        ),
      ]),
      EfsFileLocation: v.intersect([
        EfsFileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the details for the Amazon Elastic File System (Amazon EFS) file that's being decrypted.",
          ),
        ),
      ]),
    }),
  ),
  v.description("Specifies the location for the file that's being processed."),
)

export type InputFileLocation = v.InferOutput<typeof InputFileLocationSchema>

export const OverwriteExistingSchema = v.picklist(['TRUE', 'FALSE'])

export type OverwriteExisting = v.InferOutput<typeof OverwriteExistingSchema>

export const SourceFileLocationSchema = v.pipe(
  v.string(),
  v.regex(/^\$\{(\w+.)+\w+\}$/),
  v.maxCodePoints(256),
)

export type SourceFileLocation = v.InferOutput<typeof SourceFileLocationSchema>

export const CopyStepDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        WorkflowStepNameSchema,
        v.pipe(v.any(), v.description('The name of the step, used as an identifier.')),
      ]),
      DestinationFileLocation: v.intersect([
        InputFileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the location for the file being copied. Use <code>${Transfer:username}</code> or <code>${Transfer:UploadDate}</code> in this field to parametrize the destination prefix by username or uploaded date.</p> <ul> <li> <p>Set the value of <code>DestinationFileLocation</code> to <code>${Transfer:username}</code> to copy uploaded files to an Amazon S3 bucket that is prefixed with the name of the Transfer Family user that uploaded the file.</p> </li> <li> <p>Set the value of <code>DestinationFileLocation</code> to <code>${Transfer:UploadDate}</code> to copy uploaded files to an Amazon S3 bucket that is prefixed with the date of the upload.</p> <note> <p>The system resolves <code>UploadDate</code> to a date format of <i>YYYY-MM-DD</i>, based on the date the file is uploaded.</p> </note> </li> </ul>',
          ),
        ),
      ]),
      OverwriteExisting: v.intersect([
        OverwriteExistingSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.',
          ),
        ),
      ]),
      SourceFileLocation: v.intersect([
        SourceFileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Each step type has its own <code>StepDetails</code> structure.'),
)

export type CopyStepDetails = v.InferOutput<typeof CopyStepDetailsSchema>

export const CustomStepTargetSchema = v.pipe(
  v.string(),
  v.regex(/arn:[a-z-]+:lambda:.*$/),
  v.maxCodePoints(170),
)

export type CustomStepTarget = v.InferOutput<typeof CustomStepTargetSchema>

export const CustomStepTimeoutSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1800),
)

export type CustomStepTimeoutSeconds = v.InferOutput<typeof CustomStepTimeoutSecondsSchema>

export const CustomStepDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        WorkflowStepNameSchema,
        v.pipe(v.any(), v.description('The name of the step, used as an identifier.')),
      ]),
      Target: v.intersect([
        CustomStepTargetSchema,
        v.pipe(v.any(), v.description('The ARN for the lambda function that is being called.')),
      ]),
      TimeoutSeconds: v.intersect([
        CustomStepTimeoutSecondsSchema,
        v.pipe(v.any(), v.description('Timeout, in seconds, for the step.')),
      ]),
      SourceFileLocation: v.intersect([
        SourceFileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Each step type has its own <code>StepDetails</code> structure.'),
)

export type CustomStepDetails = v.InferOutput<typeof CustomStepDetailsSchema>

export const DeleteStepDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        WorkflowStepNameSchema,
        v.pipe(v.any(), v.description('The name of the step, used as an identifier.')),
      ]),
      SourceFileLocation: v.intersect([
        SourceFileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The name of the step, used to identify the delete step.'),
)

export type DeleteStepDetails = v.InferOutput<typeof DeleteStepDetailsSchema>

export const S3TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type S3TagKey = v.InferOutput<typeof S3TagKeySchema>

export const S3TagValueSchema = v.pipe(
  v.string(),
  v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  v.maxCodePoints(256),
)

export type S3TagValue = v.InferOutput<typeof S3TagValueSchema>

export const S3TagSchema = v.pipe(
  v.object({
    Key: v.intersect([
      S3TagKeySchema,
      v.pipe(v.any(), v.description('The name assigned to the tag that you create.')),
    ]),
    Value: v.intersect([
      S3TagValueSchema,
      v.pipe(v.any(), v.description('The value that corresponds to the key.')),
    ]),
  }),
  v.description(
    'Specifies the key-value pair that are assigned to a file during the execution of a Tagging step.',
  ),
)

export type S3Tag = v.InferOutput<typeof S3TagSchema>

export const S3TagsSchema = v.pipe(v.array(S3TagSchema), v.minLength(1), v.maxLength(10))

export type S3Tags = v.InferOutput<typeof S3TagsSchema>

export const TagStepDetailsSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        WorkflowStepNameSchema,
        v.pipe(v.any(), v.description('The name of the step, used as an identifier.')),
      ]),
      Tags: v.intersect([
        S3TagsSchema,
        v.pipe(v.any(), v.description('Array that contains from 1 to 10 key/value pairs.')),
      ]),
      SourceFileLocation: v.intersect([
        SourceFileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Each step type has its own <code>StepDetails</code> structure.</p> <p>The key/value pairs used to tag a file during the execution of a workflow step.</p>',
  ),
)

export type TagStepDetails = v.InferOutput<typeof TagStepDetailsSchema>

export const EncryptionTypeSchema = v.literal('PGP')

export type EncryptionType = v.InferOutput<typeof EncryptionTypeSchema>

export const DecryptStepDetailsSchema = v.pipe(
  v.object({
    Name: v.optional(
      v.intersect([
        WorkflowStepNameSchema,
        v.pipe(v.any(), v.description('The name of the step, used as an identifier.')),
      ]),
    ),
    Type: v.intersect([
      EncryptionTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of encryption used. Currently, this value must be <code>PGP</code>.',
        ),
      ),
    ]),
    SourceFileLocation: v.optional(
      v.intersect([
        SourceFileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    OverwriteExisting: v.optional(
      v.intersect([
        OverwriteExistingSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.',
          ),
        ),
      ]),
    ),
    DestinationFileLocation: InputFileLocationSchema,
  }),
  v.description('Each step type has its own <code>StepDetails</code> structure.'),
)

export type DecryptStepDetails = v.InferOutput<typeof DecryptStepDetailsSchema>

export const WorkflowStepSchema = v.pipe(
  v.partial(
    v.object({
      Type: v.intersect([
        WorkflowStepTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Currently, the following step types are supported. </p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul>',
          ),
        ),
      ]),
      CopyStepDetails: v.intersect([
        CopyStepDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Details for a step that performs a file copy.</p> <p> Consists of the following values: </p> <ul> <li> <p>A description</p> </li> <li> <p>An Amazon S3 location for the destination of the file copy.</p> </li> <li> <p>A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      CustomStepDetails: v.intersect([
        CustomStepDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Details for a step that invokes an Lambda function.</p> <p>Consists of the Lambda function's name, target, and timeout (in seconds). </p>",
          ),
        ),
      ]),
      DeleteStepDetails: v.intersect([
        DeleteStepDetailsSchema,
        v.pipe(v.any(), v.description('Details for a step that deletes the file.')),
      ]),
      TagStepDetails: v.intersect([
        TagStepDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Details for a step that creates one or more tags.</p> <p>You specify one or more tags. Each tag contains a key-value pair.</p>',
          ),
        ),
      ]),
      DecryptStepDetails: v.intersect([
        DecryptStepDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Details for a step that decrypts an encrypted file.</p> <p>Consists of the following values:</p> <ul> <li> <p>A descriptive name</p> </li> <li> <p>An Amazon S3 or Amazon Elastic File System (Amazon EFS) location for the source file to decrypt.</p> </li> <li> <p>An S3 or Amazon EFS location for the destination of the file decryption.</p> </li> <li> <p>A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.</p> </li> <li> <p>The type of encryption that's used. Currently, only PGP encryption is supported.</p> </li> </ul>",
          ),
        ),
      ]),
    }),
  ),
  v.description('The basic building block of a workflow.'),
)

export type WorkflowStep = v.InferOutput<typeof WorkflowStepSchema>

export const WorkflowStepsSchema = v.pipe(v.array(WorkflowStepSchema), v.maxLength(8))

export type WorkflowSteps = v.InferOutput<typeof WorkflowStepsSchema>

export const CreateWorkflowRequestSchema = v.object({
  Description: v.optional(
    v.intersect([
      WorkflowDescriptionSchema,
      v.pipe(v.any(), v.description('A textual description for the workflow.')),
    ]),
  ),
  Steps: v.intersect([
    WorkflowStepsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Specifies the details for the steps that are in the specified workflow.</p> <p> The <code>TYPE</code> specifies which of the following actions is being taken for this step. </p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul> <note> <p> Currently, copying and tagging are supported only on S3. </p> </note> <p> For file location, you specify either the Amazon S3 bucket and key, or the Amazon EFS file system ID and path. </p>',
      ),
    ),
  ]),
  OnExceptionSteps: v.optional(
    v.intersect([
      WorkflowStepsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the steps (actions) to take if errors are encountered during execution of the workflow.</p> <note> <p>For custom steps, the lambda function needs to send <code>FAILURE</code> to the call back API to kick off the exception steps. Additionally, if the lambda does not send <code>SUCCESS</code> before it times out, the exception steps are executed.</p> </note>',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Key-value pairs that can be used to group and search for workflows. Tags are metadata attached to workflows for any purpose.',
        ),
      ),
    ]),
  ),
})

export type CreateWorkflowRequest = v.InferOutput<typeof CreateWorkflowRequestSchema>

export const DeleteAccessRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server that has this user assigned.',
      ),
    ),
  ]),
  ExternalId: v.intersect([
    ExternalIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      ),
    ),
  ]),
})

export type DeleteAccessRequest = v.InferOutput<typeof DeleteAccessRequestSchema>

export const DeleteAgreementRequestSchema = v.object({
  AgreementId: v.intersect([
    AgreementIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      ),
    ),
  ]),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description('The server identifier associated with the agreement that you are deleting.'),
    ),
  ]),
})

export type DeleteAgreementRequest = v.InferOutput<typeof DeleteAgreementRequestSchema>

export const DeleteCertificateRequestSchema = v.object({
  CertificateId: v.intersect([
    CertificateIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the certificate object that you are deleting.'),
    ),
  ]),
})

export type DeleteCertificateRequest = v.InferOutput<typeof DeleteCertificateRequestSchema>

export const DeleteConnectorRequestSchema = v.object({
  ConnectorId: v.intersect([
    ConnectorIdSchema,
    v.pipe(v.any(), v.description('The unique identifier for the connector.')),
  ]),
})

export type DeleteConnectorRequest = v.InferOutput<typeof DeleteConnectorRequestSchema>

export const HostKeyIdSchema = v.pipe(
  v.string(),
  v.regex(/^hostkey-[0-9a-f]{17}$/),
  v.codePoints(25),
)

export type HostKeyId = v.InferOutput<typeof HostKeyIdSchema>

export const DeleteHostKeyRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the server that contains the host key that you are deleting.',
      ),
    ),
  ]),
  HostKeyId: v.intersect([
    HostKeyIdSchema,
    v.pipe(v.any(), v.description('The identifier of the host key that you are deleting.')),
  ]),
})

export type DeleteHostKeyRequest = v.InferOutput<typeof DeleteHostKeyRequestSchema>

export const DeleteProfileRequestSchema = v.object({
  ProfileId: v.intersect([
    ProfileIdSchema,
    v.pipe(v.any(), v.description('The identifier of the profile that you are deleting.')),
  ]),
})

export type DeleteProfileRequest = v.InferOutput<typeof DeleteProfileRequestSchema>

export const DeleteServerRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(v.any(), v.description('A unique system-assigned identifier for a server instance.')),
  ]),
})

export type DeleteServerRequest = v.InferOutput<typeof DeleteServerRequestSchema>

export const SshPublicKeyIdSchema = v.pipe(
  v.string(),
  v.regex(/^key-[0-9a-f]{17}$/),
  v.codePoints(21),
)

export type SshPublicKeyId = v.InferOutput<typeof SshPublicKeyIdSchema>

export const DeleteSshPublicKeyRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a file transfer protocol-enabled server instance that has the user assigned to it.',
      ),
    ),
  ]),
  SshPublicKeyId: v.intersect([
    SshPublicKeyIdSchema,
    v.pipe(
      v.any(),
      v.description("A unique identifier used to reference your user's specific SSH key."),
    ),
  ]),
  UserName: v.intersect([
    UserNameSchema,
    v.pipe(
      v.any(),
      v.description('A unique string that identifies a user whose public key is being deleted.'),
    ),
  ]),
})

export type DeleteSshPublicKeyRequest = v.InferOutput<typeof DeleteSshPublicKeyRequestSchema>

export const DeleteUserRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server instance that has the user assigned to it.',
      ),
    ),
  ]),
  UserName: v.intersect([
    UserNameSchema,
    v.pipe(
      v.any(),
      v.description('A unique string that identifies a user that is being deleted from a server.'),
    ),
  ]),
})

export type DeleteUserRequest = v.InferOutput<typeof DeleteUserRequestSchema>

export const DeleteWorkflowRequestSchema = v.object({
  WorkflowId: v.intersect([
    WorkflowIdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
  ]),
})

export type DeleteWorkflowRequest = v.InferOutput<typeof DeleteWorkflowRequestSchema>

export const DescribedAccessSchema = v.pipe(
  v.partial(
    v.object({
      HomeDirectory: v.intersect([
        HomeDirectorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
          ),
        ),
      ]),
      HomeDirectoryMappings: v.intersect([
        HomeDirectoryMappingsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>In most cases, you can use this value instead of the session policy to lock down the associated access to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p>',
          ),
        ),
      ]),
      HomeDirectoryType: v.intersect([
        HomeDirectoryTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
          ),
        ),
      ]),
      Policy: v.intersect([
        PolicySchema,
        v.pipe(
          v.any(),
          v.description(
            "A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user's access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.",
          ),
        ),
      ]),
      PosixProfile: PosixProfileSchema,
      Role: v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
          ),
        ),
      ]),
      ExternalId: v.intersect([
        ExternalIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Describes the properties of the access that was specified.'),
)

export type DescribedAccess = v.InferOutput<typeof DescribedAccessSchema>

export const DescribeAccessResponseSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server that has this access assigned.',
      ),
    ),
  ]),
  Access: v.intersect([
    DescribedAccessSchema,
    v.pipe(
      v.any(),
      v.description('The external identifier of the server that the access is attached to.'),
    ),
  ]),
})

export type DescribeAccessResponse = v.InferOutput<typeof DescribeAccessResponseSchema>

export const DescribeAccessRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server that has this access assigned.',
      ),
    ),
  ]),
  ExternalId: v.intersect([
    ExternalIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      ),
    ),
  ]),
})

export type DescribeAccessRequest = v.InferOutput<typeof DescribeAccessRequestSchema>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:.*/),
  v.minCodePoints(20),
  v.maxCodePoints(1600),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const DescribedAgreementSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The unique Amazon Resource Name (ARN) for the agreement.')),
    ]),
    AgreementId: v.optional(
      v.intersect([
        AgreementIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description("The name or short description that's used to identify the agreement."),
        ),
      ]),
    ),
    Status: v.optional(
      v.intersect([
        AgreementStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current status of the agreement, either <code>ACTIVE</code> or <code>INACTIVE</code>.',
          ),
        ),
      ]),
    ),
    ServerId: v.optional(
      v.intersect([
        ServerIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A system-assigned unique identifier for a server instance. This identifier indicates the specific server that the agreement uses.',
          ),
        ),
      ]),
    ),
    LocalProfileId: v.optional(
      v.intersect([
        ProfileIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the AS2 local profile.')),
      ]),
    ),
    PartnerProfileId: v.optional(
      v.intersect([
        ProfileIdSchema,
        v.pipe(
          v.any(),
          v.description('A unique identifier for the partner profile used in the agreement.'),
        ),
      ]),
    ),
    BaseDirectory: v.optional(
      v.intersect([
        HomeDirectorySchema,
        v.pipe(
          v.any(),
          v.description(
            'The landing directory (folder) for files that are transferred by using the AS2 protocol.',
          ),
        ),
      ]),
    ),
    AccessRole: v.optional(
      v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Key-value pairs that can be used to group and search for agreements.'),
        ),
      ]),
    ),
  }),
  v.description('Describes the properties of an agreement.'),
)

export type DescribedAgreement = v.InferOutput<typeof DescribedAgreementSchema>

export const DescribeAgreementResponseSchema = v.object({
  Agreement: v.intersect([
    DescribedAgreementSchema,
    v.pipe(
      v.any(),
      v.description(
        'The details for the specified agreement, returned as a <code>DescribedAgreement</code> object.',
      ),
    ),
  ]),
})

export type DescribeAgreementResponse = v.InferOutput<typeof DescribeAgreementResponseSchema>

export const DescribeAgreementRequestSchema = v.object({
  AgreementId: v.intersect([
    AgreementIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      ),
    ),
  ]),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(v.any(), v.description("The server identifier that's associated with the agreement.")),
  ]),
})

export type DescribeAgreementRequest = v.InferOutput<typeof DescribeAgreementRequestSchema>

export const CertificateUsageTypeSchema = v.picklist(['SIGNING', 'ENCRYPTION'])

export type CertificateUsageType = v.InferOutput<typeof CertificateUsageTypeSchema>

export const CertificateStatusTypeSchema = v.picklist(['ACTIVE', 'PENDING_ROTATION', 'INACTIVE'])

export type CertificateStatusType = v.InferOutput<typeof CertificateStatusTypeSchema>

export const CertificateBodyTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[\u0009\u000A\u000D\u0020-\u00FF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(16384),
)

export type CertificateBodyType = v.InferOutput<typeof CertificateBodyTypeSchema>

export const CertificateChainTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[\u0009\u000A\u000D\u0020-\u00FF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(2097152),
)

export type CertificateChainType = v.InferOutput<typeof CertificateChainTypeSchema>

export const CertDateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CertDate = v.InferOutput<typeof CertDateSchema>

export const CertSerialSchema = v.pipe(
  v.string(),
  v.regex(/^[\p{XDigit}{2}:?]*/u),
  v.minCodePoints(0),
  v.maxCodePoints(48),
)

export type CertSerial = v.InferOutput<typeof CertSerialSchema>

export const CertificateTypeSchema = v.picklist(['CERTIFICATE', 'CERTIFICATE_WITH_PRIVATE_KEY'])

export type CertificateType = v.InferOutput<typeof CertificateTypeSchema>

export const DescribedCertificateSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The unique Amazon Resource Name (ARN) for the certificate.')),
    ]),
    CertificateId: v.optional(
      v.intersect([
        CertificateIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
          ),
        ),
      ]),
    ),
    Usage: v.optional(
      v.intersect([
        CertificateUsageTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether this certificate is used for signing or encryption.'),
        ),
      ]),
    ),
    Status: v.optional(
      v.intersect([
        CertificateStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The certificate can be either <code>ACTIVE</code>, <code>PENDING_ROTATION</code>, or <code>INACTIVE</code>. <code>PENDING_ROTATION</code> means that this certificate will replace the current certificate when it expires.',
          ),
        ),
      ]),
    ),
    Certificate: v.optional(
      v.intersect([
        CertificateBodyTypeSchema,
        v.pipe(v.any(), v.description('The file name for the certificate.')),
      ]),
    ),
    CertificateChain: v.optional(
      v.intersect([
        CertificateChainTypeSchema,
        v.pipe(
          v.any(),
          v.description('The list of certificates that make up the chain for the certificate.'),
        ),
      ]),
    ),
    ActiveDate: v.optional(
      v.intersect([
        CertDateSchema,
        v.pipe(
          v.any(),
          v.description('An optional date that specifies when the certificate becomes active.'),
        ),
      ]),
    ),
    InactiveDate: v.optional(
      v.intersect([
        CertDateSchema,
        v.pipe(
          v.any(),
          v.description('An optional date that specifies when the certificate becomes inactive.'),
        ),
      ]),
    ),
    Serial: v.optional(
      v.intersect([
        CertSerialSchema,
        v.pipe(v.any(), v.description('The serial number for the certificate.')),
      ]),
    ),
    NotBeforeDate: v.optional(
      v.intersect([
        CertDateSchema,
        v.pipe(v.any(), v.description('The earliest date that the certificate is valid.')),
      ]),
    ),
    NotAfterDate: v.optional(
      v.intersect([
        CertDateSchema,
        v.pipe(v.any(), v.description('The final date that the certificate is valid.')),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        CertificateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If a private key has been specified for the certificate, its type is <code>CERTIFICATE_WITH_PRIVATE_KEY</code>. If there is no private key, the type is <code>CERTIFICATE</code>.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description("The name or description that's used to identity the certificate. "),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Key-value pairs that can be used to group and search for certificates.'),
        ),
      ]),
    ),
  }),
  v.description('Describes the properties of a certificate.'),
)

export type DescribedCertificate = v.InferOutput<typeof DescribedCertificateSchema>

export const DescribeCertificateResponseSchema = v.object({
  Certificate: v.intersect([
    DescribedCertificateSchema,
    v.pipe(
      v.any(),
      v.description('The details for the specified certificate, returned as an object.'),
    ),
  ]),
})

export type DescribeCertificateResponse = v.InferOutput<typeof DescribeCertificateResponseSchema>

export const DescribeCertificateRequestSchema = v.object({
  CertificateId: v.intersect([
    CertificateIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
      ),
    ),
  ]),
})

export type DescribeCertificateRequest = v.InferOutput<typeof DescribeCertificateRequestSchema>

export const DescribedConnectorSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The unique Amazon Resource Name (ARN) for the connector.')),
    ]),
    ConnectorId: v.optional(
      v.intersect([
        ConnectorIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the connector.')),
      ]),
    ),
    Url: v.optional(
      v.intersect([
        UrlSchema,
        v.pipe(v.any(), v.description("The URL of the partner's AS2 endpoint.")),
      ]),
    ),
    As2Config: v.optional(
      v.intersect([
        As2ConnectorConfigSchema,
        v.pipe(
          v.any(),
          v.description('A structure that contains the parameters for a connector object.'),
        ),
      ]),
    ),
    AccessRole: v.optional(
      v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
          ),
        ),
      ]),
    ),
    LoggingRole: v.optional(
      v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Key-value pairs that can be used to group and search for connectors.'),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes the parameters for the connector, as identified by the <code>ConnectorId</code>.',
  ),
)

export type DescribedConnector = v.InferOutput<typeof DescribedConnectorSchema>

export const DescribeConnectorResponseSchema = v.object({
  Connector: v.intersect([
    DescribedConnectorSchema,
    v.pipe(v.any(), v.description('The structure that contains the details of the connector.')),
  ]),
})

export type DescribeConnectorResponse = v.InferOutput<typeof DescribeConnectorResponseSchema>

export const DescribeConnectorRequestSchema = v.object({
  ConnectorId: v.intersect([
    ConnectorIdSchema,
    v.pipe(v.any(), v.description('The unique identifier for the connector.')),
  ]),
})

export type DescribeConnectorRequest = v.InferOutput<typeof DescribeConnectorRequestSchema>

export const ExecutionIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/),
  v.codePoints(36),
)

export type ExecutionId = v.InferOutput<typeof ExecutionIdSchema>

export const S3VersionIdSchema = v.pipe(
  v.string(),
  v.regex(/^.+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3VersionId = v.InferOutput<typeof S3VersionIdSchema>

export const S3EtagSchema = v.pipe(
  v.string(),
  v.regex(/^.+$/),
  v.minCodePoints(1),
  v.maxCodePoints(65536),
)

export type S3Etag = v.InferOutput<typeof S3EtagSchema>

export const S3FileLocationSchema = v.pipe(
  v.partial(
    v.object({
      Bucket: v.intersect([
        S3BucketSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the S3 bucket that contains the file being used.'),
        ),
      ]),
      Key: v.intersect([
        S3KeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The name assigned to the file when it was created in Amazon S3. You use the object key to retrieve the object.',
          ),
        ),
      ]),
      VersionId: v.intersect([
        S3VersionIdSchema,
        v.pipe(v.any(), v.description('Specifies the file version.')),
      ]),
      Etag: v.intersect([
        S3EtagSchema,
        v.pipe(
          v.any(),
          v.description(
            'The entity tag is a hash of the object. The ETag reflects changes only to the contents of an object, not its metadata.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Specifies the details for the file location for the file that's being used in the workflow. Only applicable if you are using S3 storage.",
  ),
)

export type S3FileLocation = v.InferOutput<typeof S3FileLocationSchema>

export const FileLocationSchema = v.pipe(
  v.partial(
    v.object({
      S3FileLocation: v.intersect([
        S3FileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the S3 details for the file being used, such as bucket, ETag, and so forth.',
          ),
        ),
      ]),
      EfsFileLocation: v.intersect([
        EfsFileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the Amazon EFS identifier and the path for the file being used.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies the Amazon S3 or EFS file details to be used in the step.'),
)

export type FileLocation = v.InferOutput<typeof FileLocationSchema>

export const SessionIdSchema = v.pipe(
  v.string(),
  v.regex(/^[\w-]*$/),
  v.minCodePoints(3),
  v.maxCodePoints(32),
)

export type SessionId = v.InferOutput<typeof SessionIdSchema>

export const UserDetailsSchema = v.pipe(
  v.object({
    UserName: v.intersect([
      UserNameSchema,
      v.pipe(
        v.any(),
        v.description('A unique string that identifies a user account associated with a server.'),
      ),
    ]),
    ServerId: v.intersect([
      ServerIdSchema,
      v.pipe(
        v.any(),
        v.description('The system-assigned unique identifier for a Transfer server instance. '),
      ),
    ]),
    SessionId: v.optional(
      v.intersect([
        SessionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The system-assigned unique identifier for a session that corresponds to the workflow.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Specifies the user name, server ID, and session ID for a workflow.'),
)

export type UserDetails = v.InferOutput<typeof UserDetailsSchema>

export const ServiceMetadataSchema = v.pipe(
  v.object({
    UserDetails: v.intersect([
      UserDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Server ID (<code>ServerId</code>), Session ID (<code>SessionId</code>) and user (<code>UserName</code>) make up the <code>UserDetails</code>.',
        ),
      ),
    ]),
  }),
  v.description('A container object for the session details that are associated with a workflow.'),
)

export type ServiceMetadata = v.InferOutput<typeof ServiceMetadataSchema>

export const LogGroupNameSchema = v.pipe(
  v.string(),
  v.regex(/[\.\-_\/#A-Za-z0-9]*/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type LogGroupName = v.InferOutput<typeof LogGroupNameSchema>

export const LoggingConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      LoggingRole: v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
          ),
        ),
      ]),
      LogGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the CloudWatch logging group for the Transfer Family server to which this workflow belongs.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Consists of the logging role and the log group name.'),
)

export type LoggingConfiguration = v.InferOutput<typeof LoggingConfigurationSchema>

export const ExecutionStatusSchema = v.picklist([
  'IN_PROGRESS',
  'COMPLETED',
  'EXCEPTION',
  'HANDLING_EXCEPTION',
])

export type ExecutionStatus = v.InferOutput<typeof ExecutionStatusSchema>

export const StepResultOutputsJsonSchema = v.pipe(v.string(), v.maxCodePoints(65536))

export type StepResultOutputsJson = v.InferOutput<typeof StepResultOutputsJsonSchema>

export const ExecutionErrorTypeSchema = v.picklist([
  'PERMISSION_DENIED',
  'CUSTOM_STEP_FAILED',
  'THROTTLED',
  'ALREADY_EXISTS',
  'NOT_FOUND',
  'BAD_REQUEST',
  'TIMEOUT',
  'INTERNAL_SERVER_ERROR',
])

export type ExecutionErrorType = v.InferOutput<typeof ExecutionErrorTypeSchema>

export const ExecutionErrorMessageSchema = v.string()

export type ExecutionErrorMessage = v.InferOutput<typeof ExecutionErrorMessageSchema>

export const ExecutionErrorSchema = v.pipe(
  v.object({
    Type: v.intersect([
      ExecutionErrorTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the error type.</p> <ul> <li> <p> <code>ALREADY_EXISTS</code>: occurs for a copy step, if the overwrite option is not selected and a file with the same name already exists in the target location.</p> </li> <li> <p> <code>BAD_REQUEST</code>: a general bad request: for example, a step that attempts to tag an EFS file returns <code>BAD_REQUEST</code>, as only S3 files can be tagged.</p> </li> <li> <p> <code>CUSTOM_STEP_FAILED</code>: occurs when the custom step provided a callback that indicates failure.</p> </li> <li> <p> <code>INTERNAL_SERVER_ERROR</code>: a catch-all error that can occur for a variety of reasons.</p> </li> <li> <p> <code>NOT_FOUND</code>: occurs when a requested entity, for example a source file for a copy step, does not exist.</p> </li> <li> <p> <code>PERMISSION_DENIED</code>: occurs if your policy does not contain the correct permissions to complete one or more of the steps in the workflow.</p> </li> <li> <p> <code>TIMEOUT</code>: occurs when the execution times out.</p> <note> <p> You can set the <code>TimeoutSeconds</code> for a custom step, anywhere from 1 second to 1800 seconds (30 minutes). </p> </note> </li> <li> <p> <code>THROTTLED</code>: occurs if you exceed the new execution refill rate of one workflow per second.</p> </li> </ul>',
        ),
      ),
    ]),
    Message: v.intersect([
      ExecutionErrorMessageSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the descriptive message that corresponds to the <code>ErrorType</code>.',
        ),
      ),
    ]),
  }),
  v.description(
    'Specifies the error message and type, for an error that occurs during the execution of the workflow.',
  ),
)

export type ExecutionError = v.InferOutput<typeof ExecutionErrorSchema>

export const ExecutionStepResultSchema = v.pipe(
  v.partial(
    v.object({
      StepType: v.intersect([
        WorkflowStepTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One of the available step types.</p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul>',
          ),
        ),
      ]),
      Outputs: v.intersect([
        StepResultOutputsJsonSchema,
        v.pipe(
          v.any(),
          v.description(
            'The values for the key/value pair applied as a tag to the file. Only applicable if the step type is <code>TAG</code>.',
          ),
        ),
      ]),
      Error: v.intersect([
        ExecutionErrorSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the details for an error, if it occurred during execution of the specified workflow step.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the following details for the step: error (if any), outputs (if any), and the step type.',
  ),
)

export type ExecutionStepResult = v.InferOutput<typeof ExecutionStepResultSchema>

export const ExecutionStepResultsSchema = v.pipe(
  v.array(ExecutionStepResultSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type ExecutionStepResults = v.InferOutput<typeof ExecutionStepResultsSchema>

export const ExecutionResultsSchema = v.pipe(
  v.partial(
    v.object({
      Steps: v.intersect([
        ExecutionStepResultsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the details for the steps that are in the specified workflow.'),
        ),
      ]),
      OnExceptionSteps: v.intersect([
        ExecutionStepResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the steps (actions) to take if errors are encountered during execution of the workflow.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Specifies the steps in the workflow, as well as the steps to execute in case of any errors during workflow execution.',
  ),
)

export type ExecutionResults = v.InferOutput<typeof ExecutionResultsSchema>

export const DescribedExecutionSchema = v.pipe(
  v.partial(
    v.object({
      ExecutionId: v.intersect([
        ExecutionIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the execution of a workflow.')),
      ]),
      InitialFileLocation: v.intersect([
        FileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that describes the Amazon S3 or EFS file location. This is the file location when the execution begins: if the file is being copied, this is the initial (as opposed to destination) file location.',
          ),
        ),
      ]),
      ServiceMetadata: v.intersect([
        ServiceMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container object for the session details that are associated with a workflow.',
          ),
        ),
      ]),
      ExecutionRole: v.intersect([
        RoleSchema,
        v.pipe(v.any(), v.description('The IAM role associated with the execution.')),
      ]),
      LoggingConfiguration: v.intersect([
        LoggingConfigurationSchema,
        v.pipe(v.any(), v.description('The IAM logging role associated with the execution.')),
      ]),
      PosixProfile: PosixProfileSchema,
      Status: v.intersect([
        ExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status is one of the execution. Can be in progress, completed, exception encountered, or handling the exception. ',
          ),
        ),
      ]),
      Results: v.intersect([
        ExecutionResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that describes the execution results. This includes a list of the steps along with the details of each step, error type and message (if any), and the <code>OnExceptionSteps</code> structure.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The details for an execution object.'),
)

export type DescribedExecution = v.InferOutput<typeof DescribedExecutionSchema>

export const DescribeExecutionResponseSchema = v.object({
  WorkflowId: v.intersect([
    WorkflowIdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
  ]),
  Execution: v.intersect([
    DescribedExecutionSchema,
    v.pipe(
      v.any(),
      v.description("The structure that contains the details of the workflow' execution."),
    ),
  ]),
})

export type DescribeExecutionResponse = v.InferOutput<typeof DescribeExecutionResponseSchema>

export const DescribeExecutionRequestSchema = v.object({
  ExecutionId: v.intersect([
    ExecutionIdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the execution of a workflow.')),
  ]),
  WorkflowId: v.intersect([
    WorkflowIdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
  ]),
})

export type DescribeExecutionRequest = v.InferOutput<typeof DescribeExecutionRequestSchema>

export const HostKeyFingerprintSchema = v.string()

export type HostKeyFingerprint = v.InferOutput<typeof HostKeyFingerprintSchema>

export const HostKeyDescriptionSchema = v.pipe(
  v.string(),
  v.regex(/^[\p{Print}]*$/u),
  v.minCodePoints(0),
  v.maxCodePoints(200),
)

export type HostKeyDescription = v.InferOutput<typeof HostKeyDescriptionSchema>

export const HostKeyTypeSchema = v.string()

export type HostKeyType = v.InferOutput<typeof HostKeyTypeSchema>

export const DateImportedSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateImported = v.InferOutput<typeof DateImportedSchema>

export const DescribedHostKeySchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The unique Amazon Resource Name (ARN) for the host key.')),
    ]),
    HostKeyId: v.optional(
      v.intersect([
        HostKeyIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the host key.')),
      ]),
    ),
    HostKeyFingerprint: v.optional(
      v.intersect([
        HostKeyFingerprintSchema,
        v.pipe(
          v.any(),
          v.description(
            'The public key fingerprint, which is a short sequence of bytes used to identify the longer public key.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        HostKeyDescriptionSchema,
        v.pipe(v.any(), v.description('The text description for this host key.')),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        HostKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The encryption algorithm that is used for the host key. The <code>Type</code> parameter is specified by using one of the following values:</p> <ul> <li> <p> <code>ssh-rsa</code> </p> </li> <li> <p> <code>ssh-ed25519</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp256</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp384</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp521</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DateImported: v.optional(
      v.intersect([
        DateImportedSchema,
        v.pipe(v.any(), v.description('The date on which the host key was added to the server.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Key-value pairs that can be used to group and search for host keys.'),
        ),
      ]),
    ),
  }),
  v.description('The details for a server host key.'),
)

export type DescribedHostKey = v.InferOutput<typeof DescribedHostKeySchema>

export const DescribeHostKeyResponseSchema = v.object({
  HostKey: v.intersect([
    DescribedHostKeySchema,
    v.pipe(v.any(), v.description('Returns the details for the specified host key.')),
  ]),
})

export type DescribeHostKeyResponse = v.InferOutput<typeof DescribeHostKeyResponseSchema>

export const DescribeHostKeyRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the server that contains the host key that you want described.',
      ),
    ),
  ]),
  HostKeyId: v.intersect([
    HostKeyIdSchema,
    v.pipe(v.any(), v.description('The identifier of the host key that you want described.')),
  ]),
})

export type DescribeHostKeyRequest = v.InferOutput<typeof DescribeHostKeyRequestSchema>

export const DescribedProfileSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The unique Amazon Resource Name (ARN) for the profile.')),
    ]),
    ProfileId: v.optional(
      v.intersect([
        ProfileIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the local or partner AS2 profile.')),
      ]),
    ),
    ProfileType: v.optional(
      v.intersect([
        ProfileTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
          ),
        ),
      ]),
    ),
    As2Id: v.optional(
      v.intersect([
        As2IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
          ),
        ),
      ]),
    ),
    CertificateIds: v.optional(
      v.intersect([
        CertificateIdsSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('Key-value pairs that can be used to group and search for profiles.'),
        ),
      ]),
    ),
  }),
  v.description('The details for a local or partner AS2 profile. '),
)

export type DescribedProfile = v.InferOutput<typeof DescribedProfileSchema>

export const DescribeProfileResponseSchema = v.object({
  Profile: v.intersect([
    DescribedProfileSchema,
    v.pipe(v.any(), v.description('The details of the specified profile, returned as an object.')),
  ]),
})

export type DescribeProfileResponse = v.InferOutput<typeof DescribeProfileResponseSchema>

export const DescribeProfileRequestSchema = v.object({
  ProfileId: v.intersect([
    ProfileIdSchema,
    v.pipe(v.any(), v.description('The identifier of the profile that you want described.')),
  ]),
})

export type DescribeProfileRequest = v.InferOutput<typeof DescribeProfileRequestSchema>

export const FipsSchema = v.boolean()

export type Fips = v.InferOutput<typeof FipsSchema>

export const SecurityPolicyOptionSchema = v.pipe(v.string(), v.maxCodePoints(50))

export type SecurityPolicyOption = v.InferOutput<typeof SecurityPolicyOptionSchema>

export const SecurityPolicyOptionsSchema = v.array(SecurityPolicyOptionSchema)

export type SecurityPolicyOptions = v.InferOutput<typeof SecurityPolicyOptionsSchema>

export const DescribedSecurityPolicySchema = v.pipe(
  v.object({
    Fips: v.optional(
      v.intersect([
        FipsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether this policy enables Federal Information Processing Standards (FIPS).',
          ),
        ),
      ]),
    ),
    SecurityPolicyName: v.intersect([
      SecurityPolicyNameSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the name of the security policy that is attached to the server.'),
      ),
    ]),
    SshCiphers: v.optional(
      v.intersect([
        SecurityPolicyOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the enabled Secure Shell (SSH) cipher encryption algorithms in the security policy that is attached to the server.',
          ),
        ),
      ]),
    ),
    SshKexs: v.optional(
      v.intersect([
        SecurityPolicyOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the enabled SSH key exchange (KEX) encryption algorithms in the security policy that is attached to the server.',
          ),
        ),
      ]),
    ),
    SshMacs: v.optional(
      v.intersect([
        SecurityPolicyOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the enabled SSH message authentication code (MAC) encryption algorithms in the security policy that is attached to the server.',
          ),
        ),
      ]),
    ),
    TlsCiphers: v.optional(
      v.intersect([
        SecurityPolicyOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the enabled Transport Layer Security (TLS) cipher encryption algorithms in the security policy that is attached to the server.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes the properties of a security policy that was specified. For more information about security policies, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html">Working with security policies</a>.',
  ),
)

export type DescribedSecurityPolicy = v.InferOutput<typeof DescribedSecurityPolicySchema>

export const DescribeSecurityPolicyResponseSchema = v.object({
  SecurityPolicy: v.intersect([
    DescribedSecurityPolicySchema,
    v.pipe(v.any(), v.description('An array containing the properties of the security policy.')),
  ]),
})

export type DescribeSecurityPolicyResponse = v.InferOutput<
  typeof DescribeSecurityPolicyResponseSchema
>

export const DescribeSecurityPolicyRequestSchema = v.object({
  SecurityPolicyName: v.intersect([
    SecurityPolicyNameSchema,
    v.pipe(
      v.any(),
      v.description('Specifies the name of the security policy that is attached to the server.'),
    ),
  ]),
})

export type DescribeSecurityPolicyRequest = v.InferOutput<
  typeof DescribeSecurityPolicyRequestSchema
>

export const StateSchema = v.pipe(
  v.picklist(['OFFLINE', 'ONLINE', 'STARTING', 'STOPPING', 'START_FAILED', 'STOP_FAILED']),
  v.description(
    "<p>Describes the condition of a file transfer protocol-enabled server with respect to its ability to perform file operations. There are six possible states: <code>OFFLINE</code>, <code>ONLINE</code>, <code>STARTING</code>, <code>STOPPING</code>, <code>START_FAILED</code>, and <code>STOP_FAILED</code>.</p> <p> <code>OFFLINE</code> indicates that the server exists, but that it is not available for file operations. <code>ONLINE</code> indicates that the server is available to perform file operations. <code>STARTING</code> indicates that the server's was instantiated, but the server is not yet available to perform file operations. Under normal conditions, it can take a couple of minutes for the server to be completely operational. Both <code>START_FAILED</code> and <code>STOP_FAILED</code> are error conditions.</p>",
  ),
)

export type State = v.InferOutput<typeof StateSchema>

export const UserCountSchema = v.pipe(v.number(), v.integer())

export type UserCount = v.InferOutput<typeof UserCountSchema>

export const DescribedServerSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the unique Amazon Resource Name (ARN) of the server.'),
      ),
    ]),
    Certificate: v.optional(
      v.intersect([
        CertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the ARN of the Amazon Web ServicesCertificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.',
          ),
        ),
      ]),
    ),
    ProtocolDetails: v.optional(
      v.intersect([
        ProtocolDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Domain: v.optional(
      v.intersect([
        DomainSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the domain of the storage system that is used for file transfers.',
          ),
        ),
      ]),
    ),
    EndpointDetails: v.optional(
      v.intersect([
        EndpointDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
          ),
        ),
      ]),
    ),
    EndpointType: v.optional(
      v.intersect([
        EndpointTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Defines the type of endpoint that your server is connected to. If your server is connected to a VPC endpoint, your server isn't accessible over the public internet.",
          ),
        ),
      ]),
    ),
    HostKeyFingerprint: v.optional(
      v.intersect([
        HostKeyFingerprintSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the Base64-encoded SHA256 fingerprint of the server's host key. This value is equivalent to the output of the <code>ssh-keygen -l -f my-new-server-key</code> command.",
          ),
        ),
      ]),
    ),
    IdentityProviderDetails: v.optional(
      v.intersect([
        IdentityProviderDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies information to call a customer-supplied authentication API. This field is not populated when the <code>IdentityProviderType</code> of a server is <code>AWS_DIRECTORY_SERVICE</code> or <code>SERVICE_MANAGED</code>.',
          ),
        ),
      ]),
    ),
    IdentityProviderType: v.optional(
      v.intersect([
        IdentityProviderTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
          ),
        ),
      ]),
    ),
    LoggingRole: v.optional(
      v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
          ),
        ),
      ]),
    ),
    PostAuthenticationLoginBanner: v.optional(
      v.intersect([
        PostAuthenticationLoginBannerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
          ),
        ),
      ]),
    ),
    PreAuthenticationLoginBanner: v.optional(
      v.intersect([
        PreAuthenticationLoginBannerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
          ),
        ),
      ]),
    ),
    Protocols: v.optional(
      v.intersect([
        ProtocolsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
          ),
        ),
      ]),
    ),
    SecurityPolicyName: v.optional(
      v.intersect([
        SecurityPolicyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the security policy that is attached to the server.',
          ),
        ),
      ]),
    ),
    ServerId: v.optional(
      v.intersect([
        ServerIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the unique system-assigned identifier for a server that you instantiate.',
          ),
        ),
      ]),
    ),
    State: v.optional(
      v.intersect([
        StateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The condition of the server that was described. A value of <code>ONLINE</code> indicates that the server can accept jobs and transfer files. A <code>State</code> value of <code>OFFLINE</code> means that the server cannot perform file transfer operations.</p> <p>The states of <code>STARTING</code> and <code>STOPPING</code> indicate that the server is in an intermediate state, either not fully able to respond, or not fully offline. The values of <code>START_FAILED</code> or <code>STOP_FAILED</code> can indicate an error condition.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the key-value pairs that you can use to search for and group servers that were assigned to the server that was described.',
          ),
        ),
      ]),
    ),
    UserCount: v.optional(
      v.intersect([
        UserCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of users that are assigned to a server you specified with the <code>ServerId</code>.',
          ),
        ),
      ]),
    ),
    WorkflowDetails: v.optional(
      v.intersect([
        WorkflowDetailsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Describes the properties of a file transfer protocol-enabled server that was specified.',
  ),
)

export type DescribedServer = v.InferOutput<typeof DescribedServerSchema>

export const DescribeServerResponseSchema = v.object({
  Server: v.intersect([
    DescribedServerSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array containing the properties of a server with the <code>ServerID</code> you specified.',
      ),
    ),
  ]),
})

export type DescribeServerResponse = v.InferOutput<typeof DescribeServerResponseSchema>

export const DescribeServerRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(v.any(), v.description('A system-assigned unique identifier for a server.')),
  ]),
})

export type DescribeServerRequest = v.InferOutput<typeof DescribeServerRequestSchema>

export const SshPublicKeySchema = v.pipe(
  v.object({
    DateImported: v.intersect([
      DateImportedSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the date that the public key was added to the user account.'),
      ),
    ]),
    SshPublicKeyBody: v.intersect([
      SshPublicKeyBodySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies the content of the SSH public key as specified by the <code>PublicKeyId</code>.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
        ),
      ),
    ]),
    SshPublicKeyId: v.intersect([
      SshPublicKeyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the <code>SshPublicKeyId</code> parameter contains the identifier of the public key.',
        ),
      ),
    ]),
  }),
  v.description(
    'Provides information about the public Secure Shell (SSH) key that is associated with a user account for the specific file transfer protocol-enabled server (as identified by <code>ServerId</code>). The information returned includes the date the key was imported, the public key contents, and the public key ID. A user can store more than one SSH public key associated with their user name on a specific server.',
  ),
)

export type SshPublicKey = v.InferOutput<typeof SshPublicKeySchema>

export const SshPublicKeysSchema = v.pipe(v.array(SshPublicKeySchema), v.maxLength(5))

export type SshPublicKeys = v.InferOutput<typeof SshPublicKeysSchema>

export const DescribedUserSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the unique Amazon Resource Name (ARN) for the user that was requested to be described.',
        ),
      ),
    ]),
    HomeDirectory: v.optional(
      v.intersect([
        HomeDirectorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
          ),
        ),
      ]),
    ),
    HomeDirectoryMappings: v.optional(
      v.intersect([
        HomeDirectoryMappingsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>In most cases, you can use this value instead of the session policy to lock your user down to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the HomeDirectory parameter value.</p>',
          ),
        ),
      ]),
    ),
    HomeDirectoryType: v.optional(
      v.intersect([
        HomeDirectoryTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
          ),
        ),
      ]),
    ),
    Policy: v.optional(
      v.intersect([
        PolicySchema,
        v.pipe(
          v.any(),
          v.description(
            "A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user's access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.",
          ),
        ),
      ]),
    ),
    PosixProfile: v.optional(
      v.intersect([
        PosixProfileSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon Elastic File System (Amazon EFS) file systems. The POSIX permissions that are set on files and directories in your file system determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
          ),
        ),
      ]),
    ),
    Role: v.optional(
      v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
          ),
        ),
      ]),
    ),
    SshPublicKeys: v.optional(
      v.intersect([
        SshPublicKeysSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the public key portion of the Secure Shell (SSH) keys stored for the described user.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the key-value pairs for the user requested. Tag can be used to search for and group users for a variety of purposes.',
          ),
        ),
      ]),
    ),
    UserName: v.optional(
      v.intersect([
        UserNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the user that was requested to be described. User names are used for authentication purposes. This is the string that will be used by your user when they log in to your server.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes the properties of a user that was specified.'),
)

export type DescribedUser = v.InferOutput<typeof DescribedUserSchema>

export const DescribeUserResponseSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server that has this user assigned.',
      ),
    ),
  ]),
  User: v.intersect([
    DescribedUserSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array containing the properties of the user account for the <code>ServerID</code> value that you specified.',
      ),
    ),
  ]),
})

export type DescribeUserResponse = v.InferOutput<typeof DescribeUserResponseSchema>

export const DescribeUserRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server that has this user assigned.',
      ),
    ),
  ]),
  UserName: v.intersect([
    UserNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the user assigned to one or more servers. User names are part of the sign-in credentials to use the Transfer Family service and perform file transfer tasks.',
      ),
    ),
  ]),
})

export type DescribeUserRequest = v.InferOutput<typeof DescribeUserRequestSchema>

export const DescribedWorkflowSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the unique Amazon Resource Name (ARN) for the workflow.'),
      ),
    ]),
    Description: v.optional(
      v.intersect([
        WorkflowDescriptionSchema,
        v.pipe(v.any(), v.description('Specifies the text description for the workflow.')),
      ]),
    ),
    Steps: v.optional(
      v.intersect([
        WorkflowStepsSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the details for the steps that are in the specified workflow.'),
        ),
      ]),
    ),
    OnExceptionSteps: v.optional(
      v.intersect([
        WorkflowStepsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the steps (actions) to take if errors are encountered during execution of the workflow.',
          ),
        ),
      ]),
    ),
    WorkflowId: v.optional(
      v.intersect([
        WorkflowIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Key-value pairs that can be used to group and search for workflows. Tags are metadata attached to workflows for any purpose.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Describes the properties of the specified workflow'),
)

export type DescribedWorkflow = v.InferOutput<typeof DescribedWorkflowSchema>

export const DescribeWorkflowResponseSchema = v.object({
  Workflow: v.intersect([
    DescribedWorkflowSchema,
    v.pipe(v.any(), v.description('The structure that contains the details of the workflow.')),
  ]),
})

export type DescribeWorkflowResponse = v.InferOutput<typeof DescribeWorkflowResponseSchema>

export const DescribeWorkflowRequestSchema = v.object({
  WorkflowId: v.intersect([
    WorkflowIdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
  ]),
})

export type DescribeWorkflowRequest = v.InferOutput<typeof DescribeWorkflowRequestSchema>

export const ImportCertificateResponseSchema = v.object({
  CertificateId: v.intersect([
    CertificateIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
      ),
    ),
  ]),
})

export type ImportCertificateResponse = v.InferOutput<typeof ImportCertificateResponseSchema>

export const PrivateKeyTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[\u0009\u000A\u000D\u0020-\u00FF]*/),
  v.minCodePoints(1),
  v.maxCodePoints(16384),
)

export type PrivateKeyType = v.InferOutput<typeof PrivateKeyTypeSchema>

export const ImportCertificateRequestSchema = v.object({
  Usage: v.intersect([
    CertificateUsageTypeSchema,
    v.pipe(
      v.any(),
      v.description('Specifies whether this certificate is used for signing or encryption.'),
    ),
  ]),
  Certificate: v.intersect([
    CertificateBodyTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        '<ul> <li> <p>For the CLI, provide a file path for a certificate in URI format. For example, <code>--certificate file://encryption-cert.pem</code>. Alternatively, you can provide the raw content.</p> </li> <li> <p>For the SDK, specify the raw content of a certificate file. For example, <code>--certificate "`cat encryption-cert.pem`"</code>.</p> </li> </ul>',
      ),
    ),
  ]),
  CertificateChain: v.optional(
    v.intersect([
      CertificateChainTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "An optional list of certificates that make up the chain for the certificate that's being imported.",
        ),
      ),
    ]),
  ),
  PrivateKey: v.optional(
    v.intersect([
      PrivateKeyTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<ul> <li> <p>For the CLI, provide a file path for a private key in URI format.For example, <code>--private-key file://encryption-key.pem</code>. Alternatively, you can provide the raw content of the private key file.</p> </li> <li> <p>For the SDK, specify the raw content of a private key file. For example, <code>--private-key "`cat encryption-key.pem`"</code> </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  ActiveDate: v.optional(
    v.intersect([
      CertDateSchema,
      v.pipe(
        v.any(),
        v.description('An optional date that specifies when the certificate becomes active.'),
      ),
    ]),
  ),
  InactiveDate: v.optional(
    v.intersect([
      CertDateSchema,
      v.pipe(
        v.any(),
        v.description('An optional date that specifies when the certificate becomes inactive.'),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A short description that helps identify the certificate. ')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description('Key-value pairs that can be used to group and search for certificates.'),
      ),
    ]),
  ),
})

export type ImportCertificateRequest = v.InferOutput<typeof ImportCertificateRequestSchema>

export const ImportHostKeyResponseSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(v.any(), v.description('Returns the server identifier that contains the imported key.')),
  ]),
  HostKeyId: v.intersect([
    HostKeyIdSchema,
    v.pipe(v.any(), v.description('Returns the host key identifier for the imported key.')),
  ]),
})

export type ImportHostKeyResponse = v.InferOutput<typeof ImportHostKeyResponseSchema>

export const ImportHostKeyRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the server that contains the host key that you are importing.',
      ),
    ),
  ]),
  HostKeyBody: v.intersect([
    HostKeySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The private key portion of an SSH key pair.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      HostKeyDescriptionSchema,
      v.pipe(v.any(), v.description('The text description that identifies this host key.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description('Key-value pairs that can be used to group and search for host keys.'),
      ),
    ]),
  ),
})

export type ImportHostKeyRequest = v.InferOutput<typeof ImportHostKeyRequestSchema>

export const ImportSshPublicKeyResponseSchema = v.pipe(
  v.object({
    ServerId: v.intersect([
      ServerIdSchema,
      v.pipe(v.any(), v.description('A system-assigned unique identifier for a server.')),
    ]),
    SshPublicKeyId: v.intersect([
      SshPublicKeyIdSchema,
      v.pipe(
        v.any(),
        v.description('The name given to a public key by the system that was imported.'),
      ),
    ]),
    UserName: v.intersect([
      UserNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A user name assigned to the <code>ServerID</code> value that you specified.',
        ),
      ),
    ]),
  }),
  v.description(
    'Identifies the user, the server they belong to, and the identifier of the SSH public key associated with that user. A user can have more than one key on each server that they are associated with.',
  ),
)

export type ImportSshPublicKeyResponse = v.InferOutput<typeof ImportSshPublicKeyResponseSchema>

export const ImportSshPublicKeyRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(v.any(), v.description('A system-assigned unique identifier for a server.')),
  ]),
  SshPublicKeyBody: v.intersect([
    SshPublicKeyBodySchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The public key portion of an SSH key pair.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
      ),
    ),
  ]),
  UserName: v.intersect([
    UserNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the user account that is assigned to one or more servers.'),
    ),
  ]),
})

export type ImportSshPublicKeyRequest = v.InferOutput<typeof ImportSshPublicKeyRequestSchema>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(6144))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListedAccessSchema = v.pipe(
  v.partial(
    v.object({
      HomeDirectory: v.intersect([
        HomeDirectorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
          ),
        ),
      ]),
      HomeDirectoryType: v.intersect([
        HomeDirectoryTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
          ),
        ),
      ]),
      Role: v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
          ),
        ),
      ]),
      ExternalId: v.intersect([
        ExternalIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Lists the properties for one or more specified associated accesses.'),
)

export type ListedAccess = v.InferOutput<typeof ListedAccessSchema>

export const ListedAccessesSchema = v.array(ListedAccessSchema)

export type ListedAccesses = v.InferOutput<typeof ListedAccessesSchema>

export const ListAccessesResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you can get additional results from the <code>ListAccesses</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional accesses.',
        ),
      ),
    ]),
  ),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server that has users assigned to it.',
      ),
    ),
  ]),
  Accesses: v.intersect([
    ListedAccessesSchema,
    v.pipe(
      v.any(),
      v.description(
        'Returns the accesses and their properties for the <code>ServerId</code> value that you specify.',
      ),
    ),
  ]),
})

export type ListAccessesResponse = v.InferOutput<typeof ListAccessesResponseSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAccessesRequestSchema = v.object({
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('Specifies the maximum number of access SIDs to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you can get additional results from the <code>ListAccesses</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional accesses.',
        ),
      ),
    ]),
  ),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server that has users assigned to it.',
      ),
    ),
  ]),
})

export type ListAccessesRequest = v.InferOutput<typeof ListAccessesRequestSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ListedAgreementSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the specified agreement.'),
        ),
      ]),
      AgreementId: v.intersect([
        AgreementIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current description for the agreement. You can change it by calling the <code>UpdateAgreement</code> operation and providing a new description. ',
          ),
        ),
      ]),
      Status: v.intersect([
        AgreementStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The agreement can be either <code>ACTIVE</code> or <code>INACTIVE</code>.',
          ),
        ),
      ]),
      ServerId: v.intersect([
        ServerIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the agreement.')),
      ]),
      LocalProfileId: v.intersect([
        ProfileIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the AS2 local profile.')),
      ]),
      PartnerProfileId: v.intersect([
        ProfileIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the partner profile.')),
      ]),
    }),
  ),
  v.description('Describes the properties of an agreement.'),
)

export type ListedAgreement = v.InferOutput<typeof ListedAgreementSchema>

export const ListedAgreementsSchema = v.array(ListedAgreementSchema)

export type ListedAgreements = v.InferOutput<typeof ListedAgreementsSchema>

export const ListAgreementsResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns a token that you can use to call <code>ListAgreements</code> again and receive additional results, if there are any.',
        ),
      ),
    ]),
  ),
  Agreements: v.intersect([
    ListedAgreementsSchema,
    v.pipe(
      v.any(),
      v.description('Returns an array, where each item contains the details of an agreement.'),
    ),
  ]),
})

export type ListAgreementsResponse = v.InferOutput<typeof ListAgreementsResponseSchema>

export const ListAgreementsRequestSchema = v.object({
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of agreements to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you can get additional results from the <code>ListAgreements</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional agreements.',
        ),
      ),
    ]),
  ),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the server for which you want a list of agreements.'),
    ),
  ]),
})

export type ListAgreementsRequest = v.InferOutput<typeof ListAgreementsRequestSchema>

export const ListedCertificateSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the specified certificate.'),
        ),
      ]),
      CertificateId: v.intersect([
        CertificateIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
          ),
        ),
      ]),
      Usage: v.intersect([
        CertificateUsageTypeSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether this certificate is used for signing or encryption.'),
        ),
      ]),
      Status: v.intersect([
        CertificateStatusTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The certificate can be either <code>ACTIVE</code>, <code>PENDING_ROTATION</code>, or <code>INACTIVE</code>. <code>PENDING_ROTATION</code> means that this certificate will replace the current certificate when it expires.',
          ),
        ),
      ]),
      ActiveDate: v.intersect([
        CertDateSchema,
        v.pipe(
          v.any(),
          v.description('An optional date that specifies when the certificate becomes active.'),
        ),
      ]),
      InactiveDate: v.intersect([
        CertDateSchema,
        v.pipe(
          v.any(),
          v.description('An optional date that specifies when the certificate becomes inactive.'),
        ),
      ]),
      Type: v.intersect([
        CertificateTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type for the certificate. If a private key has been specified for the certificate, its type is <code>CERTIFICATE_WITH_PRIVATE_KEY</code>. If there is no private key, the type is <code>CERTIFICATE</code>.',
          ),
        ),
      ]),
      Description: v.intersect([
        DescriptionSchema,
        v.pipe(
          v.any(),
          v.description("The name or short description that's used to identify the certificate."),
        ),
      ]),
    }),
  ),
  v.description('Describes the properties of a certificate.'),
)

export type ListedCertificate = v.InferOutput<typeof ListedCertificateSchema>

export const ListedCertificatesSchema = v.array(ListedCertificateSchema)

export type ListedCertificates = v.InferOutput<typeof ListedCertificatesSchema>

export const ListCertificatesResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description('Returns the next token, which you can use to list the next certificate.'),
      ),
    ]),
  ),
  Certificates: v.intersect([
    ListedCertificatesSchema,
    v.pipe(
      v.any(),
      v.description(
        'Returns an array of the certificates that are specified in the <code>ListCertificates</code> call.',
      ),
    ),
  ]),
})

export type ListCertificatesResponse = v.InferOutput<typeof ListCertificatesResponseSchema>

export const ListCertificatesRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of certificates to return.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you can get additional results from the <code>ListCertificates</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional certificates.',
        ),
      ),
    ]),
  }),
)

export type ListCertificatesRequest = v.InferOutput<typeof ListCertificatesRequestSchema>

export const ListedConnectorSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the specified connector.'),
        ),
      ]),
      ConnectorId: v.intersect([
        ConnectorIdSchema,
        v.pipe(v.any(), v.description('The unique identifier for the connector.')),
      ]),
      Url: v.intersect([
        UrlSchema,
        v.pipe(v.any(), v.description("The URL of the partner's AS2 endpoint.")),
      ]),
    }),
  ),
  v.description('Returns details of the connector that is specified.'),
)

export type ListedConnector = v.InferOutput<typeof ListedConnectorSchema>

export const ListedConnectorsSchema = v.array(ListedConnectorSchema)

export type ListedConnectors = v.InferOutput<typeof ListedConnectorsSchema>

export const ListConnectorsResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns a token that you can use to call <code>ListConnectors</code> again and receive additional results, if there are any.',
        ),
      ),
    ]),
  ),
  Connectors: v.intersect([
    ListedConnectorsSchema,
    v.pipe(
      v.any(),
      v.description('Returns an array, where each item contains the details of a connector.'),
    ),
  ]),
})

export type ListConnectorsResponse = v.InferOutput<typeof ListConnectorsResponseSchema>

export const ListConnectorsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of connectors to return.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you can get additional results from the <code>ListConnectors</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional connectors.',
        ),
      ),
    ]),
  }),
)

export type ListConnectorsRequest = v.InferOutput<typeof ListConnectorsRequestSchema>

export const ListedExecutionSchema = v.pipe(
  v.partial(
    v.object({
      ExecutionId: v.intersect([
        ExecutionIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the execution of a workflow.')),
      ]),
      InitialFileLocation: v.intersect([
        FileLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that describes the Amazon S3 or EFS file location. This is the file location when the execution begins: if the file is being copied, this is the initial (as opposed to destination) file location.',
          ),
        ),
      ]),
      ServiceMetadata: v.intersect([
        ServiceMetadataSchema,
        v.pipe(
          v.any(),
          v.description(
            'A container object for the session details that are associated with a workflow.',
          ),
        ),
      ]),
      Status: v.intersect([
        ExecutionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status is one of the execution. Can be in progress, completed, exception encountered, or handling the exception.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns properties of the execution that is specified.'),
)

export type ListedExecution = v.InferOutput<typeof ListedExecutionSchema>

export const ListedExecutionsSchema = v.array(ListedExecutionSchema)

export type ListedExecutions = v.InferOutput<typeof ListedExecutionsSchema>

export const ListExecutionsResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <code>ListExecutions</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional executions.',
        ),
      ),
    ]),
  ),
  WorkflowId: v.intersect([
    WorkflowIdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
  ]),
  Executions: v.intersect([
    ListedExecutionsSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>Returns the details for each execution.</p> <ul> <li> <p> <b>NextToken</b>: returned from a call to several APIs, you can use pass it to a subsequent command to continue listing additional executions.</p> </li> <li> <p> <b>StartTime</b>: timestamp indicating when the execution began.</p> </li> <li> <p> <b>Executions</b>: details of the execution, including the execution ID, initial file location, and Service metadata.</p> </li> <li> <p> <b>Status</b>: one of the following values: <code>IN_PROGRESS</code>, <code>COMPLETED</code>, <code>EXCEPTION</code>, <code>HANDLING_EXEPTION</code>. </p> </li> </ul>',
      ),
    ),
  ]),
})

export type ListExecutionsResponse = v.InferOutput<typeof ListExecutionsResponseSchema>

export const ListExecutionsRequestSchema = v.object({
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('Specifies the maximum number of executions to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> <code>ListExecutions</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional executions.</p> <p> This is useful for pagination, for instance. If you have 100 executions for a workflow, you might only want to list first 10. If so, call the API by specifying the <code>max-results</code>: </p> <p> <code>aws transfer list-executions --max-results 10</code> </p> <p> This returns details for the first 10 executions, as well as the pointer (<code>NextToken</code>) to the eleventh execution. You can now call the API again, supplying the <code>NextToken</code> value you received: </p> <p> <code>aws transfer list-executions --max-results 10 --next-token $somePointerReturnedFromPreviousListResult</code> </p> <p> This call returns the next 10 executions, the 11th through the 20th. You can then repeat the call until the details for all 100 executions have been returned. </p>',
        ),
      ),
    ]),
  ),
  WorkflowId: v.intersect([
    WorkflowIdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
  ]),
})

export type ListExecutionsRequest = v.InferOutput<typeof ListExecutionsRequestSchema>

export const ListedHostKeySchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The unique Amazon Resource Name (ARN) of the host key.')),
    ]),
    HostKeyId: v.optional(
      v.intersect([
        HostKeyIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the host key.')),
      ]),
    ),
    Fingerprint: v.optional(
      v.intersect([
        HostKeyFingerprintSchema,
        v.pipe(
          v.any(),
          v.description(
            'The public key fingerprint, which is a short sequence of bytes used to identify the longer public key.',
          ),
        ),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        HostKeyDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current description for the host key. You can change it by calling the <code>UpdateHostKey</code> operation and providing a new description.',
          ),
        ),
      ]),
    ),
    Type: v.optional(
      v.intersect([
        HostKeyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The encryption algorithm that is used for the host key. The <code>Type</code> parameter is specified by using one of the following values:</p> <ul> <li> <p> <code>ssh-rsa</code> </p> </li> <li> <p> <code>ssh-ed25519</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp256</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp384</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp521</code> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    DateImported: v.optional(
      v.intersect([
        DateImportedSchema,
        v.pipe(v.any(), v.description('The date on which the host key was added to the server.')),
      ]),
    ),
  }),
  v.description("Returns properties of the host key that's specified."),
)

export type ListedHostKey = v.InferOutput<typeof ListedHostKeySchema>

export const ListedHostKeysSchema = v.array(ListedHostKeySchema)

export type ListedHostKeys = v.InferOutput<typeof ListedHostKeysSchema>

export const ListHostKeysResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns a token that you can use to call <code>ListHostKeys</code> again and receive additional results, if there are any.',
        ),
      ),
    ]),
  ),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description('Returns the server identifier that contains the listed host keys.'),
    ),
  ]),
  HostKeys: v.intersect([
    ListedHostKeysSchema,
    v.pipe(
      v.any(),
      v.description('Returns an array, where each item contains the details of a host key.'),
    ),
  ]),
})

export type ListHostKeysResponse = v.InferOutput<typeof ListHostKeysResponseSchema>

export const ListHostKeysRequestSchema = v.object({
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of host keys to return.')),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When there are additional results that were not returned, a <code>NextToken</code> parameter is returned. You can use that value for a subsequent call to <code>ListHostKeys</code> to continue listing results.',
        ),
      ),
    ]),
  ),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the server that contains the host keys that you want to view.',
      ),
    ),
  ]),
})

export type ListHostKeysRequest = v.InferOutput<typeof ListHostKeysRequestSchema>

export const ListedProfileSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the specified profile.')),
      ]),
      ProfileId: v.intersect([
        ProfileIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the local or partner AS2 profile.')),
      ]),
      As2Id: v.intersect([
        As2IdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
          ),
        ),
      ]),
      ProfileType: v.intersect([
        ProfileTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Returns the properties of the profile that was specified.'),
)

export type ListedProfile = v.InferOutput<typeof ListedProfileSchema>

export const ListedProfilesSchema = v.array(ListedProfileSchema)

export type ListedProfiles = v.InferOutput<typeof ListedProfilesSchema>

export const ListProfilesResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Returns a token that you can use to call <code>ListProfiles</code> again and receive additional results, if there are any.',
        ),
      ),
    ]),
  ),
  Profiles: v.intersect([
    ListedProfilesSchema,
    v.pipe(
      v.any(),
      v.description('Returns an array, where each item contains the details of a profile.'),
    ),
  ]),
})

export type ListProfilesResponse = v.InferOutput<typeof ListProfilesResponseSchema>

export const ListProfilesRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('The maximum number of profiles to return.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When there are additional results that were not returned, a <code>NextToken</code> parameter is returned. You can use that value for a subsequent call to <code>ListProfiles</code> to continue listing results.',
        ),
      ),
    ]),
    ProfileType: v.intersect([
      ProfileTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
        ),
      ),
    ]),
  }),
)

export type ListProfilesRequest = v.InferOutput<typeof ListProfilesRequestSchema>

export const SecurityPolicyNamesSchema = v.array(SecurityPolicyNameSchema)

export type SecurityPolicyNames = v.InferOutput<typeof SecurityPolicyNamesSchema>

export const ListSecurityPoliciesResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you can get additional results from the <code>ListSecurityPolicies</code> operation, a <code>NextToken</code> parameter is returned in the output. In a following command, you can pass in the <code>NextToken</code> parameter to continue listing security policies.',
        ),
      ),
    ]),
  ),
  SecurityPolicyNames: v.intersect([
    SecurityPolicyNamesSchema,
    v.pipe(v.any(), v.description('An array of security policies that were listed.')),
  ]),
})

export type ListSecurityPoliciesResponse = v.InferOutput<typeof ListSecurityPoliciesResponseSchema>

export const ListSecurityPoliciesRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the number of security policies to return as a response to the <code>ListSecurityPolicies</code> query.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When additional results are obtained from the <code>ListSecurityPolicies</code> command, a <code>NextToken</code> parameter is returned in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional security policies.',
        ),
      ),
    ]),
  }),
)

export type ListSecurityPoliciesRequest = v.InferOutput<typeof ListSecurityPoliciesRequestSchema>

export const ListedServerSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the unique Amazon Resource Name (ARN) for a server to be listed.'),
      ),
    ]),
    Domain: v.optional(
      v.intersect([
        DomainSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the domain of the storage system that is used for file transfers.',
          ),
        ),
      ]),
    ),
    IdentityProviderType: v.optional(
      v.intersect([
        IdentityProviderTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
          ),
        ),
      ]),
    ),
    EndpointType: v.optional(
      v.intersect([
        EndpointTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies the type of VPC endpoint that your server is connected to. If your server is connected to a VPC endpoint, your server isn't accessible over the public internet.",
          ),
        ),
      ]),
    ),
    LoggingRole: v.optional(
      v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
          ),
        ),
      ]),
    ),
    ServerId: v.optional(
      v.intersect([
        ServerIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the unique system assigned identifier for the servers that were listed.',
          ),
        ),
      ]),
    ),
    State: v.optional(
      v.intersect([
        StateSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The condition of the server that was described. A value of <code>ONLINE</code> indicates that the server can accept jobs and transfer files. A <code>State</code> value of <code>OFFLINE</code> means that the server cannot perform file transfer operations.</p> <p>The states of <code>STARTING</code> and <code>STOPPING</code> indicate that the server is in an intermediate state, either not fully able to respond, or not fully offline. The values of <code>START_FAILED</code> or <code>STOP_FAILED</code> can indicate an error condition.</p>',
          ),
        ),
      ]),
    ),
    UserCount: v.optional(
      v.intersect([
        UserCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of users that are assigned to a server you specified with the <code>ServerId</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Returns properties of a file transfer protocol-enabled server that was specified.',
  ),
)

export type ListedServer = v.InferOutput<typeof ListedServerSchema>

export const ListedServersSchema = v.array(ListedServerSchema)

export type ListedServers = v.InferOutput<typeof ListedServersSchema>

export const ListServersResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you can get additional results from the <code>ListServers</code> operation, a <code>NextToken</code> parameter is returned in the output. In a following command, you can pass in the <code>NextToken</code> parameter to continue listing additional servers.',
        ),
      ),
    ]),
  ),
  Servers: v.intersect([
    ListedServersSchema,
    v.pipe(v.any(), v.description('An array of servers that were listed.')),
  ]),
})

export type ListServersResponse = v.InferOutput<typeof ListServersResponseSchema>

export const ListServersRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the number of servers to return as a response to the <code>ListServers</code> query.',
        ),
      ),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When additional results are obtained from the <code>ListServers</code> command, a <code>NextToken</code> parameter is returned in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional servers.',
        ),
      ),
    ]),
  }),
)

export type ListServersRequest = v.InferOutput<typeof ListServersRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The ARN you specified to list the tags of.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you can get additional results from the <code>ListTagsForResource</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional tags.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Key-value pairs that are assigned to a resource, usually for the purpose of grouping and searching for items. Tags are metadata that you define.',
        ),
      ),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'Requests the tags associated with a particular Amazon Resource Name (ARN). An ARN is an identifier for a specific Amazon Web Services resource, such as a server, user, or role.',
      ),
    ),
  ]),
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the number of tags to return as a response to the <code>ListTagsForResource</code> request.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you request additional results from the <code>ListTagsForResource</code> operation, a <code>NextToken</code> parameter is returned in the input. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional tags.',
        ),
      ),
    ]),
  ),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const SshPublicKeyCountSchema = v.pipe(v.number(), v.integer())

export type SshPublicKeyCount = v.InferOutput<typeof SshPublicKeyCountSchema>

export const ListedUserSchema = v.pipe(
  v.object({
    Arn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides the unique Amazon Resource Name (ARN) for the user that you want to learn about.',
        ),
      ),
    ]),
    HomeDirectory: v.optional(
      v.intersect([
        HomeDirectorySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
          ),
        ),
      ]),
    ),
    HomeDirectoryType: v.optional(
      v.intersect([
        HomeDirectoryTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
          ),
        ),
      ]),
    ),
    Role: v.optional(
      v.intersect([
        RoleSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.</p> <note> <p>The IAM role that controls your users' access to your Amazon S3 bucket for servers with <code>Domain=S3</code>, or your EFS file system for servers with <code>Domain=EFS</code>. </p> <p>The policies attached to this role determine the level of access you want to provide your users when transferring files into and out of your S3 buckets or EFS file systems.</p> </note>",
          ),
        ),
      ]),
    ),
    SshPublicKeyCount: v.optional(
      v.intersect([
        SshPublicKeyCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the number of SSH public keys stored for the user you specified.',
          ),
        ),
      ]),
    ),
    UserName: v.optional(
      v.intersect([
        UserNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the name of the user whose ARN was specified. User names are used for authentication purposes.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Returns properties of the user that you specify.'),
)

export type ListedUser = v.InferOutput<typeof ListedUserSchema>

export const ListedUsersSchema = v.array(ListedUserSchema)

export type ListedUsers = v.InferOutput<typeof ListedUsersSchema>

export const ListUsersResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you can get additional results from the <code>ListUsers</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional users.',
        ),
      ),
    ]),
  ),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server that the users are assigned to.',
      ),
    ),
  ]),
  Users: v.intersect([
    ListedUsersSchema,
    v.pipe(
      v.any(),
      v.description(
        'Returns the user accounts and their properties for the <code>ServerId</code> value that you specify.',
      ),
    ),
  ]),
})

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const ListUsersRequestSchema = v.object({
  MaxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Specifies the number of users to return as a response to the <code>ListUsers</code> request.',
        ),
      ),
    ]),
  ),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'When you can get additional results from the <code>ListUsers</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional users.',
        ),
      ),
    ]),
  ),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server that has users assigned to it.',
      ),
    ),
  ]),
})

export type ListUsersRequest = v.InferOutput<typeof ListUsersRequestSchema>

export const ListedWorkflowSchema = v.pipe(
  v.partial(
    v.object({
      WorkflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
      ]),
      Description: v.intersect([
        WorkflowDescriptionSchema,
        v.pipe(v.any(), v.description('Specifies the text description for the workflow.')),
      ]),
      Arn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('Specifies the unique Amazon Resource Name (ARN) for the workflow.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Contains the identifier, text description, and Amazon Resource Name (ARN) for the workflow.',
  ),
)

export type ListedWorkflow = v.InferOutput<typeof ListedWorkflowSchema>

export const ListedWorkflowsSchema = v.array(ListedWorkflowSchema)

export type ListedWorkflows = v.InferOutput<typeof ListedWorkflowsSchema>

export const ListWorkflowsResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <code>ListWorkflows</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional workflows.',
        ),
      ),
    ]),
  ),
  Workflows: v.intersect([
    ListedWorkflowsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Returns the <code>Arn</code>, <code>WorkflowId</code>, and <code>Description</code> for each workflow.',
      ),
    ),
  ]),
})

export type ListWorkflowsResponse = v.InferOutput<typeof ListWorkflowsResponseSchema>

export const ListWorkflowsRequestSchema = v.partial(
  v.object({
    MaxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(v.any(), v.description('Specifies the maximum number of workflows to return.')),
    ]),
    NextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' <code>ListWorkflows</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional workflows.',
        ),
      ),
    ]),
  }),
)

export type ListWorkflowsRequest = v.InferOutput<typeof ListWorkflowsRequestSchema>

export const SendWorkflowStepStateResponseSchema = v.partial(v.object({}))

export type SendWorkflowStepStateResponse = v.InferOutput<
  typeof SendWorkflowStepStateResponseSchema
>

export const CallbackTokenSchema = v.pipe(
  v.string(),
  v.regex(/\w+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type CallbackToken = v.InferOutput<typeof CallbackTokenSchema>

export const CustomStepStatusSchema = v.picklist(['SUCCESS', 'FAILURE'])

export type CustomStepStatus = v.InferOutput<typeof CustomStepStatusSchema>

export const SendWorkflowStepStateRequestSchema = v.object({
  WorkflowId: v.intersect([
    WorkflowIdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
  ]),
  ExecutionId: v.intersect([
    ExecutionIdSchema,
    v.pipe(v.any(), v.description('A unique identifier for the execution of a workflow.')),
  ]),
  Token: v.intersect([
    CallbackTokenSchema,
    v.pipe(
      v.any(),
      v.description(
        'Used to distinguish between multiple callbacks for multiple Lambda steps within the same execution.',
      ),
    ),
  ]),
  Status: v.intersect([
    CustomStepStatusSchema,
    v.pipe(v.any(), v.description('Indicates whether the specified step succeeded or failed.')),
  ]),
})

export type SendWorkflowStepStateRequest = v.InferOutput<typeof SendWorkflowStepStateRequestSchema>

export const TransferIdSchema = v.pipe(
  v.string(),
  v.regex(/^[0-9a-zA-Z.\/-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(512),
)

export type TransferId = v.InferOutput<typeof TransferIdSchema>

export const StartFileTransferResponseSchema = v.object({
  TransferId: v.intersect([
    TransferIdSchema,
    v.pipe(v.any(), v.description('Returns the unique identifier for this file transfer. ')),
  ]),
})

export type StartFileTransferResponse = v.InferOutput<typeof StartFileTransferResponseSchema>

export const FilePathSchema = v.pipe(
  v.string(),
  v.regex(/^(.)+/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type FilePath = v.InferOutput<typeof FilePathSchema>

export const FilePathsSchema = v.pipe(v.array(FilePathSchema), v.minLength(1), v.maxLength(10))

export type FilePaths = v.InferOutput<typeof FilePathsSchema>

export const StartFileTransferRequestSchema = v.object({
  ConnectorId: v.intersect([
    ConnectorIdSchema,
    v.pipe(v.any(), v.description('The unique identifier for the connector. ')),
  ]),
  SendFilePaths: v.intersect([
    FilePathsSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of strings. Each string represents the absolute path for one outbound file transfer. For example, <code> <i>DOC-EXAMPLE-BUCKET</i>/<i>myfile.txt</i> </code>. ',
      ),
    ),
  ]),
})

export type StartFileTransferRequest = v.InferOutput<typeof StartFileTransferRequestSchema>

export const StartServerRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description('A system-assigned unique identifier for a server that you start.'),
    ),
  ]),
})

export type StartServerRequest = v.InferOutput<typeof StartServerRequestSchema>

export const StopServerRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description('A system-assigned unique identifier for a server that you stopped.'),
    ),
  ]),
})

export type StopServerRequest = v.InferOutput<typeof StopServerRequestSchema>

export const TagResourceRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'An Amazon Resource Name (ARN) for a specific Amazon Web Services resource, such as a server, user, or role.',
      ),
    ),
  ]),
  Tags: v.intersect([
    TagsSchema,
    v.pipe(
      v.any(),
      v.description(
        'Key-value pairs assigned to ARNs that you can use to group and search for resources by type. You can attach this metadata to user accounts for any purpose.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const ResponseSchema = v.string()

export type Response = v.InferOutput<typeof ResponseSchema>

export const StatusCodeSchema = v.pipe(v.number(), v.integer())

export type StatusCode = v.InferOutput<typeof StatusCodeSchema>

export const MessageSchema = v.string()

export type Message = v.InferOutput<typeof MessageSchema>

export const TestIdentityProviderResponseSchema = v.object({
  Response: v.optional(
    v.intersect([
      ResponseSchema,
      v.pipe(v.any(), v.description('The response that is returned from your API Gateway.')),
    ]),
  ),
  StatusCode: v.intersect([
    StatusCodeSchema,
    v.pipe(
      v.any(),
      v.description('The HTTP status code that is the response from your API Gateway.'),
    ),
  ]),
  Message: v.optional(
    v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A message that indicates whether the test was successful or not.</p> <note> <p>If an empty string is returned, the most likely cause is that the authentication failed due to an incorrect username or password.</p> </note>',
        ),
      ),
    ]),
  ),
  Url: v.intersect([
    UrlSchema,
    v.pipe(v.any(), v.description('The endpoint of the service used to authenticate a user.')),
  ]),
})

export type TestIdentityProviderResponse = v.InferOutput<typeof TestIdentityProviderResponseSchema>

export const SourceIpSchema = v.pipe(
  v.string(),
  v.regex(/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/),
  v.maxCodePoints(32),
)

export type SourceIp = v.InferOutput<typeof SourceIpSchema>

export const UserPasswordSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type UserPassword = v.InferOutput<typeof UserPasswordSchema>

export const TestIdentityProviderRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        "A system-assigned identifier for a specific server. That server's user authentication method is tested with a user name and password.",
      ),
    ),
  ]),
  ServerProtocol: v.optional(
    v.intersect([
      ProtocolSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of file transfer protocol to be tested.</p> <p>The available protocols are:</p> <ul> <li> <p>Secure Shell (SSH) File Transfer Protocol (SFTP)</p> </li> <li> <p>File Transfer Protocol Secure (FTPS)</p> </li> <li> <p>File Transfer Protocol (FTP)</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  SourceIp: v.optional(
    v.intersect([
      SourceIpSchema,
      v.pipe(v.any(), v.description('The source IP address of the user account to be tested.')),
    ]),
  ),
  UserName: v.intersect([
    UserNameSchema,
    v.pipe(v.any(), v.description('The name of the user account to be tested.')),
  ]),
  UserPassword: v.optional(
    v.intersect([
      UserPasswordSchema,
      v.pipe(v.any(), v.description('The password of the user account to be tested.')),
    ]),
  ),
})

export type TestIdentityProviderRequest = v.InferOutput<typeof TestIdentityProviderRequestSchema>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UntagResourceRequestSchema = v.object({
  Arn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The value of the resource that will have the tag removed. An Amazon Resource Name (ARN) is an identifier for a specific Amazon Web Services resource, such as a server, user, or role.',
      ),
    ),
  ]),
  TagKeys: v.intersect([
    TagKeysSchema,
    v.pipe(
      v.any(),
      v.description(
        'TagKeys are key-value pairs assigned to ARNs that can be used to group and search for resources by type. This metadata can be attached to resources for any purpose.',
      ),
    ),
  ]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAccessResponseSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(v.any(), v.description('The identifier of the server that the user is attached to.')),
  ]),
  ExternalId: v.intersect([
    ExternalIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The external identifier of the group whose users have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Amazon Web ServicesTransfer Family.',
      ),
    ),
  ]),
})

export type UpdateAccessResponse = v.InferOutput<typeof UpdateAccessResponseSchema>

export const UpdateAccessRequestSchema = v.object({
  HomeDirectory: v.optional(
    v.intersect([
      HomeDirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        ),
      ),
    ]),
  ),
  HomeDirectoryType: v.optional(
    v.intersect([
      HomeDirectoryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        ),
      ),
    ]),
  ),
  HomeDirectoryMappings: v.optional(
    v.intersect([
      HomeDirectoryMappingsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        ),
      ),
    ]),
  ),
  Policy: v.optional(
    v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web ServicesSecurity Token Service API Reference</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  PosixProfile: v.optional(PosixProfileSchema),
  Role: v.optional(
    v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
        ),
      ),
    ]),
  ),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
      ),
    ),
  ]),
  ExternalId: v.intersect([
    ExternalIdSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      ),
    ),
  ]),
})

export type UpdateAccessRequest = v.InferOutput<typeof UpdateAccessRequestSchema>

export const UpdateAgreementResponseSchema = v.object({
  AgreementId: v.intersect([
    AgreementIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      ),
    ),
  ]),
})

export type UpdateAgreementResponse = v.InferOutput<typeof UpdateAgreementResponseSchema>

export const UpdateAgreementRequestSchema = v.object({
  AgreementId: v.intersect([
    AgreementIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      ),
    ),
  ]),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server instance. This is the specific server that the agreement uses.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'To replace the existing description, provide a short description for the agreement. ',
        ),
      ),
    ]),
  ),
  Status: v.optional(
    v.intersect([
      AgreementStatusTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'You can update the status for the agreement, either activating an inactive agreement or the reverse.',
        ),
      ),
    ]),
  ),
  LocalProfileId: v.optional(
    v.intersect([
      ProfileIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A unique identifier for the AS2 local profile.</p> <p>To change the local profile identifier, provide a new value here.</p>',
        ),
      ),
    ]),
  ),
  PartnerProfileId: v.optional(
    v.intersect([
      ProfileIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique identifier for the partner profile. To change the partner profile identifier, provide a new value here.',
        ),
      ),
    ]),
  ),
  BaseDirectory: v.optional(
    v.intersect([
      HomeDirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          'To change the landing directory (folder) for files that are transferred, provide the bucket folder that you want to use; for example, <code>/<i>DOC-EXAMPLE-BUCKET</i>/<i>home</i>/<i>mydirectory</i> </code>.',
        ),
      ),
    ]),
  ),
  AccessRole: v.optional(
    v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
        ),
      ),
    ]),
  ),
})

export type UpdateAgreementRequest = v.InferOutput<typeof UpdateAgreementRequestSchema>

export const UpdateCertificateResponseSchema = v.object({
  CertificateId: v.intersect([
    CertificateIdSchema,
    v.pipe(
      v.any(),
      v.description('Returns the identifier of the certificate object that you are updating.'),
    ),
  ]),
})

export type UpdateCertificateResponse = v.InferOutput<typeof UpdateCertificateResponseSchema>

export const UpdateCertificateRequestSchema = v.object({
  CertificateId: v.intersect([
    CertificateIdSchema,
    v.pipe(
      v.any(),
      v.description('The identifier of the certificate object that you are updating.'),
    ),
  ]),
  ActiveDate: v.optional(
    v.intersect([
      CertDateSchema,
      v.pipe(
        v.any(),
        v.description('An optional date that specifies when the certificate becomes active.'),
      ),
    ]),
  ),
  InactiveDate: v.optional(
    v.intersect([
      CertDateSchema,
      v.pipe(
        v.any(),
        v.description('An optional date that specifies when the certificate becomes inactive.'),
      ),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      DescriptionSchema,
      v.pipe(v.any(), v.description('A short description to help identify the certificate.')),
    ]),
  ),
})

export type UpdateCertificateRequest = v.InferOutput<typeof UpdateCertificateRequestSchema>

export const UpdateConnectorResponseSchema = v.object({
  ConnectorId: v.intersect([
    ConnectorIdSchema,
    v.pipe(
      v.any(),
      v.description('Returns the identifier of the connector object that you are updating.'),
    ),
  ]),
})

export type UpdateConnectorResponse = v.InferOutput<typeof UpdateConnectorResponseSchema>

export const UpdateConnectorRequestSchema = v.object({
  ConnectorId: v.intersect([
    ConnectorIdSchema,
    v.pipe(v.any(), v.description('The unique identifier for the connector.')),
  ]),
  Url: v.optional(
    v.intersect([
      UrlSchema,
      v.pipe(v.any(), v.description("The URL of the partner's AS2 endpoint.")),
    ]),
  ),
  As2Config: v.optional(
    v.intersect([
      As2ConnectorConfigSchema,
      v.pipe(
        v.any(),
        v.description('A structure that contains the parameters for a connector object.'),
      ),
    ]),
  ),
  AccessRole: v.optional(
    v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
        ),
      ),
    ]),
  ),
  LoggingRole: v.optional(
    v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
        ),
      ),
    ]),
  ),
})

export type UpdateConnectorRequest = v.InferOutput<typeof UpdateConnectorRequestSchema>

export const UpdateHostKeyResponseSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'Returns the server identifier for the server that contains the updated host key.',
      ),
    ),
  ]),
  HostKeyId: v.intersect([
    HostKeyIdSchema,
    v.pipe(v.any(), v.description('Returns the host key identifier for the updated host key.')),
  ]),
})

export type UpdateHostKeyResponse = v.InferOutput<typeof UpdateHostKeyResponseSchema>

export const UpdateHostKeyRequestSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The identifier of the server that contains the host key that you are updating.',
      ),
    ),
  ]),
  HostKeyId: v.intersect([
    HostKeyIdSchema,
    v.pipe(v.any(), v.description('The identifier of the host key that you are updating.')),
  ]),
  Description: v.intersect([
    HostKeyDescriptionSchema,
    v.pipe(v.any(), v.description('An updated description for the host key.')),
  ]),
})

export type UpdateHostKeyRequest = v.InferOutput<typeof UpdateHostKeyRequestSchema>

export const UpdateProfileResponseSchema = v.object({
  ProfileId: v.intersect([
    ProfileIdSchema,
    v.pipe(v.any(), v.description("Returns the identifier for the profile that's being updated.")),
  ]),
})

export type UpdateProfileResponse = v.InferOutput<typeof UpdateProfileResponseSchema>

export const UpdateProfileRequestSchema = v.object({
  ProfileId: v.intersect([
    ProfileIdSchema,
    v.pipe(v.any(), v.description('The identifier of the profile object that you are updating.')),
  ]),
  CertificateIds: v.optional(
    v.intersect([
      CertificateIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
        ),
      ),
    ]),
  ),
})

export type UpdateProfileRequest = v.InferOutput<typeof UpdateProfileRequestSchema>

export const UpdateServerResponseSchema = v.object({
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server that the user account is assigned to.',
      ),
    ),
  ]),
})

export type UpdateServerResponse = v.InferOutput<typeof UpdateServerResponseSchema>

export const NullableRoleSchema = v.pipe(
  v.string(),
  v.regex(/^$|arn:.*role\/.*/),
  v.maxCodePoints(2048),
)

export type NullableRole = v.InferOutput<typeof NullableRoleSchema>

export const UpdateServerRequestSchema = v.object({
  Certificate: v.optional(
    v.intersect([
      CertificateSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the Amazon Web ServicesCertificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.</p> <p>To request a new public certificate, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>To import an existing certificate into ACM, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates into ACM</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>To request a private certificate to use FTPS through private IP addresses, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-private.html">Request a private certificate</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>Certificates with the following cryptographic algorithms and key sizes are supported:</p> <ul> <li> <p>2048-bit RSA (RSA_2048)</p> </li> <li> <p>4096-bit RSA (RSA_4096)</p> </li> <li> <p>Elliptic Prime Curve 256 bit (EC_prime256v1)</p> </li> <li> <p>Elliptic Prime Curve 384 bit (EC_secp384r1)</p> </li> <li> <p>Elliptic Prime Curve 521 bit (EC_secp521r1)</p> </li> </ul> <note> <p>The certificate must be a valid SSL/TLS X.509 version 3 certificate with FQDN or IP address specified and information about the issuer.</p> </note>',
        ),
      ),
    ]),
  ),
  ProtocolDetails: v.optional(
    v.intersect([
      ProtocolDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  EndpointDetails: v.optional(
    v.intersect([
      EndpointDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
        ),
      ),
    ]),
  ),
  EndpointType: v.optional(
    v.intersect([
      EndpointTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The type of endpoint that you want your server to use. You can choose to make your server's endpoint publicly accessible (PUBLIC) or host it inside your VPC. With an endpoint that is hosted in a VPC, you can restrict access to your server and resources only within your VPC or choose to make it internet facing by attaching Elastic IP addresses directly to it.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> <p>It is recommended that you use <code>VPC</code> as the <code>EndpointType</code>. With this endpoint type, you have the option to directly associate up to three Elastic IPv4 addresses (BYO IP included) with your server's endpoint and use VPC security groups to restrict traffic by the client's public IP address. This is not possible with <code>EndpointType</code> set to <code>VPC_ENDPOINT</code>.</p> </note>",
        ),
      ),
    ]),
  ),
  HostKey: v.optional(
    v.intersect([
      HostKeySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The RSA, ECDSA, or ED25519 private key to use for your SFTP-enabled server. You can add multiple host keys, in case you want to rotate keys, or have a set of active keys that use different algorithms.</p> <p>Use the following command to generate an RSA 2048 bit key with no passphrase:</p> <p> <code>ssh-keygen -t rsa -b 2048 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Use a minimum value of 2048 for the <code>-b</code> option. You can create a stronger key by using 3072 or 4096.</p> <p>Use the following command to generate an ECDSA 256 bit key with no passphrase:</p> <p> <code>ssh-keygen -t ecdsa -b 256 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Valid values for the <code>-b</code> option for ECDSA are 256, 384, and 521.</p> <p>Use the following command to generate an ED25519 key with no passphrase:</p> <p> <code>ssh-keygen -t ed25519 -N "" -f my-new-server-key</code>.</p> <p>For all of these commands, you can replace <i>my-new-server-key</i> with a string of your choice.</p> <important> <p>If you aren\'t planning to migrate existing users from an existing SFTP-enabled server to a new server, don\'t update the host key. Accidentally changing a server\'s host key can be disruptive.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/edit-server-config.html#configuring-servers-change-host-key">Manage host keys for your SFTP-enabled server</a> in the <i>Transfer Family User Guide</i>.</p>',
        ),
      ),
    ]),
  ),
  IdentityProviderDetails: v.optional(
    v.intersect([
      IdentityProviderDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          "An array containing all of the information required to call a customer's authentication API method.",
        ),
      ),
    ]),
  ),
  LoggingRole: v.optional(
    v.intersect([
      NullableRoleSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
        ),
      ),
    ]),
  ),
  PostAuthenticationLoginBanner: v.optional(
    v.intersect([
      PostAuthenticationLoginBannerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
        ),
      ),
    ]),
  ),
  PreAuthenticationLoginBanner: v.optional(
    v.intersect([
      PreAuthenticationLoginBannerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
        ),
      ),
    ]),
  ),
  Protocols: v.optional(
    v.intersect([
      ProtocolsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
        ),
      ),
    ]),
  ),
  SecurityPolicyName: v.optional(
    v.intersect([
      SecurityPolicyNameSchema,
      v.pipe(
        v.any(),
        v.description('Specifies the name of the security policy that is attached to the server.'),
      ),
    ]),
  ),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server instance that the user account is assigned to.',
      ),
    ),
  ]),
  WorkflowDetails: v.optional(
    v.intersect([
      WorkflowDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p> <p>To remove an associated workflow from a server, you can provide an empty <code>OnUpload</code> object, as in the following example.</p> <p> <code>aws transfer update-server --server-id s-01234567890abcdef --workflow-details '{\"OnUpload\":[]}'</code> </p>",
        ),
      ),
    ]),
  ),
})

export type UpdateServerRequest = v.InferOutput<typeof UpdateServerRequestSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const UpdateUserResponseSchema = v.pipe(
  v.object({
    ServerId: v.intersect([
      ServerIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'A system-assigned unique identifier for a server instance that the user account is assigned to.',
        ),
      ),
    ]),
    UserName: v.intersect([
      UserNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The unique identifier for a user that is assigned to a server instance that was specified in the request.',
        ),
      ),
    ]),
  }),
  v.description(
    " <code>UpdateUserResponse</code> returns the user name and identifier for the request to update a user's properties.",
  ),
)

export type UpdateUserResponse = v.InferOutput<typeof UpdateUserResponseSchema>

export const UpdateUserRequestSchema = v.object({
  HomeDirectory: v.optional(
    v.intersect([
      HomeDirectorySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        ),
      ),
    ]),
  ),
  HomeDirectoryType: v.optional(
    v.intersect([
      HomeDirectoryTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        ),
      ),
    ]),
  ),
  HomeDirectoryMappings: v.optional(
    v.intersect([
      HomeDirectoryMappingsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the HomeDirectory parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        ),
      ),
    ]),
  ),
  Policy: v.optional(
    v.intersect([
      PolicySchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy">Creating a session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web Services Security Token Service API Reference</i>.</p> </note>',
        ),
      ),
    ]),
  ),
  PosixProfile: v.optional(
    v.intersect([
      PosixProfileSchema,
      v.pipe(
        v.any(),
        v.description(
          "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon Elastic File Systems (Amazon EFS). The POSIX permissions that are set on files and directories in your file system determines the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
        ),
      ),
    ]),
  ),
  Role: v.optional(
    v.intersect([
      RoleSchema,
      v.pipe(
        v.any(),
        v.description(
          "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
        ),
      ),
    ]),
  ),
  ServerId: v.intersect([
    ServerIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'A system-assigned unique identifier for a server instance that the user account is assigned to.',
      ),
    ),
  ]),
  UserName: v.intersect([
    UserNameSchema,
    v.pipe(
      v.any(),
      v.description(
        "A unique string that identifies a user and is associated with a server as specified by the <code>ServerId</code>. This user name must be a minimum of 3 and a maximum of 100 characters long. The following are valid characters: a-z, A-Z, 0-9, underscore '_', hyphen '-', period '.', and at sign '@'. The user name can't start with a hyphen, period, or at sign.",
      ),
    ),
  ]),
})

export type UpdateUserRequest = v.InferOutput<typeof UpdateUserRequestSchema>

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

export const postXAmzTargetTransferServiceCreateAccessHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.CreateAccess'),
  }),
  json: CreateAccessRequestSchema,
  response: CreateAccessResponseSchema,
})

export const postXAmzTargetTransferServiceCreateAgreementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.CreateAgreement'),
  }),
  json: CreateAgreementRequestSchema,
  response: CreateAgreementResponseSchema,
})

export const postXAmzTargetTransferServiceCreateConnectorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.CreateConnector'),
  }),
  json: CreateConnectorRequestSchema,
  response: CreateConnectorResponseSchema,
})

export const postXAmzTargetTransferServiceCreateProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.CreateProfile'),
  }),
  json: CreateProfileRequestSchema,
  response: CreateProfileResponseSchema,
})

export const postXAmzTargetTransferServiceCreateServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.CreateServer'),
  }),
  json: CreateServerRequestSchema,
  response: CreateServerResponseSchema,
})

export const postXAmzTargetTransferServiceCreateUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.CreateUser'),
  }),
  json: CreateUserRequestSchema,
  response: CreateUserResponseSchema,
})

export const postXAmzTargetTransferServiceCreateWorkflowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.CreateWorkflow'),
  }),
  json: CreateWorkflowRequestSchema,
  response: CreateWorkflowResponseSchema,
})

export const postXAmzTargetTransferServiceDeleteAccessHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DeleteAccess'),
  }),
  json: DeleteAccessRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteAgreementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DeleteAgreement'),
  }),
  json: DeleteAgreementRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DeleteCertificate'),
  }),
  json: DeleteCertificateRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteConnectorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DeleteConnector'),
  }),
  json: DeleteConnectorRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteHostKeyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DeleteHostKey'),
  }),
  json: DeleteHostKeyRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DeleteProfile'),
  }),
  json: DeleteProfileRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DeleteServer'),
  }),
  json: DeleteServerRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteSshPublicKeyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DeleteSshPublicKey'),
  }),
  json: DeleteSshPublicKeyRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DeleteUser'),
  }),
  json: DeleteUserRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteWorkflowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DeleteWorkflow'),
  }),
  json: DeleteWorkflowRequestSchema,
})

export const postXAmzTargetTransferServiceDescribeAccessHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DescribeAccess'),
  }),
  json: DescribeAccessRequestSchema,
  response: DescribeAccessResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeAgreementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DescribeAgreement'),
  }),
  json: DescribeAgreementRequestSchema,
  response: DescribeAgreementResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DescribeCertificate'),
  }),
  json: DescribeCertificateRequestSchema,
  response: DescribeCertificateResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeConnectorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DescribeConnector'),
  }),
  json: DescribeConnectorRequestSchema,
  response: DescribeConnectorResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeExecutionHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DescribeExecution'),
  }),
  json: DescribeExecutionRequestSchema,
  response: DescribeExecutionResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeHostKeyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DescribeHostKey'),
  }),
  json: DescribeHostKeyRequestSchema,
  response: DescribeHostKeyResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DescribeProfile'),
  }),
  json: DescribeProfileRequestSchema,
  response: DescribeProfileResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeSecurityPolicyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DescribeSecurityPolicy'),
  }),
  json: DescribeSecurityPolicyRequestSchema,
  response: DescribeSecurityPolicyResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DescribeServer'),
  }),
  json: DescribeServerRequestSchema,
  response: DescribeServerResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DescribeUser'),
  }),
  json: DescribeUserRequestSchema,
  response: DescribeUserResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeWorkflowHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.DescribeWorkflow'),
  }),
  json: DescribeWorkflowRequestSchema,
  response: DescribeWorkflowResponseSchema,
})

export const postXAmzTargetTransferServiceImportCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ImportCertificate'),
  }),
  json: ImportCertificateRequestSchema,
  response: ImportCertificateResponseSchema,
})

export const postXAmzTargetTransferServiceImportHostKeyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ImportHostKey'),
  }),
  json: ImportHostKeyRequestSchema,
  response: ImportHostKeyResponseSchema,
})

export const postXAmzTargetTransferServiceImportSshPublicKeyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ImportSshPublicKey'),
  }),
  json: ImportSshPublicKeyRequestSchema,
  response: ImportSshPublicKeyResponseSchema,
})

export const postXAmzTargetTransferServiceListAccessesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListAccesses'),
  }),
  json: ListAccessesRequestSchema,
  response: ListAccessesResponseSchema,
})

export const postXAmzTargetTransferServiceListAgreementsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListAgreements'),
  }),
  json: ListAgreementsRequestSchema,
  response: ListAgreementsResponseSchema,
})

export const postXAmzTargetTransferServiceListCertificatesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListCertificates'),
  }),
  json: ListCertificatesRequestSchema,
  response: ListCertificatesResponseSchema,
})

export const postXAmzTargetTransferServiceListConnectorsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListConnectors'),
  }),
  json: ListConnectorsRequestSchema,
  response: ListConnectorsResponseSchema,
})

export const postXAmzTargetTransferServiceListExecutionsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListExecutions'),
  }),
  json: ListExecutionsRequestSchema,
  response: ListExecutionsResponseSchema,
})

export const postXAmzTargetTransferServiceListHostKeysHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListHostKeys'),
  }),
  json: ListHostKeysRequestSchema,
  response: ListHostKeysResponseSchema,
})

export const postXAmzTargetTransferServiceListProfilesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListProfiles'),
  }),
  json: ListProfilesRequestSchema,
  response: ListProfilesResponseSchema,
})

export const postXAmzTargetTransferServiceListSecurityPoliciesHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListSecurityPolicies'),
  }),
  json: ListSecurityPoliciesRequestSchema,
  response: ListSecurityPoliciesResponseSchema,
})

export const postXAmzTargetTransferServiceListServersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListServers'),
  }),
  json: ListServersRequestSchema,
  response: ListServersResponseSchema,
})

export const postXAmzTargetTransferServiceListTagsForResourceHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetTransferServiceListUsersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListUsers'),
  }),
  json: ListUsersRequestSchema,
  response: ListUsersResponseSchema,
})

export const postXAmzTargetTransferServiceListWorkflowsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.ListWorkflows'),
  }),
  json: ListWorkflowsRequestSchema,
  response: ListWorkflowsResponseSchema,
})

export const postXAmzTargetTransferServiceSendWorkflowStepStateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.SendWorkflowStepState'),
  }),
  json: SendWorkflowStepStateRequestSchema,
  response: SendWorkflowStepStateResponseSchema,
})

export const postXAmzTargetTransferServiceStartFileTransferHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.StartFileTransfer'),
  }),
  json: StartFileTransferRequestSchema,
  response: StartFileTransferResponseSchema,
})

export const postXAmzTargetTransferServiceStartServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.StartServer'),
  }),
  json: StartServerRequestSchema,
})

export const postXAmzTargetTransferServiceStopServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.StopServer'),
  }),
  json: StopServerRequestSchema,
})

export const postXAmzTargetTransferServiceTagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.TagResource'),
  }),
  json: TagResourceRequestSchema,
})

export const postXAmzTargetTransferServiceTestIdentityProviderHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.TestIdentityProvider'),
  }),
  json: TestIdentityProviderRequestSchema,
  response: TestIdentityProviderResponseSchema,
})

export const postXAmzTargetTransferServiceUntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
})

export const postXAmzTargetTransferServiceUpdateAccessHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.UpdateAccess'),
  }),
  json: UpdateAccessRequestSchema,
  response: UpdateAccessResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateAgreementHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.UpdateAgreement'),
  }),
  json: UpdateAgreementRequestSchema,
  response: UpdateAgreementResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateCertificateHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.UpdateCertificate'),
  }),
  json: UpdateCertificateRequestSchema,
  response: UpdateCertificateResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateConnectorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.UpdateConnector'),
  }),
  json: UpdateConnectorRequestSchema,
  response: UpdateConnectorResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateHostKeyHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.UpdateHostKey'),
  }),
  json: UpdateHostKeyRequestSchema,
  response: UpdateHostKeyResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateProfileHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.UpdateProfile'),
  }),
  json: UpdateProfileRequestSchema,
  response: UpdateProfileResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateServerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.UpdateServer'),
  }),
  json: UpdateServerRequestSchema,
  response: UpdateServerResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateUserHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('TransferService.UpdateUser'),
  }),
  json: UpdateUserRequestSchema,
  response: UpdateUserResponseSchema,
})
