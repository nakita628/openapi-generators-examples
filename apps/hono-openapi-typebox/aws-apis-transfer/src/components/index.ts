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

export const ServerIdSchema = Type.String({
  ref: 'ServerId',
  pattern: '^s-([0-9a-f]{17})$',
  minLength: 19,
  maxLength: 19,
})

export type ServerId = Static<typeof ServerIdSchema>

export const ExternalIdSchema = Type.String({
  ref: 'ExternalId',
  pattern: '^S-1-[\\d-]+$',
  minLength: 1,
  maxLength: 256,
})

export type ExternalId = Static<typeof ExternalIdSchema>

export const CreateAccessResponseSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({ description: 'The identifier of the server that the user is attached to.' }),
    ]),
    ExternalId: Type.Intersect([
      ExternalIdSchema,
      Type.Any({
        description:
          'The external identifier of the group whose users have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family.',
      }),
    ]),
  },
  { ref: 'CreateAccessResponse' },
)

export type CreateAccessResponse = Static<typeof CreateAccessResponseSchema>

export const HomeDirectorySchema = Type.String({
  ref: 'HomeDirectory',
  pattern: '^$|/.*',
  maxLength: 1024,
})

export type HomeDirectory = Static<typeof HomeDirectorySchema>

export const HomeDirectoryTypeSchema = Type.Union([Type.Literal('PATH'), Type.Literal('LOGICAL')], {
  ref: 'HomeDirectoryType',
})

export type HomeDirectoryType = Static<typeof HomeDirectoryTypeSchema>

export const MapEntrySchema = Type.String({ ref: 'MapEntry', pattern: '^/.*', maxLength: 1024 })

export type MapEntry = Static<typeof MapEntrySchema>

export const MapTargetSchema = Type.String({ ref: 'MapTarget', pattern: '^/.*', maxLength: 1024 })

export type MapTarget = Static<typeof MapTargetSchema>

export const HomeDirectoryMapEntrySchema = Type.Object(
  {
    Entry: Type.Intersect([
      MapEntrySchema,
      Type.Any({ description: 'Represents an entry for <code>HomeDirectoryMappings</code>.' }),
    ]),
    Target: Type.Intersect([
      MapTargetSchema,
      Type.Any({
        description:
          'Represents the map target that is used in a <code>HomeDirectorymapEntry</code>.',
      }),
    ]),
  },
  {
    ref: 'HomeDirectoryMapEntry',
    description:
      '<p>Represents an object that contains entries and targets for <code>HomeDirectoryMappings</code>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
  },
)

export type HomeDirectoryMapEntry = Static<typeof HomeDirectoryMapEntrySchema>

export const HomeDirectoryMappingsSchema = Type.Array(HomeDirectoryMapEntrySchema, {
  ref: 'HomeDirectoryMappings',
  minItems: 1,
  maxItems: 50,
})

export type HomeDirectoryMappings = Static<typeof HomeDirectoryMappingsSchema>

export const PolicySchema = Type.String({ ref: 'Policy', maxLength: 2048 })

export type Policy = Static<typeof PolicySchema>

export const PosixIdSchema = Type.Integer({ ref: 'PosixId', minimum: 0, maximum: 4294967295 })

export type PosixId = Static<typeof PosixIdSchema>

export const SecondaryGidsSchema = Type.Array(PosixIdSchema, {
  ref: 'SecondaryGids',
  minItems: 0,
  maxItems: 16,
})

export type SecondaryGids = Static<typeof SecondaryGidsSchema>

export const PosixProfileSchema = Type.Object(
  {
    Uid: Type.Intersect([
      PosixIdSchema,
      Type.Any({ description: 'The POSIX user ID used for all EFS operations by this user.' }),
    ]),
    Gid: Type.Intersect([
      PosixIdSchema,
      Type.Any({ description: 'The POSIX group ID used for all EFS operations by this user.' }),
    ]),
    SecondaryGids: Type.Optional(
      Type.Intersect([
        SecondaryGidsSchema,
        Type.Any({
          description: 'The secondary POSIX group IDs used for all EFS operations by this user.',
        }),
      ]),
    ),
  },
  {
    ref: 'PosixProfile',
    description:
      "The full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon EFS file systems. The POSIX permissions that are set on files and directories in your file system determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
  },
)

export type PosixProfile = Static<typeof PosixProfileSchema>

export const RoleSchema = Type.String({
  ref: 'Role',
  pattern: 'arn:.*role/.*',
  minLength: 20,
  maxLength: 2048,
})

export type Role = Static<typeof RoleSchema>

export const CreateAccessRequestSchema = Type.Object(
  {
    HomeDirectory: Type.Optional(
      Type.Intersect([
        HomeDirectorySchema,
        Type.Any({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
      ]),
    ),
    HomeDirectoryType: Type.Optional(
      Type.Intersect([
        HomeDirectoryTypeSchema,
        Type.Any({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
      ]),
    ),
    HomeDirectoryMappings: Type.Optional(
      Type.Intersect([
        HomeDirectoryMappingsSchema,
        Type.Any({
          description:
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Security Token Service API Reference</i>.</p> </note>',
        }),
      ]),
    ),
    PosixProfile: Type.Optional(PosixProfileSchema),
    Role: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
      }),
    ]),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
      }),
    ]),
    ExternalId: Type.Intersect([
      ExternalIdSchema,
      Type.Any({
        description:
          '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      }),
    ]),
  },
  { ref: 'CreateAccessRequest' },
)

export type CreateAccessRequest = Static<typeof CreateAccessRequestSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const InternalServiceErrorSchema = Type.Any({ ref: 'InternalServiceError' })

export type InternalServiceError = Static<typeof InternalServiceErrorSchema>

export const InvalidRequestExceptionSchema = Type.Any({ ref: 'InvalidRequestException' })

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const ResourceExistsExceptionSchema = Type.Any({ ref: 'ResourceExistsException' })

export type ResourceExistsException = Static<typeof ResourceExistsExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const AgreementIdSchema = Type.String({
  ref: 'AgreementId',
  pattern: '^a-([0-9a-f]{17})$',
  minLength: 19,
  maxLength: 19,
})

export type AgreementId = Static<typeof AgreementIdSchema>

export const CreateAgreementResponseSchema = Type.Object(
  {
    AgreementId: Type.Intersect([
      AgreementIdSchema,
      Type.Any({
        description:
          'The unique identifier for the agreement. Use this ID for deleting, or updating an agreement, as well as in any other API calls that require that you specify the agreement ID.',
      }),
    ]),
  },
  { ref: 'CreateAgreementResponse' },
)

export type CreateAgreementResponse = Static<typeof CreateAgreementResponseSchema>

export const DescriptionSchema = Type.String({
  ref: 'Description',
  pattern: '^[\\p{Graph}]+',
  minLength: 1,
  maxLength: 200,
})

export type Description = Static<typeof DescriptionSchema>

export const ProfileIdSchema = Type.String({
  ref: 'ProfileId',
  pattern: '^p-([0-9a-f]{17})$',
  minLength: 19,
  maxLength: 19,
})

export type ProfileId = Static<typeof ProfileIdSchema>

export const AgreementStatusTypeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('INACTIVE')],
  { ref: 'AgreementStatusType' },
)

export type AgreementStatusType = Static<typeof AgreementStatusTypeSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'The name assigned to the tag that you create.' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description: 'Contains one or more values that you assigned to the key name you create.',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description:
      'Creates a key-value pair for a specific resource. Tags are metadata that you can use to search for and group a resource for various purposes. You can apply tags to servers, users, and roles. A tag key can take more than one value. For example, to group servers for accounting purposes, you might create a tag called <code>Group</code> and assign the values <code>Research</code> and <code>Accounting</code> to that group.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags', minItems: 1, maxItems: 50 })

export type Tags = Static<typeof TagsSchema>

export const CreateAgreementRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A name or short description to identify the agreement. ' }),
      ]),
    ),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server instance. This is the specific server that the agreement uses.',
      }),
    ]),
    LocalProfileId: Type.Intersect([
      ProfileIdSchema,
      Type.Any({ description: 'A unique identifier for the AS2 local profile.' }),
    ]),
    PartnerProfileId: Type.Intersect([
      ProfileIdSchema,
      Type.Any({
        description: 'A unique identifier for the partner profile used in the agreement.',
      }),
    ]),
    BaseDirectory: Type.Intersect([
      HomeDirectorySchema,
      Type.Any({
        description:
          '<p>The landing directory (folder) for files transferred by using the AS2 protocol.</p> <p>A <code>BaseDirectory</code> example is <code>/DOC-EXAMPLE-BUCKET/home/mydirectory</code>.</p>',
      }),
    ]),
    AccessRole: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
      }),
    ]),
    Status: Type.Optional(
      Type.Intersect([
        AgreementStatusTypeSchema,
        Type.Any({
          description:
            'The status of the agreement. The agreement can be either <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Key-value pairs that can be used to group and search for agreements.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAgreementRequest' },
)

export type CreateAgreementRequest = Static<typeof CreateAgreementRequestSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ConnectorIdSchema = Type.String({
  ref: 'ConnectorId',
  pattern: '^c-([0-9a-f]{17})$',
  minLength: 19,
  maxLength: 19,
})

export type ConnectorId = Static<typeof ConnectorIdSchema>

export const CreateConnectorResponseSchema = Type.Object(
  {
    ConnectorId: Type.Intersect([
      ConnectorIdSchema,
      Type.Any({
        description:
          'The unique identifier for the connector, returned after the API call succeeds.',
      }),
    ]),
  },
  { ref: 'CreateConnectorResponse' },
)

export type CreateConnectorResponse = Static<typeof CreateConnectorResponseSchema>

export const UrlSchema = Type.String({ ref: 'Url', maxLength: 255 })

export type Url = Static<typeof UrlSchema>

export const MessageSubjectSchema = Type.String({
  ref: 'MessageSubject',
  pattern: '^[\\p{Print}\\p{Blank}]+',
  minLength: 1,
  maxLength: 1024,
})

export type MessageSubject = Static<typeof MessageSubjectSchema>

export const CompressionEnumSchema = Type.Union([Type.Literal('ZLIB'), Type.Literal('DISABLED')], {
  ref: 'CompressionEnum',
})

export type CompressionEnum = Static<typeof CompressionEnumSchema>

export const EncryptionAlgSchema = Type.Union(
  [
    Type.Literal('AES128_CBC'),
    Type.Literal('AES192_CBC'),
    Type.Literal('AES256_CBC'),
    Type.Literal('NONE'),
  ],
  { ref: 'EncryptionAlg' },
)

export type EncryptionAlg = Static<typeof EncryptionAlgSchema>

export const SigningAlgSchema = Type.Union(
  [
    Type.Literal('SHA256'),
    Type.Literal('SHA384'),
    Type.Literal('SHA512'),
    Type.Literal('SHA1'),
    Type.Literal('NONE'),
  ],
  { ref: 'SigningAlg' },
)

export type SigningAlg = Static<typeof SigningAlgSchema>

export const MdnSigningAlgSchema = Type.Union(
  [
    Type.Literal('SHA256'),
    Type.Literal('SHA384'),
    Type.Literal('SHA512'),
    Type.Literal('SHA1'),
    Type.Literal('NONE'),
    Type.Literal('DEFAULT'),
  ],
  { ref: 'MdnSigningAlg' },
)

export type MdnSigningAlg = Static<typeof MdnSigningAlgSchema>

export const MdnResponseSchema = Type.Union([Type.Literal('SYNC'), Type.Literal('NONE')], {
  ref: 'MdnResponse',
})

export type MdnResponse = Static<typeof MdnResponseSchema>

export const As2ConnectorConfigSchema = Type.Object(
  {
    LocalProfileId: Type.Optional(
      Type.Intersect([
        ProfileIdSchema,
        Type.Any({ description: 'A unique identifier for the AS2 local profile.' }),
      ]),
    ),
    PartnerProfileId: Type.Optional(
      Type.Intersect([
        ProfileIdSchema,
        Type.Any({ description: 'A unique identifier for the partner profile for the connector.' }),
      ]),
    ),
    MessageSubject: Type.Optional(
      Type.Intersect([
        MessageSubjectSchema,
        Type.Any({
          description:
            'Used as the <code>Subject</code> HTTP header attribute in AS2 messages that are being sent with the connector.',
        }),
      ]),
    ),
    Compression: Type.Optional(
      Type.Intersect([
        CompressionEnumSchema,
        Type.Any({ description: 'Specifies whether the AS2 file is compressed.' }),
      ]),
    ),
    EncryptionAlgorithm: Type.Optional(
      Type.Intersect([
        EncryptionAlgSchema,
        Type.Any({
          description:
            '<p>The algorithm that is used to encrypt the file.</p> <note> <p>You can only specify <code>NONE</code> if the URL for your connector uses HTTPS. This ensures that no traffic is sent in clear text.</p> </note>',
        }),
      ]),
    ),
    SigningAlgorithm: Type.Optional(
      Type.Intersect([
        SigningAlgSchema,
        Type.Any({
          description:
            'The algorithm that is used to sign the AS2 messages sent with the connector.',
        }),
      ]),
    ),
    MdnSigningAlgorithm: Type.Optional(
      Type.Intersect([
        MdnSigningAlgSchema,
        Type.Any({
          description:
            '<p>The signing algorithm for the MDN response.</p> <note> <p>If set to DEFAULT (or not set at all), the value for <code>SigningAlgorithm</code> is used.</p> </note>',
        }),
      ]),
    ),
    MdnResponse: Type.Optional(
      Type.Intersect([
        MdnResponseSchema,
        Type.Any({
          description:
            '<p>Used for outbound requests (from an Transfer Family server to a partner AS2 server) to determine whether the partner response for transfers is synchronous or asynchronous. Specify either of the following values:</p> <ul> <li> <p> <code>SYNC</code>: The system expects a synchronous MDN response, confirming that the file was transferred successfully (or not).</p> </li> <li> <p> <code>NONE</code>: Specifies that no MDN response is required.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'As2ConnectorConfig',
    description:
      'Contains the details for a connector object. The connector object is used for AS2 outbound processes, to connect the Transfer Family customer with the trading partner.',
  },
)

export type As2ConnectorConfig = Static<typeof As2ConnectorConfigSchema>

export const CreateConnectorRequestSchema = Type.Object(
  {
    Url: Type.Intersect([
      UrlSchema,
      Type.Any({ description: "The URL of the partner's AS2 endpoint." }),
    ]),
    As2Config: Type.Intersect([
      As2ConnectorConfigSchema,
      Type.Any({ description: 'A structure that contains the parameters for a connector object.' }),
    ]),
    AccessRole: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
      }),
    ]),
    LoggingRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Key-value pairs that can be used to group and search for connectors. Tags are metadata attached to connectors for any purpose.',
        }),
      ]),
    ),
  },
  { ref: 'CreateConnectorRequest' },
)

export type CreateConnectorRequest = Static<typeof CreateConnectorRequestSchema>

export const CreateProfileResponseSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      ProfileIdSchema,
      Type.Any({
        description:
          'The unique identifier for the AS2 profile, returned after the API call succeeds.',
      }),
    ]),
  },
  { ref: 'CreateProfileResponse' },
)

export type CreateProfileResponse = Static<typeof CreateProfileResponseSchema>

export const As2IdSchema = Type.String({
  ref: 'As2Id',
  pattern: '^[\\p{Print}\\s]*',
  minLength: 1,
  maxLength: 128,
})

export type As2Id = Static<typeof As2IdSchema>

export const ProfileTypeSchema = Type.Union([Type.Literal('LOCAL'), Type.Literal('PARTNER')], {
  ref: 'ProfileType',
})

export type ProfileType = Static<typeof ProfileTypeSchema>

export const CertificateIdSchema = Type.String({
  ref: 'CertificateId',
  pattern: '^cert-([0-9a-f]{17})$',
  minLength: 22,
  maxLength: 22,
})

export type CertificateId = Static<typeof CertificateIdSchema>

export const CertificateIdsSchema = Type.Array(CertificateIdSchema, { ref: 'CertificateIds' })

export type CertificateIds = Static<typeof CertificateIdsSchema>

export const CreateProfileRequestSchema = Type.Object(
  {
    As2Id: Type.Intersect([
      As2IdSchema,
      Type.Any({
        description:
          'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
      }),
    ]),
    ProfileType: Type.Intersect([
      ProfileTypeSchema,
      Type.Any({
        description:
          '<p>Determines the type of profile to create:</p> <ul> <li> <p>Specify <code>LOCAL</code> to create a local profile. A local profile represents the AS2-enabled Transfer Family server organization or party.</p> </li> <li> <p>Specify <code>PARTNER</code> to create a partner profile. A partner profile represents a remote organization, external to Transfer Family.</p> </li> </ul>',
      }),
    ]),
    CertificateIds: Type.Optional(
      Type.Intersect([
        CertificateIdsSchema,
        Type.Any({
          description:
            'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Key-value pairs that can be used to group and search for AS2 profiles.',
        }),
      ]),
    ),
  },
  { ref: 'CreateProfileRequest' },
)

export type CreateProfileRequest = Static<typeof CreateProfileRequestSchema>

export const CreateServerResponseSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({ description: 'The service-assigned identifier of the server that is created.' }),
    ]),
  },
  { ref: 'CreateServerResponse' },
)

export type CreateServerResponse = Static<typeof CreateServerResponseSchema>

export const CertificateSchema = Type.String({ ref: 'Certificate', maxLength: 1600 })

export type Certificate = Static<typeof CertificateSchema>

export const DomainSchema = Type.Union([Type.Literal('S3'), Type.Literal('EFS')], { ref: 'Domain' })

export type Domain = Static<typeof DomainSchema>

export const AddressAllocationIdSchema = Type.String({ ref: 'AddressAllocationId' })

export type AddressAllocationId = Static<typeof AddressAllocationIdSchema>

export const AddressAllocationIdsSchema = Type.Array(AddressAllocationIdSchema, {
  ref: 'AddressAllocationIds',
})

export type AddressAllocationIds = Static<typeof AddressAllocationIdsSchema>

export const SubnetIdSchema = Type.String({ ref: 'SubnetId' })

export type SubnetId = Static<typeof SubnetIdSchema>

export const SubnetIdsSchema = Type.Array(SubnetIdSchema, { ref: 'SubnetIds' })

export type SubnetIds = Static<typeof SubnetIdsSchema>

export const VpcEndpointIdSchema = Type.String({
  ref: 'VpcEndpointId',
  pattern: '^vpce-[0-9a-f]{17}$',
  minLength: 22,
  maxLength: 22,
})

export type VpcEndpointId = Static<typeof VpcEndpointIdSchema>

export const VpcIdSchema = Type.String({ ref: 'VpcId' })

export type VpcId = Static<typeof VpcIdSchema>

export const SecurityGroupIdSchema = Type.String({
  ref: 'SecurityGroupId',
  pattern: '^sg-[0-9a-f]{8,17}$',
  minLength: 11,
  maxLength: 20,
})

export type SecurityGroupId = Static<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = Type.Array(SecurityGroupIdSchema, { ref: 'SecurityGroupIds' })

export type SecurityGroupIds = Static<typeof SecurityGroupIdsSchema>

export const EndpointDetailsSchema = Type.Object(
  {
    AddressAllocationIds: Type.Optional(
      Type.Intersect([
        AddressAllocationIdsSchema,
        Type.Any({
          description:
            "<p>A list of address allocation IDs that are required to attach an Elastic IP address to your server's endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code> and it is only valid in the <code>UpdateServer</code> API.</p> </note>",
        }),
      ]),
    ),
    SubnetIds: Type.Optional(
      Type.Intersect([
        SubnetIdsSchema,
        Type.Any({
          description:
            '<p>A list of subnet IDs that are required to host your server endpoint in your VPC.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> </note>',
        }),
      ]),
    ),
    VpcEndpointId: Type.Optional(
      Type.Intersect([
        VpcEndpointIdSchema,
        Type.Any({
          description:
            '<p>The identifier of the VPC endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC_ENDPOINT</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> </note>',
        }),
      ]),
    ),
    VpcId: Type.Optional(
      Type.Intersect([
        VpcIdSchema,
        Type.Any({
          description:
            "<p>The VPC identifier of the VPC in which a server's endpoint will be hosted.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> </note>",
        }),
      ]),
    ),
    SecurityGroupIds: Type.Optional(
      Type.Intersect([
        SecurityGroupIdsSchema,
        Type.Any({
          description:
            '<p>A list of security groups IDs that are available to attach to your server\'s endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> <p>You can edit the <code>SecurityGroupIds</code> property in the <a href="https://docs.aws.amazon.com/transfer/latest/userguide/API_UpdateServer.html">UpdateServer</a> API only if you are changing the <code>EndpointType</code> from <code>PUBLIC</code> or <code>VPC_ENDPOINT</code> to <code>VPC</code>. To change security groups associated with your server\'s VPC endpoint after creation, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyVpcEndpoint.html">ModifyVpcEndpoint</a> API.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointDetails',
    description:
      "<p>The virtual private cloud (VPC) endpoint settings that are configured for your file transfer protocol-enabled server. With a VPC endpoint, you can restrict access to your server and resources only within your VPC. To control incoming internet traffic, invoke the <code>UpdateServer</code> API and attach an Elastic IP address to your server's endpoint.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> </note>",
  },
)

export type EndpointDetails = Static<typeof EndpointDetailsSchema>

export const EndpointTypeSchema = Type.Union(
  [Type.Literal('PUBLIC'), Type.Literal('VPC'), Type.Literal('VPC_ENDPOINT')],
  { ref: 'EndpointType' },
)

export type EndpointType = Static<typeof EndpointTypeSchema>

export const HostKeySchema = Type.String({ ref: 'HostKey', maxLength: 4096 })

export type HostKey = Static<typeof HostKeySchema>

export const DirectoryIdSchema = Type.String({
  ref: 'DirectoryId',
  pattern: '^d-[0-9a-f]{10}$',
  minLength: 12,
  maxLength: 12,
})

export type DirectoryId = Static<typeof DirectoryIdSchema>

export const FunctionSchema = Type.String({
  ref: 'Function',
  pattern: '^arn:[a-z-]+:lambda:.*$',
  minLength: 1,
  maxLength: 170,
})

export type Function = Static<typeof FunctionSchema>

export const IdentityProviderDetailsSchema = Type.Object(
  {
    Url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({
          description: 'Provides the location of the service endpoint used to authenticate users.',
        }),
      ]),
    ),
    InvocationRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'Provides the type of <code>InvocationRole</code> used to authenticate the user account.',
        }),
      ]),
    ),
    DirectoryId: Type.Optional(
      Type.Intersect([
        DirectoryIdSchema,
        Type.Any({
          description:
            'The identifier of the Directory Service directory that you want to stop sharing.',
        }),
      ]),
    ),
    Function: Type.Optional(
      Type.Intersect([
        FunctionSchema,
        Type.Any({
          description: 'The ARN for a lambda function to use for the Identity provider.',
        }),
      ]),
    ),
  },
  {
    ref: 'IdentityProviderDetails',
    description:
      "Returns information related to the type of user authentication that is in use for a file transfer protocol-enabled server's users. A server can have only one method of authentication.",
  },
)

export type IdentityProviderDetails = Static<typeof IdentityProviderDetailsSchema>

export const IdentityProviderTypeSchema = Type.Union(
  [
    Type.Literal('SERVICE_MANAGED'),
    Type.Literal('API_GATEWAY'),
    Type.Literal('AWS_DIRECTORY_SERVICE'),
    Type.Literal('AWS_LAMBDA'),
  ],
  {
    ref: 'IdentityProviderType',
    description:
      "Returns information related to the type of user authentication that is in use for a file transfer protocol-enabled server's users. For <code>AWS_DIRECTORY_SERVICE</code> or <code>SERVICE_MANAGED</code> authentication, the Secure Shell (SSH) public keys are stored with a user on the server instance. For <code>API_GATEWAY</code> authentication, your custom authentication method is implemented by using an API call. The server can have only one method of authentication.",
  },
)

export type IdentityProviderType = Static<typeof IdentityProviderTypeSchema>

export const PostAuthenticationLoginBannerSchema = Type.String({
  ref: 'PostAuthenticationLoginBanner',
  pattern: '[\\x09-\\x0D\\x20-\\x7E]*',
  maxLength: 512,
})

export type PostAuthenticationLoginBanner = Static<typeof PostAuthenticationLoginBannerSchema>

export const PreAuthenticationLoginBannerSchema = Type.String({
  ref: 'PreAuthenticationLoginBanner',
  pattern: '[\\x09-\\x0D\\x20-\\x7E]*',
  maxLength: 512,
})

export type PreAuthenticationLoginBanner = Static<typeof PreAuthenticationLoginBannerSchema>

export const ProtocolSchema = Type.Union(
  [Type.Literal('SFTP'), Type.Literal('FTP'), Type.Literal('FTPS'), Type.Literal('AS2')],
  { ref: 'Protocol' },
)

export type Protocol = Static<typeof ProtocolSchema>

export const ProtocolsSchema = Type.Array(ProtocolSchema, {
  ref: 'Protocols',
  minItems: 1,
  maxItems: 4,
})

export type Protocols = Static<typeof ProtocolsSchema>

export const PassiveIpSchema = Type.String({ ref: 'PassiveIp', maxLength: 15 })

export type PassiveIp = Static<typeof PassiveIpSchema>

export const TlsSessionResumptionModeSchema = Type.Union(
  [Type.Literal('DISABLED'), Type.Literal('ENABLED'), Type.Literal('ENFORCED')],
  { ref: 'TlsSessionResumptionMode' },
)

export type TlsSessionResumptionMode = Static<typeof TlsSessionResumptionModeSchema>

export const SetStatOptionSchema = Type.Union(
  [Type.Literal('DEFAULT'), Type.Literal('ENABLE_NO_OP')],
  { ref: 'SetStatOption' },
)

export type SetStatOption = Static<typeof SetStatOptionSchema>

export const As2TransportSchema = Type.Literal('HTTP', { ref: 'As2Transport' })

export type As2Transport = Static<typeof As2TransportSchema>

export const As2TransportsSchema = Type.Array(As2TransportSchema, {
  ref: 'As2Transports',
  minItems: 1,
  maxItems: 1,
})

export type As2Transports = Static<typeof As2TransportsSchema>

export const ProtocolDetailsSchema = Type.Object(
  {
    PassiveIp: Type.Optional(
      Type.Intersect([
        PassiveIpSchema,
        Type.Any({
          description:
            '<p> Indicates passive mode, for FTP and FTPS protocols. Enter a single IPv4 address, such as the public IP address of a firewall, router, or load balancer. For example: </p> <p> <code>aws transfer update-server --protocol-details PassiveIp=0.0.0.0</code> </p> <p>Replace <code>0.0.0.0</code> in the example above with the actual IP address you want to use.</p> <note> <p> If you change the <code>PassiveIp</code> value, you must stop and then restart your Transfer Family server for the change to take effect. For details on using passive mode (PASV) in a NAT environment, see <a href="http://aws.amazon.com/blogs/storage/configuring-your-ftps-server-behind-a-firewall-or-nat-with-aws-transfer-family/">Configuring your FTPS server behind a firewall or NAT with Transfer Family</a>. </p> </note> <p> <i>Special values</i> </p> <p>The <code>AUTO</code> and <code>0.0.0.0</code> are special values for the <code>PassiveIp</code> parameter. The value <code>PassiveIp=AUTO</code> is assigned by default to FTP and FTPS type servers. In this case, the server automatically responds with one of the endpoint IPs within the PASV response. <code>PassiveIp=0.0.0.0</code> has a more unique application for its usage. For example, if you have a High Availability (HA) Network Load Balancer (NLB) environment, where you have 3 subnets, you can only specify a single IP address using the <code>PassiveIp</code> parameter. This reduces the effectiveness of having High Availability. In this case, you can specify <code>PassiveIp=0.0.0.0</code>. This tells the client to use the same IP address as the Control connection and utilize all AZs for their connections. Note, however, that not all FTP clients support the <code>PassiveIp=0.0.0.0</code> response. FileZilla and WinSCP do support it. If you are using other clients, check to see if your client supports the <code>PassiveIp=0.0.0.0</code> response.</p>',
        }),
      ]),
    ),
    TlsSessionResumptionMode: Type.Optional(
      Type.Intersect([
        TlsSessionResumptionModeSchema,
        Type.Any({
          description:
            "<p>A property used with Transfer Family servers that use the FTPS protocol. TLS Session Resumption provides a mechanism to resume or share a negotiated secret key between the control and data connection for an FTPS session. <code>TlsSessionResumptionMode</code> determines whether or not the server resumes recent, negotiated sessions through a unique session ID. This property is available during <code>CreateServer</code> and <code>UpdateServer</code> calls. If a <code>TlsSessionResumptionMode</code> value is not specified during <code>CreateServer</code>, it is set to <code>ENFORCED</code> by default.</p> <ul> <li> <p> <code>DISABLED</code>: the server does not process TLS session resumption client requests and creates a new TLS session for each request. </p> </li> <li> <p> <code>ENABLED</code>: the server processes and accepts clients that are performing TLS session resumption. The server doesn't reject client data connections that do not perform the TLS session resumption client processing.</p> </li> <li> <p> <code>ENFORCED</code>: the server processes and accepts clients that are performing TLS session resumption. The server rejects client data connections that do not perform the TLS session resumption client processing. Before you set the value to <code>ENFORCED</code>, test your clients.</p> <note> <p>Not all FTPS clients perform TLS session resumption. So, if you choose to enforce TLS session resumption, you prevent any connections from FTPS clients that don't perform the protocol negotiation. To determine whether or not you can use the <code>ENFORCED</code> value, you need to test your clients.</p> </note> </li> </ul>",
        }),
      ]),
    ),
    SetStatOption: Type.Optional(
      Type.Intersect([
        SetStatOptionSchema,
        Type.Any({
          description:
            '<p>Use the <code>SetStatOption</code> to ignore the error that is generated when the client attempts to use <code>SETSTAT</code> on a file you are uploading to an S3 bucket.</p> <p>Some SFTP file transfer clients can attempt to change the attributes of remote files, including timestamp and permissions, using commands, such as <code>SETSTAT</code> when uploading the file. However, these commands are not compatible with object storage systems, such as Amazon S3. Due to this incompatibility, file uploads from these clients can result in errors even when the file is otherwise successfully uploaded.</p> <p>Set the value to <code>ENABLE_NO_OP</code> to have the Transfer Family server ignore the <code>SETSTAT</code> command, and upload files without needing to make any changes to your SFTP client. While the <code>SetStatOption</code> <code>ENABLE_NO_OP</code> setting ignores the error, it does generate a log entry in Amazon CloudWatch Logs, so you can determine when the client is making a <code>SETSTAT</code> call.</p> <note> <p>If you want to preserve the original timestamp for your file, and modify other file attributes using <code>SETSTAT</code>, you can use Amazon EFS as backend storage with Transfer Family.</p> </note>',
        }),
      ]),
    ),
    As2Transports: Type.Optional(
      Type.Intersect([
        As2TransportsSchema,
        Type.Any({
          description:
            'Indicates the transport method for the AS2 messages. Currently, only HTTP is supported.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProtocolDetails',
    description: ' The protocol settings that are configured for your server. ',
  },
)

export type ProtocolDetails = Static<typeof ProtocolDetailsSchema>

export const SecurityPolicyNameSchema = Type.String({
  ref: 'SecurityPolicyName',
  pattern: 'TransferSecurityPolicy-.+',
  maxLength: 100,
})

export type SecurityPolicyName = Static<typeof SecurityPolicyNameSchema>

export const WorkflowIdSchema = Type.String({
  ref: 'WorkflowId',
  pattern: '^w-([a-z0-9]{17})$',
  minLength: 19,
  maxLength: 19,
})

export type WorkflowId = Static<typeof WorkflowIdSchema>

export const WorkflowDetailSchema = Type.Object(
  {
    WorkflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'A unique identifier for the workflow.' }),
    ]),
    ExecutionRole: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'Includes the necessary permissions for S3, EFS, and Lambda operations that Transfer can assume, so that all workflow steps can operate on the required resources',
      }),
    ]),
  },
  {
    ref: 'WorkflowDetail',
    description:
      "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
  },
)

export type WorkflowDetail = Static<typeof WorkflowDetailSchema>

export const OnUploadWorkflowDetailsSchema = Type.Array(WorkflowDetailSchema, {
  ref: 'OnUploadWorkflowDetails',
  maxItems: 1,
})

export type OnUploadWorkflowDetails = Static<typeof OnUploadWorkflowDetailsSchema>

export const OnPartialUploadWorkflowDetailsSchema = Type.Array(WorkflowDetailSchema, {
  ref: 'OnPartialUploadWorkflowDetails',
  maxItems: 1,
})

export type OnPartialUploadWorkflowDetails = Static<typeof OnPartialUploadWorkflowDetailsSchema>

export const WorkflowDetailsSchema = Type.Object(
  {
    OnUpload: Type.Optional(
      Type.Intersect([
        OnUploadWorkflowDetailsSchema,
        Type.Any({
          description:
            '<p>A trigger that starts a workflow: the workflow begins to execute after a file is uploaded.</p> <p>To remove an associated workflow from a server, you can provide an empty <code>OnUpload</code> object, as in the following example.</p> <p> <code>aws transfer update-server --server-id s-01234567890abcdef --workflow-details \'{"OnUpload":[]}\'</code> </p>',
        }),
      ]),
    ),
    OnPartialUpload: Type.Optional(
      Type.Intersect([
        OnPartialUploadWorkflowDetailsSchema,
        Type.Any({
          description:
            '<p>A trigger that starts a workflow if a file is only partially uploaded. You can attach a workflow to a server that executes whenever there is a partial upload.</p> <p>A <i>partial upload</i> occurs when a file is open when the session disconnects.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'WorkflowDetails',
    description:
      'Container for the <code>WorkflowDetail</code> data type. It is used by actions that trigger a workflow to begin execution.',
  },
)

export type WorkflowDetails = Static<typeof WorkflowDetailsSchema>

export const CreateServerRequestSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Certificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.</p> <p>To request a new public certificate, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate</a> in the <i>Certificate Manager User Guide</i>.</p> <p>To import an existing certificate into ACM, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates into ACM</a> in the <i>Certificate Manager User Guide</i>.</p> <p>To request a private certificate to use FTPS through private IP addresses, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-private.html">Request a private certificate</a> in the <i>Certificate Manager User Guide</i>.</p> <p>Certificates with the following cryptographic algorithms and key sizes are supported:</p> <ul> <li> <p>2048-bit RSA (RSA_2048)</p> </li> <li> <p>4096-bit RSA (RSA_4096)</p> </li> <li> <p>Elliptic Prime Curve 256 bit (EC_prime256v1)</p> </li> <li> <p>Elliptic Prime Curve 384 bit (EC_secp384r1)</p> </li> <li> <p>Elliptic Prime Curve 521 bit (EC_secp521r1)</p> </li> </ul> <note> <p>The certificate must be a valid SSL/TLS X.509 version 3 certificate with FQDN or IP address specified and information about the issuer.</p> </note>',
        }),
      ]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            '<p>The domain of the storage system that is used for file transfers. There are two domains available: Amazon Simple Storage Service (Amazon S3) and Amazon Elastic File System (Amazon EFS). The default value is S3.</p> <note> <p>After the server is created, the domain cannot be changed.</p> </note>',
        }),
      ]),
    ),
    EndpointDetails: Type.Optional(
      Type.Intersect([
        EndpointDetailsSchema,
        Type.Any({
          description:
            "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        EndpointTypeSchema,
        Type.Any({
          description:
            "<p>The type of endpoint that you want your server to use. You can choose to make your server's endpoint publicly accessible (PUBLIC) or host it inside your VPC. With an endpoint that is hosted in a VPC, you can restrict access to your server and resources only within your VPC or choose to make it internet facing by attaching Elastic IP addresses directly to it.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Services account if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Services account on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> <p>It is recommended that you use <code>VPC</code> as the <code>EndpointType</code>. With this endpoint type, you have the option to directly associate up to three Elastic IPv4 addresses (BYO IP included) with your server's endpoint and use VPC security groups to restrict traffic by the client's public IP address. This is not possible with <code>EndpointType</code> set to <code>VPC_ENDPOINT</code>.</p> </note>",
        }),
      ]),
    ),
    HostKey: Type.Optional(
      Type.Intersect([
        HostKeySchema,
        Type.Any({
          description:
            '<p>The RSA, ECDSA, or ED25519 private key to use for your SFTP-enabled server. You can add multiple host keys, in case you want to rotate keys, or have a set of active keys that use different algorithms.</p> <p>Use the following command to generate an RSA 2048 bit key with no passphrase:</p> <p> <code>ssh-keygen -t rsa -b 2048 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Use a minimum value of 2048 for the <code>-b</code> option. You can create a stronger key by using 3072 or 4096.</p> <p>Use the following command to generate an ECDSA 256 bit key with no passphrase:</p> <p> <code>ssh-keygen -t ecdsa -b 256 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Valid values for the <code>-b</code> option for ECDSA are 256, 384, and 521.</p> <p>Use the following command to generate an ED25519 key with no passphrase:</p> <p> <code>ssh-keygen -t ed25519 -N "" -f my-new-server-key</code>.</p> <p>For all of these commands, you can replace <i>my-new-server-key</i> with a string of your choice.</p> <important> <p>If you aren\'t planning to migrate existing users from an existing SFTP-enabled server to a new server, don\'t update the host key. Accidentally changing a server\'s host key can be disruptive.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/edit-server-config.html#configuring-servers-change-host-key">Manage host keys for your SFTP-enabled server</a> in the <i>Transfer Family User Guide</i>.</p>',
        }),
      ]),
    ),
    IdentityProviderDetails: Type.Optional(
      Type.Intersect([
        IdentityProviderDetailsSchema,
        Type.Any({
          description:
            'Required when <code>IdentityProviderType</code> is set to <code>AWS_DIRECTORY_SERVICE</code> or <code>API_GATEWAY</code>. Accepts an array containing all of the information required to use a directory in <code>AWS_DIRECTORY_SERVICE</code> or invoke a customer-supplied authentication API, including the API Gateway URL. Not required when <code>IdentityProviderType</code> is set to <code>SERVICE_MANAGED</code>.',
        }),
      ]),
    ),
    IdentityProviderType: Type.Optional(
      Type.Intersect([
        IdentityProviderTypeSchema,
        Type.Any({
          description:
            '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
        }),
      ]),
    ),
    LoggingRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
        }),
      ]),
    ),
    PostAuthenticationLoginBanner: Type.Optional(
      Type.Intersect([
        PostAuthenticationLoginBannerSchema,
        Type.Any({
          description:
            '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
        }),
      ]),
    ),
    PreAuthenticationLoginBanner: Type.Optional(
      Type.Intersect([
        PreAuthenticationLoginBannerSchema,
        Type.Any({
          description:
            '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
        }),
      ]),
    ),
    Protocols: Type.Optional(
      Type.Intersect([
        ProtocolsSchema,
        Type.Any({
          description:
            "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    ProtocolDetails: Type.Optional(
      Type.Intersect([
        ProtocolDetailsSchema,
        Type.Any({
          description:
            '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
        }),
      ]),
    ),
    SecurityPolicyName: Type.Optional(
      Type.Intersect([
        SecurityPolicyNameSchema,
        Type.Any({
          description: 'Specifies the name of the security policy that is attached to the server.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Key-value pairs that can be used to group and search for servers.',
        }),
      ]),
    ),
    WorkflowDetails: Type.Optional(
      Type.Intersect([
        WorkflowDetailsSchema,
        Type.Any({
          description:
            "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CreateServerRequest' },
)

export type CreateServerRequest = Static<typeof CreateServerRequestSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const UserNameSchema = Type.String({
  ref: 'UserName',
  pattern: '^[\\w][\\w@.-]{2,99}$',
  minLength: 3,
  maxLength: 100,
})

export type UserName = Static<typeof UserNameSchema>

export const CreateUserResponseSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({ description: 'The identifier of the server that the user is attached to.' }),
    ]),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description: 'A unique string that identifies a user account associated with a server.',
      }),
    ]),
  },
  { ref: 'CreateUserResponse' },
)

export type CreateUserResponse = Static<typeof CreateUserResponseSchema>

export const SshPublicKeyBodySchema = Type.String({ ref: 'SshPublicKeyBody', maxLength: 2048 })

export type SshPublicKeyBody = Static<typeof SshPublicKeyBodySchema>

export const CreateUserRequestSchema = Type.Object(
  {
    HomeDirectory: Type.Optional(
      Type.Intersect([
        HomeDirectorySchema,
        Type.Any({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
      ]),
    ),
    HomeDirectoryType: Type.Optional(
      Type.Intersect([
        HomeDirectoryTypeSchema,
        Type.Any({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
      ]),
    ),
    HomeDirectoryMappings: Type.Optional(
      Type.Intersect([
        HomeDirectoryMappingsSchema,
        Type.Any({
          description:
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock your user down to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the HomeDirectory parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web Services Security Token Service API Reference</i>.</p> </note>',
        }),
      ]),
    ),
    PosixProfile: Type.Optional(
      Type.Intersect([
        PosixProfileSchema,
        Type.Any({
          description:
            "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon EFS file systems. The POSIX permissions that are set on files and directories in Amazon EFS determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
        }),
      ]),
    ),
    Role: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
      }),
    ]),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
      }),
    ]),
    SshPublicKeyBody: Type.Optional(
      Type.Intersect([
        SshPublicKeyBodySchema,
        Type.Any({
          description:
            '<p>The public portion of the Secure Shell (SSH) key used to authenticate the user to the server.</p> <p>The three standard SSH public key format elements are <code>&lt;key type&gt;</code>, <code>&lt;body base64&gt;</code>, and an optional <code>&lt;comment&gt;</code>, with spaces between each element.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p> <ul> <li> <p>For RSA keys, the key type is <code>ssh-rsa</code>.</p> </li> <li> <p>For ED25519 keys, the key type is <code>ssh-ed25519</code>.</p> </li> <li> <p>For ECDSA keys, the key type is either <code>ecdsa-sha2-nistp256</code>, <code>ecdsa-sha2-nistp384</code>, or <code>ecdsa-sha2-nistp521</code>, depending on the size of the key you generated.</p> </li> </ul>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Key-value pairs that can be used to group and search for users. Tags are metadata attached to users for any purpose.',
        }),
      ]),
    ),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description:
          "A unique string that identifies a user and is associated with a <code>ServerId</code>. This user name must be a minimum of 3 and a maximum of 100 characters long. The following are valid characters: a-z, A-Z, 0-9, underscore '_', hyphen '-', period '.', and at sign '@'. The user name can't start with a hyphen, period, or at sign.",
      }),
    ]),
  },
  { ref: 'CreateUserRequest' },
)

export type CreateUserRequest = Static<typeof CreateUserRequestSchema>

export const CreateWorkflowResponseSchema = Type.Object(
  {
    WorkflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'A unique identifier for the workflow.' }),
    ]),
  },
  { ref: 'CreateWorkflowResponse' },
)

export type CreateWorkflowResponse = Static<typeof CreateWorkflowResponseSchema>

export const WorkflowDescriptionSchema = Type.String({
  ref: 'WorkflowDescription',
  pattern: '^[\\w- ]*$',
  maxLength: 256,
})

export type WorkflowDescription = Static<typeof WorkflowDescriptionSchema>

export const WorkflowStepTypeSchema = Type.Union(
  [
    Type.Literal('COPY'),
    Type.Literal('CUSTOM'),
    Type.Literal('TAG'),
    Type.Literal('DELETE'),
    Type.Literal('DECRYPT'),
  ],
  { ref: 'WorkflowStepType' },
)

export type WorkflowStepType = Static<typeof WorkflowStepTypeSchema>

export const WorkflowStepNameSchema = Type.String({
  ref: 'WorkflowStepName',
  pattern: '^[\\w-]*$',
  maxLength: 30,
})

export type WorkflowStepName = Static<typeof WorkflowStepNameSchema>

export const S3BucketSchema = Type.String({
  ref: 'S3Bucket',
  pattern: '^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$',
  minLength: 3,
  maxLength: 63,
})

export type S3Bucket = Static<typeof S3BucketSchema>

export const S3KeySchema = Type.String({
  ref: 'S3Key',
  pattern: '[\\P{M}\\p{M}]*',
  maxLength: 1024,
})

export type S3Key = Static<typeof S3KeySchema>

export const S3InputFileLocationSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({ description: 'Specifies the S3 bucket for the customer input file.' }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({
          description:
            'The name assigned to the file when it was created in Amazon S3. You use the object key to retrieve the object.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3InputFileLocation',
    description:
      '<p>Specifies the customer input Amazon S3 file location. If it is used inside <code>copyStepDetails.DestinationFileLocation</code>, it should be the S3 copy destination.</p> <p> You need to provide the bucket and key. The key can represent either a path or a file. This is determined by whether or not you end the key value with the forward slash (/) character. If the final character is "/", then your file is copied to the folder, and its name does not change. If, rather, the final character is alphanumeric, your uploaded file is renamed to the path value. In this case, if a file with that name already exists, it is overwritten. </p> <p>For example, if your path is <code>shared-files/bob/</code>, your uploaded files are copied to the <code>shared-files/bob/</code>, folder. If your path is <code>shared-files/today</code>, each uploaded file is copied to the <code>shared-files</code> folder and named <code>today</code>: each upload overwrites the previous version of the <i>bob</i> file.</p>',
  },
)

export type S3InputFileLocation = Static<typeof S3InputFileLocationSchema>

export const EfsFileSystemIdSchema = Type.String({
  ref: 'EfsFileSystemId',
  pattern:
    '^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point/fsap|file-system/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$',
  maxLength: 128,
})

export type EfsFileSystemId = Static<typeof EfsFileSystemIdSchema>

export const EfsPathSchema = Type.String({
  ref: 'EfsPath',
  pattern: '^[^\\x00]+$',
  minLength: 1,
  maxLength: 65536,
})

export type EfsPath = Static<typeof EfsPathSchema>

export const EfsFileLocationSchema = Type.Object(
  {
    FileSystemId: Type.Optional(
      Type.Intersect([
        EfsFileSystemIdSchema,
        Type.Any({ description: 'The identifier of the file system, assigned by Amazon EFS.' }),
      ]),
    ),
    Path: Type.Optional(
      Type.Intersect([
        EfsPathSchema,
        Type.Any({ description: 'The pathname for the folder being used by a workflow.' }),
      ]),
    ),
  },
  {
    ref: 'EfsFileLocation',
    description:
      "<p>Specifies the details for the file location for the file that's being used in the workflow. Only applicable if you are using Amazon Elastic File Systems (Amazon EFS) for storage.</p> <p> </p>",
  },
)

export type EfsFileLocation = Static<typeof EfsFileLocationSchema>

export const InputFileLocationSchema = Type.Object(
  {
    S3FileLocation: Type.Optional(
      Type.Intersect([
        S3InputFileLocationSchema,
        Type.Any({
          description:
            "Specifies the details for the Amazon S3 file that's being copied or decrypted.",
        }),
      ]),
    ),
    EfsFileLocation: Type.Optional(
      Type.Intersect([
        EfsFileLocationSchema,
        Type.Any({
          description:
            "Specifies the details for the Amazon Elastic File System (Amazon EFS) file that's being decrypted.",
        }),
      ]),
    ),
  },
  {
    ref: 'InputFileLocation',
    description: "Specifies the location for the file that's being processed.",
  },
)

export type InputFileLocation = Static<typeof InputFileLocationSchema>

export const OverwriteExistingSchema = Type.Union([Type.Literal('TRUE'), Type.Literal('FALSE')], {
  ref: 'OverwriteExisting',
})

export type OverwriteExisting = Static<typeof OverwriteExistingSchema>

export const SourceFileLocationSchema = Type.String({
  ref: 'SourceFileLocation',
  pattern: '^\\$\\{(\\w+.)+\\w+\\}$',
  maxLength: 256,
})

export type SourceFileLocation = Static<typeof SourceFileLocationSchema>

export const CopyStepDetailsSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        WorkflowStepNameSchema,
        Type.Any({ description: 'The name of the step, used as an identifier.' }),
      ]),
    ),
    DestinationFileLocation: Type.Optional(
      Type.Intersect([
        InputFileLocationSchema,
        Type.Any({
          description:
            '<p>Specifies the location for the file being copied. Use <code>${Transfer:username}</code> or <code>${Transfer:UploadDate}</code> in this field to parametrize the destination prefix by username or uploaded date.</p> <ul> <li> <p>Set the value of <code>DestinationFileLocation</code> to <code>${Transfer:username}</code> to copy uploaded files to an Amazon S3 bucket that is prefixed with the name of the Transfer Family user that uploaded the file.</p> </li> <li> <p>Set the value of <code>DestinationFileLocation</code> to <code>${Transfer:UploadDate}</code> to copy uploaded files to an Amazon S3 bucket that is prefixed with the date of the upload.</p> <note> <p>The system resolves <code>UploadDate</code> to a date format of <i>YYYY-MM-DD</i>, based on the date the file is uploaded.</p> </note> </li> </ul>',
        }),
      ]),
    ),
    OverwriteExisting: Type.Optional(
      Type.Intersect([
        OverwriteExistingSchema,
        Type.Any({
          description:
            'A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.',
        }),
      ]),
    ),
    SourceFileLocation: Type.Optional(
      Type.Intersect([
        SourceFileLocationSchema,
        Type.Any({
          description:
            '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'CopyStepDetails',
    description: 'Each step type has its own <code>StepDetails</code> structure.',
  },
)

export type CopyStepDetails = Static<typeof CopyStepDetailsSchema>

export const CustomStepTargetSchema = Type.String({
  ref: 'CustomStepTarget',
  pattern: 'arn:[a-z-]+:lambda:.*$',
  maxLength: 170,
})

export type CustomStepTarget = Static<typeof CustomStepTargetSchema>

export const CustomStepTimeoutSecondsSchema = Type.Integer({
  ref: 'CustomStepTimeoutSeconds',
  minimum: 1,
  maximum: 1800,
})

export type CustomStepTimeoutSeconds = Static<typeof CustomStepTimeoutSecondsSchema>

export const CustomStepDetailsSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        WorkflowStepNameSchema,
        Type.Any({ description: 'The name of the step, used as an identifier.' }),
      ]),
    ),
    Target: Type.Optional(
      Type.Intersect([
        CustomStepTargetSchema,
        Type.Any({ description: 'The ARN for the lambda function that is being called.' }),
      ]),
    ),
    TimeoutSeconds: Type.Optional(
      Type.Intersect([
        CustomStepTimeoutSecondsSchema,
        Type.Any({ description: 'Timeout, in seconds, for the step.' }),
      ]),
    ),
    SourceFileLocation: Type.Optional(
      Type.Intersect([
        SourceFileLocationSchema,
        Type.Any({
          description:
            '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomStepDetails',
    description: 'Each step type has its own <code>StepDetails</code> structure.',
  },
)

export type CustomStepDetails = Static<typeof CustomStepDetailsSchema>

export const DeleteStepDetailsSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        WorkflowStepNameSchema,
        Type.Any({ description: 'The name of the step, used as an identifier.' }),
      ]),
    ),
    SourceFileLocation: Type.Optional(
      Type.Intersect([
        SourceFileLocationSchema,
        Type.Any({
          description:
            '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteStepDetails',
    description: 'The name of the step, used to identify the delete step.',
  },
)

export type DeleteStepDetails = Static<typeof DeleteStepDetailsSchema>

export const S3TagKeySchema = Type.String({
  ref: 'S3TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type S3TagKey = Static<typeof S3TagKeySchema>

export const S3TagValueSchema = Type.String({
  ref: 'S3TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  maxLength: 256,
})

export type S3TagValue = Static<typeof S3TagValueSchema>

export const S3TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      S3TagKeySchema,
      Type.Any({ description: 'The name assigned to the tag that you create.' }),
    ]),
    Value: Type.Intersect([
      S3TagValueSchema,
      Type.Any({ description: 'The value that corresponds to the key.' }),
    ]),
  },
  {
    ref: 'S3Tag',
    description:
      'Specifies the key-value pair that are assigned to a file during the execution of a Tagging step.',
  },
)

export type S3Tag = Static<typeof S3TagSchema>

export const S3TagsSchema = Type.Array(S3TagSchema, { ref: 'S3Tags', minItems: 1, maxItems: 10 })

export type S3Tags = Static<typeof S3TagsSchema>

export const TagStepDetailsSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        WorkflowStepNameSchema,
        Type.Any({ description: 'The name of the step, used as an identifier.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        S3TagsSchema,
        Type.Any({ description: 'Array that contains from 1 to 10 key/value pairs.' }),
      ]),
    ),
    SourceFileLocation: Type.Optional(
      Type.Intersect([
        SourceFileLocationSchema,
        Type.Any({
          description:
            '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'TagStepDetails',
    description:
      '<p>Each step type has its own <code>StepDetails</code> structure.</p> <p>The key/value pairs used to tag a file during the execution of a workflow step.</p>',
  },
)

export type TagStepDetails = Static<typeof TagStepDetailsSchema>

export const EncryptionTypeSchema = Type.Literal('PGP', { ref: 'EncryptionType' })

export type EncryptionType = Static<typeof EncryptionTypeSchema>

export const DecryptStepDetailsSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        WorkflowStepNameSchema,
        Type.Any({ description: 'The name of the step, used as an identifier.' }),
      ]),
    ),
    Type: Type.Intersect([
      EncryptionTypeSchema,
      Type.Any({
        description: 'The type of encryption used. Currently, this value must be <code>PGP</code>.',
      }),
    ]),
    SourceFileLocation: Type.Optional(
      Type.Intersect([
        SourceFileLocationSchema,
        Type.Any({
          description:
            '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    OverwriteExisting: Type.Optional(
      Type.Intersect([
        OverwriteExistingSchema,
        Type.Any({
          description:
            'A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.',
        }),
      ]),
    ),
    DestinationFileLocation: InputFileLocationSchema,
  },
  {
    ref: 'DecryptStepDetails',
    description: 'Each step type has its own <code>StepDetails</code> structure.',
  },
)

export type DecryptStepDetails = Static<typeof DecryptStepDetailsSchema>

export const WorkflowStepSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        WorkflowStepTypeSchema,
        Type.Any({
          description:
            '<p> Currently, the following step types are supported. </p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul>',
        }),
      ]),
    ),
    CopyStepDetails: Type.Optional(
      Type.Intersect([
        CopyStepDetailsSchema,
        Type.Any({
          description:
            '<p>Details for a step that performs a file copy.</p> <p> Consists of the following values: </p> <ul> <li> <p>A description</p> </li> <li> <p>An Amazon S3 location for the destination of the file copy.</p> </li> <li> <p>A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    CustomStepDetails: Type.Optional(
      Type.Intersect([
        CustomStepDetailsSchema,
        Type.Any({
          description:
            "<p>Details for a step that invokes an Lambda function.</p> <p>Consists of the Lambda function's name, target, and timeout (in seconds). </p>",
        }),
      ]),
    ),
    DeleteStepDetails: Type.Optional(
      Type.Intersect([
        DeleteStepDetailsSchema,
        Type.Any({ description: 'Details for a step that deletes the file.' }),
      ]),
    ),
    TagStepDetails: Type.Optional(
      Type.Intersect([
        TagStepDetailsSchema,
        Type.Any({
          description:
            '<p>Details for a step that creates one or more tags.</p> <p>You specify one or more tags. Each tag contains a key-value pair.</p>',
        }),
      ]),
    ),
    DecryptStepDetails: Type.Optional(
      Type.Intersect([
        DecryptStepDetailsSchema,
        Type.Any({
          description:
            "<p>Details for a step that decrypts an encrypted file.</p> <p>Consists of the following values:</p> <ul> <li> <p>A descriptive name</p> </li> <li> <p>An Amazon S3 or Amazon Elastic File System (Amazon EFS) location for the source file to decrypt.</p> </li> <li> <p>An S3 or Amazon EFS location for the destination of the file decryption.</p> </li> <li> <p>A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.</p> </li> <li> <p>The type of encryption that's used. Currently, only PGP encryption is supported.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'WorkflowStep', description: 'The basic building block of a workflow.' },
)

export type WorkflowStep = Static<typeof WorkflowStepSchema>

export const WorkflowStepsSchema = Type.Array(WorkflowStepSchema, {
  ref: 'WorkflowSteps',
  maxItems: 8,
})

export type WorkflowSteps = Static<typeof WorkflowStepsSchema>

export const CreateWorkflowRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        WorkflowDescriptionSchema,
        Type.Any({ description: 'A textual description for the workflow.' }),
      ]),
    ),
    Steps: Type.Intersect([
      WorkflowStepsSchema,
      Type.Any({
        description:
          '<p>Specifies the details for the steps that are in the specified workflow.</p> <p> The <code>TYPE</code> specifies which of the following actions is being taken for this step. </p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul> <note> <p> Currently, copying and tagging are supported only on S3. </p> </note> <p> For file location, you specify either the Amazon S3 bucket and key, or the Amazon EFS file system ID and path. </p>',
      }),
    ]),
    OnExceptionSteps: Type.Optional(
      Type.Intersect([
        WorkflowStepsSchema,
        Type.Any({
          description:
            '<p>Specifies the steps (actions) to take if errors are encountered during execution of the workflow.</p> <note> <p>For custom steps, the lambda function needs to send <code>FAILURE</code> to the call back API to kick off the exception steps. Additionally, if the lambda does not send <code>SUCCESS</code> before it times out, the exception steps are executed.</p> </note>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Key-value pairs that can be used to group and search for workflows. Tags are metadata attached to workflows for any purpose.',
        }),
      ]),
    ),
  },
  { ref: 'CreateWorkflowRequest' },
)

export type CreateWorkflowRequest = Static<typeof CreateWorkflowRequestSchema>

export const DeleteAccessRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server that has this user assigned.',
      }),
    ]),
    ExternalId: Type.Intersect([
      ExternalIdSchema,
      Type.Any({
        description:
          '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      }),
    ]),
  },
  { ref: 'DeleteAccessRequest' },
)

export type DeleteAccessRequest = Static<typeof DeleteAccessRequestSchema>

export const DeleteAgreementRequestSchema = Type.Object(
  {
    AgreementId: Type.Intersect([
      AgreementIdSchema,
      Type.Any({
        description:
          'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      }),
    ]),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description: 'The server identifier associated with the agreement that you are deleting.',
      }),
    ]),
  },
  { ref: 'DeleteAgreementRequest' },
)

export type DeleteAgreementRequest = Static<typeof DeleteAgreementRequestSchema>

export const DeleteCertificateRequestSchema = Type.Object(
  {
    CertificateId: Type.Intersect([
      CertificateIdSchema,
      Type.Any({ description: 'The identifier of the certificate object that you are deleting.' }),
    ]),
  },
  { ref: 'DeleteCertificateRequest' },
)

export type DeleteCertificateRequest = Static<typeof DeleteCertificateRequestSchema>

export const DeleteConnectorRequestSchema = Type.Object(
  {
    ConnectorId: Type.Intersect([
      ConnectorIdSchema,
      Type.Any({ description: 'The unique identifier for the connector.' }),
    ]),
  },
  { ref: 'DeleteConnectorRequest' },
)

export type DeleteConnectorRequest = Static<typeof DeleteConnectorRequestSchema>

export const HostKeyIdSchema = Type.String({
  ref: 'HostKeyId',
  pattern: '^hostkey-[0-9a-f]{17}$',
  minLength: 25,
  maxLength: 25,
})

export type HostKeyId = Static<typeof HostKeyIdSchema>

export const DeleteHostKeyRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'The identifier of the server that contains the host key that you are deleting.',
      }),
    ]),
    HostKeyId: Type.Intersect([
      HostKeyIdSchema,
      Type.Any({ description: 'The identifier of the host key that you are deleting.' }),
    ]),
  },
  { ref: 'DeleteHostKeyRequest' },
)

export type DeleteHostKeyRequest = Static<typeof DeleteHostKeyRequestSchema>

export const DeleteProfileRequestSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      ProfileIdSchema,
      Type.Any({ description: 'The identifier of the profile that you are deleting.' }),
    ]),
  },
  { ref: 'DeleteProfileRequest' },
)

export type DeleteProfileRequest = Static<typeof DeleteProfileRequestSchema>

export const DeleteServerRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({ description: 'A unique system-assigned identifier for a server instance.' }),
    ]),
  },
  { ref: 'DeleteServerRequest' },
)

export type DeleteServerRequest = Static<typeof DeleteServerRequestSchema>

export const SshPublicKeyIdSchema = Type.String({
  ref: 'SshPublicKeyId',
  pattern: '^key-[0-9a-f]{17}$',
  minLength: 21,
  maxLength: 21,
})

export type SshPublicKeyId = Static<typeof SshPublicKeyIdSchema>

export const DeleteSshPublicKeyRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a file transfer protocol-enabled server instance that has the user assigned to it.',
      }),
    ]),
    SshPublicKeyId: Type.Intersect([
      SshPublicKeyIdSchema,
      Type.Any({
        description: "A unique identifier used to reference your user's specific SSH key.",
      }),
    ]),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description: 'A unique string that identifies a user whose public key is being deleted.',
      }),
    ]),
  },
  { ref: 'DeleteSshPublicKeyRequest' },
)

export type DeleteSshPublicKeyRequest = Static<typeof DeleteSshPublicKeyRequestSchema>

export const DeleteUserRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server instance that has the user assigned to it.',
      }),
    ]),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description: 'A unique string that identifies a user that is being deleted from a server.',
      }),
    ]),
  },
  { ref: 'DeleteUserRequest' },
)

export type DeleteUserRequest = Static<typeof DeleteUserRequestSchema>

export const DeleteWorkflowRequestSchema = Type.Object(
  {
    WorkflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'A unique identifier for the workflow.' }),
    ]),
  },
  { ref: 'DeleteWorkflowRequest' },
)

export type DeleteWorkflowRequest = Static<typeof DeleteWorkflowRequestSchema>

export const DescribedAccessSchema = Type.Object(
  {
    HomeDirectory: Type.Optional(
      Type.Intersect([
        HomeDirectorySchema,
        Type.Any({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
      ]),
    ),
    HomeDirectoryMappings: Type.Optional(
      Type.Intersect([
        HomeDirectoryMappingsSchema,
        Type.Any({
          description:
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>In most cases, you can use this value instead of the session policy to lock down the associated access to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p>',
        }),
      ]),
    ),
    HomeDirectoryType: Type.Optional(
      Type.Intersect([
        HomeDirectoryTypeSchema,
        Type.Any({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            "A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user's access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.",
        }),
      ]),
    ),
    PosixProfile: Type.Optional(PosixProfileSchema),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
        }),
      ]),
    ),
    ExternalId: Type.Optional(
      Type.Intersect([
        ExternalIdSchema,
        Type.Any({
          description:
            '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribedAccess',
    description: 'Describes the properties of the access that was specified.',
  },
)

export type DescribedAccess = Static<typeof DescribedAccessSchema>

export const DescribeAccessResponseSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server that has this access assigned.',
      }),
    ]),
    Access: Type.Intersect([
      DescribedAccessSchema,
      Type.Any({
        description: 'The external identifier of the server that the access is attached to.',
      }),
    ]),
  },
  { ref: 'DescribeAccessResponse' },
)

export type DescribeAccessResponse = Static<typeof DescribeAccessResponseSchema>

export const DescribeAccessRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server that has this access assigned.',
      }),
    ]),
    ExternalId: Type.Intersect([
      ExternalIdSchema,
      Type.Any({
        description:
          '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      }),
    ]),
  },
  { ref: 'DescribeAccessRequest' },
)

export type DescribeAccessRequest = Static<typeof DescribeAccessRequestSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: 'arn:.*',
  minLength: 20,
  maxLength: 1600,
})

export type Arn = Static<typeof ArnSchema>

export const DescribedAgreementSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The unique Amazon Resource Name (ARN) for the agreement.' }),
    ]),
    AgreementId: Type.Optional(
      Type.Intersect([
        AgreementIdSchema,
        Type.Any({
          description:
            'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: "The name or short description that's used to identify the agreement.",
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AgreementStatusTypeSchema,
        Type.Any({
          description:
            'The current status of the agreement, either <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
      ]),
    ),
    ServerId: Type.Optional(
      Type.Intersect([
        ServerIdSchema,
        Type.Any({
          description:
            'A system-assigned unique identifier for a server instance. This identifier indicates the specific server that the agreement uses.',
        }),
      ]),
    ),
    LocalProfileId: Type.Optional(
      Type.Intersect([
        ProfileIdSchema,
        Type.Any({ description: 'A unique identifier for the AS2 local profile.' }),
      ]),
    ),
    PartnerProfileId: Type.Optional(
      Type.Intersect([
        ProfileIdSchema,
        Type.Any({
          description: 'A unique identifier for the partner profile used in the agreement.',
        }),
      ]),
    ),
    BaseDirectory: Type.Optional(
      Type.Intersect([
        HomeDirectorySchema,
        Type.Any({
          description:
            'The landing directory (folder) for files that are transferred by using the AS2 protocol.',
        }),
      ]),
    ),
    AccessRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Key-value pairs that can be used to group and search for agreements.',
        }),
      ]),
    ),
  },
  { ref: 'DescribedAgreement', description: 'Describes the properties of an agreement.' },
)

export type DescribedAgreement = Static<typeof DescribedAgreementSchema>

export const DescribeAgreementResponseSchema = Type.Object(
  {
    Agreement: Type.Intersect([
      DescribedAgreementSchema,
      Type.Any({
        description:
          'The details for the specified agreement, returned as a <code>DescribedAgreement</code> object.',
      }),
    ]),
  },
  { ref: 'DescribeAgreementResponse' },
)

export type DescribeAgreementResponse = Static<typeof DescribeAgreementResponseSchema>

export const DescribeAgreementRequestSchema = Type.Object(
  {
    AgreementId: Type.Intersect([
      AgreementIdSchema,
      Type.Any({
        description:
          'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      }),
    ]),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({ description: "The server identifier that's associated with the agreement." }),
    ]),
  },
  { ref: 'DescribeAgreementRequest' },
)

export type DescribeAgreementRequest = Static<typeof DescribeAgreementRequestSchema>

export const CertificateUsageTypeSchema = Type.Union(
  [Type.Literal('SIGNING'), Type.Literal('ENCRYPTION')],
  { ref: 'CertificateUsageType' },
)

export type CertificateUsageType = Static<typeof CertificateUsageTypeSchema>

export const CertificateStatusTypeSchema = Type.Union(
  [Type.Literal('ACTIVE'), Type.Literal('PENDING_ROTATION'), Type.Literal('INACTIVE')],
  { ref: 'CertificateStatusType' },
)

export type CertificateStatusType = Static<typeof CertificateStatusTypeSchema>

export const CertificateBodyTypeSchema = Type.String({
  ref: 'CertificateBodyType',
  pattern: '^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*',
  minLength: 1,
  maxLength: 16384,
})

export type CertificateBodyType = Static<typeof CertificateBodyTypeSchema>

export const CertificateChainTypeSchema = Type.String({
  ref: 'CertificateChainType',
  pattern: '^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*',
  minLength: 1,
  maxLength: 2097152,
})

export type CertificateChainType = Static<typeof CertificateChainTypeSchema>

export const CertDateSchema = Type.String({ ref: 'CertDate', format: 'date-time' })

export type CertDate = Static<typeof CertDateSchema>

export const CertSerialSchema = Type.String({
  ref: 'CertSerial',
  pattern: '^[\\p{XDigit}{2}:?]*',
  minLength: 0,
  maxLength: 48,
})

export type CertSerial = Static<typeof CertSerialSchema>

export const CertificateTypeSchema = Type.Union(
  [Type.Literal('CERTIFICATE'), Type.Literal('CERTIFICATE_WITH_PRIVATE_KEY')],
  { ref: 'CertificateType' },
)

export type CertificateType = Static<typeof CertificateTypeSchema>

export const DescribedCertificateSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The unique Amazon Resource Name (ARN) for the certificate.' }),
    ]),
    CertificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({
          description:
            'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
        }),
      ]),
    ),
    Usage: Type.Optional(
      Type.Intersect([
        CertificateUsageTypeSchema,
        Type.Any({
          description: 'Specifies whether this certificate is used for signing or encryption.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CertificateStatusTypeSchema,
        Type.Any({
          description:
            'The certificate can be either <code>ACTIVE</code>, <code>PENDING_ROTATION</code>, or <code>INACTIVE</code>. <code>PENDING_ROTATION</code> means that this certificate will replace the current certificate when it expires.',
        }),
      ]),
    ),
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateBodyTypeSchema,
        Type.Any({ description: 'The file name for the certificate.' }),
      ]),
    ),
    CertificateChain: Type.Optional(
      Type.Intersect([
        CertificateChainTypeSchema,
        Type.Any({
          description: 'The list of certificates that make up the chain for the certificate.',
        }),
      ]),
    ),
    ActiveDate: Type.Optional(
      Type.Intersect([
        CertDateSchema,
        Type.Any({
          description: 'An optional date that specifies when the certificate becomes active.',
        }),
      ]),
    ),
    InactiveDate: Type.Optional(
      Type.Intersect([
        CertDateSchema,
        Type.Any({
          description: 'An optional date that specifies when the certificate becomes inactive.',
        }),
      ]),
    ),
    Serial: Type.Optional(
      Type.Intersect([
        CertSerialSchema,
        Type.Any({ description: 'The serial number for the certificate.' }),
      ]),
    ),
    NotBeforeDate: Type.Optional(
      Type.Intersect([
        CertDateSchema,
        Type.Any({ description: 'The earliest date that the certificate is valid.' }),
      ]),
    ),
    NotAfterDate: Type.Optional(
      Type.Intersect([
        CertDateSchema,
        Type.Any({ description: 'The final date that the certificate is valid.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        CertificateTypeSchema,
        Type.Any({
          description:
            'If a private key has been specified for the certificate, its type is <code>CERTIFICATE_WITH_PRIVATE_KEY</code>. If there is no private key, the type is <code>CERTIFICATE</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: "The name or description that's used to identity the certificate. ",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Key-value pairs that can be used to group and search for certificates.',
        }),
      ]),
    ),
  },
  { ref: 'DescribedCertificate', description: 'Describes the properties of a certificate.' },
)

export type DescribedCertificate = Static<typeof DescribedCertificateSchema>

export const DescribeCertificateResponseSchema = Type.Object(
  {
    Certificate: Type.Intersect([
      DescribedCertificateSchema,
      Type.Any({
        description: 'The details for the specified certificate, returned as an object.',
      }),
    ]),
  },
  { ref: 'DescribeCertificateResponse' },
)

export type DescribeCertificateResponse = Static<typeof DescribeCertificateResponseSchema>

export const DescribeCertificateRequestSchema = Type.Object(
  {
    CertificateId: Type.Intersect([
      CertificateIdSchema,
      Type.Any({
        description:
          'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
      }),
    ]),
  },
  { ref: 'DescribeCertificateRequest' },
)

export type DescribeCertificateRequest = Static<typeof DescribeCertificateRequestSchema>

export const DescribedConnectorSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The unique Amazon Resource Name (ARN) for the connector.' }),
    ]),
    ConnectorId: Type.Optional(
      Type.Intersect([
        ConnectorIdSchema,
        Type.Any({ description: 'The unique identifier for the connector.' }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: "The URL of the partner's AS2 endpoint." }),
      ]),
    ),
    As2Config: Type.Optional(
      Type.Intersect([
        As2ConnectorConfigSchema,
        Type.Any({
          description: 'A structure that contains the parameters for a connector object.',
        }),
      ]),
    ),
    AccessRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
        }),
      ]),
    ),
    LoggingRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Key-value pairs that can be used to group and search for connectors.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribedConnector',
    description:
      'Describes the parameters for the connector, as identified by the <code>ConnectorId</code>.',
  },
)

export type DescribedConnector = Static<typeof DescribedConnectorSchema>

export const DescribeConnectorResponseSchema = Type.Object(
  {
    Connector: Type.Intersect([
      DescribedConnectorSchema,
      Type.Any({ description: 'The structure that contains the details of the connector.' }),
    ]),
  },
  { ref: 'DescribeConnectorResponse' },
)

export type DescribeConnectorResponse = Static<typeof DescribeConnectorResponseSchema>

export const DescribeConnectorRequestSchema = Type.Object(
  {
    ConnectorId: Type.Intersect([
      ConnectorIdSchema,
      Type.Any({ description: 'The unique identifier for the connector.' }),
    ]),
  },
  { ref: 'DescribeConnectorRequest' },
)

export type DescribeConnectorRequest = Static<typeof DescribeConnectorRequestSchema>

export const ExecutionIdSchema = Type.String({
  ref: 'ExecutionId',
  pattern: '^[0-9a-fA-F]{8}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{4}\\-[0-9a-fA-F]{12}$',
  minLength: 36,
  maxLength: 36,
})

export type ExecutionId = Static<typeof ExecutionIdSchema>

export const S3VersionIdSchema = Type.String({
  ref: 'S3VersionId',
  pattern: '^.+$',
  minLength: 1,
  maxLength: 1024,
})

export type S3VersionId = Static<typeof S3VersionIdSchema>

export const S3EtagSchema = Type.String({
  ref: 'S3Etag',
  pattern: '^.+$',
  minLength: 1,
  maxLength: 65536,
})

export type S3Etag = Static<typeof S3EtagSchema>

export const S3FileLocationSchema = Type.Object(
  {
    Bucket: Type.Optional(
      Type.Intersect([
        S3BucketSchema,
        Type.Any({ description: 'Specifies the S3 bucket that contains the file being used.' }),
      ]),
    ),
    Key: Type.Optional(
      Type.Intersect([
        S3KeySchema,
        Type.Any({
          description:
            'The name assigned to the file when it was created in Amazon S3. You use the object key to retrieve the object.',
        }),
      ]),
    ),
    VersionId: Type.Optional(
      Type.Intersect([S3VersionIdSchema, Type.Any({ description: 'Specifies the file version.' })]),
    ),
    Etag: Type.Optional(
      Type.Intersect([
        S3EtagSchema,
        Type.Any({
          description:
            'The entity tag is a hash of the object. The ETag reflects changes only to the contents of an object, not its metadata.',
        }),
      ]),
    ),
  },
  {
    ref: 'S3FileLocation',
    description:
      "Specifies the details for the file location for the file that's being used in the workflow. Only applicable if you are using S3 storage.",
  },
)

export type S3FileLocation = Static<typeof S3FileLocationSchema>

export const FileLocationSchema = Type.Object(
  {
    S3FileLocation: Type.Optional(
      Type.Intersect([
        S3FileLocationSchema,
        Type.Any({
          description:
            'Specifies the S3 details for the file being used, such as bucket, ETag, and so forth.',
        }),
      ]),
    ),
    EfsFileLocation: Type.Optional(
      Type.Intersect([
        EfsFileLocationSchema,
        Type.Any({
          description: 'Specifies the Amazon EFS identifier and the path for the file being used.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileLocation',
    description: 'Specifies the Amazon S3 or EFS file details to be used in the step.',
  },
)

export type FileLocation = Static<typeof FileLocationSchema>

export const SessionIdSchema = Type.String({
  ref: 'SessionId',
  pattern: '^[\\w-]*$',
  minLength: 3,
  maxLength: 32,
})

export type SessionId = Static<typeof SessionIdSchema>

export const UserDetailsSchema = Type.Object(
  {
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description: 'A unique string that identifies a user account associated with a server.',
      }),
    ]),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description: 'The system-assigned unique identifier for a Transfer server instance. ',
      }),
    ]),
    SessionId: Type.Optional(
      Type.Intersect([
        SessionIdSchema,
        Type.Any({
          description:
            'The system-assigned unique identifier for a session that corresponds to the workflow.',
        }),
      ]),
    ),
  },
  {
    ref: 'UserDetails',
    description: 'Specifies the user name, server ID, and session ID for a workflow.',
  },
)

export type UserDetails = Static<typeof UserDetailsSchema>

export const ServiceMetadataSchema = Type.Object(
  {
    UserDetails: Type.Intersect([
      UserDetailsSchema,
      Type.Any({
        description:
          'The Server ID (<code>ServerId</code>), Session ID (<code>SessionId</code>) and user (<code>UserName</code>) make up the <code>UserDetails</code>.',
      }),
    ]),
  },
  {
    ref: 'ServiceMetadata',
    description: 'A container object for the session details that are associated with a workflow.',
  },
)

export type ServiceMetadata = Static<typeof ServiceMetadataSchema>

export const LogGroupNameSchema = Type.String({
  ref: 'LogGroupName',
  pattern: '[\\.\\-_/#A-Za-z0-9]*',
  minLength: 1,
  maxLength: 512,
})

export type LogGroupName = Static<typeof LogGroupNameSchema>

export const LoggingConfigurationSchema = Type.Object(
  {
    LoggingRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
        }),
      ]),
    ),
    LogGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            'The name of the CloudWatch logging group for the Transfer Family server to which this workflow belongs.',
        }),
      ]),
    ),
  },
  {
    ref: 'LoggingConfiguration',
    description: 'Consists of the logging role and the log group name.',
  },
)

export type LoggingConfiguration = Static<typeof LoggingConfigurationSchema>

export const ExecutionStatusSchema = Type.Union(
  [
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('EXCEPTION'),
    Type.Literal('HANDLING_EXCEPTION'),
  ],
  { ref: 'ExecutionStatus' },
)

export type ExecutionStatus = Static<typeof ExecutionStatusSchema>

export const StepResultOutputsJsonSchema = Type.String({
  ref: 'StepResultOutputsJson',
  maxLength: 65536,
})

export type StepResultOutputsJson = Static<typeof StepResultOutputsJsonSchema>

export const ExecutionErrorTypeSchema = Type.Union(
  [
    Type.Literal('PERMISSION_DENIED'),
    Type.Literal('CUSTOM_STEP_FAILED'),
    Type.Literal('THROTTLED'),
    Type.Literal('ALREADY_EXISTS'),
    Type.Literal('NOT_FOUND'),
    Type.Literal('BAD_REQUEST'),
    Type.Literal('TIMEOUT'),
    Type.Literal('INTERNAL_SERVER_ERROR'),
  ],
  { ref: 'ExecutionErrorType' },
)

export type ExecutionErrorType = Static<typeof ExecutionErrorTypeSchema>

export const ExecutionErrorMessageSchema = Type.String({ ref: 'ExecutionErrorMessage' })

export type ExecutionErrorMessage = Static<typeof ExecutionErrorMessageSchema>

export const ExecutionErrorSchema = Type.Object(
  {
    Type: Type.Intersect([
      ExecutionErrorTypeSchema,
      Type.Any({
        description:
          '<p>Specifies the error type.</p> <ul> <li> <p> <code>ALREADY_EXISTS</code>: occurs for a copy step, if the overwrite option is not selected and a file with the same name already exists in the target location.</p> </li> <li> <p> <code>BAD_REQUEST</code>: a general bad request: for example, a step that attempts to tag an EFS file returns <code>BAD_REQUEST</code>, as only S3 files can be tagged.</p> </li> <li> <p> <code>CUSTOM_STEP_FAILED</code>: occurs when the custom step provided a callback that indicates failure.</p> </li> <li> <p> <code>INTERNAL_SERVER_ERROR</code>: a catch-all error that can occur for a variety of reasons.</p> </li> <li> <p> <code>NOT_FOUND</code>: occurs when a requested entity, for example a source file for a copy step, does not exist.</p> </li> <li> <p> <code>PERMISSION_DENIED</code>: occurs if your policy does not contain the correct permissions to complete one or more of the steps in the workflow.</p> </li> <li> <p> <code>TIMEOUT</code>: occurs when the execution times out.</p> <note> <p> You can set the <code>TimeoutSeconds</code> for a custom step, anywhere from 1 second to 1800 seconds (30 minutes). </p> </note> </li> <li> <p> <code>THROTTLED</code>: occurs if you exceed the new execution refill rate of one workflow per second.</p> </li> </ul>',
      }),
    ]),
    Message: Type.Intersect([
      ExecutionErrorMessageSchema,
      Type.Any({
        description:
          'Specifies the descriptive message that corresponds to the <code>ErrorType</code>.',
      }),
    ]),
  },
  {
    ref: 'ExecutionError',
    description:
      'Specifies the error message and type, for an error that occurs during the execution of the workflow.',
  },
)

export type ExecutionError = Static<typeof ExecutionErrorSchema>

export const ExecutionStepResultSchema = Type.Object(
  {
    StepType: Type.Optional(
      Type.Intersect([
        WorkflowStepTypeSchema,
        Type.Any({
          description:
            '<p>One of the available step types.</p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul>',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        StepResultOutputsJsonSchema,
        Type.Any({
          description:
            'The values for the key/value pair applied as a tag to the file. Only applicable if the step type is <code>TAG</code>.',
        }),
      ]),
    ),
    Error: Type.Optional(
      Type.Intersect([
        ExecutionErrorSchema,
        Type.Any({
          description:
            'Specifies the details for an error, if it occurred during execution of the specified workflow step.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecutionStepResult',
    description:
      'Specifies the following details for the step: error (if any), outputs (if any), and the step type.',
  },
)

export type ExecutionStepResult = Static<typeof ExecutionStepResultSchema>

export const ExecutionStepResultsSchema = Type.Array(ExecutionStepResultSchema, {
  ref: 'ExecutionStepResults',
  minItems: 1,
  maxItems: 50,
})

export type ExecutionStepResults = Static<typeof ExecutionStepResultsSchema>

export const ExecutionResultsSchema = Type.Object(
  {
    Steps: Type.Optional(
      Type.Intersect([
        ExecutionStepResultsSchema,
        Type.Any({
          description: 'Specifies the details for the steps that are in the specified workflow.',
        }),
      ]),
    ),
    OnExceptionSteps: Type.Optional(
      Type.Intersect([
        ExecutionStepResultsSchema,
        Type.Any({
          description:
            'Specifies the steps (actions) to take if errors are encountered during execution of the workflow.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExecutionResults',
    description:
      'Specifies the steps in the workflow, as well as the steps to execute in case of any errors during workflow execution.',
  },
)

export type ExecutionResults = Static<typeof ExecutionResultsSchema>

export const DescribedExecutionSchema = Type.Object(
  {
    ExecutionId: Type.Optional(
      Type.Intersect([
        ExecutionIdSchema,
        Type.Any({ description: 'A unique identifier for the execution of a workflow.' }),
      ]),
    ),
    InitialFileLocation: Type.Optional(
      Type.Intersect([
        FileLocationSchema,
        Type.Any({
          description:
            'A structure that describes the Amazon S3 or EFS file location. This is the file location when the execution begins: if the file is being copied, this is the initial (as opposed to destination) file location.',
        }),
      ]),
    ),
    ServiceMetadata: Type.Optional(
      Type.Intersect([
        ServiceMetadataSchema,
        Type.Any({
          description:
            'A container object for the session details that are associated with a workflow.',
        }),
      ]),
    ),
    ExecutionRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({ description: 'The IAM role associated with the execution.' }),
      ]),
    ),
    LoggingConfiguration: Type.Optional(
      Type.Intersect([
        LoggingConfigurationSchema,
        Type.Any({ description: 'The IAM logging role associated with the execution.' }),
      ]),
    ),
    PosixProfile: Type.Optional(PosixProfileSchema),
    Status: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description:
            'The status is one of the execution. Can be in progress, completed, exception encountered, or handling the exception. ',
        }),
      ]),
    ),
    Results: Type.Optional(
      Type.Intersect([
        ExecutionResultsSchema,
        Type.Any({
          description:
            'A structure that describes the execution results. This includes a list of the steps along with the details of each step, error type and message (if any), and the <code>OnExceptionSteps</code> structure.',
        }),
      ]),
    ),
  },
  { ref: 'DescribedExecution', description: 'The details for an execution object.' },
)

export type DescribedExecution = Static<typeof DescribedExecutionSchema>

export const DescribeExecutionResponseSchema = Type.Object(
  {
    WorkflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'A unique identifier for the workflow.' }),
    ]),
    Execution: Type.Intersect([
      DescribedExecutionSchema,
      Type.Any({
        description: "The structure that contains the details of the workflow' execution.",
      }),
    ]),
  },
  { ref: 'DescribeExecutionResponse' },
)

export type DescribeExecutionResponse = Static<typeof DescribeExecutionResponseSchema>

export const DescribeExecutionRequestSchema = Type.Object(
  {
    ExecutionId: Type.Intersect([
      ExecutionIdSchema,
      Type.Any({ description: 'A unique identifier for the execution of a workflow.' }),
    ]),
    WorkflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'A unique identifier for the workflow.' }),
    ]),
  },
  { ref: 'DescribeExecutionRequest' },
)

export type DescribeExecutionRequest = Static<typeof DescribeExecutionRequestSchema>

export const HostKeyFingerprintSchema = Type.String({ ref: 'HostKeyFingerprint' })

export type HostKeyFingerprint = Static<typeof HostKeyFingerprintSchema>

export const HostKeyDescriptionSchema = Type.String({
  ref: 'HostKeyDescription',
  pattern: '^[\\p{Print}]*$',
  minLength: 0,
  maxLength: 200,
})

export type HostKeyDescription = Static<typeof HostKeyDescriptionSchema>

export const HostKeyTypeSchema = Type.String({ ref: 'HostKeyType' })

export type HostKeyType = Static<typeof HostKeyTypeSchema>

export const DateImportedSchema = Type.String({ ref: 'DateImported', format: 'date-time' })

export type DateImported = Static<typeof DateImportedSchema>

export const DescribedHostKeySchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The unique Amazon Resource Name (ARN) for the host key.' }),
    ]),
    HostKeyId: Type.Optional(
      Type.Intersect([
        HostKeyIdSchema,
        Type.Any({ description: 'A unique identifier for the host key.' }),
      ]),
    ),
    HostKeyFingerprint: Type.Optional(
      Type.Intersect([
        HostKeyFingerprintSchema,
        Type.Any({
          description:
            'The public key fingerprint, which is a short sequence of bytes used to identify the longer public key.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        HostKeyDescriptionSchema,
        Type.Any({ description: 'The text description for this host key.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        HostKeyTypeSchema,
        Type.Any({
          description:
            '<p>The encryption algorithm that is used for the host key. The <code>Type</code> parameter is specified by using one of the following values:</p> <ul> <li> <p> <code>ssh-rsa</code> </p> </li> <li> <p> <code>ssh-ed25519</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp256</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp384</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp521</code> </p> </li> </ul>',
        }),
      ]),
    ),
    DateImported: Type.Optional(
      Type.Intersect([
        DateImportedSchema,
        Type.Any({ description: 'The date on which the host key was added to the server.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Key-value pairs that can be used to group and search for host keys.',
        }),
      ]),
    ),
  },
  { ref: 'DescribedHostKey', description: 'The details for a server host key.' },
)

export type DescribedHostKey = Static<typeof DescribedHostKeySchema>

export const DescribeHostKeyResponseSchema = Type.Object(
  {
    HostKey: Type.Intersect([
      DescribedHostKeySchema,
      Type.Any({ description: 'Returns the details for the specified host key.' }),
    ]),
  },
  { ref: 'DescribeHostKeyResponse' },
)

export type DescribeHostKeyResponse = Static<typeof DescribeHostKeyResponseSchema>

export const DescribeHostKeyRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'The identifier of the server that contains the host key that you want described.',
      }),
    ]),
    HostKeyId: Type.Intersect([
      HostKeyIdSchema,
      Type.Any({ description: 'The identifier of the host key that you want described.' }),
    ]),
  },
  { ref: 'DescribeHostKeyRequest' },
)

export type DescribeHostKeyRequest = Static<typeof DescribeHostKeyRequestSchema>

export const DescribedProfileSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The unique Amazon Resource Name (ARN) for the profile.' }),
    ]),
    ProfileId: Type.Optional(
      Type.Intersect([
        ProfileIdSchema,
        Type.Any({ description: 'A unique identifier for the local or partner AS2 profile.' }),
      ]),
    ),
    ProfileType: Type.Optional(
      Type.Intersect([
        ProfileTypeSchema,
        Type.Any({
          description:
            'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
        }),
      ]),
    ),
    As2Id: Type.Optional(
      Type.Intersect([
        As2IdSchema,
        Type.Any({
          description:
            'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
        }),
      ]),
    ),
    CertificateIds: Type.Optional(
      Type.Intersect([
        CertificateIdsSchema,
        Type.Any({
          description:
            'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Key-value pairs that can be used to group and search for profiles.',
        }),
      ]),
    ),
  },
  { ref: 'DescribedProfile', description: 'The details for a local or partner AS2 profile. ' },
)

export type DescribedProfile = Static<typeof DescribedProfileSchema>

export const DescribeProfileResponseSchema = Type.Object(
  {
    Profile: Type.Intersect([
      DescribedProfileSchema,
      Type.Any({ description: 'The details of the specified profile, returned as an object.' }),
    ]),
  },
  { ref: 'DescribeProfileResponse' },
)

export type DescribeProfileResponse = Static<typeof DescribeProfileResponseSchema>

export const DescribeProfileRequestSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      ProfileIdSchema,
      Type.Any({ description: 'The identifier of the profile that you want described.' }),
    ]),
  },
  { ref: 'DescribeProfileRequest' },
)

export type DescribeProfileRequest = Static<typeof DescribeProfileRequestSchema>

export const FipsSchema = Type.Boolean({ ref: 'Fips' })

export type Fips = Static<typeof FipsSchema>

export const SecurityPolicyOptionSchema = Type.String({
  ref: 'SecurityPolicyOption',
  maxLength: 50,
})

export type SecurityPolicyOption = Static<typeof SecurityPolicyOptionSchema>

export const SecurityPolicyOptionsSchema = Type.Array(SecurityPolicyOptionSchema, {
  ref: 'SecurityPolicyOptions',
})

export type SecurityPolicyOptions = Static<typeof SecurityPolicyOptionsSchema>

export const DescribedSecurityPolicySchema = Type.Object(
  {
    Fips: Type.Optional(
      Type.Intersect([
        FipsSchema,
        Type.Any({
          description:
            'Specifies whether this policy enables Federal Information Processing Standards (FIPS).',
        }),
      ]),
    ),
    SecurityPolicyName: Type.Intersect([
      SecurityPolicyNameSchema,
      Type.Any({
        description: 'Specifies the name of the security policy that is attached to the server.',
      }),
    ]),
    SshCiphers: Type.Optional(
      Type.Intersect([
        SecurityPolicyOptionsSchema,
        Type.Any({
          description:
            'Specifies the enabled Secure Shell (SSH) cipher encryption algorithms in the security policy that is attached to the server.',
        }),
      ]),
    ),
    SshKexs: Type.Optional(
      Type.Intersect([
        SecurityPolicyOptionsSchema,
        Type.Any({
          description:
            'Specifies the enabled SSH key exchange (KEX) encryption algorithms in the security policy that is attached to the server.',
        }),
      ]),
    ),
    SshMacs: Type.Optional(
      Type.Intersect([
        SecurityPolicyOptionsSchema,
        Type.Any({
          description:
            'Specifies the enabled SSH message authentication code (MAC) encryption algorithms in the security policy that is attached to the server.',
        }),
      ]),
    ),
    TlsCiphers: Type.Optional(
      Type.Intersect([
        SecurityPolicyOptionsSchema,
        Type.Any({
          description:
            'Specifies the enabled Transport Layer Security (TLS) cipher encryption algorithms in the security policy that is attached to the server.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribedSecurityPolicy',
    description:
      'Describes the properties of a security policy that was specified. For more information about security policies, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html">Working with security policies</a>.',
  },
)

export type DescribedSecurityPolicy = Static<typeof DescribedSecurityPolicySchema>

export const DescribeSecurityPolicyResponseSchema = Type.Object(
  {
    SecurityPolicy: Type.Intersect([
      DescribedSecurityPolicySchema,
      Type.Any({ description: 'An array containing the properties of the security policy.' }),
    ]),
  },
  { ref: 'DescribeSecurityPolicyResponse' },
)

export type DescribeSecurityPolicyResponse = Static<typeof DescribeSecurityPolicyResponseSchema>

export const DescribeSecurityPolicyRequestSchema = Type.Object(
  {
    SecurityPolicyName: Type.Intersect([
      SecurityPolicyNameSchema,
      Type.Any({
        description: 'Specifies the name of the security policy that is attached to the server.',
      }),
    ]),
  },
  { ref: 'DescribeSecurityPolicyRequest' },
)

export type DescribeSecurityPolicyRequest = Static<typeof DescribeSecurityPolicyRequestSchema>

export const StateSchema = Type.Union(
  [
    Type.Literal('OFFLINE'),
    Type.Literal('ONLINE'),
    Type.Literal('STARTING'),
    Type.Literal('STOPPING'),
    Type.Literal('START_FAILED'),
    Type.Literal('STOP_FAILED'),
  ],
  {
    ref: 'State',
    description:
      "<p>Describes the condition of a file transfer protocol-enabled server with respect to its ability to perform file operations. There are six possible states: <code>OFFLINE</code>, <code>ONLINE</code>, <code>STARTING</code>, <code>STOPPING</code>, <code>START_FAILED</code>, and <code>STOP_FAILED</code>.</p> <p> <code>OFFLINE</code> indicates that the server exists, but that it is not available for file operations. <code>ONLINE</code> indicates that the server is available to perform file operations. <code>STARTING</code> indicates that the server's was instantiated, but the server is not yet available to perform file operations. Under normal conditions, it can take a couple of minutes for the server to be completely operational. Both <code>START_FAILED</code> and <code>STOP_FAILED</code> are error conditions.</p>",
  },
)

export type State = Static<typeof StateSchema>

export const UserCountSchema = Type.Integer({ ref: 'UserCount' })

export type UserCount = Static<typeof UserCountSchema>

export const DescribedServerSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'Specifies the unique Amazon Resource Name (ARN) of the server.' }),
    ]),
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateSchema,
        Type.Any({
          description:
            'Specifies the ARN of the Amazon Web ServicesCertificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.',
        }),
      ]),
    ),
    ProtocolDetails: Type.Optional(
      Type.Intersect([
        ProtocolDetailsSchema,
        Type.Any({
          description:
            '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
        }),
      ]),
    ),
    Domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            'Specifies the domain of the storage system that is used for file transfers.',
        }),
      ]),
    ),
    EndpointDetails: Type.Optional(
      Type.Intersect([
        EndpointDetailsSchema,
        Type.Any({
          description:
            "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        EndpointTypeSchema,
        Type.Any({
          description:
            "Defines the type of endpoint that your server is connected to. If your server is connected to a VPC endpoint, your server isn't accessible over the public internet.",
        }),
      ]),
    ),
    HostKeyFingerprint: Type.Optional(
      Type.Intersect([
        HostKeyFingerprintSchema,
        Type.Any({
          description:
            "Specifies the Base64-encoded SHA256 fingerprint of the server's host key. This value is equivalent to the output of the <code>ssh-keygen -l -f my-new-server-key</code> command.",
        }),
      ]),
    ),
    IdentityProviderDetails: Type.Optional(
      Type.Intersect([
        IdentityProviderDetailsSchema,
        Type.Any({
          description:
            'Specifies information to call a customer-supplied authentication API. This field is not populated when the <code>IdentityProviderType</code> of a server is <code>AWS_DIRECTORY_SERVICE</code> or <code>SERVICE_MANAGED</code>.',
        }),
      ]),
    ),
    IdentityProviderType: Type.Optional(
      Type.Intersect([
        IdentityProviderTypeSchema,
        Type.Any({
          description:
            '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
        }),
      ]),
    ),
    LoggingRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
        }),
      ]),
    ),
    PostAuthenticationLoginBanner: Type.Optional(
      Type.Intersect([
        PostAuthenticationLoginBannerSchema,
        Type.Any({
          description:
            '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
        }),
      ]),
    ),
    PreAuthenticationLoginBanner: Type.Optional(
      Type.Intersect([
        PreAuthenticationLoginBannerSchema,
        Type.Any({
          description:
            '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
        }),
      ]),
    ),
    Protocols: Type.Optional(
      Type.Intersect([
        ProtocolsSchema,
        Type.Any({
          description:
            "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    SecurityPolicyName: Type.Optional(
      Type.Intersect([
        SecurityPolicyNameSchema,
        Type.Any({
          description: 'Specifies the name of the security policy that is attached to the server.',
        }),
      ]),
    ),
    ServerId: Type.Optional(
      Type.Intersect([
        ServerIdSchema,
        Type.Any({
          description:
            'Specifies the unique system-assigned identifier for a server that you instantiate.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StateSchema,
        Type.Any({
          description:
            '<p>The condition of the server that was described. A value of <code>ONLINE</code> indicates that the server can accept jobs and transfer files. A <code>State</code> value of <code>OFFLINE</code> means that the server cannot perform file transfer operations.</p> <p>The states of <code>STARTING</code> and <code>STOPPING</code> indicate that the server is in an intermediate state, either not fully able to respond, or not fully offline. The values of <code>START_FAILED</code> or <code>STOP_FAILED</code> can indicate an error condition.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Specifies the key-value pairs that you can use to search for and group servers that were assigned to the server that was described.',
        }),
      ]),
    ),
    UserCount: Type.Optional(
      Type.Intersect([
        UserCountSchema,
        Type.Any({
          description:
            'Specifies the number of users that are assigned to a server you specified with the <code>ServerId</code>.',
        }),
      ]),
    ),
    WorkflowDetails: Type.Optional(
      Type.Intersect([
        WorkflowDetailsSchema,
        Type.Any({
          description:
            "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribedServer',
    description:
      'Describes the properties of a file transfer protocol-enabled server that was specified.',
  },
)

export type DescribedServer = Static<typeof DescribedServerSchema>

export const DescribeServerResponseSchema = Type.Object(
  {
    Server: Type.Intersect([
      DescribedServerSchema,
      Type.Any({
        description:
          'An array containing the properties of a server with the <code>ServerID</code> you specified.',
      }),
    ]),
  },
  { ref: 'DescribeServerResponse' },
)

export type DescribeServerResponse = Static<typeof DescribeServerResponseSchema>

export const DescribeServerRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({ description: 'A system-assigned unique identifier for a server.' }),
    ]),
  },
  { ref: 'DescribeServerRequest' },
)

export type DescribeServerRequest = Static<typeof DescribeServerRequestSchema>

export const SshPublicKeySchema = Type.Object(
  {
    DateImported: Type.Intersect([
      DateImportedSchema,
      Type.Any({
        description: 'Specifies the date that the public key was added to the user account.',
      }),
    ]),
    SshPublicKeyBody: Type.Intersect([
      SshPublicKeyBodySchema,
      Type.Any({
        description:
          '<p>Specifies the content of the SSH public key as specified by the <code>PublicKeyId</code>.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
      }),
    ]),
    SshPublicKeyId: Type.Intersect([
      SshPublicKeyIdSchema,
      Type.Any({
        description:
          'Specifies the <code>SshPublicKeyId</code> parameter contains the identifier of the public key.',
      }),
    ]),
  },
  {
    ref: 'SshPublicKey',
    description:
      'Provides information about the public Secure Shell (SSH) key that is associated with a user account for the specific file transfer protocol-enabled server (as identified by <code>ServerId</code>). The information returned includes the date the key was imported, the public key contents, and the public key ID. A user can store more than one SSH public key associated with their user name on a specific server.',
  },
)

export type SshPublicKey = Static<typeof SshPublicKeySchema>

export const SshPublicKeysSchema = Type.Array(SshPublicKeySchema, {
  ref: 'SshPublicKeys',
  maxItems: 5,
})

export type SshPublicKeys = Static<typeof SshPublicKeysSchema>

export const DescribedUserSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'Specifies the unique Amazon Resource Name (ARN) for the user that was requested to be described.',
      }),
    ]),
    HomeDirectory: Type.Optional(
      Type.Intersect([
        HomeDirectorySchema,
        Type.Any({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
      ]),
    ),
    HomeDirectoryMappings: Type.Optional(
      Type.Intersect([
        HomeDirectoryMappingsSchema,
        Type.Any({
          description:
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>In most cases, you can use this value instead of the session policy to lock your user down to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the HomeDirectory parameter value.</p>',
        }),
      ]),
    ),
    HomeDirectoryType: Type.Optional(
      Type.Intersect([
        HomeDirectoryTypeSchema,
        Type.Any({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            "A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user's access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.",
        }),
      ]),
    ),
    PosixProfile: Type.Optional(
      Type.Intersect([
        PosixProfileSchema,
        Type.Any({
          description:
            "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon Elastic File System (Amazon EFS) file systems. The POSIX permissions that are set on files and directories in your file system determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
        }),
      ]),
    ),
    SshPublicKeys: Type.Optional(
      Type.Intersect([
        SshPublicKeysSchema,
        Type.Any({
          description:
            'Specifies the public key portion of the Secure Shell (SSH) keys stored for the described user.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Specifies the key-value pairs for the user requested. Tag can be used to search for and group users for a variety of purposes.',
        }),
      ]),
    ),
    UserName: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({
          description:
            'Specifies the name of the user that was requested to be described. User names are used for authentication purposes. This is the string that will be used by your user when they log in to your server.',
        }),
      ]),
    ),
  },
  { ref: 'DescribedUser', description: 'Describes the properties of a user that was specified.' },
)

export type DescribedUser = Static<typeof DescribedUserSchema>

export const DescribeUserResponseSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server that has this user assigned.',
      }),
    ]),
    User: Type.Intersect([
      DescribedUserSchema,
      Type.Any({
        description:
          'An array containing the properties of the user account for the <code>ServerID</code> value that you specified.',
      }),
    ]),
  },
  { ref: 'DescribeUserResponse' },
)

export type DescribeUserResponse = Static<typeof DescribeUserResponseSchema>

export const DescribeUserRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server that has this user assigned.',
      }),
    ]),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description:
          'The name of the user assigned to one or more servers. User names are part of the sign-in credentials to use the Transfer Family service and perform file transfer tasks.',
      }),
    ]),
  },
  { ref: 'DescribeUserRequest' },
)

export type DescribeUserRequest = Static<typeof DescribeUserRequestSchema>

export const DescribedWorkflowSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'Specifies the unique Amazon Resource Name (ARN) for the workflow.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        WorkflowDescriptionSchema,
        Type.Any({ description: 'Specifies the text description for the workflow.' }),
      ]),
    ),
    Steps: Type.Optional(
      Type.Intersect([
        WorkflowStepsSchema,
        Type.Any({
          description: 'Specifies the details for the steps that are in the specified workflow.',
        }),
      ]),
    ),
    OnExceptionSteps: Type.Optional(
      Type.Intersect([
        WorkflowStepsSchema,
        Type.Any({
          description:
            'Specifies the steps (actions) to take if errors are encountered during execution of the workflow.',
        }),
      ]),
    ),
    WorkflowId: Type.Optional(
      Type.Intersect([
        WorkflowIdSchema,
        Type.Any({ description: 'A unique identifier for the workflow.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Key-value pairs that can be used to group and search for workflows. Tags are metadata attached to workflows for any purpose.',
        }),
      ]),
    ),
  },
  { ref: 'DescribedWorkflow', description: 'Describes the properties of the specified workflow' },
)

export type DescribedWorkflow = Static<typeof DescribedWorkflowSchema>

export const DescribeWorkflowResponseSchema = Type.Object(
  {
    Workflow: Type.Intersect([
      DescribedWorkflowSchema,
      Type.Any({ description: 'The structure that contains the details of the workflow.' }),
    ]),
  },
  { ref: 'DescribeWorkflowResponse' },
)

export type DescribeWorkflowResponse = Static<typeof DescribeWorkflowResponseSchema>

export const DescribeWorkflowRequestSchema = Type.Object(
  {
    WorkflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'A unique identifier for the workflow.' }),
    ]),
  },
  { ref: 'DescribeWorkflowRequest' },
)

export type DescribeWorkflowRequest = Static<typeof DescribeWorkflowRequestSchema>

export const ImportCertificateResponseSchema = Type.Object(
  {
    CertificateId: Type.Intersect([
      CertificateIdSchema,
      Type.Any({
        description:
          'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
      }),
    ]),
  },
  { ref: 'ImportCertificateResponse' },
)

export type ImportCertificateResponse = Static<typeof ImportCertificateResponseSchema>

export const PrivateKeyTypeSchema = Type.String({
  ref: 'PrivateKeyType',
  pattern: '^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*',
  minLength: 1,
  maxLength: 16384,
})

export type PrivateKeyType = Static<typeof PrivateKeyTypeSchema>

export const ImportCertificateRequestSchema = Type.Object(
  {
    Usage: Type.Intersect([
      CertificateUsageTypeSchema,
      Type.Any({
        description: 'Specifies whether this certificate is used for signing or encryption.',
      }),
    ]),
    Certificate: Type.Intersect([
      CertificateBodyTypeSchema,
      Type.Any({
        description:
          '<ul> <li> <p>For the CLI, provide a file path for a certificate in URI format. For example, <code>--certificate file://encryption-cert.pem</code>. Alternatively, you can provide the raw content.</p> </li> <li> <p>For the SDK, specify the raw content of a certificate file. For example, <code>--certificate "`cat encryption-cert.pem`"</code>.</p> </li> </ul>',
      }),
    ]),
    CertificateChain: Type.Optional(
      Type.Intersect([
        CertificateChainTypeSchema,
        Type.Any({
          description:
            "An optional list of certificates that make up the chain for the certificate that's being imported.",
        }),
      ]),
    ),
    PrivateKey: Type.Optional(
      Type.Intersect([
        PrivateKeyTypeSchema,
        Type.Any({
          description:
            '<ul> <li> <p>For the CLI, provide a file path for a private key in URI format.For example, <code>--private-key file://encryption-key.pem</code>. Alternatively, you can provide the raw content of the private key file.</p> </li> <li> <p>For the SDK, specify the raw content of a private key file. For example, <code>--private-key "`cat encryption-key.pem`"</code> </p> </li> </ul>',
        }),
      ]),
    ),
    ActiveDate: Type.Optional(
      Type.Intersect([
        CertDateSchema,
        Type.Any({
          description: 'An optional date that specifies when the certificate becomes active.',
        }),
      ]),
    ),
    InactiveDate: Type.Optional(
      Type.Intersect([
        CertDateSchema,
        Type.Any({
          description: 'An optional date that specifies when the certificate becomes inactive.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A short description that helps identify the certificate. ' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Key-value pairs that can be used to group and search for certificates.',
        }),
      ]),
    ),
  },
  { ref: 'ImportCertificateRequest' },
)

export type ImportCertificateRequest = Static<typeof ImportCertificateRequestSchema>

export const ImportHostKeyResponseSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({ description: 'Returns the server identifier that contains the imported key.' }),
    ]),
    HostKeyId: Type.Intersect([
      HostKeyIdSchema,
      Type.Any({ description: 'Returns the host key identifier for the imported key.' }),
    ]),
  },
  { ref: 'ImportHostKeyResponse' },
)

export type ImportHostKeyResponse = Static<typeof ImportHostKeyResponseSchema>

export const ImportHostKeyRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'The identifier of the server that contains the host key that you are importing.',
      }),
    ]),
    HostKeyBody: Type.Intersect([
      HostKeySchema,
      Type.Any({
        description:
          '<p>The private key portion of an SSH key pair.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        HostKeyDescriptionSchema,
        Type.Any({ description: 'The text description that identifies this host key.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description: 'Key-value pairs that can be used to group and search for host keys.',
        }),
      ]),
    ),
  },
  { ref: 'ImportHostKeyRequest' },
)

export type ImportHostKeyRequest = Static<typeof ImportHostKeyRequestSchema>

export const ImportSshPublicKeyResponseSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({ description: 'A system-assigned unique identifier for a server.' }),
    ]),
    SshPublicKeyId: Type.Intersect([
      SshPublicKeyIdSchema,
      Type.Any({ description: 'The name given to a public key by the system that was imported.' }),
    ]),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description: 'A user name assigned to the <code>ServerID</code> value that you specified.',
      }),
    ]),
  },
  {
    ref: 'ImportSshPublicKeyResponse',
    description:
      'Identifies the user, the server they belong to, and the identifier of the SSH public key associated with that user. A user can have more than one key on each server that they are associated with.',
  },
)

export type ImportSshPublicKeyResponse = Static<typeof ImportSshPublicKeyResponseSchema>

export const ImportSshPublicKeyRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({ description: 'A system-assigned unique identifier for a server.' }),
    ]),
    SshPublicKeyBody: Type.Intersect([
      SshPublicKeyBodySchema,
      Type.Any({
        description:
          '<p>The public key portion of an SSH key pair.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
      }),
    ]),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description: 'The name of the user account that is assigned to one or more servers.',
      }),
    ]),
  },
  { ref: 'ImportSshPublicKeyRequest' },
)

export type ImportSshPublicKeyRequest = Static<typeof ImportSshPublicKeyRequestSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 6144 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListedAccessSchema = Type.Object(
  {
    HomeDirectory: Type.Optional(
      Type.Intersect([
        HomeDirectorySchema,
        Type.Any({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
      ]),
    ),
    HomeDirectoryType: Type.Optional(
      Type.Intersect([
        HomeDirectoryTypeSchema,
        Type.Any({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
        }),
      ]),
    ),
    ExternalId: Type.Optional(
      Type.Intersect([
        ExternalIdSchema,
        Type.Any({
          description:
            '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ListedAccess',
    description: 'Lists the properties for one or more specified associated accesses.',
  },
)

export type ListedAccess = Static<typeof ListedAccessSchema>

export const ListedAccessesSchema = Type.Array(ListedAccessSchema, { ref: 'ListedAccesses' })

export type ListedAccesses = Static<typeof ListedAccessesSchema>

export const ListAccessesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When you can get additional results from the <code>ListAccesses</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional accesses.',
        }),
      ]),
    ),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server that has users assigned to it.',
      }),
    ]),
    Accesses: Type.Intersect([
      ListedAccessesSchema,
      Type.Any({
        description:
          'Returns the accesses and their properties for the <code>ServerId</code> value that you specify.',
      }),
    ]),
  },
  { ref: 'ListAccessesResponse' },
)

export type ListAccessesResponse = Static<typeof ListAccessesResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAccessesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'Specifies the maximum number of access SIDs to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When you can get additional results from the <code>ListAccesses</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional accesses.',
        }),
      ]),
    ),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server that has users assigned to it.',
      }),
    ]),
  },
  { ref: 'ListAccessesRequest' },
)

export type ListAccessesRequest = Static<typeof ListAccessesRequestSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ListedAgreementSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the specified agreement.' }),
      ]),
    ),
    AgreementId: Type.Optional(
      Type.Intersect([
        AgreementIdSchema,
        Type.Any({
          description:
            'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'The current description for the agreement. You can change it by calling the <code>UpdateAgreement</code> operation and providing a new description. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AgreementStatusTypeSchema,
        Type.Any({
          description: 'The agreement can be either <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
      ]),
    ),
    ServerId: Type.Optional(
      Type.Intersect([
        ServerIdSchema,
        Type.Any({ description: 'The unique identifier for the agreement.' }),
      ]),
    ),
    LocalProfileId: Type.Optional(
      Type.Intersect([
        ProfileIdSchema,
        Type.Any({ description: 'A unique identifier for the AS2 local profile.' }),
      ]),
    ),
    PartnerProfileId: Type.Optional(
      Type.Intersect([
        ProfileIdSchema,
        Type.Any({ description: 'A unique identifier for the partner profile.' }),
      ]),
    ),
  },
  { ref: 'ListedAgreement', description: 'Describes the properties of an agreement.' },
)

export type ListedAgreement = Static<typeof ListedAgreementSchema>

export const ListedAgreementsSchema = Type.Array(ListedAgreementSchema, { ref: 'ListedAgreements' })

export type ListedAgreements = Static<typeof ListedAgreementsSchema>

export const ListAgreementsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Returns a token that you can use to call <code>ListAgreements</code> again and receive additional results, if there are any.',
        }),
      ]),
    ),
    Agreements: Type.Intersect([
      ListedAgreementsSchema,
      Type.Any({
        description: 'Returns an array, where each item contains the details of an agreement.',
      }),
    ]),
  },
  { ref: 'ListAgreementsResponse' },
)

export type ListAgreementsResponse = Static<typeof ListAgreementsResponseSchema>

export const ListAgreementsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of agreements to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When you can get additional results from the <code>ListAgreements</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional agreements.',
        }),
      ]),
    ),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description: 'The identifier of the server for which you want a list of agreements.',
      }),
    ]),
  },
  { ref: 'ListAgreementsRequest' },
)

export type ListAgreementsRequest = Static<typeof ListAgreementsRequestSchema>

export const ListedCertificateSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the specified certificate.' }),
      ]),
    ),
    CertificateId: Type.Optional(
      Type.Intersect([
        CertificateIdSchema,
        Type.Any({
          description:
            'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
        }),
      ]),
    ),
    Usage: Type.Optional(
      Type.Intersect([
        CertificateUsageTypeSchema,
        Type.Any({
          description: 'Specifies whether this certificate is used for signing or encryption.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CertificateStatusTypeSchema,
        Type.Any({
          description:
            'The certificate can be either <code>ACTIVE</code>, <code>PENDING_ROTATION</code>, or <code>INACTIVE</code>. <code>PENDING_ROTATION</code> means that this certificate will replace the current certificate when it expires.',
        }),
      ]),
    ),
    ActiveDate: Type.Optional(
      Type.Intersect([
        CertDateSchema,
        Type.Any({
          description: 'An optional date that specifies when the certificate becomes active.',
        }),
      ]),
    ),
    InactiveDate: Type.Optional(
      Type.Intersect([
        CertDateSchema,
        Type.Any({
          description: 'An optional date that specifies when the certificate becomes inactive.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        CertificateTypeSchema,
        Type.Any({
          description:
            'The type for the certificate. If a private key has been specified for the certificate, its type is <code>CERTIFICATE_WITH_PRIVATE_KEY</code>. If there is no private key, the type is <code>CERTIFICATE</code>.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description: "The name or short description that's used to identify the certificate.",
        }),
      ]),
    ),
  },
  { ref: 'ListedCertificate', description: 'Describes the properties of a certificate.' },
)

export type ListedCertificate = Static<typeof ListedCertificateSchema>

export const ListedCertificatesSchema = Type.Array(ListedCertificateSchema, {
  ref: 'ListedCertificates',
})

export type ListedCertificates = Static<typeof ListedCertificatesSchema>

export const ListCertificatesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description: 'Returns the next token, which you can use to list the next certificate.',
        }),
      ]),
    ),
    Certificates: Type.Intersect([
      ListedCertificatesSchema,
      Type.Any({
        description:
          'Returns an array of the certificates that are specified in the <code>ListCertificates</code> call.',
      }),
    ]),
  },
  { ref: 'ListCertificatesResponse' },
)

export type ListCertificatesResponse = Static<typeof ListCertificatesResponseSchema>

export const ListCertificatesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of certificates to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When you can get additional results from the <code>ListCertificates</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional certificates.',
        }),
      ]),
    ),
  },
  { ref: 'ListCertificatesRequest' },
)

export type ListCertificatesRequest = Static<typeof ListCertificatesRequestSchema>

export const ListedConnectorSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the specified connector.' }),
      ]),
    ),
    ConnectorId: Type.Optional(
      Type.Intersect([
        ConnectorIdSchema,
        Type.Any({ description: 'The unique identifier for the connector.' }),
      ]),
    ),
    Url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: "The URL of the partner's AS2 endpoint." }),
      ]),
    ),
  },
  { ref: 'ListedConnector', description: 'Returns details of the connector that is specified.' },
)

export type ListedConnector = Static<typeof ListedConnectorSchema>

export const ListedConnectorsSchema = Type.Array(ListedConnectorSchema, { ref: 'ListedConnectors' })

export type ListedConnectors = Static<typeof ListedConnectorsSchema>

export const ListConnectorsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Returns a token that you can use to call <code>ListConnectors</code> again and receive additional results, if there are any.',
        }),
      ]),
    ),
    Connectors: Type.Intersect([
      ListedConnectorsSchema,
      Type.Any({
        description: 'Returns an array, where each item contains the details of a connector.',
      }),
    ]),
  },
  { ref: 'ListConnectorsResponse' },
)

export type ListConnectorsResponse = Static<typeof ListConnectorsResponseSchema>

export const ListConnectorsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of connectors to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When you can get additional results from the <code>ListConnectors</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional connectors.',
        }),
      ]),
    ),
  },
  { ref: 'ListConnectorsRequest' },
)

export type ListConnectorsRequest = Static<typeof ListConnectorsRequestSchema>

export const ListedExecutionSchema = Type.Object(
  {
    ExecutionId: Type.Optional(
      Type.Intersect([
        ExecutionIdSchema,
        Type.Any({ description: 'A unique identifier for the execution of a workflow.' }),
      ]),
    ),
    InitialFileLocation: Type.Optional(
      Type.Intersect([
        FileLocationSchema,
        Type.Any({
          description:
            'A structure that describes the Amazon S3 or EFS file location. This is the file location when the execution begins: if the file is being copied, this is the initial (as opposed to destination) file location.',
        }),
      ]),
    ),
    ServiceMetadata: Type.Optional(
      Type.Intersect([
        ServiceMetadataSchema,
        Type.Any({
          description:
            'A container object for the session details that are associated with a workflow.',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        ExecutionStatusSchema,
        Type.Any({
          description:
            'The status is one of the execution. Can be in progress, completed, exception encountered, or handling the exception.',
        }),
      ]),
    ),
  },
  { ref: 'ListedExecution', description: 'Returns properties of the execution that is specified.' },
)

export type ListedExecution = Static<typeof ListedExecutionSchema>

export const ListedExecutionsSchema = Type.Array(ListedExecutionSchema, { ref: 'ListedExecutions' })

export type ListedExecutions = Static<typeof ListedExecutionsSchema>

export const ListExecutionsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' <code>ListExecutions</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional executions.',
        }),
      ]),
    ),
    WorkflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'A unique identifier for the workflow.' }),
    ]),
    Executions: Type.Intersect([
      ListedExecutionsSchema,
      Type.Any({
        description:
          '<p>Returns the details for each execution.</p> <ul> <li> <p> <b>NextToken</b>: returned from a call to several APIs, you can use pass it to a subsequent command to continue listing additional executions.</p> </li> <li> <p> <b>StartTime</b>: timestamp indicating when the execution began.</p> </li> <li> <p> <b>Executions</b>: details of the execution, including the execution ID, initial file location, and Service metadata.</p> </li> <li> <p> <b>Status</b>: one of the following values: <code>IN_PROGRESS</code>, <code>COMPLETED</code>, <code>EXCEPTION</code>, <code>HANDLING_EXEPTION</code>. </p> </li> </ul>',
      }),
    ]),
  },
  { ref: 'ListExecutionsResponse' },
)

export type ListExecutionsResponse = Static<typeof ListExecutionsResponseSchema>

export const ListExecutionsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'Specifies the maximum number of executions to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            '<p> <code>ListExecutions</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional executions.</p> <p> This is useful for pagination, for instance. If you have 100 executions for a workflow, you might only want to list first 10. If so, call the API by specifying the <code>max-results</code>: </p> <p> <code>aws transfer list-executions --max-results 10</code> </p> <p> This returns details for the first 10 executions, as well as the pointer (<code>NextToken</code>) to the eleventh execution. You can now call the API again, supplying the <code>NextToken</code> value you received: </p> <p> <code>aws transfer list-executions --max-results 10 --next-token $somePointerReturnedFromPreviousListResult</code> </p> <p> This call returns the next 10 executions, the 11th through the 20th. You can then repeat the call until the details for all 100 executions have been returned. </p>',
        }),
      ]),
    ),
    WorkflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'A unique identifier for the workflow.' }),
    ]),
  },
  { ref: 'ListExecutionsRequest' },
)

export type ListExecutionsRequest = Static<typeof ListExecutionsRequestSchema>

export const ListedHostKeySchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({ description: 'The unique Amazon Resource Name (ARN) of the host key.' }),
    ]),
    HostKeyId: Type.Optional(
      Type.Intersect([
        HostKeyIdSchema,
        Type.Any({ description: 'A unique identifier for the host key.' }),
      ]),
    ),
    Fingerprint: Type.Optional(
      Type.Intersect([
        HostKeyFingerprintSchema,
        Type.Any({
          description:
            'The public key fingerprint, which is a short sequence of bytes used to identify the longer public key.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        HostKeyDescriptionSchema,
        Type.Any({
          description:
            'The current description for the host key. You can change it by calling the <code>UpdateHostKey</code> operation and providing a new description.',
        }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        HostKeyTypeSchema,
        Type.Any({
          description:
            '<p>The encryption algorithm that is used for the host key. The <code>Type</code> parameter is specified by using one of the following values:</p> <ul> <li> <p> <code>ssh-rsa</code> </p> </li> <li> <p> <code>ssh-ed25519</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp256</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp384</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp521</code> </p> </li> </ul>',
        }),
      ]),
    ),
    DateImported: Type.Optional(
      Type.Intersect([
        DateImportedSchema,
        Type.Any({ description: 'The date on which the host key was added to the server.' }),
      ]),
    ),
  },
  { ref: 'ListedHostKey', description: "Returns properties of the host key that's specified." },
)

export type ListedHostKey = Static<typeof ListedHostKeySchema>

export const ListedHostKeysSchema = Type.Array(ListedHostKeySchema, { ref: 'ListedHostKeys' })

export type ListedHostKeys = Static<typeof ListedHostKeysSchema>

export const ListHostKeysResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Returns a token that you can use to call <code>ListHostKeys</code> again and receive additional results, if there are any.',
        }),
      ]),
    ),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description: 'Returns the server identifier that contains the listed host keys.',
      }),
    ]),
    HostKeys: Type.Intersect([
      ListedHostKeysSchema,
      Type.Any({
        description: 'Returns an array, where each item contains the details of a host key.',
      }),
    ]),
  },
  { ref: 'ListHostKeysResponse' },
)

export type ListHostKeysResponse = Static<typeof ListHostKeysResponseSchema>

export const ListHostKeysRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of host keys to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When there are additional results that were not returned, a <code>NextToken</code> parameter is returned. You can use that value for a subsequent call to <code>ListHostKeys</code> to continue listing results.',
        }),
      ]),
    ),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'The identifier of the server that contains the host keys that you want to view.',
      }),
    ]),
  },
  { ref: 'ListHostKeysRequest' },
)

export type ListHostKeysRequest = Static<typeof ListHostKeysRequestSchema>

export const ListedProfileSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the specified profile.' }),
      ]),
    ),
    ProfileId: Type.Optional(
      Type.Intersect([
        ProfileIdSchema,
        Type.Any({ description: 'A unique identifier for the local or partner AS2 profile.' }),
      ]),
    ),
    As2Id: Type.Optional(
      Type.Intersect([
        As2IdSchema,
        Type.Any({
          description:
            'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
        }),
      ]),
    ),
    ProfileType: Type.Optional(
      Type.Intersect([
        ProfileTypeSchema,
        Type.Any({
          description:
            'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListedProfile',
    description: 'Returns the properties of the profile that was specified.',
  },
)

export type ListedProfile = Static<typeof ListedProfileSchema>

export const ListedProfilesSchema = Type.Array(ListedProfileSchema, { ref: 'ListedProfiles' })

export type ListedProfiles = Static<typeof ListedProfilesSchema>

export const ListProfilesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'Returns a token that you can use to call <code>ListProfiles</code> again and receive additional results, if there are any.',
        }),
      ]),
    ),
    Profiles: Type.Intersect([
      ListedProfilesSchema,
      Type.Any({
        description: 'Returns an array, where each item contains the details of a profile.',
      }),
    ]),
  },
  { ref: 'ListProfilesResponse' },
)

export type ListProfilesResponse = Static<typeof ListProfilesResponseSchema>

export const ListProfilesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'The maximum number of profiles to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When there are additional results that were not returned, a <code>NextToken</code> parameter is returned. You can use that value for a subsequent call to <code>ListProfiles</code> to continue listing results.',
        }),
      ]),
    ),
    ProfileType: Type.Optional(
      Type.Intersect([
        ProfileTypeSchema,
        Type.Any({
          description:
            'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
        }),
      ]),
    ),
  },
  { ref: 'ListProfilesRequest' },
)

export type ListProfilesRequest = Static<typeof ListProfilesRequestSchema>

export const SecurityPolicyNamesSchema = Type.Array(SecurityPolicyNameSchema, {
  ref: 'SecurityPolicyNames',
})

export type SecurityPolicyNames = Static<typeof SecurityPolicyNamesSchema>

export const ListSecurityPoliciesResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When you can get additional results from the <code>ListSecurityPolicies</code> operation, a <code>NextToken</code> parameter is returned in the output. In a following command, you can pass in the <code>NextToken</code> parameter to continue listing security policies.',
        }),
      ]),
    ),
    SecurityPolicyNames: Type.Intersect([
      SecurityPolicyNamesSchema,
      Type.Any({ description: 'An array of security policies that were listed.' }),
    ]),
  },
  { ref: 'ListSecurityPoliciesResponse' },
)

export type ListSecurityPoliciesResponse = Static<typeof ListSecurityPoliciesResponseSchema>

export const ListSecurityPoliciesRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the number of security policies to return as a response to the <code>ListSecurityPolicies</code> query.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When additional results are obtained from the <code>ListSecurityPolicies</code> command, a <code>NextToken</code> parameter is returned in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional security policies.',
        }),
      ]),
    ),
  },
  { ref: 'ListSecurityPoliciesRequest' },
)

export type ListSecurityPoliciesRequest = Static<typeof ListSecurityPoliciesRequestSchema>

export const ListedServerSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description: 'Specifies the unique Amazon Resource Name (ARN) for a server to be listed.',
      }),
    ]),
    Domain: Type.Optional(
      Type.Intersect([
        DomainSchema,
        Type.Any({
          description:
            'Specifies the domain of the storage system that is used for file transfers.',
        }),
      ]),
    ),
    IdentityProviderType: Type.Optional(
      Type.Intersect([
        IdentityProviderTypeSchema,
        Type.Any({
          description:
            '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        EndpointTypeSchema,
        Type.Any({
          description:
            "Specifies the type of VPC endpoint that your server is connected to. If your server is connected to a VPC endpoint, your server isn't accessible over the public internet.",
        }),
      ]),
    ),
    LoggingRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
        }),
      ]),
    ),
    ServerId: Type.Optional(
      Type.Intersect([
        ServerIdSchema,
        Type.Any({
          description:
            'Specifies the unique system assigned identifier for the servers that were listed.',
        }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StateSchema,
        Type.Any({
          description:
            '<p>The condition of the server that was described. A value of <code>ONLINE</code> indicates that the server can accept jobs and transfer files. A <code>State</code> value of <code>OFFLINE</code> means that the server cannot perform file transfer operations.</p> <p>The states of <code>STARTING</code> and <code>STOPPING</code> indicate that the server is in an intermediate state, either not fully able to respond, or not fully offline. The values of <code>START_FAILED</code> or <code>STOP_FAILED</code> can indicate an error condition.</p>',
        }),
      ]),
    ),
    UserCount: Type.Optional(
      Type.Intersect([
        UserCountSchema,
        Type.Any({
          description:
            'Specifies the number of users that are assigned to a server you specified with the <code>ServerId</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListedServer',
    description:
      'Returns properties of a file transfer protocol-enabled server that was specified.',
  },
)

export type ListedServer = Static<typeof ListedServerSchema>

export const ListedServersSchema = Type.Array(ListedServerSchema, { ref: 'ListedServers' })

export type ListedServers = Static<typeof ListedServersSchema>

export const ListServersResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When you can get additional results from the <code>ListServers</code> operation, a <code>NextToken</code> parameter is returned in the output. In a following command, you can pass in the <code>NextToken</code> parameter to continue listing additional servers.',
        }),
      ]),
    ),
    Servers: Type.Intersect([
      ListedServersSchema,
      Type.Any({ description: 'An array of servers that were listed.' }),
    ]),
  },
  { ref: 'ListServersResponse' },
)

export type ListServersResponse = Static<typeof ListServersResponseSchema>

export const ListServersRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the number of servers to return as a response to the <code>ListServers</code> query.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When additional results are obtained from the <code>ListServers</code> command, a <code>NextToken</code> parameter is returned in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional servers.',
        }),
      ]),
    ),
  },
  { ref: 'ListServersRequest' },
)

export type ListServersRequest = Static<typeof ListServersRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The ARN you specified to list the tags of.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When you can get additional results from the <code>ListTagsForResource</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional tags.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'Key-value pairs that are assigned to a resource, usually for the purpose of grouping and searching for items. Tags are metadata that you define.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'Requests the tags associated with a particular Amazon Resource Name (ARN). An ARN is an identifier for a specific Amazon Web Services resource, such as a server, user, or role.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the number of tags to return as a response to the <code>ListTagsForResource</code> request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When you request additional results from the <code>ListTagsForResource</code> operation, a <code>NextToken</code> parameter is returned in the input. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional tags.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const SshPublicKeyCountSchema = Type.Integer({ ref: 'SshPublicKeyCount' })

export type SshPublicKeyCount = Static<typeof SshPublicKeyCountSchema>

export const ListedUserSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'Provides the unique Amazon Resource Name (ARN) for the user that you want to learn about.',
      }),
    ]),
    HomeDirectory: Type.Optional(
      Type.Intersect([
        HomeDirectorySchema,
        Type.Any({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
      ]),
    ),
    HomeDirectoryType: Type.Optional(
      Type.Intersect([
        HomeDirectoryTypeSchema,
        Type.Any({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            "<p>The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.</p> <note> <p>The IAM role that controls your users' access to your Amazon S3 bucket for servers with <code>Domain=S3</code>, or your EFS file system for servers with <code>Domain=EFS</code>. </p> <p>The policies attached to this role determine the level of access you want to provide your users when transferring files into and out of your S3 buckets or EFS file systems.</p> </note>",
        }),
      ]),
    ),
    SshPublicKeyCount: Type.Optional(
      Type.Intersect([
        SshPublicKeyCountSchema,
        Type.Any({
          description: 'Specifies the number of SSH public keys stored for the user you specified.',
        }),
      ]),
    ),
    UserName: Type.Optional(
      Type.Intersect([
        UserNameSchema,
        Type.Any({
          description:
            'Specifies the name of the user whose ARN was specified. User names are used for authentication purposes.',
        }),
      ]),
    ),
  },
  { ref: 'ListedUser', description: 'Returns properties of the user that you specify.' },
)

export type ListedUser = Static<typeof ListedUserSchema>

export const ListedUsersSchema = Type.Array(ListedUserSchema, { ref: 'ListedUsers' })

export type ListedUsers = Static<typeof ListedUsersSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When you can get additional results from the <code>ListUsers</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional users.',
        }),
      ]),
    ),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server that the users are assigned to.',
      }),
    ]),
    Users: Type.Intersect([
      ListedUsersSchema,
      Type.Any({
        description:
          'Returns the user accounts and their properties for the <code>ServerId</code> value that you specify.',
      }),
    ]),
  },
  { ref: 'ListUsersResponse' },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const ListUsersRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'Specifies the number of users to return as a response to the <code>ListUsers</code> request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'When you can get additional results from the <code>ListUsers</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional users.',
        }),
      ]),
    ),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server that has users assigned to it.',
      }),
    ]),
  },
  { ref: 'ListUsersRequest' },
)

export type ListUsersRequest = Static<typeof ListUsersRequestSchema>

export const ListedWorkflowSchema = Type.Object(
  {
    WorkflowId: Type.Optional(
      Type.Intersect([
        WorkflowIdSchema,
        Type.Any({ description: 'A unique identifier for the workflow.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        WorkflowDescriptionSchema,
        Type.Any({ description: 'Specifies the text description for the workflow.' }),
      ]),
    ),
    Arn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'Specifies the unique Amazon Resource Name (ARN) for the workflow.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListedWorkflow',
    description:
      'Contains the identifier, text description, and Amazon Resource Name (ARN) for the workflow.',
  },
)

export type ListedWorkflow = Static<typeof ListedWorkflowSchema>

export const ListedWorkflowsSchema = Type.Array(ListedWorkflowSchema, { ref: 'ListedWorkflows' })

export type ListedWorkflows = Static<typeof ListedWorkflowsSchema>

export const ListWorkflowsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' <code>ListWorkflows</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional workflows.',
        }),
      ]),
    ),
    Workflows: Type.Intersect([
      ListedWorkflowsSchema,
      Type.Any({
        description:
          'Returns the <code>Arn</code>, <code>WorkflowId</code>, and <code>Description</code> for each workflow.',
      }),
    ]),
  },
  { ref: 'ListWorkflowsResponse' },
)

export type ListWorkflowsResponse = Static<typeof ListWorkflowsResponseSchema>

export const ListWorkflowsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({ description: 'Specifies the maximum number of workflows to return.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            ' <code>ListWorkflows</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional workflows.',
        }),
      ]),
    ),
  },
  { ref: 'ListWorkflowsRequest' },
)

export type ListWorkflowsRequest = Static<typeof ListWorkflowsRequestSchema>

export const SendWorkflowStepStateResponseSchema = Type.Object(
  {},
  { ref: 'SendWorkflowStepStateResponse' },
)

export type SendWorkflowStepStateResponse = Static<typeof SendWorkflowStepStateResponseSchema>

export const CallbackTokenSchema = Type.String({
  ref: 'CallbackToken',
  pattern: '\\w+',
  minLength: 1,
  maxLength: 64,
})

export type CallbackToken = Static<typeof CallbackTokenSchema>

export const CustomStepStatusSchema = Type.Union(
  [Type.Literal('SUCCESS'), Type.Literal('FAILURE')],
  { ref: 'CustomStepStatus' },
)

export type CustomStepStatus = Static<typeof CustomStepStatusSchema>

export const SendWorkflowStepStateRequestSchema = Type.Object(
  {
    WorkflowId: Type.Intersect([
      WorkflowIdSchema,
      Type.Any({ description: 'A unique identifier for the workflow.' }),
    ]),
    ExecutionId: Type.Intersect([
      ExecutionIdSchema,
      Type.Any({ description: 'A unique identifier for the execution of a workflow.' }),
    ]),
    Token: Type.Intersect([
      CallbackTokenSchema,
      Type.Any({
        description:
          'Used to distinguish between multiple callbacks for multiple Lambda steps within the same execution.',
      }),
    ]),
    Status: Type.Intersect([
      CustomStepStatusSchema,
      Type.Any({ description: 'Indicates whether the specified step succeeded or failed.' }),
    ]),
  },
  { ref: 'SendWorkflowStepStateRequest' },
)

export type SendWorkflowStepStateRequest = Static<typeof SendWorkflowStepStateRequestSchema>

export const TransferIdSchema = Type.String({
  ref: 'TransferId',
  pattern: '^[0-9a-zA-Z./-]+$',
  minLength: 1,
  maxLength: 512,
})

export type TransferId = Static<typeof TransferIdSchema>

export const StartFileTransferResponseSchema = Type.Object(
  {
    TransferId: Type.Intersect([
      TransferIdSchema,
      Type.Any({ description: 'Returns the unique identifier for this file transfer. ' }),
    ]),
  },
  { ref: 'StartFileTransferResponse' },
)

export type StartFileTransferResponse = Static<typeof StartFileTransferResponseSchema>

export const FilePathSchema = Type.String({
  ref: 'FilePath',
  pattern: '^(.)+',
  minLength: 1,
  maxLength: 1024,
})

export type FilePath = Static<typeof FilePathSchema>

export const FilePathsSchema = Type.Array(FilePathSchema, {
  ref: 'FilePaths',
  minItems: 1,
  maxItems: 10,
})

export type FilePaths = Static<typeof FilePathsSchema>

export const StartFileTransferRequestSchema = Type.Object(
  {
    ConnectorId: Type.Intersect([
      ConnectorIdSchema,
      Type.Any({ description: 'The unique identifier for the connector. ' }),
    ]),
    SendFilePaths: Type.Intersect([
      FilePathsSchema,
      Type.Any({
        description:
          'An array of strings. Each string represents the absolute path for one outbound file transfer. For example, <code> <i>DOC-EXAMPLE-BUCKET</i>/<i>myfile.txt</i> </code>. ',
      }),
    ]),
  },
  { ref: 'StartFileTransferRequest' },
)

export type StartFileTransferRequest = Static<typeof StartFileTransferRequestSchema>

export const StartServerRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({ description: 'A system-assigned unique identifier for a server that you start.' }),
    ]),
  },
  { ref: 'StartServerRequest' },
)

export type StartServerRequest = Static<typeof StartServerRequestSchema>

export const StopServerRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description: 'A system-assigned unique identifier for a server that you stopped.',
      }),
    ]),
  },
  { ref: 'StopServerRequest' },
)

export type StopServerRequest = Static<typeof StopServerRequestSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'An Amazon Resource Name (ARN) for a specific Amazon Web Services resource, such as a server, user, or role.',
      }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'Key-value pairs assigned to ARNs that you can use to group and search for resources by type. You can attach this metadata to user accounts for any purpose.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const ResponseSchema = Type.String({ ref: 'Response' })

export type Response = Static<typeof ResponseSchema>

export const StatusCodeSchema = Type.Integer({ ref: 'StatusCode' })

export type StatusCode = Static<typeof StatusCodeSchema>

export const MessageSchema = Type.String({ ref: 'Message' })

export type Message = Static<typeof MessageSchema>

export const TestIdentityProviderResponseSchema = Type.Object(
  {
    Response: Type.Optional(
      Type.Intersect([
        ResponseSchema,
        Type.Any({ description: 'The response that is returned from your API Gateway.' }),
      ]),
    ),
    StatusCode: Type.Intersect([
      StatusCodeSchema,
      Type.Any({ description: 'The HTTP status code that is the response from your API Gateway.' }),
    ]),
    Message: Type.Optional(
      Type.Intersect([
        MessageSchema,
        Type.Any({
          description:
            '<p>A message that indicates whether the test was successful or not.</p> <note> <p>If an empty string is returned, the most likely cause is that the authentication failed due to an incorrect username or password.</p> </note>',
        }),
      ]),
    ),
    Url: Type.Intersect([
      UrlSchema,
      Type.Any({ description: 'The endpoint of the service used to authenticate a user.' }),
    ]),
  },
  { ref: 'TestIdentityProviderResponse' },
)

export type TestIdentityProviderResponse = Static<typeof TestIdentityProviderResponseSchema>

export const SourceIpSchema = Type.String({
  ref: 'SourceIp',
  pattern: '^\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$',
  maxLength: 32,
})

export type SourceIp = Static<typeof SourceIpSchema>

export const UserPasswordSchema = Type.String({ ref: 'UserPassword', maxLength: 1024 })

export type UserPassword = Static<typeof UserPasswordSchema>

export const TestIdentityProviderRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          "A system-assigned identifier for a specific server. That server's user authentication method is tested with a user name and password.",
      }),
    ]),
    ServerProtocol: Type.Optional(
      Type.Intersect([
        ProtocolSchema,
        Type.Any({
          description:
            '<p>The type of file transfer protocol to be tested.</p> <p>The available protocols are:</p> <ul> <li> <p>Secure Shell (SSH) File Transfer Protocol (SFTP)</p> </li> <li> <p>File Transfer Protocol Secure (FTPS)</p> </li> <li> <p>File Transfer Protocol (FTP)</p> </li> </ul>',
        }),
      ]),
    ),
    SourceIp: Type.Optional(
      Type.Intersect([
        SourceIpSchema,
        Type.Any({ description: 'The source IP address of the user account to be tested.' }),
      ]),
    ),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({ description: 'The name of the user account to be tested.' }),
    ]),
    UserPassword: Type.Optional(
      Type.Intersect([
        UserPasswordSchema,
        Type.Any({ description: 'The password of the user account to be tested.' }),
      ]),
    ),
  },
  { ref: 'TestIdentityProviderRequest' },
)

export type TestIdentityProviderRequest = Static<typeof TestIdentityProviderRequestSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys', minItems: 1, maxItems: 50 })

export type TagKeys = Static<typeof TagKeysSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    Arn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The value of the resource that will have the tag removed. An Amazon Resource Name (ARN) is an identifier for a specific Amazon Web Services resource, such as a server, user, or role.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({
        description:
          'TagKeys are key-value pairs assigned to ARNs that can be used to group and search for resources by type. This metadata can be attached to resources for any purpose.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAccessResponseSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({ description: 'The identifier of the server that the user is attached to.' }),
    ]),
    ExternalId: Type.Intersect([
      ExternalIdSchema,
      Type.Any({
        description:
          'The external identifier of the group whose users have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Amazon Web ServicesTransfer Family.',
      }),
    ]),
  },
  { ref: 'UpdateAccessResponse' },
)

export type UpdateAccessResponse = Static<typeof UpdateAccessResponseSchema>

export const UpdateAccessRequestSchema = Type.Object(
  {
    HomeDirectory: Type.Optional(
      Type.Intersect([
        HomeDirectorySchema,
        Type.Any({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
      ]),
    ),
    HomeDirectoryType: Type.Optional(
      Type.Intersect([
        HomeDirectoryTypeSchema,
        Type.Any({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
      ]),
    ),
    HomeDirectoryMappings: Type.Optional(
      Type.Intersect([
        HomeDirectoryMappingsSchema,
        Type.Any({
          description:
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web ServicesSecurity Token Service API Reference</i>.</p> </note>',
        }),
      ]),
    ),
    PosixProfile: Type.Optional(PosixProfileSchema),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
        }),
      ]),
    ),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
      }),
    ]),
    ExternalId: Type.Intersect([
      ExternalIdSchema,
      Type.Any({
        description:
          '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      }),
    ]),
  },
  { ref: 'UpdateAccessRequest' },
)

export type UpdateAccessRequest = Static<typeof UpdateAccessRequestSchema>

export const UpdateAgreementResponseSchema = Type.Object(
  {
    AgreementId: Type.Intersect([
      AgreementIdSchema,
      Type.Any({
        description:
          'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      }),
    ]),
  },
  { ref: 'UpdateAgreementResponse' },
)

export type UpdateAgreementResponse = Static<typeof UpdateAgreementResponseSchema>

export const UpdateAgreementRequestSchema = Type.Object(
  {
    AgreementId: Type.Intersect([
      AgreementIdSchema,
      Type.Any({
        description:
          'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      }),
    ]),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server instance. This is the specific server that the agreement uses.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'To replace the existing description, provide a short description for the agreement. ',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AgreementStatusTypeSchema,
        Type.Any({
          description:
            'You can update the status for the agreement, either activating an inactive agreement or the reverse.',
        }),
      ]),
    ),
    LocalProfileId: Type.Optional(
      Type.Intersect([
        ProfileIdSchema,
        Type.Any({
          description:
            '<p>A unique identifier for the AS2 local profile.</p> <p>To change the local profile identifier, provide a new value here.</p>',
        }),
      ]),
    ),
    PartnerProfileId: Type.Optional(
      Type.Intersect([
        ProfileIdSchema,
        Type.Any({
          description:
            'A unique identifier for the partner profile. To change the partner profile identifier, provide a new value here.',
        }),
      ]),
    ),
    BaseDirectory: Type.Optional(
      Type.Intersect([
        HomeDirectorySchema,
        Type.Any({
          description:
            'To change the landing directory (folder) for files that are transferred, provide the bucket folder that you want to use; for example, <code>/<i>DOC-EXAMPLE-BUCKET</i>/<i>home</i>/<i>mydirectory</i> </code>.',
        }),
      ]),
    ),
    AccessRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAgreementRequest' },
)

export type UpdateAgreementRequest = Static<typeof UpdateAgreementRequestSchema>

export const UpdateCertificateResponseSchema = Type.Object(
  {
    CertificateId: Type.Intersect([
      CertificateIdSchema,
      Type.Any({
        description: 'Returns the identifier of the certificate object that you are updating.',
      }),
    ]),
  },
  { ref: 'UpdateCertificateResponse' },
)

export type UpdateCertificateResponse = Static<typeof UpdateCertificateResponseSchema>

export const UpdateCertificateRequestSchema = Type.Object(
  {
    CertificateId: Type.Intersect([
      CertificateIdSchema,
      Type.Any({ description: 'The identifier of the certificate object that you are updating.' }),
    ]),
    ActiveDate: Type.Optional(
      Type.Intersect([
        CertDateSchema,
        Type.Any({
          description: 'An optional date that specifies when the certificate becomes active.',
        }),
      ]),
    ),
    InactiveDate: Type.Optional(
      Type.Intersect([
        CertDateSchema,
        Type.Any({
          description: 'An optional date that specifies when the certificate becomes inactive.',
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({ description: 'A short description to help identify the certificate.' }),
      ]),
    ),
  },
  { ref: 'UpdateCertificateRequest' },
)

export type UpdateCertificateRequest = Static<typeof UpdateCertificateRequestSchema>

export const UpdateConnectorResponseSchema = Type.Object(
  {
    ConnectorId: Type.Intersect([
      ConnectorIdSchema,
      Type.Any({
        description: 'Returns the identifier of the connector object that you are updating.',
      }),
    ]),
  },
  { ref: 'UpdateConnectorResponse' },
)

export type UpdateConnectorResponse = Static<typeof UpdateConnectorResponseSchema>

export const UpdateConnectorRequestSchema = Type.Object(
  {
    ConnectorId: Type.Intersect([
      ConnectorIdSchema,
      Type.Any({ description: 'The unique identifier for the connector.' }),
    ]),
    Url: Type.Optional(
      Type.Intersect([
        UrlSchema,
        Type.Any({ description: "The URL of the partner's AS2 endpoint." }),
      ]),
    ),
    As2Config: Type.Optional(
      Type.Intersect([
        As2ConnectorConfigSchema,
        Type.Any({
          description: 'A structure that contains the parameters for a connector object.',
        }),
      ]),
    ),
    AccessRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
        }),
      ]),
    ),
    LoggingRole: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateConnectorRequest' },
)

export type UpdateConnectorRequest = Static<typeof UpdateConnectorRequestSchema>

export const UpdateHostKeyResponseSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'Returns the server identifier for the server that contains the updated host key.',
      }),
    ]),
    HostKeyId: Type.Intersect([
      HostKeyIdSchema,
      Type.Any({ description: 'Returns the host key identifier for the updated host key.' }),
    ]),
  },
  { ref: 'UpdateHostKeyResponse' },
)

export type UpdateHostKeyResponse = Static<typeof UpdateHostKeyResponseSchema>

export const UpdateHostKeyRequestSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'The identifier of the server that contains the host key that you are updating.',
      }),
    ]),
    HostKeyId: Type.Intersect([
      HostKeyIdSchema,
      Type.Any({ description: 'The identifier of the host key that you are updating.' }),
    ]),
    Description: Type.Intersect([
      HostKeyDescriptionSchema,
      Type.Any({ description: 'An updated description for the host key.' }),
    ]),
  },
  { ref: 'UpdateHostKeyRequest' },
)

export type UpdateHostKeyRequest = Static<typeof UpdateHostKeyRequestSchema>

export const UpdateProfileResponseSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      ProfileIdSchema,
      Type.Any({ description: "Returns the identifier for the profile that's being updated." }),
    ]),
  },
  { ref: 'UpdateProfileResponse' },
)

export type UpdateProfileResponse = Static<typeof UpdateProfileResponseSchema>

export const UpdateProfileRequestSchema = Type.Object(
  {
    ProfileId: Type.Intersect([
      ProfileIdSchema,
      Type.Any({ description: 'The identifier of the profile object that you are updating.' }),
    ]),
    CertificateIds: Type.Optional(
      Type.Intersect([
        CertificateIdsSchema,
        Type.Any({
          description:
            'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateProfileRequest' },
)

export type UpdateProfileRequest = Static<typeof UpdateProfileRequestSchema>

export const UpdateServerResponseSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server that the user account is assigned to.',
      }),
    ]),
  },
  { ref: 'UpdateServerResponse' },
)

export type UpdateServerResponse = Static<typeof UpdateServerResponseSchema>

export const NullableRoleSchema = Type.String({
  ref: 'NullableRole',
  pattern: '^$|arn:.*role/.*',
  maxLength: 2048,
})

export type NullableRole = Static<typeof NullableRoleSchema>

export const UpdateServerRequestSchema = Type.Object(
  {
    Certificate: Type.Optional(
      Type.Intersect([
        CertificateSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon Web ServicesCertificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.</p> <p>To request a new public certificate, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>To import an existing certificate into ACM, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates into ACM</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>To request a private certificate to use FTPS through private IP addresses, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-private.html">Request a private certificate</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>Certificates with the following cryptographic algorithms and key sizes are supported:</p> <ul> <li> <p>2048-bit RSA (RSA_2048)</p> </li> <li> <p>4096-bit RSA (RSA_4096)</p> </li> <li> <p>Elliptic Prime Curve 256 bit (EC_prime256v1)</p> </li> <li> <p>Elliptic Prime Curve 384 bit (EC_secp384r1)</p> </li> <li> <p>Elliptic Prime Curve 521 bit (EC_secp521r1)</p> </li> </ul> <note> <p>The certificate must be a valid SSL/TLS X.509 version 3 certificate with FQDN or IP address specified and information about the issuer.</p> </note>',
        }),
      ]),
    ),
    ProtocolDetails: Type.Optional(
      Type.Intersect([
        ProtocolDetailsSchema,
        Type.Any({
          description:
            '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
        }),
      ]),
    ),
    EndpointDetails: Type.Optional(
      Type.Intersect([
        EndpointDetailsSchema,
        Type.Any({
          description:
            "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        EndpointTypeSchema,
        Type.Any({
          description:
            "<p>The type of endpoint that you want your server to use. You can choose to make your server's endpoint publicly accessible (PUBLIC) or host it inside your VPC. With an endpoint that is hosted in a VPC, you can restrict access to your server and resources only within your VPC or choose to make it internet facing by attaching Elastic IP addresses directly to it.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> <p>It is recommended that you use <code>VPC</code> as the <code>EndpointType</code>. With this endpoint type, you have the option to directly associate up to three Elastic IPv4 addresses (BYO IP included) with your server's endpoint and use VPC security groups to restrict traffic by the client's public IP address. This is not possible with <code>EndpointType</code> set to <code>VPC_ENDPOINT</code>.</p> </note>",
        }),
      ]),
    ),
    HostKey: Type.Optional(
      Type.Intersect([
        HostKeySchema,
        Type.Any({
          description:
            '<p>The RSA, ECDSA, or ED25519 private key to use for your SFTP-enabled server. You can add multiple host keys, in case you want to rotate keys, or have a set of active keys that use different algorithms.</p> <p>Use the following command to generate an RSA 2048 bit key with no passphrase:</p> <p> <code>ssh-keygen -t rsa -b 2048 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Use a minimum value of 2048 for the <code>-b</code> option. You can create a stronger key by using 3072 or 4096.</p> <p>Use the following command to generate an ECDSA 256 bit key with no passphrase:</p> <p> <code>ssh-keygen -t ecdsa -b 256 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Valid values for the <code>-b</code> option for ECDSA are 256, 384, and 521.</p> <p>Use the following command to generate an ED25519 key with no passphrase:</p> <p> <code>ssh-keygen -t ed25519 -N "" -f my-new-server-key</code>.</p> <p>For all of these commands, you can replace <i>my-new-server-key</i> with a string of your choice.</p> <important> <p>If you aren\'t planning to migrate existing users from an existing SFTP-enabled server to a new server, don\'t update the host key. Accidentally changing a server\'s host key can be disruptive.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/edit-server-config.html#configuring-servers-change-host-key">Manage host keys for your SFTP-enabled server</a> in the <i>Transfer Family User Guide</i>.</p>',
        }),
      ]),
    ),
    IdentityProviderDetails: Type.Optional(
      Type.Intersect([
        IdentityProviderDetailsSchema,
        Type.Any({
          description:
            "An array containing all of the information required to call a customer's authentication API method.",
        }),
      ]),
    ),
    LoggingRole: Type.Optional(
      Type.Intersect([
        NullableRoleSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
        }),
      ]),
    ),
    PostAuthenticationLoginBanner: Type.Optional(
      Type.Intersect([
        PostAuthenticationLoginBannerSchema,
        Type.Any({
          description:
            '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
        }),
      ]),
    ),
    PreAuthenticationLoginBanner: Type.Optional(
      Type.Intersect([
        PreAuthenticationLoginBannerSchema,
        Type.Any({
          description:
            '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
        }),
      ]),
    ),
    Protocols: Type.Optional(
      Type.Intersect([
        ProtocolsSchema,
        Type.Any({
          description:
            "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
        }),
      ]),
    ),
    SecurityPolicyName: Type.Optional(
      Type.Intersect([
        SecurityPolicyNameSchema,
        Type.Any({
          description: 'Specifies the name of the security policy that is attached to the server.',
        }),
      ]),
    ),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server instance that the user account is assigned to.',
      }),
    ]),
    WorkflowDetails: Type.Optional(
      Type.Intersect([
        WorkflowDetailsSchema,
        Type.Any({
          description:
            "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p> <p>To remove an associated workflow from a server, you can provide an empty <code>OnUpload</code> object, as in the following example.</p> <p> <code>aws transfer update-server --server-id s-01234567890abcdef --workflow-details '{\"OnUpload\":[]}'</code> </p>",
        }),
      ]),
    ),
  },
  { ref: 'UpdateServerRequest' },
)

export type UpdateServerRequest = Static<typeof UpdateServerRequestSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const UpdateUserResponseSchema = Type.Object(
  {
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server instance that the user account is assigned to.',
      }),
    ]),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description:
          'The unique identifier for a user that is assigned to a server instance that was specified in the request.',
      }),
    ]),
  },
  {
    ref: 'UpdateUserResponse',
    description:
      " <code>UpdateUserResponse</code> returns the user name and identifier for the request to update a user's properties.",
  },
)

export type UpdateUserResponse = Static<typeof UpdateUserResponseSchema>

export const UpdateUserRequestSchema = Type.Object(
  {
    HomeDirectory: Type.Optional(
      Type.Intersect([
        HomeDirectorySchema,
        Type.Any({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
      ]),
    ),
    HomeDirectoryType: Type.Optional(
      Type.Intersect([
        HomeDirectoryTypeSchema,
        Type.Any({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
      ]),
    ),
    HomeDirectoryMappings: Type.Optional(
      Type.Intersect([
        HomeDirectoryMappingsSchema,
        Type.Any({
          description:
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the HomeDirectory parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        }),
      ]),
    ),
    Policy: Type.Optional(
      Type.Intersect([
        PolicySchema,
        Type.Any({
          description:
            '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy">Creating a session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web Services Security Token Service API Reference</i>.</p> </note>',
        }),
      ]),
    ),
    PosixProfile: Type.Optional(
      Type.Intersect([
        PosixProfileSchema,
        Type.Any({
          description:
            "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon Elastic File Systems (Amazon EFS). The POSIX permissions that are set on files and directories in your file system determines the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        RoleSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
        }),
      ]),
    ),
    ServerId: Type.Intersect([
      ServerIdSchema,
      Type.Any({
        description:
          'A system-assigned unique identifier for a server instance that the user account is assigned to.',
      }),
    ]),
    UserName: Type.Intersect([
      UserNameSchema,
      Type.Any({
        description:
          "A unique string that identifies a user and is associated with a server as specified by the <code>ServerId</code>. This user name must be a minimum of 3 and a maximum of 100 characters long. The following are valid characters: a-z, A-Z, 0-9, underscore '_', hyphen '-', period '.', and at sign '@'. The user name can't start with a hyphen, period, or at sign.",
      }),
    ]),
  },
  { ref: 'UpdateUserRequest' },
)

export type UpdateUserRequest = Static<typeof UpdateUserRequestSchema>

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
