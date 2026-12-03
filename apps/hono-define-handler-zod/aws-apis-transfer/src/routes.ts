import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ServerIdSchema = z
  .string()
  .regex(/^s-([0-9a-f]{17})$/)
  .length(19)

export type ServerId = z.infer<typeof ServerIdSchema>

export const ExternalIdSchema = z
  .string()
  .regex(/^S-1-[\d-]+$/)
  .min(1)
  .max(256)

export type ExternalId = z.infer<typeof ExternalIdSchema>

export const CreateAccessResponseSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z.any().meta({ description: 'The identifier of the server that the user is attached to.' }),
  ),
  ExternalId: z.intersection(
    ExternalIdSchema,
    z
      .any()
      .meta({
        description:
          'The external identifier of the group whose users have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family.',
      }),
  ),
})

export type CreateAccessResponse = z.infer<typeof CreateAccessResponseSchema>

export const HomeDirectorySchema = z
  .string()
  .regex(/^$|\/.*/)
  .max(1024)

export type HomeDirectory = z.infer<typeof HomeDirectorySchema>

export const HomeDirectoryTypeSchema = z.enum(['PATH', 'LOGICAL'])

export type HomeDirectoryType = z.infer<typeof HomeDirectoryTypeSchema>

export const MapEntrySchema = z.string().regex(/^\/.*/).max(1024)

export type MapEntry = z.infer<typeof MapEntrySchema>

export const MapTargetSchema = z.string().regex(/^\/.*/).max(1024)

export type MapTarget = z.infer<typeof MapTargetSchema>

export const HomeDirectoryMapEntrySchema = z
  .object({
    Entry: z.intersection(
      MapEntrySchema,
      z.any().meta({ description: 'Represents an entry for <code>HomeDirectoryMappings</code>.' }),
    ),
    Target: z.intersection(
      MapTargetSchema,
      z
        .any()
        .meta({
          description:
            'Represents the map target that is used in a <code>HomeDirectorymapEntry</code>.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Represents an object that contains entries and targets for <code>HomeDirectoryMappings</code>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
  })

export type HomeDirectoryMapEntry = z.infer<typeof HomeDirectoryMapEntrySchema>

export const HomeDirectoryMappingsSchema = z.array(HomeDirectoryMapEntrySchema).min(1).max(50)

export type HomeDirectoryMappings = z.infer<typeof HomeDirectoryMappingsSchema>

export const PolicySchema = z.string().max(2048)

export type Policy = z.infer<typeof PolicySchema>

export const PosixIdSchema = z.int().min(0).max(4294967295)

export type PosixId = z.infer<typeof PosixIdSchema>

export const SecondaryGidsSchema = z.array(PosixIdSchema).min(0).max(16)

export type SecondaryGids = z.infer<typeof SecondaryGidsSchema>

export const PosixProfileSchema = z
  .object({
    Uid: z.intersection(
      PosixIdSchema,
      z.any().meta({ description: 'The POSIX user ID used for all EFS operations by this user.' }),
    ),
    Gid: z.intersection(
      PosixIdSchema,
      z.any().meta({ description: 'The POSIX group ID used for all EFS operations by this user.' }),
    ),
    SecondaryGids: z
      .intersection(
        SecondaryGidsSchema,
        z
          .any()
          .meta({
            description: 'The secondary POSIX group IDs used for all EFS operations by this user.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon EFS file systems. The POSIX permissions that are set on files and directories in your file system determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
  })

export type PosixProfile = z.infer<typeof PosixProfileSchema>

export const RoleSchema = z
  .string()
  .regex(/arn:.*role\/.*/)
  .min(20)
  .max(2048)

export type Role = z.infer<typeof RoleSchema>

export const CreateAccessRequestSchema = z.object({
  HomeDirectory: z
    .intersection(
      HomeDirectorySchema,
      z
        .any()
        .meta({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
    )
    .exactOptional(),
  HomeDirectoryType: z
    .intersection(
      HomeDirectoryTypeSchema,
      z
        .any()
        .meta({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
    )
    .exactOptional(),
  HomeDirectoryMappings: z
    .intersection(
      HomeDirectoryMappingsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        }),
    )
    .exactOptional(),
  Policy: z
    .intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Security Token Service API Reference</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  PosixProfile: PosixProfileSchema.exactOptional(),
  Role: z.intersection(
    RoleSchema,
    z
      .any()
      .meta({
        description:
          "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
      }),
  ),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
      }),
  ),
  ExternalId: z.intersection(
    ExternalIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      }),
  ),
})

export type CreateAccessRequest = z.infer<typeof CreateAccessRequestSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const InternalServiceErrorSchema = z.any()

export type InternalServiceError = z.infer<typeof InternalServiceErrorSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const ResourceExistsExceptionSchema = z.any()

export type ResourceExistsException = z.infer<typeof ResourceExistsExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const AgreementIdSchema = z
  .string()
  .regex(/^a-([0-9a-f]{17})$/)
  .length(19)

export type AgreementId = z.infer<typeof AgreementIdSchema>

export const CreateAgreementResponseSchema = z.object({
  AgreementId: z.intersection(
    AgreementIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the agreement. Use this ID for deleting, or updating an agreement, as well as in any other API calls that require that you specify the agreement ID.',
      }),
  ),
})

export type CreateAgreementResponse = z.infer<typeof CreateAgreementResponseSchema>

export const DescriptionSchema = z
  .string()
  .regex(/^[\p{Graph}]+/u)
  .min(1)
  .max(200)

export type Description = z.infer<typeof DescriptionSchema>

export const ProfileIdSchema = z
  .string()
  .regex(/^p-([0-9a-f]{17})$/)
  .length(19)

export type ProfileId = z.infer<typeof ProfileIdSchema>

export const AgreementStatusTypeSchema = z.enum(['ACTIVE', 'INACTIVE'])

export type AgreementStatusType = z.infer<typeof AgreementStatusTypeSchema>

export const TagKeySchema = z.string().max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'The name assigned to the tag that you create.' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description: 'Contains one or more values that you assigned to the key name you create.',
        }),
    ),
  })
  .meta({
    description:
      'Creates a key-value pair for a specific resource. Tags are metadata that you can use to search for and group a resource for various purposes. You can apply tags to servers, users, and roles. A tag key can take more than one value. For example, to group servers for accounting purposes, you might create a tag called <code>Group</code> and assign the values <code>Research</code> and <code>Accounting</code> to that group.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema).min(1).max(50)

export type Tags = z.infer<typeof TagsSchema>

export const CreateAgreementRequestSchema = z.object({
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A name or short description to identify the agreement. ' }),
    )
    .exactOptional(),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server instance. This is the specific server that the agreement uses.',
      }),
  ),
  LocalProfileId: z.intersection(
    ProfileIdSchema,
    z.any().meta({ description: 'A unique identifier for the AS2 local profile.' }),
  ),
  PartnerProfileId: z.intersection(
    ProfileIdSchema,
    z
      .any()
      .meta({ description: 'A unique identifier for the partner profile used in the agreement.' }),
  ),
  BaseDirectory: z.intersection(
    HomeDirectorySchema,
    z
      .any()
      .meta({
        description:
          '<p>The landing directory (folder) for files transferred by using the AS2 protocol.</p> <p>A <code>BaseDirectory</code> example is <code>/DOC-EXAMPLE-BUCKET/home/mydirectory</code>.</p>',
      }),
  ),
  AccessRole: z.intersection(
    RoleSchema,
    z
      .any()
      .meta({
        description:
          'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
      }),
  ),
  Status: z
    .intersection(
      AgreementStatusTypeSchema,
      z
        .any()
        .meta({
          description:
            'The status of the agreement. The agreement can be either <code>ACTIVE</code> or <code>INACTIVE</code>.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description: 'Key-value pairs that can be used to group and search for agreements.',
        }),
    )
    .exactOptional(),
})

export type CreateAgreementRequest = z.infer<typeof CreateAgreementRequestSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ConnectorIdSchema = z
  .string()
  .regex(/^c-([0-9a-f]{17})$/)
  .length(19)

export type ConnectorId = z.infer<typeof ConnectorIdSchema>

export const CreateConnectorResponseSchema = z.object({
  ConnectorId: z.intersection(
    ConnectorIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the connector, returned after the API call succeeds.',
      }),
  ),
})

export type CreateConnectorResponse = z.infer<typeof CreateConnectorResponseSchema>

export const UrlSchema = z.string().max(255)

export type Url = z.infer<typeof UrlSchema>

export const MessageSubjectSchema = z
  .string()
  .regex(/^[\p{Print}\p{Blank}]+/u)
  .min(1)
  .max(1024)

export type MessageSubject = z.infer<typeof MessageSubjectSchema>

export const CompressionEnumSchema = z.enum(['ZLIB', 'DISABLED'])

export type CompressionEnum = z.infer<typeof CompressionEnumSchema>

export const EncryptionAlgSchema = z.enum(['AES128_CBC', 'AES192_CBC', 'AES256_CBC', 'NONE'])

export type EncryptionAlg = z.infer<typeof EncryptionAlgSchema>

export const SigningAlgSchema = z.enum(['SHA256', 'SHA384', 'SHA512', 'SHA1', 'NONE'])

export type SigningAlg = z.infer<typeof SigningAlgSchema>

export const MdnSigningAlgSchema = z.enum(['SHA256', 'SHA384', 'SHA512', 'SHA1', 'NONE', 'DEFAULT'])

export type MdnSigningAlg = z.infer<typeof MdnSigningAlgSchema>

export const MdnResponseSchema = z.enum(['SYNC', 'NONE'])

export type MdnResponse = z.infer<typeof MdnResponseSchema>

export const As2ConnectorConfigSchema = z
  .object({
    LocalProfileId: z
      .intersection(
        ProfileIdSchema,
        z.any().meta({ description: 'A unique identifier for the AS2 local profile.' }),
      )
      .exactOptional(),
    PartnerProfileId: z
      .intersection(
        ProfileIdSchema,
        z
          .any()
          .meta({ description: 'A unique identifier for the partner profile for the connector.' }),
      )
      .exactOptional(),
    MessageSubject: z
      .intersection(
        MessageSubjectSchema,
        z
          .any()
          .meta({
            description:
              'Used as the <code>Subject</code> HTTP header attribute in AS2 messages that are being sent with the connector.',
          }),
      )
      .exactOptional(),
    Compression: z
      .intersection(
        CompressionEnumSchema,
        z.any().meta({ description: 'Specifies whether the AS2 file is compressed.' }),
      )
      .exactOptional(),
    EncryptionAlgorithm: z
      .intersection(
        EncryptionAlgSchema,
        z
          .any()
          .meta({
            description:
              '<p>The algorithm that is used to encrypt the file.</p> <note> <p>You can only specify <code>NONE</code> if the URL for your connector uses HTTPS. This ensures that no traffic is sent in clear text.</p> </note>',
          }),
      )
      .exactOptional(),
    SigningAlgorithm: z
      .intersection(
        SigningAlgSchema,
        z
          .any()
          .meta({
            description:
              'The algorithm that is used to sign the AS2 messages sent with the connector.',
          }),
      )
      .exactOptional(),
    MdnSigningAlgorithm: z
      .intersection(
        MdnSigningAlgSchema,
        z
          .any()
          .meta({
            description:
              '<p>The signing algorithm for the MDN response.</p> <note> <p>If set to DEFAULT (or not set at all), the value for <code>SigningAlgorithm</code> is used.</p> </note>',
          }),
      )
      .exactOptional(),
    MdnResponse: z
      .intersection(
        MdnResponseSchema,
        z
          .any()
          .meta({
            description:
              '<p>Used for outbound requests (from an Transfer Family server to a partner AS2 server) to determine whether the partner response for transfers is synchronous or asynchronous. Specify either of the following values:</p> <ul> <li> <p> <code>SYNC</code>: The system expects a synchronous MDN response, confirming that the file was transferred successfully (or not).</p> </li> <li> <p> <code>NONE</code>: Specifies that no MDN response is required.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the details for a connector object. The connector object is used for AS2 outbound processes, to connect the Transfer Family customer with the trading partner.',
  })

export type As2ConnectorConfig = z.infer<typeof As2ConnectorConfigSchema>

export const CreateConnectorRequestSchema = z.object({
  Url: z.intersection(
    UrlSchema,
    z.any().meta({ description: "The URL of the partner's AS2 endpoint." }),
  ),
  As2Config: z.intersection(
    As2ConnectorConfigSchema,
    z
      .any()
      .meta({ description: 'A structure that contains the parameters for a connector object.' }),
  ),
  AccessRole: z.intersection(
    RoleSchema,
    z
      .any()
      .meta({
        description:
          'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
      }),
  ),
  LoggingRole: z
    .intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Key-value pairs that can be used to group and search for connectors. Tags are metadata attached to connectors for any purpose.',
        }),
    )
    .exactOptional(),
})

export type CreateConnectorRequest = z.infer<typeof CreateConnectorRequestSchema>

export const CreateProfileResponseSchema = z.object({
  ProfileId: z.intersection(
    ProfileIdSchema,
    z
      .any()
      .meta({
        description:
          'The unique identifier for the AS2 profile, returned after the API call succeeds.',
      }),
  ),
})

export type CreateProfileResponse = z.infer<typeof CreateProfileResponseSchema>

export const As2IdSchema = z
  .string()
  .regex(/^[\p{Print}\s]*/u)
  .min(1)
  .max(128)

export type As2Id = z.infer<typeof As2IdSchema>

export const ProfileTypeSchema = z.enum(['LOCAL', 'PARTNER'])

export type ProfileType = z.infer<typeof ProfileTypeSchema>

export const CertificateIdSchema = z
  .string()
  .regex(/^cert-([0-9a-f]{17})$/)
  .length(22)

export type CertificateId = z.infer<typeof CertificateIdSchema>

export const CertificateIdsSchema = z.array(CertificateIdSchema)

export type CertificateIds = z.infer<typeof CertificateIdsSchema>

export const CreateProfileRequestSchema = z.object({
  As2Id: z.intersection(
    As2IdSchema,
    z
      .any()
      .meta({
        description:
          'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
      }),
  ),
  ProfileType: z.intersection(
    ProfileTypeSchema,
    z
      .any()
      .meta({
        description:
          '<p>Determines the type of profile to create:</p> <ul> <li> <p>Specify <code>LOCAL</code> to create a local profile. A local profile represents the AS2-enabled Transfer Family server organization or party.</p> </li> <li> <p>Specify <code>PARTNER</code> to create a partner profile. A partner profile represents a remote organization, external to Transfer Family.</p> </li> </ul>',
      }),
  ),
  CertificateIds: z
    .intersection(
      CertificateIdsSchema,
      z
        .any()
        .meta({
          description:
            'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description: 'Key-value pairs that can be used to group and search for AS2 profiles.',
        }),
    )
    .exactOptional(),
})

export type CreateProfileRequest = z.infer<typeof CreateProfileRequestSchema>

export const CreateServerResponseSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z.any().meta({ description: 'The service-assigned identifier of the server that is created.' }),
  ),
})

export type CreateServerResponse = z.infer<typeof CreateServerResponseSchema>

export const CertificateSchema = z.string().max(1600)

export type Certificate = z.infer<typeof CertificateSchema>

export const DomainSchema = z.enum(['S3', 'EFS'])

export type Domain = z.infer<typeof DomainSchema>

export const AddressAllocationIdSchema = z.string()

export type AddressAllocationId = z.infer<typeof AddressAllocationIdSchema>

export const AddressAllocationIdsSchema = z.array(AddressAllocationIdSchema)

export type AddressAllocationIds = z.infer<typeof AddressAllocationIdsSchema>

export const SubnetIdSchema = z.string()

export type SubnetId = z.infer<typeof SubnetIdSchema>

export const SubnetIdsSchema = z.array(SubnetIdSchema)

export type SubnetIds = z.infer<typeof SubnetIdsSchema>

export const VpcEndpointIdSchema = z
  .string()
  .regex(/^vpce-[0-9a-f]{17}$/)
  .length(22)

export type VpcEndpointId = z.infer<typeof VpcEndpointIdSchema>

export const VpcIdSchema = z.string()

export type VpcId = z.infer<typeof VpcIdSchema>

export const SecurityGroupIdSchema = z
  .string()
  .regex(/^sg-[0-9a-f]{8,17}$/)
  .min(11)
  .max(20)

export type SecurityGroupId = z.infer<typeof SecurityGroupIdSchema>

export const SecurityGroupIdsSchema = z.array(SecurityGroupIdSchema)

export type SecurityGroupIds = z.infer<typeof SecurityGroupIdsSchema>

export const EndpointDetailsSchema = z
  .object({
    AddressAllocationIds: z
      .intersection(
        AddressAllocationIdsSchema,
        z
          .any()
          .meta({
            description:
              "<p>A list of address allocation IDs that are required to attach an Elastic IP address to your server's endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code> and it is only valid in the <code>UpdateServer</code> API.</p> </note>",
          }),
      )
      .exactOptional(),
    SubnetIds: z
      .intersection(
        SubnetIdsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of subnet IDs that are required to host your server endpoint in your VPC.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> </note>',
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
              '<p>The identifier of the VPC endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC_ENDPOINT</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> </note>',
          }),
      )
      .exactOptional(),
    VpcId: z
      .intersection(
        VpcIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>The VPC identifier of the VPC in which a server's endpoint will be hosted.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> </note>",
          }),
      )
      .exactOptional(),
    SecurityGroupIds: z
      .intersection(
        SecurityGroupIdsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of security groups IDs that are available to attach to your server\'s endpoint.</p> <note> <p>This property can only be set when <code>EndpointType</code> is set to <code>VPC</code>.</p> <p>You can edit the <code>SecurityGroupIds</code> property in the <a href="https://docs.aws.amazon.com/transfer/latest/userguide/API_UpdateServer.html">UpdateServer</a> API only if you are changing the <code>EndpointType</code> from <code>PUBLIC</code> or <code>VPC_ENDPOINT</code> to <code>VPC</code>. To change security groups associated with your server\'s VPC endpoint after creation, use the Amazon EC2 <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyVpcEndpoint.html">ModifyVpcEndpoint</a> API.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>The virtual private cloud (VPC) endpoint settings that are configured for your file transfer protocol-enabled server. With a VPC endpoint, you can restrict access to your server and resources only within your VPC. To control incoming internet traffic, invoke the <code>UpdateServer</code> API and attach an Elastic IP address to your server's endpoint.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> </note>",
  })

export type EndpointDetails = z.infer<typeof EndpointDetailsSchema>

export const EndpointTypeSchema = z.enum(['PUBLIC', 'VPC', 'VPC_ENDPOINT'])

export type EndpointType = z.infer<typeof EndpointTypeSchema>

export const HostKeySchema = z.string().max(4096)

export type HostKey = z.infer<typeof HostKeySchema>

export const DirectoryIdSchema = z
  .string()
  .regex(/^d-[0-9a-f]{10}$/)
  .length(12)

export type DirectoryId = z.infer<typeof DirectoryIdSchema>

export const FunctionSchema = z
  .string()
  .regex(/^arn:[a-z-]+:lambda:.*$/)
  .min(1)
  .max(170)

export type Function = z.infer<typeof FunctionSchema>

export const IdentityProviderDetailsSchema = z
  .object({
    Url: z
      .intersection(
        UrlSchema,
        z
          .any()
          .meta({
            description:
              'Provides the location of the service endpoint used to authenticate users.',
          }),
      )
      .exactOptional(),
    InvocationRole: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              'Provides the type of <code>InvocationRole</code> used to authenticate the user account.',
          }),
      )
      .exactOptional(),
    DirectoryId: z
      .intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of the Directory Service directory that you want to stop sharing.',
          }),
      )
      .exactOptional(),
    Function: z
      .intersection(
        FunctionSchema,
        z
          .any()
          .meta({ description: 'The ARN for a lambda function to use for the Identity provider.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Returns information related to the type of user authentication that is in use for a file transfer protocol-enabled server's users. A server can have only one method of authentication.",
  })

export type IdentityProviderDetails = z.infer<typeof IdentityProviderDetailsSchema>

export const IdentityProviderTypeSchema = z
  .enum(['SERVICE_MANAGED', 'API_GATEWAY', 'AWS_DIRECTORY_SERVICE', 'AWS_LAMBDA'])
  .meta({
    description:
      "Returns information related to the type of user authentication that is in use for a file transfer protocol-enabled server's users. For <code>AWS_DIRECTORY_SERVICE</code> or <code>SERVICE_MANAGED</code> authentication, the Secure Shell (SSH) public keys are stored with a user on the server instance. For <code>API_GATEWAY</code> authentication, your custom authentication method is implemented by using an API call. The server can have only one method of authentication.",
  })

export type IdentityProviderType = z.infer<typeof IdentityProviderTypeSchema>

export const PostAuthenticationLoginBannerSchema = z
  .string()
  .regex(/[\x09-\x0D\x20-\x7E]*/)
  .max(512)

export type PostAuthenticationLoginBanner = z.infer<typeof PostAuthenticationLoginBannerSchema>

export const PreAuthenticationLoginBannerSchema = z
  .string()
  .regex(/[\x09-\x0D\x20-\x7E]*/)
  .max(512)

export type PreAuthenticationLoginBanner = z.infer<typeof PreAuthenticationLoginBannerSchema>

export const ProtocolSchema = z.enum(['SFTP', 'FTP', 'FTPS', 'AS2'])

export type Protocol = z.infer<typeof ProtocolSchema>

export const ProtocolsSchema = z.array(ProtocolSchema).min(1).max(4)

export type Protocols = z.infer<typeof ProtocolsSchema>

export const PassiveIpSchema = z.string().max(15)

export type PassiveIp = z.infer<typeof PassiveIpSchema>

export const TlsSessionResumptionModeSchema = z.enum(['DISABLED', 'ENABLED', 'ENFORCED'])

export type TlsSessionResumptionMode = z.infer<typeof TlsSessionResumptionModeSchema>

export const SetStatOptionSchema = z.enum(['DEFAULT', 'ENABLE_NO_OP'])

export type SetStatOption = z.infer<typeof SetStatOptionSchema>

export const As2TransportSchema = z.literal('HTTP')

export type As2Transport = z.infer<typeof As2TransportSchema>

export const As2TransportsSchema = z.array(As2TransportSchema).length(1)

export type As2Transports = z.infer<typeof As2TransportsSchema>

export const ProtocolDetailsSchema = z
  .object({
    PassiveIp: z
      .intersection(
        PassiveIpSchema,
        z
          .any()
          .meta({
            description:
              '<p> Indicates passive mode, for FTP and FTPS protocols. Enter a single IPv4 address, such as the public IP address of a firewall, router, or load balancer. For example: </p> <p> <code>aws transfer update-server --protocol-details PassiveIp=0.0.0.0</code> </p> <p>Replace <code>0.0.0.0</code> in the example above with the actual IP address you want to use.</p> <note> <p> If you change the <code>PassiveIp</code> value, you must stop and then restart your Transfer Family server for the change to take effect. For details on using passive mode (PASV) in a NAT environment, see <a href="http://aws.amazon.com/blogs/storage/configuring-your-ftps-server-behind-a-firewall-or-nat-with-aws-transfer-family/">Configuring your FTPS server behind a firewall or NAT with Transfer Family</a>. </p> </note> <p> <i>Special values</i> </p> <p>The <code>AUTO</code> and <code>0.0.0.0</code> are special values for the <code>PassiveIp</code> parameter. The value <code>PassiveIp=AUTO</code> is assigned by default to FTP and FTPS type servers. In this case, the server automatically responds with one of the endpoint IPs within the PASV response. <code>PassiveIp=0.0.0.0</code> has a more unique application for its usage. For example, if you have a High Availability (HA) Network Load Balancer (NLB) environment, where you have 3 subnets, you can only specify a single IP address using the <code>PassiveIp</code> parameter. This reduces the effectiveness of having High Availability. In this case, you can specify <code>PassiveIp=0.0.0.0</code>. This tells the client to use the same IP address as the Control connection and utilize all AZs for their connections. Note, however, that not all FTP clients support the <code>PassiveIp=0.0.0.0</code> response. FileZilla and WinSCP do support it. If you are using other clients, check to see if your client supports the <code>PassiveIp=0.0.0.0</code> response.</p>',
          }),
      )
      .exactOptional(),
    TlsSessionResumptionMode: z
      .intersection(
        TlsSessionResumptionModeSchema,
        z
          .any()
          .meta({
            description:
              "<p>A property used with Transfer Family servers that use the FTPS protocol. TLS Session Resumption provides a mechanism to resume or share a negotiated secret key between the control and data connection for an FTPS session. <code>TlsSessionResumptionMode</code> determines whether or not the server resumes recent, negotiated sessions through a unique session ID. This property is available during <code>CreateServer</code> and <code>UpdateServer</code> calls. If a <code>TlsSessionResumptionMode</code> value is not specified during <code>CreateServer</code>, it is set to <code>ENFORCED</code> by default.</p> <ul> <li> <p> <code>DISABLED</code>: the server does not process TLS session resumption client requests and creates a new TLS session for each request. </p> </li> <li> <p> <code>ENABLED</code>: the server processes and accepts clients that are performing TLS session resumption. The server doesn't reject client data connections that do not perform the TLS session resumption client processing.</p> </li> <li> <p> <code>ENFORCED</code>: the server processes and accepts clients that are performing TLS session resumption. The server rejects client data connections that do not perform the TLS session resumption client processing. Before you set the value to <code>ENFORCED</code>, test your clients.</p> <note> <p>Not all FTPS clients perform TLS session resumption. So, if you choose to enforce TLS session resumption, you prevent any connections from FTPS clients that don't perform the protocol negotiation. To determine whether or not you can use the <code>ENFORCED</code> value, you need to test your clients.</p> </note> </li> </ul>",
          }),
      )
      .exactOptional(),
    SetStatOption: z
      .intersection(
        SetStatOptionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Use the <code>SetStatOption</code> to ignore the error that is generated when the client attempts to use <code>SETSTAT</code> on a file you are uploading to an S3 bucket.</p> <p>Some SFTP file transfer clients can attempt to change the attributes of remote files, including timestamp and permissions, using commands, such as <code>SETSTAT</code> when uploading the file. However, these commands are not compatible with object storage systems, such as Amazon S3. Due to this incompatibility, file uploads from these clients can result in errors even when the file is otherwise successfully uploaded.</p> <p>Set the value to <code>ENABLE_NO_OP</code> to have the Transfer Family server ignore the <code>SETSTAT</code> command, and upload files without needing to make any changes to your SFTP client. While the <code>SetStatOption</code> <code>ENABLE_NO_OP</code> setting ignores the error, it does generate a log entry in Amazon CloudWatch Logs, so you can determine when the client is making a <code>SETSTAT</code> call.</p> <note> <p>If you want to preserve the original timestamp for your file, and modify other file attributes using <code>SETSTAT</code>, you can use Amazon EFS as backend storage with Transfer Family.</p> </note>',
          }),
      )
      .exactOptional(),
    As2Transports: z
      .intersection(
        As2TransportsSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the transport method for the AS2 messages. Currently, only HTTP is supported.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' The protocol settings that are configured for your server. ' })

export type ProtocolDetails = z.infer<typeof ProtocolDetailsSchema>

export const SecurityPolicyNameSchema = z
  .string()
  .regex(/TransferSecurityPolicy-.+/)
  .max(100)

export type SecurityPolicyName = z.infer<typeof SecurityPolicyNameSchema>

export const WorkflowIdSchema = z
  .string()
  .regex(/^w-([a-z0-9]{17})$/)
  .length(19)

export type WorkflowId = z.infer<typeof WorkflowIdSchema>

export const WorkflowDetailSchema = z
  .object({
    WorkflowId: z.intersection(
      WorkflowIdSchema,
      z.any().meta({ description: 'A unique identifier for the workflow.' }),
    ),
    ExecutionRole: z.intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'Includes the necessary permissions for S3, EFS, and Lambda operations that Transfer can assume, so that all workflow steps can operate on the required resources',
        }),
    ),
  })
  .meta({
    description:
      "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
  })

export type WorkflowDetail = z.infer<typeof WorkflowDetailSchema>

export const OnUploadWorkflowDetailsSchema = z.array(WorkflowDetailSchema).max(1)

export type OnUploadWorkflowDetails = z.infer<typeof OnUploadWorkflowDetailsSchema>

export const OnPartialUploadWorkflowDetailsSchema = z.array(WorkflowDetailSchema).max(1)

export type OnPartialUploadWorkflowDetails = z.infer<typeof OnPartialUploadWorkflowDetailsSchema>

export const WorkflowDetailsSchema = z
  .object({
    OnUpload: z
      .intersection(
        OnUploadWorkflowDetailsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A trigger that starts a workflow: the workflow begins to execute after a file is uploaded.</p> <p>To remove an associated workflow from a server, you can provide an empty <code>OnUpload</code> object, as in the following example.</p> <p> <code>aws transfer update-server --server-id s-01234567890abcdef --workflow-details \'{"OnUpload":[]}\'</code> </p>',
          }),
      )
      .exactOptional(),
    OnPartialUpload: z
      .intersection(
        OnPartialUploadWorkflowDetailsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A trigger that starts a workflow if a file is only partially uploaded. You can attach a workflow to a server that executes whenever there is a partial upload.</p> <p>A <i>partial upload</i> occurs when a file is open when the session disconnects.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Container for the <code>WorkflowDetail</code> data type. It is used by actions that trigger a workflow to begin execution.',
  })

export type WorkflowDetails = z.infer<typeof WorkflowDetailsSchema>

export const CreateServerRequestSchema = z.object({
  Certificate: z
    .intersection(
      CertificateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the Certificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.</p> <p>To request a new public certificate, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate</a> in the <i>Certificate Manager User Guide</i>.</p> <p>To import an existing certificate into ACM, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates into ACM</a> in the <i>Certificate Manager User Guide</i>.</p> <p>To request a private certificate to use FTPS through private IP addresses, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-private.html">Request a private certificate</a> in the <i>Certificate Manager User Guide</i>.</p> <p>Certificates with the following cryptographic algorithms and key sizes are supported:</p> <ul> <li> <p>2048-bit RSA (RSA_2048)</p> </li> <li> <p>4096-bit RSA (RSA_4096)</p> </li> <li> <p>Elliptic Prime Curve 256 bit (EC_prime256v1)</p> </li> <li> <p>Elliptic Prime Curve 384 bit (EC_secp384r1)</p> </li> <li> <p>Elliptic Prime Curve 521 bit (EC_secp521r1)</p> </li> </ul> <note> <p>The certificate must be a valid SSL/TLS X.509 version 3 certificate with FQDN or IP address specified and information about the issuer.</p> </note>',
        }),
    )
    .exactOptional(),
  Domain: z
    .intersection(
      DomainSchema,
      z
        .any()
        .meta({
          description:
            '<p>The domain of the storage system that is used for file transfers. There are two domains available: Amazon Simple Storage Service (Amazon S3) and Amazon Elastic File System (Amazon EFS). The default value is S3.</p> <note> <p>After the server is created, the domain cannot be changed.</p> </note>',
        }),
    )
    .exactOptional(),
  EndpointDetails: z
    .intersection(
      EndpointDetailsSchema,
      z
        .any()
        .meta({
          description:
            "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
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
            "<p>The type of endpoint that you want your server to use. You can choose to make your server's endpoint publicly accessible (PUBLIC) or host it inside your VPC. With an endpoint that is hosted in a VPC, you can restrict access to your server and resources only within your VPC or choose to make it internet facing by attaching Elastic IP addresses directly to it.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Services account if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Services account on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> <p>It is recommended that you use <code>VPC</code> as the <code>EndpointType</code>. With this endpoint type, you have the option to directly associate up to three Elastic IPv4 addresses (BYO IP included) with your server's endpoint and use VPC security groups to restrict traffic by the client's public IP address. This is not possible with <code>EndpointType</code> set to <code>VPC_ENDPOINT</code>.</p> </note>",
        }),
    )
    .exactOptional(),
  HostKey: z
    .intersection(
      HostKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>The RSA, ECDSA, or ED25519 private key to use for your SFTP-enabled server. You can add multiple host keys, in case you want to rotate keys, or have a set of active keys that use different algorithms.</p> <p>Use the following command to generate an RSA 2048 bit key with no passphrase:</p> <p> <code>ssh-keygen -t rsa -b 2048 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Use a minimum value of 2048 for the <code>-b</code> option. You can create a stronger key by using 3072 or 4096.</p> <p>Use the following command to generate an ECDSA 256 bit key with no passphrase:</p> <p> <code>ssh-keygen -t ecdsa -b 256 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Valid values for the <code>-b</code> option for ECDSA are 256, 384, and 521.</p> <p>Use the following command to generate an ED25519 key with no passphrase:</p> <p> <code>ssh-keygen -t ed25519 -N "" -f my-new-server-key</code>.</p> <p>For all of these commands, you can replace <i>my-new-server-key</i> with a string of your choice.</p> <important> <p>If you aren\'t planning to migrate existing users from an existing SFTP-enabled server to a new server, don\'t update the host key. Accidentally changing a server\'s host key can be disruptive.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/edit-server-config.html#configuring-servers-change-host-key">Manage host keys for your SFTP-enabled server</a> in the <i>Transfer Family User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  IdentityProviderDetails: z
    .intersection(
      IdentityProviderDetailsSchema,
      z
        .any()
        .meta({
          description:
            'Required when <code>IdentityProviderType</code> is set to <code>AWS_DIRECTORY_SERVICE</code> or <code>API_GATEWAY</code>. Accepts an array containing all of the information required to use a directory in <code>AWS_DIRECTORY_SERVICE</code> or invoke a customer-supplied authentication API, including the API Gateway URL. Not required when <code>IdentityProviderType</code> is set to <code>SERVICE_MANAGED</code>.',
        }),
    )
    .exactOptional(),
  IdentityProviderType: z
    .intersection(
      IdentityProviderTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
        }),
    )
    .exactOptional(),
  LoggingRole: z
    .intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
        }),
    )
    .exactOptional(),
  PostAuthenticationLoginBanner: z
    .intersection(
      PostAuthenticationLoginBannerSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
        }),
    )
    .exactOptional(),
  PreAuthenticationLoginBanner: z
    .intersection(
      PreAuthenticationLoginBannerSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
        }),
    )
    .exactOptional(),
  Protocols: z
    .intersection(
      ProtocolsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
        }),
    )
    .exactOptional(),
  ProtocolDetails: z
    .intersection(
      ProtocolDetailsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  SecurityPolicyName: z
    .intersection(
      SecurityPolicyNameSchema,
      z
        .any()
        .meta({
          description: 'Specifies the name of the security policy that is attached to the server.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({ description: 'Key-value pairs that can be used to group and search for servers.' }),
    )
    .exactOptional(),
  WorkflowDetails: z
    .intersection(
      WorkflowDetailsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
        }),
    )
    .exactOptional(),
})

export type CreateServerRequest = z.infer<typeof CreateServerRequestSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const UserNameSchema = z
  .string()
  .regex(/^[\w][\w@.-]{2,99}$/)
  .min(3)
  .max(100)

export type UserName = z.infer<typeof UserNameSchema>

export const CreateUserResponseSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z.any().meta({ description: 'The identifier of the server that the user is attached to.' }),
  ),
  UserName: z.intersection(
    UserNameSchema,
    z
      .any()
      .meta({
        description: 'A unique string that identifies a user account associated with a server.',
      }),
  ),
})

export type CreateUserResponse = z.infer<typeof CreateUserResponseSchema>

export const SshPublicKeyBodySchema = z.string().max(2048)

export type SshPublicKeyBody = z.infer<typeof SshPublicKeyBodySchema>

export const CreateUserRequestSchema = z.object({
  HomeDirectory: z
    .intersection(
      HomeDirectorySchema,
      z
        .any()
        .meta({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
    )
    .exactOptional(),
  HomeDirectoryType: z
    .intersection(
      HomeDirectoryTypeSchema,
      z
        .any()
        .meta({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
    )
    .exactOptional(),
  HomeDirectoryMappings: z
    .intersection(
      HomeDirectoryMappingsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock your user down to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the HomeDirectory parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        }),
    )
    .exactOptional(),
  Policy: z
    .intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web Services Security Token Service API Reference</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  PosixProfile: z
    .intersection(
      PosixProfileSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon EFS file systems. The POSIX permissions that are set on files and directories in Amazon EFS determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
        }),
    )
    .exactOptional(),
  Role: z.intersection(
    RoleSchema,
    z
      .any()
      .meta({
        description:
          "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
      }),
  ),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
      }),
  ),
  SshPublicKeyBody: z
    .intersection(
      SshPublicKeyBodySchema,
      z
        .any()
        .meta({
          description:
            '<p>The public portion of the Secure Shell (SSH) key used to authenticate the user to the server.</p> <p>The three standard SSH public key format elements are <code>&lt;key type&gt;</code>, <code>&lt;body base64&gt;</code>, and an optional <code>&lt;comment&gt;</code>, with spaces between each element.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p> <ul> <li> <p>For RSA keys, the key type is <code>ssh-rsa</code>.</p> </li> <li> <p>For ED25519 keys, the key type is <code>ssh-ed25519</code>.</p> </li> <li> <p>For ECDSA keys, the key type is either <code>ecdsa-sha2-nistp256</code>, <code>ecdsa-sha2-nistp384</code>, or <code>ecdsa-sha2-nistp521</code>, depending on the size of the key you generated.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Key-value pairs that can be used to group and search for users. Tags are metadata attached to users for any purpose.',
        }),
    )
    .exactOptional(),
  UserName: z.intersection(
    UserNameSchema,
    z
      .any()
      .meta({
        description:
          "A unique string that identifies a user and is associated with a <code>ServerId</code>. This user name must be a minimum of 3 and a maximum of 100 characters long. The following are valid characters: a-z, A-Z, 0-9, underscore '_', hyphen '-', period '.', and at sign '@'. The user name can't start with a hyphen, period, or at sign.",
      }),
  ),
})

export type CreateUserRequest = z.infer<typeof CreateUserRequestSchema>

export const CreateWorkflowResponseSchema = z.object({
  WorkflowId: z.intersection(
    WorkflowIdSchema,
    z.any().meta({ description: 'A unique identifier for the workflow.' }),
  ),
})

export type CreateWorkflowResponse = z.infer<typeof CreateWorkflowResponseSchema>

export const WorkflowDescriptionSchema = z
  .string()
  .regex(/^[\w- ]*$/)
  .max(256)

export type WorkflowDescription = z.infer<typeof WorkflowDescriptionSchema>

export const WorkflowStepTypeSchema = z.enum(['COPY', 'CUSTOM', 'TAG', 'DELETE', 'DECRYPT'])

export type WorkflowStepType = z.infer<typeof WorkflowStepTypeSchema>

export const WorkflowStepNameSchema = z
  .string()
  .regex(/^[\w-]*$/)
  .max(30)

export type WorkflowStepName = z.infer<typeof WorkflowStepNameSchema>

export const S3BucketSchema = z
  .string()
  .regex(/^[a-z0-9][\.\-a-z0-9]{1,61}[a-z0-9]$/)
  .min(3)
  .max(63)

export type S3Bucket = z.infer<typeof S3BucketSchema>

export const S3KeySchema = z
  .string()
  .regex(/[\P{M}\p{M}]*/u)
  .max(1024)

export type S3Key = z.infer<typeof S3KeySchema>

export const S3InputFileLocationSchema = z
  .object({
    Bucket: z
      .intersection(
        S3BucketSchema,
        z.any().meta({ description: 'Specifies the S3 bucket for the customer input file.' }),
      )
      .exactOptional(),
    Key: z
      .intersection(
        S3KeySchema,
        z
          .any()
          .meta({
            description:
              'The name assigned to the file when it was created in Amazon S3. You use the object key to retrieve the object.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Specifies the customer input Amazon S3 file location. If it is used inside <code>copyStepDetails.DestinationFileLocation</code>, it should be the S3 copy destination.</p> <p> You need to provide the bucket and key. The key can represent either a path or a file. This is determined by whether or not you end the key value with the forward slash (/) character. If the final character is "/", then your file is copied to the folder, and its name does not change. If, rather, the final character is alphanumeric, your uploaded file is renamed to the path value. In this case, if a file with that name already exists, it is overwritten. </p> <p>For example, if your path is <code>shared-files/bob/</code>, your uploaded files are copied to the <code>shared-files/bob/</code>, folder. If your path is <code>shared-files/today</code>, each uploaded file is copied to the <code>shared-files</code> folder and named <code>today</code>: each upload overwrites the previous version of the <i>bob</i> file.</p>',
  })

export type S3InputFileLocation = z.infer<typeof S3InputFileLocationSchema>

export const EfsFileSystemIdSchema = z
  .string()
  .regex(
    /^(arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:(access-point\/fsap|file-system\/fs)-[0-9a-f]{8,40}|fs(ap)?-[0-9a-f]{8,40})$/,
  )
  .max(128)

export type EfsFileSystemId = z.infer<typeof EfsFileSystemIdSchema>

export const EfsPathSchema = z
  .string()
  .regex(/^[^\x00]+$/)
  .min(1)
  .max(65536)

export type EfsPath = z.infer<typeof EfsPathSchema>

export const EfsFileLocationSchema = z
  .object({
    FileSystemId: z
      .intersection(
        EfsFileSystemIdSchema,
        z.any().meta({ description: 'The identifier of the file system, assigned by Amazon EFS.' }),
      )
      .exactOptional(),
    Path: z
      .intersection(
        EfsPathSchema,
        z.any().meta({ description: 'The pathname for the folder being used by a workflow.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>Specifies the details for the file location for the file that's being used in the workflow. Only applicable if you are using Amazon Elastic File Systems (Amazon EFS) for storage.</p> <p> </p>",
  })

export type EfsFileLocation = z.infer<typeof EfsFileLocationSchema>

export const InputFileLocationSchema = z
  .object({
    S3FileLocation: z
      .intersection(
        S3InputFileLocationSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the details for the Amazon S3 file that's being copied or decrypted.",
          }),
      )
      .exactOptional(),
    EfsFileLocation: z
      .intersection(
        EfsFileLocationSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the details for the Amazon Elastic File System (Amazon EFS) file that's being decrypted.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: "Specifies the location for the file that's being processed." })

export type InputFileLocation = z.infer<typeof InputFileLocationSchema>

export const OverwriteExistingSchema = z.enum(['TRUE', 'FALSE'])

export type OverwriteExisting = z.infer<typeof OverwriteExistingSchema>

export const SourceFileLocationSchema = z
  .string()
  .regex(/^\$\{(\w+.)+\w+\}$/)
  .max(256)

export type SourceFileLocation = z.infer<typeof SourceFileLocationSchema>

export const CopyStepDetailsSchema = z
  .object({
    Name: z
      .intersection(
        WorkflowStepNameSchema,
        z.any().meta({ description: 'The name of the step, used as an identifier.' }),
      )
      .exactOptional(),
    DestinationFileLocation: z
      .intersection(
        InputFileLocationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the location for the file being copied. Use <code>${Transfer:username}</code> or <code>${Transfer:UploadDate}</code> in this field to parametrize the destination prefix by username or uploaded date.</p> <ul> <li> <p>Set the value of <code>DestinationFileLocation</code> to <code>${Transfer:username}</code> to copy uploaded files to an Amazon S3 bucket that is prefixed with the name of the Transfer Family user that uploaded the file.</p> </li> <li> <p>Set the value of <code>DestinationFileLocation</code> to <code>${Transfer:UploadDate}</code> to copy uploaded files to an Amazon S3 bucket that is prefixed with the date of the upload.</p> <note> <p>The system resolves <code>UploadDate</code> to a date format of <i>YYYY-MM-DD</i>, based on the date the file is uploaded.</p> </note> </li> </ul>',
          }),
      )
      .exactOptional(),
    OverwriteExisting: z
      .intersection(
        OverwriteExistingSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.',
          }),
      )
      .exactOptional(),
    SourceFileLocation: z
      .intersection(
        SourceFileLocationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Each step type has its own <code>StepDetails</code> structure.' })

export type CopyStepDetails = z.infer<typeof CopyStepDetailsSchema>

export const CustomStepTargetSchema = z
  .string()
  .regex(/arn:[a-z-]+:lambda:.*$/)
  .max(170)

export type CustomStepTarget = z.infer<typeof CustomStepTargetSchema>

export const CustomStepTimeoutSecondsSchema = z.int().min(1).max(1800)

export type CustomStepTimeoutSeconds = z.infer<typeof CustomStepTimeoutSecondsSchema>

export const CustomStepDetailsSchema = z
  .object({
    Name: z
      .intersection(
        WorkflowStepNameSchema,
        z.any().meta({ description: 'The name of the step, used as an identifier.' }),
      )
      .exactOptional(),
    Target: z
      .intersection(
        CustomStepTargetSchema,
        z.any().meta({ description: 'The ARN for the lambda function that is being called.' }),
      )
      .exactOptional(),
    TimeoutSeconds: z
      .intersection(
        CustomStepTimeoutSecondsSchema,
        z.any().meta({ description: 'Timeout, in seconds, for the step.' }),
      )
      .exactOptional(),
    SourceFileLocation: z
      .intersection(
        SourceFileLocationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Each step type has its own <code>StepDetails</code> structure.' })

export type CustomStepDetails = z.infer<typeof CustomStepDetailsSchema>

export const DeleteStepDetailsSchema = z
  .object({
    Name: z
      .intersection(
        WorkflowStepNameSchema,
        z.any().meta({ description: 'The name of the step, used as an identifier.' }),
      )
      .exactOptional(),
    SourceFileLocation: z
      .intersection(
        SourceFileLocationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The name of the step, used to identify the delete step.' })

export type DeleteStepDetails = z.infer<typeof DeleteStepDetailsSchema>

export const S3TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type S3TagKey = z.infer<typeof S3TagKeySchema>

export const S3TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .max(256)

export type S3TagValue = z.infer<typeof S3TagValueSchema>

export const S3TagSchema = z
  .object({
    Key: z.intersection(
      S3TagKeySchema,
      z.any().meta({ description: 'The name assigned to the tag that you create.' }),
    ),
    Value: z.intersection(
      S3TagValueSchema,
      z.any().meta({ description: 'The value that corresponds to the key.' }),
    ),
  })
  .meta({
    description:
      'Specifies the key-value pair that are assigned to a file during the execution of a Tagging step.',
  })

export type S3Tag = z.infer<typeof S3TagSchema>

export const S3TagsSchema = z.array(S3TagSchema).min(1).max(10)

export type S3Tags = z.infer<typeof S3TagsSchema>

export const TagStepDetailsSchema = z
  .object({
    Name: z
      .intersection(
        WorkflowStepNameSchema,
        z.any().meta({ description: 'The name of the step, used as an identifier.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        S3TagsSchema,
        z.any().meta({ description: 'Array that contains from 1 to 10 key/value pairs.' }),
      )
      .exactOptional(),
    SourceFileLocation: z
      .intersection(
        SourceFileLocationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Each step type has its own <code>StepDetails</code> structure.</p> <p>The key/value pairs used to tag a file during the execution of a workflow step.</p>',
  })

export type TagStepDetails = z.infer<typeof TagStepDetailsSchema>

export const EncryptionTypeSchema = z.literal('PGP')

export type EncryptionType = z.infer<typeof EncryptionTypeSchema>

export const DecryptStepDetailsSchema = z
  .object({
    Name: z
      .intersection(
        WorkflowStepNameSchema,
        z.any().meta({ description: 'The name of the step, used as an identifier.' }),
      )
      .exactOptional(),
    Type: z.intersection(
      EncryptionTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of encryption used. Currently, this value must be <code>PGP</code>.',
        }),
    ),
    SourceFileLocation: z
      .intersection(
        SourceFileLocationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies which file to use as input to the workflow step: either the output from the previous step, or the originally uploaded file for the workflow.</p> <ul> <li> <p>To use the previous file as the input, enter <code>${previous.file}</code>. In this case, this workflow step uses the output file from the previous workflow step as input. This is the default value.</p> </li> <li> <p>To use the originally uploaded file location as input for this step, enter <code>${original.file}</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OverwriteExisting: z
      .intersection(
        OverwriteExistingSchema,
        z
          .any()
          .meta({
            description:
              'A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.',
          }),
      )
      .exactOptional(),
    DestinationFileLocation: InputFileLocationSchema,
  })
  .meta({ description: 'Each step type has its own <code>StepDetails</code> structure.' })

export type DecryptStepDetails = z.infer<typeof DecryptStepDetailsSchema>

export const WorkflowStepSchema = z
  .object({
    Type: z
      .intersection(
        WorkflowStepTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p> Currently, the following step types are supported. </p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CopyStepDetails: z
      .intersection(
        CopyStepDetailsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Details for a step that performs a file copy.</p> <p> Consists of the following values: </p> <ul> <li> <p>A description</p> </li> <li> <p>An Amazon S3 location for the destination of the file copy.</p> </li> <li> <p>A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    CustomStepDetails: z
      .intersection(
        CustomStepDetailsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Details for a step that invokes an Lambda function.</p> <p>Consists of the Lambda function's name, target, and timeout (in seconds). </p>",
          }),
      )
      .exactOptional(),
    DeleteStepDetails: z
      .intersection(
        DeleteStepDetailsSchema,
        z.any().meta({ description: 'Details for a step that deletes the file.' }),
      )
      .exactOptional(),
    TagStepDetails: z
      .intersection(
        TagStepDetailsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Details for a step that creates one or more tags.</p> <p>You specify one or more tags. Each tag contains a key-value pair.</p>',
          }),
      )
      .exactOptional(),
    DecryptStepDetails: z
      .intersection(
        DecryptStepDetailsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Details for a step that decrypts an encrypted file.</p> <p>Consists of the following values:</p> <ul> <li> <p>A descriptive name</p> </li> <li> <p>An Amazon S3 or Amazon Elastic File System (Amazon EFS) location for the source file to decrypt.</p> </li> <li> <p>An S3 or Amazon EFS location for the destination of the file decryption.</p> </li> <li> <p>A flag that indicates whether to overwrite an existing file of the same name. The default is <code>FALSE</code>.</p> </li> <li> <p>The type of encryption that's used. Currently, only PGP encryption is supported.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The basic building block of a workflow.' })

export type WorkflowStep = z.infer<typeof WorkflowStepSchema>

export const WorkflowStepsSchema = z.array(WorkflowStepSchema).max(8)

export type WorkflowSteps = z.infer<typeof WorkflowStepsSchema>

export const CreateWorkflowRequestSchema = z.object({
  Description: z
    .intersection(
      WorkflowDescriptionSchema,
      z.any().meta({ description: 'A textual description for the workflow.' }),
    )
    .exactOptional(),
  Steps: z.intersection(
    WorkflowStepsSchema,
    z
      .any()
      .meta({
        description:
          '<p>Specifies the details for the steps that are in the specified workflow.</p> <p> The <code>TYPE</code> specifies which of the following actions is being taken for this step. </p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul> <note> <p> Currently, copying and tagging are supported only on S3. </p> </note> <p> For file location, you specify either the Amazon S3 bucket and key, or the Amazon EFS file system ID and path. </p>',
      }),
  ),
  OnExceptionSteps: z
    .intersection(
      WorkflowStepsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the steps (actions) to take if errors are encountered during execution of the workflow.</p> <note> <p>For custom steps, the lambda function needs to send <code>FAILURE</code> to the call back API to kick off the exception steps. Additionally, if the lambda does not send <code>SUCCESS</code> before it times out, the exception steps are executed.</p> </note>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Key-value pairs that can be used to group and search for workflows. Tags are metadata attached to workflows for any purpose.',
        }),
    )
    .exactOptional(),
})

export type CreateWorkflowRequest = z.infer<typeof CreateWorkflowRequestSchema>

export const DeleteAccessRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server that has this user assigned.',
      }),
  ),
  ExternalId: z.intersection(
    ExternalIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      }),
  ),
})

export type DeleteAccessRequest = z.infer<typeof DeleteAccessRequestSchema>

export const DeleteAgreementRequestSchema = z.object({
  AgreementId: z.intersection(
    AgreementIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      }),
  ),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description: 'The server identifier associated with the agreement that you are deleting.',
      }),
  ),
})

export type DeleteAgreementRequest = z.infer<typeof DeleteAgreementRequestSchema>

export const DeleteCertificateRequestSchema = z.object({
  CertificateId: z.intersection(
    CertificateIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the certificate object that you are deleting.' }),
  ),
})

export type DeleteCertificateRequest = z.infer<typeof DeleteCertificateRequestSchema>

export const DeleteConnectorRequestSchema = z.object({
  ConnectorId: z.intersection(
    ConnectorIdSchema,
    z.any().meta({ description: 'The unique identifier for the connector.' }),
  ),
})

export type DeleteConnectorRequest = z.infer<typeof DeleteConnectorRequestSchema>

export const HostKeyIdSchema = z
  .string()
  .regex(/^hostkey-[0-9a-f]{17}$/)
  .length(25)

export type HostKeyId = z.infer<typeof HostKeyIdSchema>

export const DeleteHostKeyRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the server that contains the host key that you are deleting.',
      }),
  ),
  HostKeyId: z.intersection(
    HostKeyIdSchema,
    z.any().meta({ description: 'The identifier of the host key that you are deleting.' }),
  ),
})

export type DeleteHostKeyRequest = z.infer<typeof DeleteHostKeyRequestSchema>

export const DeleteProfileRequestSchema = z.object({
  ProfileId: z.intersection(
    ProfileIdSchema,
    z.any().meta({ description: 'The identifier of the profile that you are deleting.' }),
  ),
})

export type DeleteProfileRequest = z.infer<typeof DeleteProfileRequestSchema>

export const DeleteServerRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z.any().meta({ description: 'A unique system-assigned identifier for a server instance.' }),
  ),
})

export type DeleteServerRequest = z.infer<typeof DeleteServerRequestSchema>

export const SshPublicKeyIdSchema = z
  .string()
  .regex(/^key-[0-9a-f]{17}$/)
  .length(21)

export type SshPublicKeyId = z.infer<typeof SshPublicKeyIdSchema>

export const DeleteSshPublicKeyRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a file transfer protocol-enabled server instance that has the user assigned to it.',
      }),
  ),
  SshPublicKeyId: z.intersection(
    SshPublicKeyIdSchema,
    z
      .any()
      .meta({ description: "A unique identifier used to reference your user's specific SSH key." }),
  ),
  UserName: z.intersection(
    UserNameSchema,
    z
      .any()
      .meta({
        description: 'A unique string that identifies a user whose public key is being deleted.',
      }),
  ),
})

export type DeleteSshPublicKeyRequest = z.infer<typeof DeleteSshPublicKeyRequestSchema>

export const DeleteUserRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server instance that has the user assigned to it.',
      }),
  ),
  UserName: z.intersection(
    UserNameSchema,
    z
      .any()
      .meta({
        description: 'A unique string that identifies a user that is being deleted from a server.',
      }),
  ),
})

export type DeleteUserRequest = z.infer<typeof DeleteUserRequestSchema>

export const DeleteWorkflowRequestSchema = z.object({
  WorkflowId: z.intersection(
    WorkflowIdSchema,
    z.any().meta({ description: 'A unique identifier for the workflow.' }),
  ),
})

export type DeleteWorkflowRequest = z.infer<typeof DeleteWorkflowRequestSchema>

export const DescribedAccessSchema = z
  .object({
    HomeDirectory: z
      .intersection(
        HomeDirectorySchema,
        z
          .any()
          .meta({
            description:
              '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
          }),
      )
      .exactOptional(),
    HomeDirectoryMappings: z
      .intersection(
        HomeDirectoryMappingsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>In most cases, you can use this value instead of the session policy to lock down the associated access to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p>',
          }),
      )
      .exactOptional(),
    HomeDirectoryType: z
      .intersection(
        HomeDirectoryTypeSchema,
        z
          .any()
          .meta({
            description:
              "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
          }),
      )
      .exactOptional(),
    Policy: z
      .intersection(
        PolicySchema,
        z
          .any()
          .meta({
            description:
              "A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user's access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.",
          }),
      )
      .exactOptional(),
    PosixProfile: PosixProfileSchema.exactOptional(),
    Role: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
          }),
      )
      .exactOptional(),
    ExternalId: z
      .intersection(
        ExternalIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of the access that was specified.' })

export type DescribedAccess = z.infer<typeof DescribedAccessSchema>

export const DescribeAccessResponseSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server that has this access assigned.',
      }),
  ),
  Access: z.intersection(
    DescribedAccessSchema,
    z
      .any()
      .meta({
        description: 'The external identifier of the server that the access is attached to.',
      }),
  ),
})

export type DescribeAccessResponse = z.infer<typeof DescribeAccessResponseSchema>

export const DescribeAccessRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server that has this access assigned.',
      }),
  ),
  ExternalId: z.intersection(
    ExternalIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      }),
  ),
})

export type DescribeAccessRequest = z.infer<typeof DescribeAccessRequestSchema>

export const ArnSchema = z
  .string()
  .regex(/arn:.*/)
  .min(20)
  .max(1600)

export type Arn = z.infer<typeof ArnSchema>

export const DescribedAgreementSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The unique Amazon Resource Name (ARN) for the agreement.' }),
    ),
    AgreementId: z
      .intersection(
        AgreementIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description: "The name or short description that's used to identify the agreement.",
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AgreementStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              'The current status of the agreement, either <code>ACTIVE</code> or <code>INACTIVE</code>.',
          }),
      )
      .exactOptional(),
    ServerId: z
      .intersection(
        ServerIdSchema,
        z
          .any()
          .meta({
            description:
              'A system-assigned unique identifier for a server instance. This identifier indicates the specific server that the agreement uses.',
          }),
      )
      .exactOptional(),
    LocalProfileId: z
      .intersection(
        ProfileIdSchema,
        z.any().meta({ description: 'A unique identifier for the AS2 local profile.' }),
      )
      .exactOptional(),
    PartnerProfileId: z
      .intersection(
        ProfileIdSchema,
        z
          .any()
          .meta({
            description: 'A unique identifier for the partner profile used in the agreement.',
          }),
      )
      .exactOptional(),
    BaseDirectory: z
      .intersection(
        HomeDirectorySchema,
        z
          .any()
          .meta({
            description:
              'The landing directory (folder) for files that are transferred by using the AS2 protocol.',
          }),
      )
      .exactOptional(),
    AccessRole: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description: 'Key-value pairs that can be used to group and search for agreements.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of an agreement.' })

export type DescribedAgreement = z.infer<typeof DescribedAgreementSchema>

export const DescribeAgreementResponseSchema = z.object({
  Agreement: z.intersection(
    DescribedAgreementSchema,
    z
      .any()
      .meta({
        description:
          'The details for the specified agreement, returned as a <code>DescribedAgreement</code> object.',
      }),
  ),
})

export type DescribeAgreementResponse = z.infer<typeof DescribeAgreementResponseSchema>

export const DescribeAgreementRequestSchema = z.object({
  AgreementId: z.intersection(
    AgreementIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      }),
  ),
  ServerId: z.intersection(
    ServerIdSchema,
    z.any().meta({ description: "The server identifier that's associated with the agreement." }),
  ),
})

export type DescribeAgreementRequest = z.infer<typeof DescribeAgreementRequestSchema>

export const CertificateUsageTypeSchema = z.enum(['SIGNING', 'ENCRYPTION'])

export type CertificateUsageType = z.infer<typeof CertificateUsageTypeSchema>

export const CertificateStatusTypeSchema = z.enum(['ACTIVE', 'PENDING_ROTATION', 'INACTIVE'])

export type CertificateStatusType = z.infer<typeof CertificateStatusTypeSchema>

export const CertificateBodyTypeSchema = z
  .string()
  .regex(/^[\u0009\u000A\u000D\u0020-\u00FF]*/)
  .min(1)
  .max(16384)

export type CertificateBodyType = z.infer<typeof CertificateBodyTypeSchema>

export const CertificateChainTypeSchema = z
  .string()
  .regex(/^[\u0009\u000A\u000D\u0020-\u00FF]*/)
  .min(1)
  .max(2097152)

export type CertificateChainType = z.infer<typeof CertificateChainTypeSchema>

export const CertDateSchema = z.iso.datetime({ offset: true })

export type CertDate = z.infer<typeof CertDateSchema>

export const CertSerialSchema = z
  .string()
  .regex(/^[\p{XDigit}{2}:?]*/u)
  .min(0)
  .max(48)

export type CertSerial = z.infer<typeof CertSerialSchema>

export const CertificateTypeSchema = z.enum(['CERTIFICATE', 'CERTIFICATE_WITH_PRIVATE_KEY'])

export type CertificateType = z.infer<typeof CertificateTypeSchema>

export const DescribedCertificateSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The unique Amazon Resource Name (ARN) for the certificate.' }),
    ),
    CertificateId: z
      .intersection(
        CertificateIdSchema,
        z
          .any()
          .meta({
            description:
              'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
          }),
      )
      .exactOptional(),
    Usage: z
      .intersection(
        CertificateUsageTypeSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether this certificate is used for signing or encryption.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CertificateStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              'The certificate can be either <code>ACTIVE</code>, <code>PENDING_ROTATION</code>, or <code>INACTIVE</code>. <code>PENDING_ROTATION</code> means that this certificate will replace the current certificate when it expires.',
          }),
      )
      .exactOptional(),
    Certificate: z
      .intersection(
        CertificateBodyTypeSchema,
        z.any().meta({ description: 'The file name for the certificate.' }),
      )
      .exactOptional(),
    CertificateChain: z
      .intersection(
        CertificateChainTypeSchema,
        z
          .any()
          .meta({
            description: 'The list of certificates that make up the chain for the certificate.',
          }),
      )
      .exactOptional(),
    ActiveDate: z
      .intersection(
        CertDateSchema,
        z
          .any()
          .meta({
            description: 'An optional date that specifies when the certificate becomes active.',
          }),
      )
      .exactOptional(),
    InactiveDate: z
      .intersection(
        CertDateSchema,
        z
          .any()
          .meta({
            description: 'An optional date that specifies when the certificate becomes inactive.',
          }),
      )
      .exactOptional(),
    Serial: z
      .intersection(
        CertSerialSchema,
        z.any().meta({ description: 'The serial number for the certificate.' }),
      )
      .exactOptional(),
    NotBeforeDate: z
      .intersection(
        CertDateSchema,
        z.any().meta({ description: 'The earliest date that the certificate is valid.' }),
      )
      .exactOptional(),
    NotAfterDate: z
      .intersection(
        CertDateSchema,
        z.any().meta({ description: 'The final date that the certificate is valid.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        CertificateTypeSchema,
        z
          .any()
          .meta({
            description:
              'If a private key has been specified for the certificate, its type is <code>CERTIFICATE_WITH_PRIVATE_KEY</code>. If there is no private key, the type is <code>CERTIFICATE</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description: "The name or description that's used to identity the certificate. ",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description: 'Key-value pairs that can be used to group and search for certificates.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of a certificate.' })

export type DescribedCertificate = z.infer<typeof DescribedCertificateSchema>

export const DescribeCertificateResponseSchema = z.object({
  Certificate: z.intersection(
    DescribedCertificateSchema,
    z
      .any()
      .meta({ description: 'The details for the specified certificate, returned as an object.' }),
  ),
})

export type DescribeCertificateResponse = z.infer<typeof DescribeCertificateResponseSchema>

export const DescribeCertificateRequestSchema = z.object({
  CertificateId: z.intersection(
    CertificateIdSchema,
    z
      .any()
      .meta({
        description:
          'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
      }),
  ),
})

export type DescribeCertificateRequest = z.infer<typeof DescribeCertificateRequestSchema>

export const DescribedConnectorSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The unique Amazon Resource Name (ARN) for the connector.' }),
    ),
    ConnectorId: z
      .intersection(
        ConnectorIdSchema,
        z.any().meta({ description: 'The unique identifier for the connector.' }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        UrlSchema,
        z.any().meta({ description: "The URL of the partner's AS2 endpoint." }),
      )
      .exactOptional(),
    As2Config: z
      .intersection(
        As2ConnectorConfigSchema,
        z
          .any()
          .meta({
            description: 'A structure that contains the parameters for a connector object.',
          }),
      )
      .exactOptional(),
    AccessRole: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
          }),
      )
      .exactOptional(),
    LoggingRole: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description: 'Key-value pairs that can be used to group and search for connectors.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the parameters for the connector, as identified by the <code>ConnectorId</code>.',
  })

export type DescribedConnector = z.infer<typeof DescribedConnectorSchema>

export const DescribeConnectorResponseSchema = z.object({
  Connector: z.intersection(
    DescribedConnectorSchema,
    z.any().meta({ description: 'The structure that contains the details of the connector.' }),
  ),
})

export type DescribeConnectorResponse = z.infer<typeof DescribeConnectorResponseSchema>

export const DescribeConnectorRequestSchema = z.object({
  ConnectorId: z.intersection(
    ConnectorIdSchema,
    z.any().meta({ description: 'The unique identifier for the connector.' }),
  ),
})

export type DescribeConnectorRequest = z.infer<typeof DescribeConnectorRequestSchema>

export const ExecutionIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{8}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{4}\-[0-9a-fA-F]{12}$/)
  .length(36)

export type ExecutionId = z.infer<typeof ExecutionIdSchema>

export const S3VersionIdSchema = z.string().regex(/^.+$/).min(1).max(1024)

export type S3VersionId = z.infer<typeof S3VersionIdSchema>

export const S3EtagSchema = z.string().regex(/^.+$/).min(1).max(65536)

export type S3Etag = z.infer<typeof S3EtagSchema>

export const S3FileLocationSchema = z
  .object({
    Bucket: z
      .intersection(
        S3BucketSchema,
        z.any().meta({ description: 'Specifies the S3 bucket that contains the file being used.' }),
      )
      .exactOptional(),
    Key: z
      .intersection(
        S3KeySchema,
        z
          .any()
          .meta({
            description:
              'The name assigned to the file when it was created in Amazon S3. You use the object key to retrieve the object.',
          }),
      )
      .exactOptional(),
    VersionId: z
      .intersection(S3VersionIdSchema, z.any().meta({ description: 'Specifies the file version.' }))
      .exactOptional(),
    Etag: z
      .intersection(
        S3EtagSchema,
        z
          .any()
          .meta({
            description:
              'The entity tag is a hash of the object. The ETag reflects changes only to the contents of an object, not its metadata.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Specifies the details for the file location for the file that's being used in the workflow. Only applicable if you are using S3 storage.",
  })

export type S3FileLocation = z.infer<typeof S3FileLocationSchema>

export const FileLocationSchema = z
  .object({
    S3FileLocation: z
      .intersection(
        S3FileLocationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the S3 details for the file being used, such as bucket, ETag, and so forth.',
          }),
      )
      .exactOptional(),
    EfsFileLocation: z
      .intersection(
        EfsFileLocationSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the Amazon EFS identifier and the path for the file being used.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the Amazon S3 or EFS file details to be used in the step.' })

export type FileLocation = z.infer<typeof FileLocationSchema>

export const SessionIdSchema = z
  .string()
  .regex(/^[\w-]*$/)
  .min(3)
  .max(32)

export type SessionId = z.infer<typeof SessionIdSchema>

export const UserDetailsSchema = z
  .object({
    UserName: z.intersection(
      UserNameSchema,
      z
        .any()
        .meta({
          description: 'A unique string that identifies a user account associated with a server.',
        }),
    ),
    ServerId: z.intersection(
      ServerIdSchema,
      z
        .any()
        .meta({
          description: 'The system-assigned unique identifier for a Transfer server instance. ',
        }),
    ),
    SessionId: z
      .intersection(
        SessionIdSchema,
        z
          .any()
          .meta({
            description:
              'The system-assigned unique identifier for a session that corresponds to the workflow.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies the user name, server ID, and session ID for a workflow.' })

export type UserDetails = z.infer<typeof UserDetailsSchema>

export const ServiceMetadataSchema = z
  .object({
    UserDetails: z.intersection(
      UserDetailsSchema,
      z
        .any()
        .meta({
          description:
            'The Server ID (<code>ServerId</code>), Session ID (<code>SessionId</code>) and user (<code>UserName</code>) make up the <code>UserDetails</code>.',
        }),
    ),
  })
  .meta({
    description: 'A container object for the session details that are associated with a workflow.',
  })

export type ServiceMetadata = z.infer<typeof ServiceMetadataSchema>

export const LogGroupNameSchema = z
  .string()
  .regex(/[\.\-_\/#A-Za-z0-9]*/)
  .min(1)
  .max(512)

export type LogGroupName = z.infer<typeof LogGroupNameSchema>

export const LoggingConfigurationSchema = z
  .object({
    LoggingRole: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
          }),
      )
      .exactOptional(),
    LogGroupName: z
      .intersection(
        LogGroupNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the CloudWatch logging group for the Transfer Family server to which this workflow belongs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Consists of the logging role and the log group name.' })

export type LoggingConfiguration = z.infer<typeof LoggingConfigurationSchema>

export const ExecutionStatusSchema = z.enum([
  'IN_PROGRESS',
  'COMPLETED',
  'EXCEPTION',
  'HANDLING_EXCEPTION',
])

export type ExecutionStatus = z.infer<typeof ExecutionStatusSchema>

export const StepResultOutputsJsonSchema = z.string().max(65536)

export type StepResultOutputsJson = z.infer<typeof StepResultOutputsJsonSchema>

export const ExecutionErrorTypeSchema = z.enum([
  'PERMISSION_DENIED',
  'CUSTOM_STEP_FAILED',
  'THROTTLED',
  'ALREADY_EXISTS',
  'NOT_FOUND',
  'BAD_REQUEST',
  'TIMEOUT',
  'INTERNAL_SERVER_ERROR',
])

export type ExecutionErrorType = z.infer<typeof ExecutionErrorTypeSchema>

export const ExecutionErrorMessageSchema = z.string()

export type ExecutionErrorMessage = z.infer<typeof ExecutionErrorMessageSchema>

export const ExecutionErrorSchema = z
  .object({
    Type: z.intersection(
      ExecutionErrorTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the error type.</p> <ul> <li> <p> <code>ALREADY_EXISTS</code>: occurs for a copy step, if the overwrite option is not selected and a file with the same name already exists in the target location.</p> </li> <li> <p> <code>BAD_REQUEST</code>: a general bad request: for example, a step that attempts to tag an EFS file returns <code>BAD_REQUEST</code>, as only S3 files can be tagged.</p> </li> <li> <p> <code>CUSTOM_STEP_FAILED</code>: occurs when the custom step provided a callback that indicates failure.</p> </li> <li> <p> <code>INTERNAL_SERVER_ERROR</code>: a catch-all error that can occur for a variety of reasons.</p> </li> <li> <p> <code>NOT_FOUND</code>: occurs when a requested entity, for example a source file for a copy step, does not exist.</p> </li> <li> <p> <code>PERMISSION_DENIED</code>: occurs if your policy does not contain the correct permissions to complete one or more of the steps in the workflow.</p> </li> <li> <p> <code>TIMEOUT</code>: occurs when the execution times out.</p> <note> <p> You can set the <code>TimeoutSeconds</code> for a custom step, anywhere from 1 second to 1800 seconds (30 minutes). </p> </note> </li> <li> <p> <code>THROTTLED</code>: occurs if you exceed the new execution refill rate of one workflow per second.</p> </li> </ul>',
        }),
    ),
    Message: z.intersection(
      ExecutionErrorMessageSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the descriptive message that corresponds to the <code>ErrorType</code>.',
        }),
    ),
  })
  .meta({
    description:
      'Specifies the error message and type, for an error that occurs during the execution of the workflow.',
  })

export type ExecutionError = z.infer<typeof ExecutionErrorSchema>

export const ExecutionStepResultSchema = z
  .object({
    StepType: z
      .intersection(
        WorkflowStepTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>One of the available step types.</p> <ul> <li> <p> <b> <code>COPY</code> </b> - Copy the file to another location.</p> </li> <li> <p> <b> <code>CUSTOM</code> </b> - Perform a custom step with an Lambda function target.</p> </li> <li> <p> <b> <code>DECRYPT</code> </b> - Decrypt a file that was encrypted before it was uploaded.</p> </li> <li> <p> <b> <code>DELETE</code> </b> - Delete the file.</p> </li> <li> <p> <b> <code>TAG</code> </b> - Add a tag to the file.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        StepResultOutputsJsonSchema,
        z
          .any()
          .meta({
            description:
              'The values for the key/value pair applied as a tag to the file. Only applicable if the step type is <code>TAG</code>.',
          }),
      )
      .exactOptional(),
    Error: z
      .intersection(
        ExecutionErrorSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the details for an error, if it occurred during execution of the specified workflow step.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the following details for the step: error (if any), outputs (if any), and the step type.',
  })

export type ExecutionStepResult = z.infer<typeof ExecutionStepResultSchema>

export const ExecutionStepResultsSchema = z.array(ExecutionStepResultSchema).min(1).max(50)

export type ExecutionStepResults = z.infer<typeof ExecutionStepResultsSchema>

export const ExecutionResultsSchema = z
  .object({
    Steps: z
      .intersection(
        ExecutionStepResultsSchema,
        z
          .any()
          .meta({
            description: 'Specifies the details for the steps that are in the specified workflow.',
          }),
      )
      .exactOptional(),
    OnExceptionSteps: z
      .intersection(
        ExecutionStepResultsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the steps (actions) to take if errors are encountered during execution of the workflow.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the steps in the workflow, as well as the steps to execute in case of any errors during workflow execution.',
  })

export type ExecutionResults = z.infer<typeof ExecutionResultsSchema>

export const DescribedExecutionSchema = z
  .object({
    ExecutionId: z
      .intersection(
        ExecutionIdSchema,
        z.any().meta({ description: 'A unique identifier for the execution of a workflow.' }),
      )
      .exactOptional(),
    InitialFileLocation: z
      .intersection(
        FileLocationSchema,
        z
          .any()
          .meta({
            description:
              'A structure that describes the Amazon S3 or EFS file location. This is the file location when the execution begins: if the file is being copied, this is the initial (as opposed to destination) file location.',
          }),
      )
      .exactOptional(),
    ServiceMetadata: z
      .intersection(
        ServiceMetadataSchema,
        z
          .any()
          .meta({
            description:
              'A container object for the session details that are associated with a workflow.',
          }),
      )
      .exactOptional(),
    ExecutionRole: z
      .intersection(
        RoleSchema,
        z.any().meta({ description: 'The IAM role associated with the execution.' }),
      )
      .exactOptional(),
    LoggingConfiguration: z
      .intersection(
        LoggingConfigurationSchema,
        z.any().meta({ description: 'The IAM logging role associated with the execution.' }),
      )
      .exactOptional(),
    PosixProfile: PosixProfileSchema.exactOptional(),
    Status: z
      .intersection(
        ExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status is one of the execution. Can be in progress, completed, exception encountered, or handling the exception. ',
          }),
      )
      .exactOptional(),
    Results: z
      .intersection(
        ExecutionResultsSchema,
        z
          .any()
          .meta({
            description:
              'A structure that describes the execution results. This includes a list of the steps along with the details of each step, error type and message (if any), and the <code>OnExceptionSteps</code> structure.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details for an execution object.' })

export type DescribedExecution = z.infer<typeof DescribedExecutionSchema>

export const DescribeExecutionResponseSchema = z.object({
  WorkflowId: z.intersection(
    WorkflowIdSchema,
    z.any().meta({ description: 'A unique identifier for the workflow.' }),
  ),
  Execution: z.intersection(
    DescribedExecutionSchema,
    z
      .any()
      .meta({ description: "The structure that contains the details of the workflow' execution." }),
  ),
})

export type DescribeExecutionResponse = z.infer<typeof DescribeExecutionResponseSchema>

export const DescribeExecutionRequestSchema = z.object({
  ExecutionId: z.intersection(
    ExecutionIdSchema,
    z.any().meta({ description: 'A unique identifier for the execution of a workflow.' }),
  ),
  WorkflowId: z.intersection(
    WorkflowIdSchema,
    z.any().meta({ description: 'A unique identifier for the workflow.' }),
  ),
})

export type DescribeExecutionRequest = z.infer<typeof DescribeExecutionRequestSchema>

export const HostKeyFingerprintSchema = z.string()

export type HostKeyFingerprint = z.infer<typeof HostKeyFingerprintSchema>

export const HostKeyDescriptionSchema = z
  .string()
  .regex(/^[\p{Print}]*$/u)
  .min(0)
  .max(200)

export type HostKeyDescription = z.infer<typeof HostKeyDescriptionSchema>

export const HostKeyTypeSchema = z.string()

export type HostKeyType = z.infer<typeof HostKeyTypeSchema>

export const DateImportedSchema = z.iso.datetime({ offset: true })

export type DateImported = z.infer<typeof DateImportedSchema>

export const DescribedHostKeySchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The unique Amazon Resource Name (ARN) for the host key.' }),
    ),
    HostKeyId: z
      .intersection(
        HostKeyIdSchema,
        z.any().meta({ description: 'A unique identifier for the host key.' }),
      )
      .exactOptional(),
    HostKeyFingerprint: z
      .intersection(
        HostKeyFingerprintSchema,
        z
          .any()
          .meta({
            description:
              'The public key fingerprint, which is a short sequence of bytes used to identify the longer public key.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        HostKeyDescriptionSchema,
        z.any().meta({ description: 'The text description for this host key.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        HostKeyTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption algorithm that is used for the host key. The <code>Type</code> parameter is specified by using one of the following values:</p> <ul> <li> <p> <code>ssh-rsa</code> </p> </li> <li> <p> <code>ssh-ed25519</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp256</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp384</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp521</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DateImported: z
      .intersection(
        DateImportedSchema,
        z.any().meta({ description: 'The date on which the host key was added to the server.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description: 'Key-value pairs that can be used to group and search for host keys.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details for a server host key.' })

export type DescribedHostKey = z.infer<typeof DescribedHostKeySchema>

export const DescribeHostKeyResponseSchema = z.object({
  HostKey: z.intersection(
    DescribedHostKeySchema,
    z.any().meta({ description: 'Returns the details for the specified host key.' }),
  ),
})

export type DescribeHostKeyResponse = z.infer<typeof DescribeHostKeyResponseSchema>

export const DescribeHostKeyRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the server that contains the host key that you want described.',
      }),
  ),
  HostKeyId: z.intersection(
    HostKeyIdSchema,
    z.any().meta({ description: 'The identifier of the host key that you want described.' }),
  ),
})

export type DescribeHostKeyRequest = z.infer<typeof DescribeHostKeyRequestSchema>

export const DescribedProfileSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The unique Amazon Resource Name (ARN) for the profile.' }),
    ),
    ProfileId: z
      .intersection(
        ProfileIdSchema,
        z.any().meta({ description: 'A unique identifier for the local or partner AS2 profile.' }),
      )
      .exactOptional(),
    ProfileType: z
      .intersection(
        ProfileTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
          }),
      )
      .exactOptional(),
    As2Id: z
      .intersection(
        As2IdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
          }),
      )
      .exactOptional(),
    CertificateIds: z
      .intersection(
        CertificateIdsSchema,
        z
          .any()
          .meta({
            description:
              'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description: 'Key-value pairs that can be used to group and search for profiles.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The details for a local or partner AS2 profile. ' })

export type DescribedProfile = z.infer<typeof DescribedProfileSchema>

export const DescribeProfileResponseSchema = z.object({
  Profile: z.intersection(
    DescribedProfileSchema,
    z.any().meta({ description: 'The details of the specified profile, returned as an object.' }),
  ),
})

export type DescribeProfileResponse = z.infer<typeof DescribeProfileResponseSchema>

export const DescribeProfileRequestSchema = z.object({
  ProfileId: z.intersection(
    ProfileIdSchema,
    z.any().meta({ description: 'The identifier of the profile that you want described.' }),
  ),
})

export type DescribeProfileRequest = z.infer<typeof DescribeProfileRequestSchema>

export const FipsSchema = z.boolean()

export type Fips = z.infer<typeof FipsSchema>

export const SecurityPolicyOptionSchema = z.string().max(50)

export type SecurityPolicyOption = z.infer<typeof SecurityPolicyOptionSchema>

export const SecurityPolicyOptionsSchema = z.array(SecurityPolicyOptionSchema)

export type SecurityPolicyOptions = z.infer<typeof SecurityPolicyOptionsSchema>

export const DescribedSecurityPolicySchema = z
  .object({
    Fips: z
      .intersection(
        FipsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether this policy enables Federal Information Processing Standards (FIPS).',
          }),
      )
      .exactOptional(),
    SecurityPolicyName: z.intersection(
      SecurityPolicyNameSchema,
      z
        .any()
        .meta({
          description: 'Specifies the name of the security policy that is attached to the server.',
        }),
    ),
    SshCiphers: z
      .intersection(
        SecurityPolicyOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the enabled Secure Shell (SSH) cipher encryption algorithms in the security policy that is attached to the server.',
          }),
      )
      .exactOptional(),
    SshKexs: z
      .intersection(
        SecurityPolicyOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the enabled SSH key exchange (KEX) encryption algorithms in the security policy that is attached to the server.',
          }),
      )
      .exactOptional(),
    SshMacs: z
      .intersection(
        SecurityPolicyOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the enabled SSH message authentication code (MAC) encryption algorithms in the security policy that is attached to the server.',
          }),
      )
      .exactOptional(),
    TlsCiphers: z
      .intersection(
        SecurityPolicyOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the enabled Transport Layer Security (TLS) cipher encryption algorithms in the security policy that is attached to the server.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the properties of a security policy that was specified. For more information about security policies, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/security-policies.html">Working with security policies</a>.',
  })

export type DescribedSecurityPolicy = z.infer<typeof DescribedSecurityPolicySchema>

export const DescribeSecurityPolicyResponseSchema = z.object({
  SecurityPolicy: z.intersection(
    DescribedSecurityPolicySchema,
    z.any().meta({ description: 'An array containing the properties of the security policy.' }),
  ),
})

export type DescribeSecurityPolicyResponse = z.infer<typeof DescribeSecurityPolicyResponseSchema>

export const DescribeSecurityPolicyRequestSchema = z.object({
  SecurityPolicyName: z.intersection(
    SecurityPolicyNameSchema,
    z
      .any()
      .meta({
        description: 'Specifies the name of the security policy that is attached to the server.',
      }),
  ),
})

export type DescribeSecurityPolicyRequest = z.infer<typeof DescribeSecurityPolicyRequestSchema>

export const StateSchema = z
  .enum(['OFFLINE', 'ONLINE', 'STARTING', 'STOPPING', 'START_FAILED', 'STOP_FAILED'])
  .meta({
    description:
      "<p>Describes the condition of a file transfer protocol-enabled server with respect to its ability to perform file operations. There are six possible states: <code>OFFLINE</code>, <code>ONLINE</code>, <code>STARTING</code>, <code>STOPPING</code>, <code>START_FAILED</code>, and <code>STOP_FAILED</code>.</p> <p> <code>OFFLINE</code> indicates that the server exists, but that it is not available for file operations. <code>ONLINE</code> indicates that the server is available to perform file operations. <code>STARTING</code> indicates that the server's was instantiated, but the server is not yet available to perform file operations. Under normal conditions, it can take a couple of minutes for the server to be completely operational. Both <code>START_FAILED</code> and <code>STOP_FAILED</code> are error conditions.</p>",
  })

export type State = z.infer<typeof StateSchema>

export const UserCountSchema = z.int()

export type UserCount = z.infer<typeof UserCountSchema>

export const DescribedServerSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'Specifies the unique Amazon Resource Name (ARN) of the server.' }),
    ),
    Certificate: z
      .intersection(
        CertificateSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the ARN of the Amazon Web ServicesCertificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.',
          }),
      )
      .exactOptional(),
    ProtocolDetails: z
      .intersection(
        ProtocolDetailsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Domain: z
      .intersection(
        DomainSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the domain of the storage system that is used for file transfers.',
          }),
      )
      .exactOptional(),
    EndpointDetails: z
      .intersection(
        EndpointDetailsSchema,
        z
          .any()
          .meta({
            description:
              "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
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
              "Defines the type of endpoint that your server is connected to. If your server is connected to a VPC endpoint, your server isn't accessible over the public internet.",
          }),
      )
      .exactOptional(),
    HostKeyFingerprint: z
      .intersection(
        HostKeyFingerprintSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the Base64-encoded SHA256 fingerprint of the server's host key. This value is equivalent to the output of the <code>ssh-keygen -l -f my-new-server-key</code> command.",
          }),
      )
      .exactOptional(),
    IdentityProviderDetails: z
      .intersection(
        IdentityProviderDetailsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies information to call a customer-supplied authentication API. This field is not populated when the <code>IdentityProviderType</code> of a server is <code>AWS_DIRECTORY_SERVICE</code> or <code>SERVICE_MANAGED</code>.',
          }),
      )
      .exactOptional(),
    IdentityProviderType: z
      .intersection(
        IdentityProviderTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
          }),
      )
      .exactOptional(),
    LoggingRole: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
          }),
      )
      .exactOptional(),
    PostAuthenticationLoginBanner: z
      .intersection(
        PostAuthenticationLoginBannerSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
          }),
      )
      .exactOptional(),
    PreAuthenticationLoginBanner: z
      .intersection(
        PreAuthenticationLoginBannerSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
          }),
      )
      .exactOptional(),
    Protocols: z
      .intersection(
        ProtocolsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
          }),
      )
      .exactOptional(),
    SecurityPolicyName: z
      .intersection(
        SecurityPolicyNameSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the security policy that is attached to the server.',
          }),
      )
      .exactOptional(),
    ServerId: z
      .intersection(
        ServerIdSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the unique system-assigned identifier for a server that you instantiate.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The condition of the server that was described. A value of <code>ONLINE</code> indicates that the server can accept jobs and transfer files. A <code>State</code> value of <code>OFFLINE</code> means that the server cannot perform file transfer operations.</p> <p>The states of <code>STARTING</code> and <code>STOPPING</code> indicate that the server is in an intermediate state, either not fully able to respond, or not fully offline. The values of <code>START_FAILED</code> or <code>STOP_FAILED</code> can indicate an error condition.</p>',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the key-value pairs that you can use to search for and group servers that were assigned to the server that was described.',
          }),
      )
      .exactOptional(),
    UserCount: z
      .intersection(
        UserCountSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of users that are assigned to a server you specified with the <code>ServerId</code>.',
          }),
      )
      .exactOptional(),
    WorkflowDetails: z
      .intersection(
        WorkflowDetailsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Describes the properties of a file transfer protocol-enabled server that was specified.',
  })

export type DescribedServer = z.infer<typeof DescribedServerSchema>

export const DescribeServerResponseSchema = z.object({
  Server: z.intersection(
    DescribedServerSchema,
    z
      .any()
      .meta({
        description:
          'An array containing the properties of a server with the <code>ServerID</code> you specified.',
      }),
  ),
})

export type DescribeServerResponse = z.infer<typeof DescribeServerResponseSchema>

export const DescribeServerRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z.any().meta({ description: 'A system-assigned unique identifier for a server.' }),
  ),
})

export type DescribeServerRequest = z.infer<typeof DescribeServerRequestSchema>

export const SshPublicKeySchema = z
  .object({
    DateImported: z.intersection(
      DateImportedSchema,
      z
        .any()
        .meta({
          description: 'Specifies the date that the public key was added to the user account.',
        }),
    ),
    SshPublicKeyBody: z.intersection(
      SshPublicKeyBodySchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the content of the SSH public key as specified by the <code>PublicKeyId</code>.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
        }),
    ),
    SshPublicKeyId: z.intersection(
      SshPublicKeyIdSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the <code>SshPublicKeyId</code> parameter contains the identifier of the public key.',
        }),
    ),
  })
  .meta({
    description:
      'Provides information about the public Secure Shell (SSH) key that is associated with a user account for the specific file transfer protocol-enabled server (as identified by <code>ServerId</code>). The information returned includes the date the key was imported, the public key contents, and the public key ID. A user can store more than one SSH public key associated with their user name on a specific server.',
  })

export type SshPublicKey = z.infer<typeof SshPublicKeySchema>

export const SshPublicKeysSchema = z.array(SshPublicKeySchema).max(5)

export type SshPublicKeys = z.infer<typeof SshPublicKeysSchema>

export const DescribedUserSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the unique Amazon Resource Name (ARN) for the user that was requested to be described.',
        }),
    ),
    HomeDirectory: z
      .intersection(
        HomeDirectorySchema,
        z
          .any()
          .meta({
            description:
              '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
          }),
      )
      .exactOptional(),
    HomeDirectoryMappings: z
      .intersection(
        HomeDirectoryMappingsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>In most cases, you can use this value instead of the session policy to lock your user down to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the HomeDirectory parameter value.</p>',
          }),
      )
      .exactOptional(),
    HomeDirectoryType: z
      .intersection(
        HomeDirectoryTypeSchema,
        z
          .any()
          .meta({
            description:
              "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
          }),
      )
      .exactOptional(),
    Policy: z
      .intersection(
        PolicySchema,
        z
          .any()
          .meta({
            description:
              "A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user's access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.",
          }),
      )
      .exactOptional(),
    PosixProfile: z
      .intersection(
        PosixProfileSchema,
        z
          .any()
          .meta({
            description:
              "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon Elastic File System (Amazon EFS) file systems. The POSIX permissions that are set on files and directories in your file system determine the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
          }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
          }),
      )
      .exactOptional(),
    SshPublicKeys: z
      .intersection(
        SshPublicKeysSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the public key portion of the Secure Shell (SSH) keys stored for the described user.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the key-value pairs for the user requested. Tag can be used to search for and group users for a variety of purposes.',
          }),
      )
      .exactOptional(),
    UserName: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the user that was requested to be described. User names are used for authentication purposes. This is the string that will be used by your user when they log in to your server.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of a user that was specified.' })

export type DescribedUser = z.infer<typeof DescribedUserSchema>

export const DescribeUserResponseSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server that has this user assigned.',
      }),
  ),
  User: z.intersection(
    DescribedUserSchema,
    z
      .any()
      .meta({
        description:
          'An array containing the properties of the user account for the <code>ServerID</code> value that you specified.',
      }),
  ),
})

export type DescribeUserResponse = z.infer<typeof DescribeUserResponseSchema>

export const DescribeUserRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server that has this user assigned.',
      }),
  ),
  UserName: z.intersection(
    UserNameSchema,
    z
      .any()
      .meta({
        description:
          'The name of the user assigned to one or more servers. User names are part of the sign-in credentials to use the Transfer Family service and perform file transfer tasks.',
      }),
  ),
})

export type DescribeUserRequest = z.infer<typeof DescribeUserRequestSchema>

export const DescribedWorkflowSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({ description: 'Specifies the unique Amazon Resource Name (ARN) for the workflow.' }),
    ),
    Description: z
      .intersection(
        WorkflowDescriptionSchema,
        z.any().meta({ description: 'Specifies the text description for the workflow.' }),
      )
      .exactOptional(),
    Steps: z
      .intersection(
        WorkflowStepsSchema,
        z
          .any()
          .meta({
            description: 'Specifies the details for the steps that are in the specified workflow.',
          }),
      )
      .exactOptional(),
    OnExceptionSteps: z
      .intersection(
        WorkflowStepsSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the steps (actions) to take if errors are encountered during execution of the workflow.',
          }),
      )
      .exactOptional(),
    WorkflowId: z
      .intersection(
        WorkflowIdSchema,
        z.any().meta({ description: 'A unique identifier for the workflow.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagsSchema,
        z
          .any()
          .meta({
            description:
              'Key-value pairs that can be used to group and search for workflows. Tags are metadata attached to workflows for any purpose.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of the specified workflow' })

export type DescribedWorkflow = z.infer<typeof DescribedWorkflowSchema>

export const DescribeWorkflowResponseSchema = z.object({
  Workflow: z.intersection(
    DescribedWorkflowSchema,
    z.any().meta({ description: 'The structure that contains the details of the workflow.' }),
  ),
})

export type DescribeWorkflowResponse = z.infer<typeof DescribeWorkflowResponseSchema>

export const DescribeWorkflowRequestSchema = z.object({
  WorkflowId: z.intersection(
    WorkflowIdSchema,
    z.any().meta({ description: 'A unique identifier for the workflow.' }),
  ),
})

export type DescribeWorkflowRequest = z.infer<typeof DescribeWorkflowRequestSchema>

export const ImportCertificateResponseSchema = z.object({
  CertificateId: z.intersection(
    CertificateIdSchema,
    z
      .any()
      .meta({
        description:
          'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
      }),
  ),
})

export type ImportCertificateResponse = z.infer<typeof ImportCertificateResponseSchema>

export const PrivateKeyTypeSchema = z
  .string()
  .regex(/^[\u0009\u000A\u000D\u0020-\u00FF]*/)
  .min(1)
  .max(16384)

export type PrivateKeyType = z.infer<typeof PrivateKeyTypeSchema>

export const ImportCertificateRequestSchema = z.object({
  Usage: z.intersection(
    CertificateUsageTypeSchema,
    z
      .any()
      .meta({
        description: 'Specifies whether this certificate is used for signing or encryption.',
      }),
  ),
  Certificate: z.intersection(
    CertificateBodyTypeSchema,
    z
      .any()
      .meta({
        description:
          '<ul> <li> <p>For the CLI, provide a file path for a certificate in URI format. For example, <code>--certificate file://encryption-cert.pem</code>. Alternatively, you can provide the raw content.</p> </li> <li> <p>For the SDK, specify the raw content of a certificate file. For example, <code>--certificate "`cat encryption-cert.pem`"</code>.</p> </li> </ul>',
      }),
  ),
  CertificateChain: z
    .intersection(
      CertificateChainTypeSchema,
      z
        .any()
        .meta({
          description:
            "An optional list of certificates that make up the chain for the certificate that's being imported.",
        }),
    )
    .exactOptional(),
  PrivateKey: z
    .intersection(
      PrivateKeyTypeSchema,
      z
        .any()
        .meta({
          description:
            '<ul> <li> <p>For the CLI, provide a file path for a private key in URI format.For example, <code>--private-key file://encryption-key.pem</code>. Alternatively, you can provide the raw content of the private key file.</p> </li> <li> <p>For the SDK, specify the raw content of a private key file. For example, <code>--private-key "`cat encryption-key.pem`"</code> </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  ActiveDate: z
    .intersection(
      CertDateSchema,
      z
        .any()
        .meta({
          description: 'An optional date that specifies when the certificate becomes active.',
        }),
    )
    .exactOptional(),
  InactiveDate: z
    .intersection(
      CertDateSchema,
      z
        .any()
        .meta({
          description: 'An optional date that specifies when the certificate becomes inactive.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A short description that helps identify the certificate. ' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description: 'Key-value pairs that can be used to group and search for certificates.',
        }),
    )
    .exactOptional(),
})

export type ImportCertificateRequest = z.infer<typeof ImportCertificateRequestSchema>

export const ImportHostKeyResponseSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z.any().meta({ description: 'Returns the server identifier that contains the imported key.' }),
  ),
  HostKeyId: z.intersection(
    HostKeyIdSchema,
    z.any().meta({ description: 'Returns the host key identifier for the imported key.' }),
  ),
})

export type ImportHostKeyResponse = z.infer<typeof ImportHostKeyResponseSchema>

export const ImportHostKeyRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the server that contains the host key that you are importing.',
      }),
  ),
  HostKeyBody: z.intersection(
    HostKeySchema,
    z
      .any()
      .meta({
        description:
          '<p>The private key portion of an SSH key pair.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
      }),
  ),
  Description: z
    .intersection(
      HostKeyDescriptionSchema,
      z.any().meta({ description: 'The text description that identifies this host key.' }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description: 'Key-value pairs that can be used to group and search for host keys.',
        }),
    )
    .exactOptional(),
})

export type ImportHostKeyRequest = z.infer<typeof ImportHostKeyRequestSchema>

export const ImportSshPublicKeyResponseSchema = z
  .object({
    ServerId: z.intersection(
      ServerIdSchema,
      z.any().meta({ description: 'A system-assigned unique identifier for a server.' }),
    ),
    SshPublicKeyId: z.intersection(
      SshPublicKeyIdSchema,
      z
        .any()
        .meta({ description: 'The name given to a public key by the system that was imported.' }),
    ),
    UserName: z.intersection(
      UserNameSchema,
      z
        .any()
        .meta({
          description:
            'A user name assigned to the <code>ServerID</code> value that you specified.',
        }),
    ),
  })
  .meta({
    description:
      'Identifies the user, the server they belong to, and the identifier of the SSH public key associated with that user. A user can have more than one key on each server that they are associated with.',
  })

export type ImportSshPublicKeyResponse = z.infer<typeof ImportSshPublicKeyResponseSchema>

export const ImportSshPublicKeyRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z.any().meta({ description: 'A system-assigned unique identifier for a server.' }),
  ),
  SshPublicKeyBody: z.intersection(
    SshPublicKeyBodySchema,
    z
      .any()
      .meta({
        description:
          '<p>The public key portion of an SSH key pair.</p> <p>Transfer Family accepts RSA, ECDSA, and ED25519 keys.</p>',
      }),
  ),
  UserName: z.intersection(
    UserNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the user account that is assigned to one or more servers.',
      }),
  ),
})

export type ImportSshPublicKeyRequest = z.infer<typeof ImportSshPublicKeyRequestSchema>

export const NextTokenSchema = z.string().min(1).max(6144)

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListedAccessSchema = z
  .object({
    HomeDirectory: z
      .intersection(
        HomeDirectorySchema,
        z
          .any()
          .meta({
            description:
              '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
          }),
      )
      .exactOptional(),
    HomeDirectoryType: z
      .intersection(
        HomeDirectoryTypeSchema,
        z
          .any()
          .meta({
            description:
              "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
          }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
          }),
      )
      .exactOptional(),
    ExternalId: z
      .intersection(
        ExternalIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Lists the properties for one or more specified associated accesses.' })

export type ListedAccess = z.infer<typeof ListedAccessSchema>

export const ListedAccessesSchema = z.array(ListedAccessSchema)

export type ListedAccesses = z.infer<typeof ListedAccessesSchema>

export const ListAccessesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you can get additional results from the <code>ListAccesses</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional accesses.',
        }),
    )
    .exactOptional(),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server that has users assigned to it.',
      }),
  ),
  Accesses: z.intersection(
    ListedAccessesSchema,
    z
      .any()
      .meta({
        description:
          'Returns the accesses and their properties for the <code>ServerId</code> value that you specify.',
      }),
  ),
})

export type ListAccessesResponse = z.infer<typeof ListAccessesResponseSchema>

export const MaxResultsSchema = z.int().min(1).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAccessesRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'Specifies the maximum number of access SIDs to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you can get additional results from the <code>ListAccesses</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional accesses.',
        }),
    )
    .exactOptional(),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server that has users assigned to it.',
      }),
  ),
})

export type ListAccessesRequest = z.infer<typeof ListAccessesRequestSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ListedAgreementSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the specified agreement.' }),
      )
      .exactOptional(),
    AgreementId: z
      .intersection(
        AgreementIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The current description for the agreement. You can change it by calling the <code>UpdateAgreement</code> operation and providing a new description. ',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AgreementStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              'The agreement can be either <code>ACTIVE</code> or <code>INACTIVE</code>.',
          }),
      )
      .exactOptional(),
    ServerId: z
      .intersection(
        ServerIdSchema,
        z.any().meta({ description: 'The unique identifier for the agreement.' }),
      )
      .exactOptional(),
    LocalProfileId: z
      .intersection(
        ProfileIdSchema,
        z.any().meta({ description: 'A unique identifier for the AS2 local profile.' }),
      )
      .exactOptional(),
    PartnerProfileId: z
      .intersection(
        ProfileIdSchema,
        z.any().meta({ description: 'A unique identifier for the partner profile.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of an agreement.' })

export type ListedAgreement = z.infer<typeof ListedAgreementSchema>

export const ListedAgreementsSchema = z.array(ListedAgreementSchema)

export type ListedAgreements = z.infer<typeof ListedAgreementsSchema>

export const ListAgreementsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Returns a token that you can use to call <code>ListAgreements</code> again and receive additional results, if there are any.',
        }),
    )
    .exactOptional(),
  Agreements: z.intersection(
    ListedAgreementsSchema,
    z
      .any()
      .meta({
        description: 'Returns an array, where each item contains the details of an agreement.',
      }),
  ),
})

export type ListAgreementsResponse = z.infer<typeof ListAgreementsResponseSchema>

export const ListAgreementsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of agreements to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you can get additional results from the <code>ListAgreements</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional agreements.',
        }),
    )
    .exactOptional(),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description: 'The identifier of the server for which you want a list of agreements.',
      }),
  ),
})

export type ListAgreementsRequest = z.infer<typeof ListAgreementsRequestSchema>

export const ListedCertificateSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the specified certificate.' }),
      )
      .exactOptional(),
    CertificateId: z
      .intersection(
        CertificateIdSchema,
        z
          .any()
          .meta({
            description:
              'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
          }),
      )
      .exactOptional(),
    Usage: z
      .intersection(
        CertificateUsageTypeSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether this certificate is used for signing or encryption.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CertificateStatusTypeSchema,
        z
          .any()
          .meta({
            description:
              'The certificate can be either <code>ACTIVE</code>, <code>PENDING_ROTATION</code>, or <code>INACTIVE</code>. <code>PENDING_ROTATION</code> means that this certificate will replace the current certificate when it expires.',
          }),
      )
      .exactOptional(),
    ActiveDate: z
      .intersection(
        CertDateSchema,
        z
          .any()
          .meta({
            description: 'An optional date that specifies when the certificate becomes active.',
          }),
      )
      .exactOptional(),
    InactiveDate: z
      .intersection(
        CertDateSchema,
        z
          .any()
          .meta({
            description: 'An optional date that specifies when the certificate becomes inactive.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        CertificateTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type for the certificate. If a private key has been specified for the certificate, its type is <code>CERTIFICATE_WITH_PRIVATE_KEY</code>. If there is no private key, the type is <code>CERTIFICATE</code>.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        DescriptionSchema,
        z
          .any()
          .meta({
            description: "The name or short description that's used to identify the certificate.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Describes the properties of a certificate.' })

export type ListedCertificate = z.infer<typeof ListedCertificateSchema>

export const ListedCertificatesSchema = z.array(ListedCertificateSchema)

export type ListedCertificates = z.infer<typeof ListedCertificatesSchema>

export const ListCertificatesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description: 'Returns the next token, which you can use to list the next certificate.',
        }),
    )
    .exactOptional(),
  Certificates: z.intersection(
    ListedCertificatesSchema,
    z
      .any()
      .meta({
        description:
          'Returns an array of the certificates that are specified in the <code>ListCertificates</code> call.',
      }),
  ),
})

export type ListCertificatesResponse = z.infer<typeof ListCertificatesResponseSchema>

export const ListCertificatesRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of certificates to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you can get additional results from the <code>ListCertificates</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional certificates.',
        }),
    )
    .exactOptional(),
})

export type ListCertificatesRequest = z.infer<typeof ListCertificatesRequestSchema>

export const ListedConnectorSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the specified connector.' }),
      )
      .exactOptional(),
    ConnectorId: z
      .intersection(
        ConnectorIdSchema,
        z.any().meta({ description: 'The unique identifier for the connector.' }),
      )
      .exactOptional(),
    Url: z
      .intersection(
        UrlSchema,
        z.any().meta({ description: "The URL of the partner's AS2 endpoint." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns details of the connector that is specified.' })

export type ListedConnector = z.infer<typeof ListedConnectorSchema>

export const ListedConnectorsSchema = z.array(ListedConnectorSchema)

export type ListedConnectors = z.infer<typeof ListedConnectorsSchema>

export const ListConnectorsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Returns a token that you can use to call <code>ListConnectors</code> again and receive additional results, if there are any.',
        }),
    )
    .exactOptional(),
  Connectors: z.intersection(
    ListedConnectorsSchema,
    z
      .any()
      .meta({
        description: 'Returns an array, where each item contains the details of a connector.',
      }),
  ),
})

export type ListConnectorsResponse = z.infer<typeof ListConnectorsResponseSchema>

export const ListConnectorsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of connectors to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you can get additional results from the <code>ListConnectors</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional connectors.',
        }),
    )
    .exactOptional(),
})

export type ListConnectorsRequest = z.infer<typeof ListConnectorsRequestSchema>

export const ListedExecutionSchema = z
  .object({
    ExecutionId: z
      .intersection(
        ExecutionIdSchema,
        z.any().meta({ description: 'A unique identifier for the execution of a workflow.' }),
      )
      .exactOptional(),
    InitialFileLocation: z
      .intersection(
        FileLocationSchema,
        z
          .any()
          .meta({
            description:
              'A structure that describes the Amazon S3 or EFS file location. This is the file location when the execution begins: if the file is being copied, this is the initial (as opposed to destination) file location.',
          }),
      )
      .exactOptional(),
    ServiceMetadata: z
      .intersection(
        ServiceMetadataSchema,
        z
          .any()
          .meta({
            description:
              'A container object for the session details that are associated with a workflow.',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        ExecutionStatusSchema,
        z
          .any()
          .meta({
            description:
              'The status is one of the execution. Can be in progress, completed, exception encountered, or handling the exception.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns properties of the execution that is specified.' })

export type ListedExecution = z.infer<typeof ListedExecutionSchema>

export const ListedExecutionsSchema = z.array(ListedExecutionSchema)

export type ListedExecutions = z.infer<typeof ListedExecutionsSchema>

export const ListExecutionsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' <code>ListExecutions</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional executions.',
        }),
    )
    .exactOptional(),
  WorkflowId: z.intersection(
    WorkflowIdSchema,
    z.any().meta({ description: 'A unique identifier for the workflow.' }),
  ),
  Executions: z.intersection(
    ListedExecutionsSchema,
    z
      .any()
      .meta({
        description:
          '<p>Returns the details for each execution.</p> <ul> <li> <p> <b>NextToken</b>: returned from a call to several APIs, you can use pass it to a subsequent command to continue listing additional executions.</p> </li> <li> <p> <b>StartTime</b>: timestamp indicating when the execution began.</p> </li> <li> <p> <b>Executions</b>: details of the execution, including the execution ID, initial file location, and Service metadata.</p> </li> <li> <p> <b>Status</b>: one of the following values: <code>IN_PROGRESS</code>, <code>COMPLETED</code>, <code>EXCEPTION</code>, <code>HANDLING_EXEPTION</code>. </p> </li> </ul>',
      }),
  ),
})

export type ListExecutionsResponse = z.infer<typeof ListExecutionsResponseSchema>

export const ListExecutionsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'Specifies the maximum number of executions to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p> <code>ListExecutions</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional executions.</p> <p> This is useful for pagination, for instance. If you have 100 executions for a workflow, you might only want to list first 10. If so, call the API by specifying the <code>max-results</code>: </p> <p> <code>aws transfer list-executions --max-results 10</code> </p> <p> This returns details for the first 10 executions, as well as the pointer (<code>NextToken</code>) to the eleventh execution. You can now call the API again, supplying the <code>NextToken</code> value you received: </p> <p> <code>aws transfer list-executions --max-results 10 --next-token $somePointerReturnedFromPreviousListResult</code> </p> <p> This call returns the next 10 executions, the 11th through the 20th. You can then repeat the call until the details for all 100 executions have been returned. </p>',
        }),
    )
    .exactOptional(),
  WorkflowId: z.intersection(
    WorkflowIdSchema,
    z.any().meta({ description: 'A unique identifier for the workflow.' }),
  ),
})

export type ListExecutionsRequest = z.infer<typeof ListExecutionsRequestSchema>

export const ListedHostKeySchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z.any().meta({ description: 'The unique Amazon Resource Name (ARN) of the host key.' }),
    ),
    HostKeyId: z
      .intersection(
        HostKeyIdSchema,
        z.any().meta({ description: 'A unique identifier for the host key.' }),
      )
      .exactOptional(),
    Fingerprint: z
      .intersection(
        HostKeyFingerprintSchema,
        z
          .any()
          .meta({
            description:
              'The public key fingerprint, which is a short sequence of bytes used to identify the longer public key.',
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        HostKeyDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'The current description for the host key. You can change it by calling the <code>UpdateHostKey</code> operation and providing a new description.',
          }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        HostKeyTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption algorithm that is used for the host key. The <code>Type</code> parameter is specified by using one of the following values:</p> <ul> <li> <p> <code>ssh-rsa</code> </p> </li> <li> <p> <code>ssh-ed25519</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp256</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp384</code> </p> </li> <li> <p> <code>ecdsa-sha2-nistp521</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    DateImported: z
      .intersection(
        DateImportedSchema,
        z.any().meta({ description: 'The date on which the host key was added to the server.' }),
      )
      .exactOptional(),
  })
  .meta({ description: "Returns properties of the host key that's specified." })

export type ListedHostKey = z.infer<typeof ListedHostKeySchema>

export const ListedHostKeysSchema = z.array(ListedHostKeySchema)

export type ListedHostKeys = z.infer<typeof ListedHostKeysSchema>

export const ListHostKeysResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Returns a token that you can use to call <code>ListHostKeys</code> again and receive additional results, if there are any.',
        }),
    )
    .exactOptional(),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({ description: 'Returns the server identifier that contains the listed host keys.' }),
  ),
  HostKeys: z.intersection(
    ListedHostKeysSchema,
    z
      .any()
      .meta({
        description: 'Returns an array, where each item contains the details of a host key.',
      }),
  ),
})

export type ListHostKeysResponse = z.infer<typeof ListHostKeysResponseSchema>

export const ListHostKeysRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of host keys to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When there are additional results that were not returned, a <code>NextToken</code> parameter is returned. You can use that value for a subsequent call to <code>ListHostKeys</code> to continue listing results.',
        }),
    )
    .exactOptional(),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the server that contains the host keys that you want to view.',
      }),
  ),
})

export type ListHostKeysRequest = z.infer<typeof ListHostKeysRequestSchema>

export const ListedProfileSchema = z
  .object({
    Arn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the specified profile.' }),
      )
      .exactOptional(),
    ProfileId: z
      .intersection(
        ProfileIdSchema,
        z.any().meta({ description: 'A unique identifier for the local or partner AS2 profile.' }),
      )
      .exactOptional(),
    As2Id: z
      .intersection(
        As2IdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>As2Id</code> is the <i>AS2-name</i>, as defined in the <a href="https://datatracker.ietf.org/doc/html/rfc4130">RFC 4130</a>. For inbound transfers, this is the <code>AS2-From</code> header for the AS2 messages sent from the partner. For outbound connectors, this is the <code>AS2-To</code> header for the AS2 messages sent to the partner using the <code>StartFileTransfer</code> API operation. This ID cannot include spaces.',
          }),
      )
      .exactOptional(),
    ProfileType: z
      .intersection(
        ProfileTypeSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns the properties of the profile that was specified.' })

export type ListedProfile = z.infer<typeof ListedProfileSchema>

export const ListedProfilesSchema = z.array(ListedProfileSchema)

export type ListedProfiles = z.infer<typeof ListedProfilesSchema>

export const ListProfilesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'Returns a token that you can use to call <code>ListProfiles</code> again and receive additional results, if there are any.',
        }),
    )
    .exactOptional(),
  Profiles: z.intersection(
    ListedProfilesSchema,
    z
      .any()
      .meta({
        description: 'Returns an array, where each item contains the details of a profile.',
      }),
  ),
})

export type ListProfilesResponse = z.infer<typeof ListProfilesResponseSchema>

export const ListProfilesRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'The maximum number of profiles to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When there are additional results that were not returned, a <code>NextToken</code> parameter is returned. You can use that value for a subsequent call to <code>ListProfiles</code> to continue listing results.',
        }),
    )
    .exactOptional(),
  ProfileType: z
    .intersection(
      ProfileTypeSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether to list only <code>LOCAL</code> type profiles or only <code>PARTNER</code> type profiles. If not supplied in the request, the command lists all types of profiles.',
        }),
    )
    .exactOptional(),
})

export type ListProfilesRequest = z.infer<typeof ListProfilesRequestSchema>

export const SecurityPolicyNamesSchema = z.array(SecurityPolicyNameSchema)

export type SecurityPolicyNames = z.infer<typeof SecurityPolicyNamesSchema>

export const ListSecurityPoliciesResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you can get additional results from the <code>ListSecurityPolicies</code> operation, a <code>NextToken</code> parameter is returned in the output. In a following command, you can pass in the <code>NextToken</code> parameter to continue listing security policies.',
        }),
    )
    .exactOptional(),
  SecurityPolicyNames: z.intersection(
    SecurityPolicyNamesSchema,
    z.any().meta({ description: 'An array of security policies that were listed.' }),
  ),
})

export type ListSecurityPoliciesResponse = z.infer<typeof ListSecurityPoliciesResponseSchema>

export const ListSecurityPoliciesRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of security policies to return as a response to the <code>ListSecurityPolicies</code> query.',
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
            'When additional results are obtained from the <code>ListSecurityPolicies</code> command, a <code>NextToken</code> parameter is returned in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional security policies.',
        }),
    )
    .exactOptional(),
})

export type ListSecurityPoliciesRequest = z.infer<typeof ListSecurityPoliciesRequestSchema>

export const ListedServerSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description: 'Specifies the unique Amazon Resource Name (ARN) for a server to be listed.',
        }),
    ),
    Domain: z
      .intersection(
        DomainSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the domain of the storage system that is used for file transfers.',
          }),
      )
      .exactOptional(),
    IdentityProviderType: z
      .intersection(
        IdentityProviderTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The mode of authentication for a server. The default value is <code>SERVICE_MANAGED</code>, which allows you to store and access user credentials within the Transfer Family service.</p> <p>Use <code>AWS_DIRECTORY_SERVICE</code> to provide access to Active Directory groups in Directory Service for Microsoft Active Directory or Microsoft Active Directory in your on-premises environment or in Amazon Web Services using AD Connector. This option also requires you to provide a Directory ID by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>API_GATEWAY</code> value to integrate with an identity provider of your choosing. The <code>API_GATEWAY</code> setting requires you to provide an Amazon API Gateway endpoint URL to call for authentication by using the <code>IdentityProviderDetails</code> parameter.</p> <p>Use the <code>AWS_LAMBDA</code> value to directly use an Lambda function as your identity provider. If you choose this value, you must specify the ARN for the Lambda function in the <code>Function</code> parameter or the <code>IdentityProviderDetails</code> data type.</p>',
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
              "Specifies the type of VPC endpoint that your server is connected to. If your server is connected to a VPC endpoint, your server isn't accessible over the public internet.",
          }),
      )
      .exactOptional(),
    LoggingRole: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
          }),
      )
      .exactOptional(),
    ServerId: z
      .intersection(
        ServerIdSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the unique system assigned identifier for the servers that were listed.',
          }),
      )
      .exactOptional(),
    State: z
      .intersection(
        StateSchema,
        z
          .any()
          .meta({
            description:
              '<p>The condition of the server that was described. A value of <code>ONLINE</code> indicates that the server can accept jobs and transfer files. A <code>State</code> value of <code>OFFLINE</code> means that the server cannot perform file transfer operations.</p> <p>The states of <code>STARTING</code> and <code>STOPPING</code> indicate that the server is in an intermediate state, either not fully able to respond, or not fully offline. The values of <code>START_FAILED</code> or <code>STOP_FAILED</code> can indicate an error condition.</p>',
          }),
      )
      .exactOptional(),
    UserCount: z
      .intersection(
        UserCountSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of users that are assigned to a server you specified with the <code>ServerId</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns properties of a file transfer protocol-enabled server that was specified.',
  })

export type ListedServer = z.infer<typeof ListedServerSchema>

export const ListedServersSchema = z.array(ListedServerSchema)

export type ListedServers = z.infer<typeof ListedServersSchema>

export const ListServersResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you can get additional results from the <code>ListServers</code> operation, a <code>NextToken</code> parameter is returned in the output. In a following command, you can pass in the <code>NextToken</code> parameter to continue listing additional servers.',
        }),
    )
    .exactOptional(),
  Servers: z.intersection(
    ListedServersSchema,
    z.any().meta({ description: 'An array of servers that were listed.' }),
  ),
})

export type ListServersResponse = z.infer<typeof ListServersResponseSchema>

export const ListServersRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of servers to return as a response to the <code>ListServers</code> query.',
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
            'When additional results are obtained from the <code>ListServers</code> command, a <code>NextToken</code> parameter is returned in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional servers.',
        }),
    )
    .exactOptional(),
})

export type ListServersRequest = z.infer<typeof ListServersRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Arn: z
    .intersection(
      ArnSchema,
      z.any().meta({ description: 'The ARN you specified to list the tags of.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you can get additional results from the <code>ListTagsForResource</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional tags.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            'Key-value pairs that are assigned to a resource, usually for the purpose of grouping and searching for items. Tags are metadata that you define.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ListTagsForResourceRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'Requests the tags associated with a particular Amazon Resource Name (ARN). An ARN is an identifier for a specific Amazon Web Services resource, such as a server, user, or role.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of tags to return as a response to the <code>ListTagsForResource</code> request.',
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
            'When you request additional results from the <code>ListTagsForResource</code> operation, a <code>NextToken</code> parameter is returned in the input. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional tags.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const SshPublicKeyCountSchema = z.int()

export type SshPublicKeyCount = z.infer<typeof SshPublicKeyCountSchema>

export const ListedUserSchema = z
  .object({
    Arn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'Provides the unique Amazon Resource Name (ARN) for the user that you want to learn about.',
        }),
    ),
    HomeDirectory: z
      .intersection(
        HomeDirectorySchema,
        z
          .any()
          .meta({
            description:
              '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
          }),
      )
      .exactOptional(),
    HomeDirectoryType: z
      .intersection(
        HomeDirectoryTypeSchema,
        z
          .any()
          .meta({
            description:
              "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
          }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        RoleSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.</p> <note> <p>The IAM role that controls your users' access to your Amazon S3 bucket for servers with <code>Domain=S3</code>, or your EFS file system for servers with <code>Domain=EFS</code>. </p> <p>The policies attached to this role determine the level of access you want to provide your users when transferring files into and out of your S3 buckets or EFS file systems.</p> </note>",
          }),
      )
      .exactOptional(),
    SshPublicKeyCount: z
      .intersection(
        SshPublicKeyCountSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the number of SSH public keys stored for the user you specified.',
          }),
      )
      .exactOptional(),
    UserName: z
      .intersection(
        UserNameSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the name of the user whose ARN was specified. User names are used for authentication purposes.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Returns properties of the user that you specify.' })

export type ListedUser = z.infer<typeof ListedUserSchema>

export const ListedUsersSchema = z.array(ListedUserSchema)

export type ListedUsers = z.infer<typeof ListedUsersSchema>

export const ListUsersResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'When you can get additional results from the <code>ListUsers</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional users.',
        }),
    )
    .exactOptional(),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server that the users are assigned to.',
      }),
  ),
  Users: z.intersection(
    ListedUsersSchema,
    z
      .any()
      .meta({
        description:
          'Returns the user accounts and their properties for the <code>ServerId</code> value that you specify.',
      }),
  ),
})

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const ListUsersRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'Specifies the number of users to return as a response to the <code>ListUsers</code> request.',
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
            'When you can get additional results from the <code>ListUsers</code> call, a <code>NextToken</code> parameter is returned in the output. You can then pass in a subsequent command to the <code>NextToken</code> parameter to continue listing additional users.',
        }),
    )
    .exactOptional(),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server that has users assigned to it.',
      }),
  ),
})

export type ListUsersRequest = z.infer<typeof ListUsersRequestSchema>

export const ListedWorkflowSchema = z
  .object({
    WorkflowId: z
      .intersection(
        WorkflowIdSchema,
        z.any().meta({ description: 'A unique identifier for the workflow.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        WorkflowDescriptionSchema,
        z.any().meta({ description: 'Specifies the text description for the workflow.' }),
      )
      .exactOptional(),
    Arn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'Specifies the unique Amazon Resource Name (ARN) for the workflow.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the identifier, text description, and Amazon Resource Name (ARN) for the workflow.',
  })

export type ListedWorkflow = z.infer<typeof ListedWorkflowSchema>

export const ListedWorkflowsSchema = z.array(ListedWorkflowSchema)

export type ListedWorkflows = z.infer<typeof ListedWorkflowsSchema>

export const ListWorkflowsResponseSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' <code>ListWorkflows</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional workflows.',
        }),
    )
    .exactOptional(),
  Workflows: z.intersection(
    ListedWorkflowsSchema,
    z
      .any()
      .meta({
        description:
          'Returns the <code>Arn</code>, <code>WorkflowId</code>, and <code>Description</code> for each workflow.',
      }),
  ),
})

export type ListWorkflowsResponse = z.infer<typeof ListWorkflowsResponseSchema>

export const ListWorkflowsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z.any().meta({ description: 'Specifies the maximum number of workflows to return.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            ' <code>ListWorkflows</code> returns the <code>NextToken</code> parameter in the output. You can then pass the <code>NextToken</code> parameter in a subsequent command to continue listing additional workflows.',
        }),
    )
    .exactOptional(),
})

export type ListWorkflowsRequest = z.infer<typeof ListWorkflowsRequestSchema>

export const SendWorkflowStepStateResponseSchema = z.object({})

export type SendWorkflowStepStateResponse = z.infer<typeof SendWorkflowStepStateResponseSchema>

export const CallbackTokenSchema = z.string().regex(/\w+/).min(1).max(64)

export type CallbackToken = z.infer<typeof CallbackTokenSchema>

export const CustomStepStatusSchema = z.enum(['SUCCESS', 'FAILURE'])

export type CustomStepStatus = z.infer<typeof CustomStepStatusSchema>

export const SendWorkflowStepStateRequestSchema = z.object({
  WorkflowId: z.intersection(
    WorkflowIdSchema,
    z.any().meta({ description: 'A unique identifier for the workflow.' }),
  ),
  ExecutionId: z.intersection(
    ExecutionIdSchema,
    z.any().meta({ description: 'A unique identifier for the execution of a workflow.' }),
  ),
  Token: z.intersection(
    CallbackTokenSchema,
    z
      .any()
      .meta({
        description:
          'Used to distinguish between multiple callbacks for multiple Lambda steps within the same execution.',
      }),
  ),
  Status: z.intersection(
    CustomStepStatusSchema,
    z.any().meta({ description: 'Indicates whether the specified step succeeded or failed.' }),
  ),
})

export type SendWorkflowStepStateRequest = z.infer<typeof SendWorkflowStepStateRequestSchema>

export const TransferIdSchema = z
  .string()
  .regex(/^[0-9a-zA-Z.\/-]+$/)
  .min(1)
  .max(512)

export type TransferId = z.infer<typeof TransferIdSchema>

export const StartFileTransferResponseSchema = z.object({
  TransferId: z.intersection(
    TransferIdSchema,
    z.any().meta({ description: 'Returns the unique identifier for this file transfer. ' }),
  ),
})

export type StartFileTransferResponse = z.infer<typeof StartFileTransferResponseSchema>

export const FilePathSchema = z.string().regex(/^(.)+/).min(1).max(1024)

export type FilePath = z.infer<typeof FilePathSchema>

export const FilePathsSchema = z.array(FilePathSchema).min(1).max(10)

export type FilePaths = z.infer<typeof FilePathsSchema>

export const StartFileTransferRequestSchema = z.object({
  ConnectorId: z.intersection(
    ConnectorIdSchema,
    z.any().meta({ description: 'The unique identifier for the connector. ' }),
  ),
  SendFilePaths: z.intersection(
    FilePathsSchema,
    z
      .any()
      .meta({
        description:
          'An array of strings. Each string represents the absolute path for one outbound file transfer. For example, <code> <i>DOC-EXAMPLE-BUCKET</i>/<i>myfile.txt</i> </code>. ',
      }),
  ),
})

export type StartFileTransferRequest = z.infer<typeof StartFileTransferRequestSchema>

export const StartServerRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({ description: 'A system-assigned unique identifier for a server that you start.' }),
  ),
})

export type StartServerRequest = z.infer<typeof StartServerRequestSchema>

export const StopServerRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({ description: 'A system-assigned unique identifier for a server that you stopped.' }),
  ),
})

export type StopServerRequest = z.infer<typeof StopServerRequestSchema>

export const TagResourceRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'An Amazon Resource Name (ARN) for a specific Amazon Web Services resource, such as a server, user, or role.',
      }),
  ),
  Tags: z.intersection(
    TagsSchema,
    z
      .any()
      .meta({
        description:
          'Key-value pairs assigned to ARNs that you can use to group and search for resources by type. You can attach this metadata to user accounts for any purpose.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const ResponseSchema = z.string()

export type Response = z.infer<typeof ResponseSchema>

export const StatusCodeSchema = z.int()

export type StatusCode = z.infer<typeof StatusCodeSchema>

export const MessageSchema = z.string()

export type Message = z.infer<typeof MessageSchema>

export const TestIdentityProviderResponseSchema = z.object({
  Response: z
    .intersection(
      ResponseSchema,
      z.any().meta({ description: 'The response that is returned from your API Gateway.' }),
    )
    .exactOptional(),
  StatusCode: z.intersection(
    StatusCodeSchema,
    z
      .any()
      .meta({ description: 'The HTTP status code that is the response from your API Gateway.' }),
  ),
  Message: z
    .intersection(
      MessageSchema,
      z
        .any()
        .meta({
          description:
            '<p>A message that indicates whether the test was successful or not.</p> <note> <p>If an empty string is returned, the most likely cause is that the authentication failed due to an incorrect username or password.</p> </note>',
        }),
    )
    .exactOptional(),
  Url: z.intersection(
    UrlSchema,
    z.any().meta({ description: 'The endpoint of the service used to authenticate a user.' }),
  ),
})

export type TestIdentityProviderResponse = z.infer<typeof TestIdentityProviderResponseSchema>

export const SourceIpSchema = z
  .string()
  .regex(/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/)
  .max(32)

export type SourceIp = z.infer<typeof SourceIpSchema>

export const UserPasswordSchema = z.string().max(1024)

export type UserPassword = z.infer<typeof UserPasswordSchema>

export const TestIdentityProviderRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          "A system-assigned identifier for a specific server. That server's user authentication method is tested with a user name and password.",
      }),
  ),
  ServerProtocol: z
    .intersection(
      ProtocolSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of file transfer protocol to be tested.</p> <p>The available protocols are:</p> <ul> <li> <p>Secure Shell (SSH) File Transfer Protocol (SFTP)</p> </li> <li> <p>File Transfer Protocol Secure (FTPS)</p> </li> <li> <p>File Transfer Protocol (FTP)</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  SourceIp: z
    .intersection(
      SourceIpSchema,
      z.any().meta({ description: 'The source IP address of the user account to be tested.' }),
    )
    .exactOptional(),
  UserName: z.intersection(
    UserNameSchema,
    z.any().meta({ description: 'The name of the user account to be tested.' }),
  ),
  UserPassword: z
    .intersection(
      UserPasswordSchema,
      z.any().meta({ description: 'The password of the user account to be tested.' }),
    )
    .exactOptional(),
})

export type TestIdentityProviderRequest = z.infer<typeof TestIdentityProviderRequestSchema>

export const TagKeysSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const UntagResourceRequestSchema = z.object({
  Arn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The value of the resource that will have the tag removed. An Amazon Resource Name (ARN) is an identifier for a specific Amazon Web Services resource, such as a server, user, or role.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeysSchema,
    z
      .any()
      .meta({
        description:
          'TagKeys are key-value pairs assigned to ARNs that can be used to group and search for resources by type. This metadata can be attached to resources for any purpose.',
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAccessResponseSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z.any().meta({ description: 'The identifier of the server that the user is attached to.' }),
  ),
  ExternalId: z.intersection(
    ExternalIdSchema,
    z
      .any()
      .meta({
        description:
          'The external identifier of the group whose users have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Amazon Web ServicesTransfer Family.',
      }),
  ),
})

export type UpdateAccessResponse = z.infer<typeof UpdateAccessResponseSchema>

export const UpdateAccessRequestSchema = z.object({
  HomeDirectory: z
    .intersection(
      HomeDirectorySchema,
      z
        .any()
        .meta({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
    )
    .exactOptional(),
  HomeDirectoryType: z
    .intersection(
      HomeDirectoryTypeSchema,
      z
        .any()
        .meta({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
    )
    .exactOptional(),
  HomeDirectoryMappings: z
    .intersection(
      HomeDirectoryMappingsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to <code>/</code> and set <code>Target</code> to the <code>HomeDirectory</code> parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        }),
    )
    .exactOptional(),
  Policy: z
    .intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy.html">Example session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web ServicesSecurity Token Service API Reference</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  PosixProfile: PosixProfileSchema.exactOptional(),
  Role: z
    .intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
        }),
    )
    .exactOptional(),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server instance. This is the specific server that you added your user to.',
      }),
  ),
  ExternalId: z.intersection(
    ExternalIdSchema,
    z
      .any()
      .meta({
        description:
          '<p>A unique identifier that is required to identify specific groups within your directory. The users of the group that you associate have access to your Amazon S3 or Amazon EFS resources over the enabled protocols using Transfer Family. If you know the group name, you can view the SID values by running the following command using Windows PowerShell.</p> <p> <code>Get-ADGroup -Filter {samAccountName -like "<i>YourGroupName</i>*"} -Properties * | Select SamAccountName,ObjectSid</code> </p> <p>In that command, replace <i>YourGroupName</i> with the name of your Active Directory group.</p> <p>The regular expression used to validate this parameter is a string of characters consisting of uppercase and lowercase alphanumeric characters with no spaces. You can also include underscores or any of the following characters: =,.@:/-</p>',
      }),
  ),
})

export type UpdateAccessRequest = z.infer<typeof UpdateAccessRequestSchema>

export const UpdateAgreementResponseSchema = z.object({
  AgreementId: z.intersection(
    AgreementIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      }),
  ),
})

export type UpdateAgreementResponse = z.infer<typeof UpdateAgreementResponseSchema>

export const UpdateAgreementRequestSchema = z.object({
  AgreementId: z.intersection(
    AgreementIdSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the agreement. This identifier is returned when you create an agreement.',
      }),
  ),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server instance. This is the specific server that the agreement uses.',
      }),
  ),
  Description: z
    .intersection(
      DescriptionSchema,
      z
        .any()
        .meta({
          description:
            'To replace the existing description, provide a short description for the agreement. ',
        }),
    )
    .exactOptional(),
  Status: z
    .intersection(
      AgreementStatusTypeSchema,
      z
        .any()
        .meta({
          description:
            'You can update the status for the agreement, either activating an inactive agreement or the reverse.',
        }),
    )
    .exactOptional(),
  LocalProfileId: z
    .intersection(
      ProfileIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for the AS2 local profile.</p> <p>To change the local profile identifier, provide a new value here.</p>',
        }),
    )
    .exactOptional(),
  PartnerProfileId: z
    .intersection(
      ProfileIdSchema,
      z
        .any()
        .meta({
          description:
            'A unique identifier for the partner profile. To change the partner profile identifier, provide a new value here.',
        }),
    )
    .exactOptional(),
  BaseDirectory: z
    .intersection(
      HomeDirectorySchema,
      z
        .any()
        .meta({
          description:
            'To change the landing directory (folder) for files that are transferred, provide the bucket folder that you want to use; for example, <code>/<i>DOC-EXAMPLE-BUCKET</i>/<i>home</i>/<i>mydirectory</i> </code>.',
        }),
    )
    .exactOptional(),
  AccessRole: z
    .intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
        }),
    )
    .exactOptional(),
})

export type UpdateAgreementRequest = z.infer<typeof UpdateAgreementRequestSchema>

export const UpdateCertificateResponseSchema = z.object({
  CertificateId: z.intersection(
    CertificateIdSchema,
    z
      .any()
      .meta({
        description: 'Returns the identifier of the certificate object that you are updating.',
      }),
  ),
})

export type UpdateCertificateResponse = z.infer<typeof UpdateCertificateResponseSchema>

export const UpdateCertificateRequestSchema = z.object({
  CertificateId: z.intersection(
    CertificateIdSchema,
    z
      .any()
      .meta({ description: 'The identifier of the certificate object that you are updating.' }),
  ),
  ActiveDate: z
    .intersection(
      CertDateSchema,
      z
        .any()
        .meta({
          description: 'An optional date that specifies when the certificate becomes active.',
        }),
    )
    .exactOptional(),
  InactiveDate: z
    .intersection(
      CertDateSchema,
      z
        .any()
        .meta({
          description: 'An optional date that specifies when the certificate becomes inactive.',
        }),
    )
    .exactOptional(),
  Description: z
    .intersection(
      DescriptionSchema,
      z.any().meta({ description: 'A short description to help identify the certificate.' }),
    )
    .exactOptional(),
})

export type UpdateCertificateRequest = z.infer<typeof UpdateCertificateRequestSchema>

export const UpdateConnectorResponseSchema = z.object({
  ConnectorId: z.intersection(
    ConnectorIdSchema,
    z
      .any()
      .meta({
        description: 'Returns the identifier of the connector object that you are updating.',
      }),
  ),
})

export type UpdateConnectorResponse = z.infer<typeof UpdateConnectorResponseSchema>

export const UpdateConnectorRequestSchema = z.object({
  ConnectorId: z.intersection(
    ConnectorIdSchema,
    z.any().meta({ description: 'The unique identifier for the connector.' }),
  ),
  Url: z
    .intersection(
      UrlSchema,
      z.any().meta({ description: "The URL of the partner's AS2 endpoint." }),
    )
    .exactOptional(),
  As2Config: z
    .intersection(
      As2ConnectorConfigSchema,
      z
        .any()
        .meta({ description: 'A structure that contains the parameters for a connector object.' }),
    )
    .exactOptional(),
  AccessRole: z
    .intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'With AS2, you can send files by calling <code>StartFileTransfer</code> and specifying the file paths in the request parameter, <code>SendFilePaths</code>. We use the file’s parent directory (for example, for <code>--send-file-paths /bucket/dir/file.txt</code>, parent directory is <code>/bucket/dir/</code>) to temporarily store a processed AS2 message file, store the MDN when we receive them from the partner, and write a final JSON file containing relevant metadata of the transmission. So, the <code>AccessRole</code> needs to provide read and write access to the parent directory of the file location used in the <code>StartFileTransfer</code> request. Additionally, you need to provide read and write access to the parent directory of the files that you intend to send with <code>StartFileTransfer</code>.',
        }),
    )
    .exactOptional(),
  LoggingRole: z
    .intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a connector to turn on CloudWatch logging for Amazon S3 events. When set, you can view connector activity in your CloudWatch logs.',
        }),
    )
    .exactOptional(),
})

export type UpdateConnectorRequest = z.infer<typeof UpdateConnectorRequestSchema>

export const UpdateHostKeyResponseSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'Returns the server identifier for the server that contains the updated host key.',
      }),
  ),
  HostKeyId: z.intersection(
    HostKeyIdSchema,
    z.any().meta({ description: 'Returns the host key identifier for the updated host key.' }),
  ),
})

export type UpdateHostKeyResponse = z.infer<typeof UpdateHostKeyResponseSchema>

export const UpdateHostKeyRequestSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'The identifier of the server that contains the host key that you are updating.',
      }),
  ),
  HostKeyId: z.intersection(
    HostKeyIdSchema,
    z.any().meta({ description: 'The identifier of the host key that you are updating.' }),
  ),
  Description: z.intersection(
    HostKeyDescriptionSchema,
    z.any().meta({ description: 'An updated description for the host key.' }),
  ),
})

export type UpdateHostKeyRequest = z.infer<typeof UpdateHostKeyRequestSchema>

export const UpdateProfileResponseSchema = z.object({
  ProfileId: z.intersection(
    ProfileIdSchema,
    z.any().meta({ description: "Returns the identifier for the profile that's being updated." }),
  ),
})

export type UpdateProfileResponse = z.infer<typeof UpdateProfileResponseSchema>

export const UpdateProfileRequestSchema = z.object({
  ProfileId: z.intersection(
    ProfileIdSchema,
    z.any().meta({ description: 'The identifier of the profile object that you are updating.' }),
  ),
  CertificateIds: z
    .intersection(
      CertificateIdsSchema,
      z
        .any()
        .meta({
          description:
            'An array of identifiers for the imported certificates. You use this identifier for working with profiles and partner profiles.',
        }),
    )
    .exactOptional(),
})

export type UpdateProfileRequest = z.infer<typeof UpdateProfileRequestSchema>

export const UpdateServerResponseSchema = z.object({
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server that the user account is assigned to.',
      }),
  ),
})

export type UpdateServerResponse = z.infer<typeof UpdateServerResponseSchema>

export const NullableRoleSchema = z
  .string()
  .regex(/^$|arn:.*role\/.*/)
  .max(2048)

export type NullableRole = z.infer<typeof NullableRoleSchema>

export const UpdateServerRequestSchema = z.object({
  Certificate: z
    .intersection(
      CertificateSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon Web ServicesCertificate Manager (ACM) certificate. Required when <code>Protocols</code> is set to <code>FTPS</code>.</p> <p>To request a new public certificate, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-public.html">Request a public certificate</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>To import an existing certificate into ACM, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/import-certificate.html">Importing certificates into ACM</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>To request a private certificate to use FTPS through private IP addresses, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-request-private.html">Request a private certificate</a> in the <i> Amazon Web ServicesCertificate Manager User Guide</i>.</p> <p>Certificates with the following cryptographic algorithms and key sizes are supported:</p> <ul> <li> <p>2048-bit RSA (RSA_2048)</p> </li> <li> <p>4096-bit RSA (RSA_4096)</p> </li> <li> <p>Elliptic Prime Curve 256 bit (EC_prime256v1)</p> </li> <li> <p>Elliptic Prime Curve 384 bit (EC_secp384r1)</p> </li> <li> <p>Elliptic Prime Curve 521 bit (EC_secp521r1)</p> </li> </ul> <note> <p>The certificate must be a valid SSL/TLS X.509 version 3 certificate with FQDN or IP address specified and information about the issuer.</p> </note>',
        }),
    )
    .exactOptional(),
  ProtocolDetails: z
    .intersection(
      ProtocolDetailsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The protocol settings that are configured for your server.</p> <ul> <li> <p> To indicate passive mode (for FTP and FTPS protocols), use the <code>PassiveIp</code> parameter. Enter a single dotted-quad IPv4 address, such as the external IP address of a firewall, router, or load balancer. </p> </li> <li> <p>To ignore the error that is generated when the client attempts to use the <code>SETSTAT</code> command on a file that you are uploading to an Amazon S3 bucket, use the <code>SetStatOption</code> parameter. To have the Transfer Family server ignore the <code>SETSTAT</code> command and upload files without needing to make any changes to your SFTP client, set the value to <code>ENABLE_NO_OP</code>. If you set the <code>SetStatOption</code> parameter to <code>ENABLE_NO_OP</code>, Transfer Family generates a log entry to Amazon CloudWatch Logs, so that you can determine when the client is making a <code>SETSTAT</code> call.</p> </li> <li> <p>To determine whether your Transfer Family server resumes recent, negotiated sessions through a unique session ID, use the <code>TlsSessionResumptionMode</code> parameter.</p> </li> <li> <p> <code>As2Transports</code> indicates the transport method for the AS2 messages. Currently, only HTTP is supported.</p> </li> </ul>',
        }),
    )
    .exactOptional(),
  EndpointDetails: z
    .intersection(
      EndpointDetailsSchema,
      z
        .any()
        .meta({
          description:
            "The virtual private cloud (VPC) endpoint settings that are configured for your server. When you host your endpoint within your VPC, you can make your endpoint accessible only to resources within your VPC, or you can attach Elastic IP addresses and make your endpoint accessible to clients over the internet. Your VPC's default security groups are automatically assigned to your endpoint.",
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
            "<p>The type of endpoint that you want your server to use. You can choose to make your server's endpoint publicly accessible (PUBLIC) or host it inside your VPC. With an endpoint that is hosted in a VPC, you can restrict access to your server and resources only within your VPC or choose to make it internet facing by attaching Elastic IP addresses directly to it.</p> <note> <p> After May 19, 2021, you won't be able to create a server using <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount if your account hasn't already done so before May 19, 2021. If you have already created servers with <code>EndpointType=VPC_ENDPOINT</code> in your Amazon Web Servicesaccount on or before May 19, 2021, you will not be affected. After this date, use <code>EndpointType</code>=<code>VPC</code>.</p> <p>For more information, see https://docs.aws.amazon.com/transfer/latest/userguide/create-server-in-vpc.html#deprecate-vpc-endpoint.</p> <p>It is recommended that you use <code>VPC</code> as the <code>EndpointType</code>. With this endpoint type, you have the option to directly associate up to three Elastic IPv4 addresses (BYO IP included) with your server's endpoint and use VPC security groups to restrict traffic by the client's public IP address. This is not possible with <code>EndpointType</code> set to <code>VPC_ENDPOINT</code>.</p> </note>",
        }),
    )
    .exactOptional(),
  HostKey: z
    .intersection(
      HostKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>The RSA, ECDSA, or ED25519 private key to use for your SFTP-enabled server. You can add multiple host keys, in case you want to rotate keys, or have a set of active keys that use different algorithms.</p> <p>Use the following command to generate an RSA 2048 bit key with no passphrase:</p> <p> <code>ssh-keygen -t rsa -b 2048 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Use a minimum value of 2048 for the <code>-b</code> option. You can create a stronger key by using 3072 or 4096.</p> <p>Use the following command to generate an ECDSA 256 bit key with no passphrase:</p> <p> <code>ssh-keygen -t ecdsa -b 256 -N "" -m PEM -f my-new-server-key</code>.</p> <p>Valid values for the <code>-b</code> option for ECDSA are 256, 384, and 521.</p> <p>Use the following command to generate an ED25519 key with no passphrase:</p> <p> <code>ssh-keygen -t ed25519 -N "" -f my-new-server-key</code>.</p> <p>For all of these commands, you can replace <i>my-new-server-key</i> with a string of your choice.</p> <important> <p>If you aren\'t planning to migrate existing users from an existing SFTP-enabled server to a new server, don\'t update the host key. Accidentally changing a server\'s host key can be disruptive.</p> </important> <p>For more information, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/edit-server-config.html#configuring-servers-change-host-key">Manage host keys for your SFTP-enabled server</a> in the <i>Transfer Family User Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  IdentityProviderDetails: z
    .intersection(
      IdentityProviderDetailsSchema,
      z
        .any()
        .meta({
          description:
            "An array containing all of the information required to call a customer's authentication API method.",
        }),
    )
    .exactOptional(),
  LoggingRole: z
    .intersection(
      NullableRoleSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that allows a server to turn on Amazon CloudWatch logging for Amazon S3 or Amazon EFSevents. When set, you can view user activity in your CloudWatch logs.',
        }),
    )
    .exactOptional(),
  PostAuthenticationLoginBanner: z
    .intersection(
      PostAuthenticationLoginBannerSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a string to display when users connect to a server. This string is displayed after the user authenticates.</p> <note> <p>The SFTP protocol does not support post-authentication display banners.</p> </note>',
        }),
    )
    .exactOptional(),
  PreAuthenticationLoginBanner: z
    .intersection(
      PreAuthenticationLoginBannerSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies a string to display when users connect to a server. This string is displayed before the user authenticates. For example, the following banner displays details about using the system:</p> <p> <code>This system is for the use of authorized users only. Individuals using this computer system without authority, or in excess of their authority, are subject to having all of their activities on this system monitored and recorded by system personnel.</code> </p>',
        }),
    )
    .exactOptional(),
  Protocols: z
    .intersection(
      ProtocolsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the file transfer protocol or protocols over which your file transfer protocol client can connect to your server's endpoint. The available protocols are:</p> <ul> <li> <p> <code>SFTP</code> (Secure Shell (SSH) File Transfer Protocol): File transfer over SSH</p> </li> <li> <p> <code>FTPS</code> (File Transfer Protocol Secure): File transfer with TLS encryption</p> </li> <li> <p> <code>FTP</code> (File Transfer Protocol): Unencrypted file transfer</p> </li> <li> <p> <code>AS2</code> (Applicability Statement 2): used for transporting structured business-to-business data</p> </li> </ul> <note> <ul> <li> <p>If you select <code>FTPS</code>, you must choose a certificate stored in Certificate Manager (ACM) which is used to identify your server when clients connect to it over FTPS.</p> </li> <li> <p>If <code>Protocol</code> includes either <code>FTP</code> or <code>FTPS</code>, then the <code>EndpointType</code> must be <code>VPC</code> and the <code>IdentityProviderType</code> must be either <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>FTP</code>, then <code>AddressAllocationIds</code> cannot be associated.</p> </li> <li> <p>If <code>Protocol</code> is set only to <code>SFTP</code>, the <code>EndpointType</code> can be set to <code>PUBLIC</code> and the <code>IdentityProviderType</code> can be set any of the supported identity types: <code>SERVICE_MANAGED</code>, <code>AWS_DIRECTORY_SERVICE</code>, <code>AWS_LAMBDA</code>, or <code>API_GATEWAY</code>.</p> </li> <li> <p>If <code>Protocol</code> includes <code>AS2</code>, then the <code>EndpointType</code> must be <code>VPC</code>, and domain must be Amazon S3.</p> </li> </ul> </note>",
        }),
    )
    .exactOptional(),
  SecurityPolicyName: z
    .intersection(
      SecurityPolicyNameSchema,
      z
        .any()
        .meta({
          description: 'Specifies the name of the security policy that is attached to the server.',
        }),
    )
    .exactOptional(),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server instance that the user account is assigned to.',
      }),
  ),
  WorkflowDetails: z
    .intersection(
      WorkflowDetailsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the workflow ID for the workflow to assign and the execution role that's used for executing the workflow.</p> <p>In addition to a workflow to execute when a file is uploaded completely, <code>WorkflowDetails</code> can also contain a workflow ID (and execution role) for a workflow to execute on partial upload. A partial upload occurs when a file is open when the session disconnects.</p> <p>To remove an associated workflow from a server, you can provide an empty <code>OnUpload</code> object, as in the following example.</p> <p> <code>aws transfer update-server --server-id s-01234567890abcdef --workflow-details '{\"OnUpload\":[]}'</code> </p>",
        }),
    )
    .exactOptional(),
})

export type UpdateServerRequest = z.infer<typeof UpdateServerRequestSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const UpdateUserResponseSchema = z
  .object({
    ServerId: z.intersection(
      ServerIdSchema,
      z
        .any()
        .meta({
          description:
            'A system-assigned unique identifier for a server instance that the user account is assigned to.',
        }),
    ),
    UserName: z.intersection(
      UserNameSchema,
      z
        .any()
        .meta({
          description:
            'The unique identifier for a user that is assigned to a server instance that was specified in the request.',
        }),
    ),
  })
  .meta({
    description:
      " <code>UpdateUserResponse</code> returns the user name and identifier for the request to update a user's properties.",
  })

export type UpdateUserResponse = z.infer<typeof UpdateUserResponseSchema>

export const UpdateUserRequestSchema = z.object({
  HomeDirectory: z
    .intersection(
      HomeDirectorySchema,
      z
        .any()
        .meta({
          description:
            '<p>The landing directory (folder) for a user when they log in to the server using the client.</p> <p>A <code>HomeDirectory</code> example is <code>/bucket_name/home/mydirectory</code>.</p>',
        }),
    )
    .exactOptional(),
  HomeDirectoryType: z
    .intersection(
      HomeDirectoryTypeSchema,
      z
        .any()
        .meta({
          description:
            "The type of landing directory (folder) that you want your users' home directory to be when they log in to the server. If you set it to <code>PATH</code>, the user will see the absolute Amazon S3 bucket or EFS paths as is in their file transfer protocol clients. If you set it <code>LOGICAL</code>, you need to provide mappings in the <code>HomeDirectoryMappings</code> for how you want to make Amazon S3 or Amazon EFS paths visible to your users.",
        }),
    )
    .exactOptional(),
  HomeDirectoryMappings: z
    .intersection(
      HomeDirectoryMappingsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Logical directory mappings that specify what Amazon S3 or Amazon EFS paths and keys should be visible to your user and how you want to make them visible. You must specify the <code>Entry</code> and <code>Target</code> pair, where <code>Entry</code> shows how the path is made visible and <code>Target</code> is the actual Amazon S3 or Amazon EFS path. If you only specify a target, it is displayed as is. You also must ensure that your Identity and Access Management (IAM) role provides access to paths in <code>Target</code>. This value can be set only when <code>HomeDirectoryType</code> is set to <i>LOGICAL</i>.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example.</p> <p> <code>[ { "Entry": "/directory1", "Target": "/bucket_name/home/mydirectory" } ]</code> </p> <p>In most cases, you can use this value instead of the session policy to lock down your user to the designated home directory ("<code>chroot</code>"). To do this, you can set <code>Entry</code> to \'/\' and set <code>Target</code> to the HomeDirectory parameter value.</p> <p>The following is an <code>Entry</code> and <code>Target</code> pair example for <code>chroot</code>.</p> <p> <code>[ { "Entry": "/", "Target": "/bucket_name/home/mydirectory" } ]</code> </p>',
        }),
    )
    .exactOptional(),
  Policy: z
    .intersection(
      PolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>A session policy for your user so that you can use the same Identity and Access Management (IAM) role across multiple users. This policy scopes down a user\'s access to portions of their Amazon S3 bucket. Variables that you can use inside this policy include <code>${Transfer:UserName}</code>, <code>${Transfer:HomeDirectory}</code>, and <code>${Transfer:HomeBucket}</code>.</p> <note> <p>This policy applies only when the domain of <code>ServerId</code> is Amazon S3. Amazon EFS does not use session policies.</p> <p>For session policies, Transfer Family stores the policy as a JSON blob, instead of the Amazon Resource Name (ARN) of the policy. You save the policy as a JSON blob and pass it in the <code>Policy</code> argument.</p> <p>For an example of a session policy, see <a href="https://docs.aws.amazon.com/transfer/latest/userguide/session-policy">Creating a session policy</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html">AssumeRole</a> in the <i>Amazon Web Services Security Token Service API Reference</i>.</p> </note>',
        }),
    )
    .exactOptional(),
  PosixProfile: z
    .intersection(
      PosixProfileSchema,
      z
        .any()
        .meta({
          description:
            "Specifies the full POSIX identity, including user ID (<code>Uid</code>), group ID (<code>Gid</code>), and any secondary groups IDs (<code>SecondaryGids</code>), that controls your users' access to your Amazon Elastic File Systems (Amazon EFS). The POSIX permissions that are set on files and directories in your file system determines the level of access your users get when transferring files into and out of your Amazon EFS file systems.",
        }),
    )
    .exactOptional(),
  Role: z
    .intersection(
      RoleSchema,
      z
        .any()
        .meta({
          description:
            "The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role that controls your users' access to your Amazon S3 bucket or Amazon EFS file system. The policies attached to this role determine the level of access that you want to provide your users when transferring files into and out of your Amazon S3 bucket or Amazon EFS file system. The IAM role should also contain a trust relationship that allows the server to access your resources when servicing your users' transfer requests.",
        }),
    )
    .exactOptional(),
  ServerId: z.intersection(
    ServerIdSchema,
    z
      .any()
      .meta({
        description:
          'A system-assigned unique identifier for a server instance that the user account is assigned to.',
      }),
  ),
  UserName: z.intersection(
    UserNameSchema,
    z
      .any()
      .meta({
        description:
          "A unique string that identifies a user and is associated with a server as specified by the <code>ServerId</code>. This user name must be a minimum of 3 and a maximum of 100 characters long. The following are valid characters: a-z, A-Z, 0-9, underscore '_', hyphen '-', period '.', and at sign '@'. The user name can't start with a hyphen, period, or at sign.",
      }),
  ),
})

export type UpdateUserRequest = z.infer<typeof UpdateUserRequestSchema>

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

export const postXAmzTargetTransferServiceCreateAccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.CreateAccess'),
  }),
  json: CreateAccessRequestSchema,
  response: CreateAccessResponseSchema,
})

export const postXAmzTargetTransferServiceCreateAgreementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.CreateAgreement'),
  }),
  json: CreateAgreementRequestSchema,
  response: CreateAgreementResponseSchema,
})

export const postXAmzTargetTransferServiceCreateConnectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.CreateConnector'),
  }),
  json: CreateConnectorRequestSchema,
  response: CreateConnectorResponseSchema,
})

export const postXAmzTargetTransferServiceCreateProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.CreateProfile'),
  }),
  json: CreateProfileRequestSchema,
  response: CreateProfileResponseSchema,
})

export const postXAmzTargetTransferServiceCreateServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.CreateServer'),
  }),
  json: CreateServerRequestSchema,
  response: CreateServerResponseSchema,
})

export const postXAmzTargetTransferServiceCreateUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.CreateUser'),
  }),
  json: CreateUserRequestSchema,
  response: CreateUserResponseSchema,
})

export const postXAmzTargetTransferServiceCreateWorkflowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.CreateWorkflow'),
  }),
  json: CreateWorkflowRequestSchema,
  response: CreateWorkflowResponseSchema,
})

export const postXAmzTargetTransferServiceDeleteAccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DeleteAccess'),
  }),
  json: DeleteAccessRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteAgreementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DeleteAgreement'),
  }),
  json: DeleteAgreementRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DeleteCertificate'),
  }),
  json: DeleteCertificateRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteConnectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DeleteConnector'),
  }),
  json: DeleteConnectorRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteHostKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DeleteHostKey'),
  }),
  json: DeleteHostKeyRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DeleteProfile'),
  }),
  json: DeleteProfileRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DeleteServer'),
  }),
  json: DeleteServerRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteSshPublicKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DeleteSshPublicKey'),
  }),
  json: DeleteSshPublicKeyRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DeleteUser'),
  }),
  json: DeleteUserRequestSchema,
})

export const postXAmzTargetTransferServiceDeleteWorkflowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DeleteWorkflow'),
  }),
  json: DeleteWorkflowRequestSchema,
})

export const postXAmzTargetTransferServiceDescribeAccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DescribeAccess'),
  }),
  json: DescribeAccessRequestSchema,
  response: DescribeAccessResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeAgreementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DescribeAgreement'),
  }),
  json: DescribeAgreementRequestSchema,
  response: DescribeAgreementResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DescribeCertificate'),
  }),
  json: DescribeCertificateRequestSchema,
  response: DescribeCertificateResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeConnectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DescribeConnector'),
  }),
  json: DescribeConnectorRequestSchema,
  response: DescribeConnectorResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeExecutionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DescribeExecution'),
  }),
  json: DescribeExecutionRequestSchema,
  response: DescribeExecutionResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeHostKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DescribeHostKey'),
  }),
  json: DescribeHostKeyRequestSchema,
  response: DescribeHostKeyResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DescribeProfile'),
  }),
  json: DescribeProfileRequestSchema,
  response: DescribeProfileResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeSecurityPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DescribeSecurityPolicy'),
  }),
  json: DescribeSecurityPolicyRequestSchema,
  response: DescribeSecurityPolicyResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DescribeServer'),
  }),
  json: DescribeServerRequestSchema,
  response: DescribeServerResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DescribeUser'),
  }),
  json: DescribeUserRequestSchema,
  response: DescribeUserResponseSchema,
})

export const postXAmzTargetTransferServiceDescribeWorkflowHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.DescribeWorkflow'),
  }),
  json: DescribeWorkflowRequestSchema,
  response: DescribeWorkflowResponseSchema,
})

export const postXAmzTargetTransferServiceImportCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.ImportCertificate'),
  }),
  json: ImportCertificateRequestSchema,
  response: ImportCertificateResponseSchema,
})

export const postXAmzTargetTransferServiceImportHostKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.ImportHostKey'),
  }),
  json: ImportHostKeyRequestSchema,
  response: ImportHostKeyResponseSchema,
})

export const postXAmzTargetTransferServiceImportSshPublicKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.ImportSshPublicKey'),
  }),
  json: ImportSshPublicKeyRequestSchema,
  response: ImportSshPublicKeyResponseSchema,
})

export const postXAmzTargetTransferServiceListAccessesHandler = defineHandler({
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
    'x-amz-target': z.literal('TransferService.ListAccesses'),
  }),
  json: ListAccessesRequestSchema,
  response: ListAccessesResponseSchema,
})

export const postXAmzTargetTransferServiceListAgreementsHandler = defineHandler({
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
    'x-amz-target': z.literal('TransferService.ListAgreements'),
  }),
  json: ListAgreementsRequestSchema,
  response: ListAgreementsResponseSchema,
})

export const postXAmzTargetTransferServiceListCertificatesHandler = defineHandler({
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
    'x-amz-target': z.literal('TransferService.ListCertificates'),
  }),
  json: ListCertificatesRequestSchema,
  response: ListCertificatesResponseSchema,
})

export const postXAmzTargetTransferServiceListConnectorsHandler = defineHandler({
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
    'x-amz-target': z.literal('TransferService.ListConnectors'),
  }),
  json: ListConnectorsRequestSchema,
  response: ListConnectorsResponseSchema,
})

export const postXAmzTargetTransferServiceListExecutionsHandler = defineHandler({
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
    'x-amz-target': z.literal('TransferService.ListExecutions'),
  }),
  json: ListExecutionsRequestSchema,
  response: ListExecutionsResponseSchema,
})

export const postXAmzTargetTransferServiceListHostKeysHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.ListHostKeys'),
  }),
  json: ListHostKeysRequestSchema,
  response: ListHostKeysResponseSchema,
})

export const postXAmzTargetTransferServiceListProfilesHandler = defineHandler({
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
    'x-amz-target': z.literal('TransferService.ListProfiles'),
  }),
  json: ListProfilesRequestSchema,
  response: ListProfilesResponseSchema,
})

export const postXAmzTargetTransferServiceListSecurityPoliciesHandler = defineHandler({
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
    'x-amz-target': z.literal('TransferService.ListSecurityPolicies'),
  }),
  json: ListSecurityPoliciesRequestSchema,
  response: ListSecurityPoliciesResponseSchema,
})

export const postXAmzTargetTransferServiceListServersHandler = defineHandler({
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
    'x-amz-target': z.literal('TransferService.ListServers'),
  }),
  json: ListServersRequestSchema,
  response: ListServersResponseSchema,
})

export const postXAmzTargetTransferServiceListTagsForResourceHandler = defineHandler({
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
    'x-amz-target': z.literal('TransferService.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetTransferServiceListUsersHandler = defineHandler({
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
    'x-amz-target': z.literal('TransferService.ListUsers'),
  }),
  json: ListUsersRequestSchema,
  response: ListUsersResponseSchema,
})

export const postXAmzTargetTransferServiceListWorkflowsHandler = defineHandler({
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
    'x-amz-target': z.literal('TransferService.ListWorkflows'),
  }),
  json: ListWorkflowsRequestSchema,
  response: ListWorkflowsResponseSchema,
})

export const postXAmzTargetTransferServiceSendWorkflowStepStateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.SendWorkflowStepState'),
  }),
  json: SendWorkflowStepStateRequestSchema,
  response: SendWorkflowStepStateResponseSchema,
})

export const postXAmzTargetTransferServiceStartFileTransferHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.StartFileTransfer'),
  }),
  json: StartFileTransferRequestSchema,
  response: StartFileTransferResponseSchema,
})

export const postXAmzTargetTransferServiceStartServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.StartServer'),
  }),
  json: StartServerRequestSchema,
})

export const postXAmzTargetTransferServiceStopServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.StopServer'),
  }),
  json: StopServerRequestSchema,
})

export const postXAmzTargetTransferServiceTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.TagResource'),
  }),
  json: TagResourceRequestSchema,
})

export const postXAmzTargetTransferServiceTestIdentityProviderHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.TestIdentityProvider'),
  }),
  json: TestIdentityProviderRequestSchema,
  response: TestIdentityProviderResponseSchema,
})

export const postXAmzTargetTransferServiceUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
})

export const postXAmzTargetTransferServiceUpdateAccessHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.UpdateAccess'),
  }),
  json: UpdateAccessRequestSchema,
  response: UpdateAccessResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateAgreementHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.UpdateAgreement'),
  }),
  json: UpdateAgreementRequestSchema,
  response: UpdateAgreementResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateCertificateHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.UpdateCertificate'),
  }),
  json: UpdateCertificateRequestSchema,
  response: UpdateCertificateResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateConnectorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.UpdateConnector'),
  }),
  json: UpdateConnectorRequestSchema,
  response: UpdateConnectorResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateHostKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.UpdateHostKey'),
  }),
  json: UpdateHostKeyRequestSchema,
  response: UpdateHostKeyResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.UpdateProfile'),
  }),
  json: UpdateProfileRequestSchema,
  response: UpdateProfileResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateServerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.UpdateServer'),
  }),
  json: UpdateServerRequestSchema,
  response: UpdateServerResponseSchema,
})

export const postXAmzTargetTransferServiceUpdateUserHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('TransferService.UpdateUser'),
  }),
  json: UpdateUserRequestSchema,
  response: UpdateUserResponseSchema,
})
