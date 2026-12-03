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

export const GatewayARNSchema = Type.String({
  ref: 'GatewayARN',
  minLength: 50,
  maxLength: 500,
  description:
    'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
})

export type GatewayARN = Static<typeof GatewayARNSchema>

export const ActivateGatewayOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'ActivateGatewayOutput',
    description:
      '<p>Storage Gateway returns the Amazon Resource Name (ARN) of the activated gateway. It is a string made of information such as your account, gateway name, and Amazon Web Services Region. This ARN is used to reference the gateway in other API operations as well as resource-based authorization.</p> <note> <p>For gateways activated prior to September 02, 2015, the gateway ARN contains the gateway name rather than the gateway ID. Changing the name of the gateway has no effect on the gateway ARN.</p> </note>',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    ],
  },
)

export type ActivateGatewayOutput = Static<typeof ActivateGatewayOutputSchema>

export const ActivationKeySchema = Type.String({
  ref: 'ActivationKey',
  minLength: 1,
  maxLength: 50,
})

export type ActivationKey = Static<typeof ActivationKeySchema>

export const GatewayNameSchema = Type.String({
  ref: 'GatewayName',
  pattern: '^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$',
  minLength: 2,
  maxLength: 255,
  description: 'The name you configured for your gateway.',
})

export type GatewayName = Static<typeof GatewayNameSchema>

export const GatewayTimezoneSchema = Type.String({
  ref: 'GatewayTimezone',
  minLength: 3,
  maxLength: 10,
})

export type GatewayTimezone = Static<typeof GatewayTimezoneSchema>

export const RegionIdSchema = Type.String({ ref: 'RegionId', minLength: 1, maxLength: 25 })

export type RegionId = Static<typeof RegionIdSchema>

export const GatewayTypeSchema = Type.String({ ref: 'GatewayType', minLength: 2, maxLength: 20 })

export type GatewayType = Static<typeof GatewayTypeSchema>

export const TapeDriveTypeSchema = Type.String({
  ref: 'TapeDriveType',
  minLength: 2,
  maxLength: 50,
})

export type TapeDriveType = Static<typeof TapeDriveTypeSchema>

export const MediumChangerTypeSchema = Type.String({
  ref: 'MediumChangerType',
  minLength: 2,
  maxLength: 50,
})

export type MediumChangerType = Static<typeof MediumChangerTypeSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: "Tag key. The key can't start with aws:." }),
    ]),
    Value: Type.Intersect([TagValueSchema, Type.Any({ description: 'Value of the tag key.' })]),
  },
  {
    ref: 'Tag',
    description:
      'A key-value pair that helps you manage, filter, and search for your resource. Allowed characters: letters, white space, and numbers, representable in UTF-8, and the following characters: + - = . _ : /.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const ActivateGatewayInputSchema = Type.Object(
  {
    ActivationKey: Type.Intersect([
      ActivationKeySchema,
      Type.Any({
        description:
          '<p>Your gateway activation key. You can obtain the activation key by sending an HTTP GET request with redirects enabled to the gateway IP address (port 80). The redirect URL returned in the response provides you the activation key for your gateway in the query string parameter <code>activationKey</code>. It may also include other activation-related parameters, however, these are merely defaults -- the arguments you pass to the <code>ActivateGateway</code> API call determine the actual configuration of your gateway.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/get-activation-key.html">Getting activation key</a> in the <i>Storage Gateway User Guide</i>.</p>',
      }),
    ]),
    GatewayName: Type.Intersect([
      GatewayNameSchema,
      Type.Any({ description: 'The name you configured for your gateway.' }),
    ]),
    GatewayTimezone: Type.Intersect([
      GatewayTimezoneSchema,
      Type.Any({
        description:
          'A value that indicates the time zone you want to set for the gateway. The time zone is of the format "GMT-hr:mm" or "GMT+hr:mm". For example, GMT-4:00 indicates the time is 4 hours behind GMT. GMT+2:00 indicates the time is 2 hours ahead of GMT. The time zone is used, for example, for scheduling snapshots and your gateway\'s maintenance schedule.',
      }),
    ]),
    GatewayRegion: Type.Intersect([
      RegionIdSchema,
      Type.Any({
        description:
          '<p>A value that indicates the Amazon Web Services Region where you want to store your data. The gateway Amazon Web Services Region specified must be the same Amazon Web Services Region as the Amazon Web Services Region in your <code>Host</code> header in the request. For more information about available Amazon Web Services Regions and endpoints for Storage Gateway, see <a href="https://docs.aws.amazon.com/general/latest/gr/sg.html"> Storage Gateway endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> <p>Valid Values: See <a href="https://docs.aws.amazon.com/general/latest/gr/sg.html"> Storage Gateway endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>. </p>',
      }),
    ]),
    GatewayType: Type.Optional(
      Type.Intersect([
        GatewayTypeSchema,
        Type.Any({
          description:
            '<p>A value that defines the type of gateway to activate. The type specified is critical to all later functions of the gateway and cannot be changed after activation. The default value is <code>CACHED</code>.</p> <p>Valid Values: <code>STORED</code> | <code>CACHED</code> | <code>VTL</code> | <code>VTL_SNOW</code> | <code>FILE_S3</code> | <code>FILE_FSX_SMB</code> </p>',
        }),
      ]),
    ),
    TapeDriveType: Type.Optional(
      Type.Intersect([
        TapeDriveTypeSchema,
        Type.Any({
          description:
            '<p>The value that indicates the type of tape drive to use for tape gateway. This field is optional.</p> <p>Valid Values: <code>IBM-ULT3580-TD5</code> </p>',
        }),
      ]),
    ),
    MediumChangerType: Type.Optional(
      Type.Intersect([
        MediumChangerTypeSchema,
        Type.Any({
          description:
            '<p>The value that indicates the type of medium changer to use for tape gateway. This field is optional.</p> <p>Valid Values: <code>STK-L700</code> | <code>AWS-Gateway-VTL</code> | <code>IBM-03584L32-0402</code> </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>A list of up to 50 tags that you can assign to the gateway. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers that can be represented in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256 characters.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'ActivateGatewayInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>ActivateGatewayInput$ActivationKey</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayName</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayRegion</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayTimezone</a> </p> </li> <li> <p> <a>ActivateGatewayInput$GatewayType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$MediumChangerType</a> </p> </li> <li> <p> <a>ActivateGatewayInput$TapeDriveType</a> </p> </li> </ul>',
  },
)

export type ActivateGatewayInput = Static<typeof ActivateGatewayInputSchema>

export const InvalidGatewayRequestExceptionSchema = Type.Any({
  ref: 'InvalidGatewayRequestException',
})

export type InvalidGatewayRequestException = Static<typeof InvalidGatewayRequestExceptionSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const AddCacheOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'AddCacheOutput',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  },
)

export type AddCacheOutput = Static<typeof AddCacheOutputSchema>

export const DiskIdSchema = Type.String({ ref: 'DiskId', minLength: 1, maxLength: 300 })

export type DiskId = Static<typeof DiskIdSchema>

export const DiskIdsSchema = Type.Array(DiskIdSchema, { ref: 'DiskIds' })

export type DiskIds = Static<typeof DiskIdsSchema>

export const AddCacheInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    DiskIds: Type.Intersect([
      DiskIdsSchema,
      Type.Any({
        description:
          'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
      }),
    ]),
  },
  { ref: 'AddCacheInput' },
)

export type AddCacheInput = Static<typeof AddCacheInputSchema>

export const ResourceARNSchema = Type.String({ ref: 'ResourceARN', minLength: 50, maxLength: 500 })

export type ResourceARN = Static<typeof ResourceARNSchema>

export const AddTagsToResourceOutputSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the resource you want to add tags to.',
        }),
      ]),
    ),
  },
  {
    ref: 'AddTagsToResourceOutput',
    description: 'AddTagsToResourceOutput',
    examples: [
      { ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    ],
  },
)

export type AddTagsToResourceOutput = Static<typeof AddTagsToResourceOutputSchema>

export const AddTagsToResourceInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the resource you want to add tags to.',
      }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          "<p>The key-value pair that represents the tag you want to add to the resource. The value can be an empty string.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
      }),
    ]),
  },
  { ref: 'AddTagsToResourceInput', description: 'AddTagsToResourceInput' },
)

export type AddTagsToResourceInput = Static<typeof AddTagsToResourceInputSchema>

export const AddUploadBufferOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'AddUploadBufferOutput',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  },
)

export type AddUploadBufferOutput = Static<typeof AddUploadBufferOutputSchema>

export const AddUploadBufferInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    DiskIds: Type.Intersect([
      DiskIdsSchema,
      Type.Any({
        description:
          'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
      }),
    ]),
  },
  { ref: 'AddUploadBufferInput' },
)

export type AddUploadBufferInput = Static<typeof AddUploadBufferInputSchema>

export const AddWorkingStorageOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'AddWorkingStorageOutput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway for which working storage was configured.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  },
)

export type AddWorkingStorageOutput = Static<typeof AddWorkingStorageOutputSchema>

export const AddWorkingStorageInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    DiskIds: Type.Intersect([
      DiskIdsSchema,
      Type.Any({
        description:
          'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
      }),
    ]),
  },
  {
    ref: 'AddWorkingStorageInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>AddWorkingStorageInput$DiskIds</a> </p> </li> </ul>',
  },
)

export type AddWorkingStorageInput = Static<typeof AddWorkingStorageInputSchema>

export const TapeARNSchema = Type.String({
  ref: 'TapeARN',
  pattern: '^arn:(aws|aws-cn|aws-us-gov):storagegateway:[a-z\\-0-9]+:[0-9]+:tape\\/[0-9A-Z]{5,16}$',
  minLength: 50,
  maxLength: 500,
})

export type TapeARN = Static<typeof TapeARNSchema>

export const AssignTapePoolOutputSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({
          description:
            'The unique Amazon Resource Names (ARN) of the virtual tape that was added to the tape pool.',
        }),
      ]),
    ),
  },
  { ref: 'AssignTapePoolOutput' },
)

export type AssignTapePoolOutput = Static<typeof AssignTapePoolOutputSchema>

export const PoolIdSchema = Type.String({ ref: 'PoolId', minLength: 1, maxLength: 100 })

export type PoolId = Static<typeof PoolIdSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const AssignTapePoolInputSchema = Type.Object(
  {
    TapeARN: Type.Intersect([
      TapeARNSchema,
      Type.Any({
        description:
          'The unique Amazon Resource Name (ARN) of the virtual tape that you want to add to the tape pool.',
      }),
    ]),
    PoolId: Type.Intersect([
      PoolIdSchema,
      Type.Any({
        description:
          'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
      }),
    ]),
    BypassGovernanceRetention: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>Set permissions to bypass governance retention. If the lock type of the archived tape is <code>Governance</code>, the tape's archived age is not older than <code>RetentionLockInDays</code>, and the user does not already have <code>BypassGovernanceRetention</code>, setting this to TRUE enables the user to bypass the retention lock. This parameter is set to true by default for calls from the console.</p> <p>Valid values: <code>TRUE</code> | <code>FALSE</code> </p>",
        }),
      ]),
    ),
  },
  { ref: 'AssignTapePoolInput' },
)

export type AssignTapePoolInput = Static<typeof AssignTapePoolInputSchema>

export const FileSystemAssociationARNSchema = Type.String({
  ref: 'FileSystemAssociationARN',
  minLength: 50,
  maxLength: 500,
})

export type FileSystemAssociationARN = Static<typeof FileSystemAssociationARNSchema>

export const AssociateFileSystemOutputSchema = Type.Object(
  {
    FileSystemAssociationARN: Type.Optional(
      Type.Intersect([
        FileSystemAssociationARNSchema,
        Type.Any({ description: 'The ARN of the newly created file system association.' }),
      ]),
    ),
  },
  { ref: 'AssociateFileSystemOutput' },
)

export type AssociateFileSystemOutput = Static<typeof AssociateFileSystemOutputSchema>

export const DomainUserNameSchema = Type.String({
  ref: 'DomainUserName',
  pattern: '^\\w[\\w\\.\\- ]*$',
  minLength: 1,
  maxLength: 1024,
})

export type DomainUserName = Static<typeof DomainUserNameSchema>

export const DomainUserPasswordSchema = Type.String({
  ref: 'DomainUserPassword',
  pattern: '^[ -~]+$',
  minLength: 1,
  maxLength: 1024,
})

export type DomainUserPassword = Static<typeof DomainUserPasswordSchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken', minLength: 5, maxLength: 100 })

export type ClientToken = Static<typeof ClientTokenSchema>

export const FileSystemLocationARNSchema = Type.String({
  ref: 'FileSystemLocationARN',
  minLength: 8,
  maxLength: 512,
})

export type FileSystemLocationARN = Static<typeof FileSystemLocationARNSchema>

export const AuditDestinationARNSchema = Type.String({
  ref: 'AuditDestinationARN',
  maxLength: 1024,
})

export type AuditDestinationARN = Static<typeof AuditDestinationARNSchema>

export const CacheStaleTimeoutInSecondsSchema = Type.Integer({ ref: 'CacheStaleTimeoutInSeconds' })

export type CacheStaleTimeoutInSeconds = Static<typeof CacheStaleTimeoutInSecondsSchema>

export const CacheAttributesSchema = Type.Object(
  {
    CacheStaleTimeoutInSeconds: Type.Optional(
      Type.Intersect([
        CacheStaleTimeoutInSecondsSchema,
        Type.Any({
          description:
            "<p>Refreshes a file share's cache by using Time To Live (TTL). TTL is the length of time since the last refresh after which access to the directory would cause the file gateway to first refresh that directory's contents from the Amazon S3 bucket or Amazon FSx file system. The TTL duration is in seconds.</p> <p>Valid Values:0, 300 to 2,592,000 seconds (5 minutes to 30 days)</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'CacheAttributes',
    description: 'The refresh cache information for the file share or FSx file systems.',
  },
)

export type CacheAttributes = Static<typeof CacheAttributesSchema>

export const IPV4AddressSchema = Type.String({
  ref: 'IPV4Address',
  pattern: '^((25[0-5]|(2[0-4]|1[0-9]|[1-9]|)[0-9])(\\.(?!$)|$)){4}',
  minLength: 7,
  maxLength: 15,
})

export type IPV4Address = Static<typeof IPV4AddressSchema>

export const IpAddressListSchema = Type.Array(IPV4AddressSchema, {
  ref: 'IpAddressList',
  minItems: 0,
  maxItems: 1,
})

export type IpAddressList = Static<typeof IpAddressListSchema>

export const EndpointNetworkConfigurationSchema = Type.Object(
  {
    IpAddresses: Type.Optional(
      Type.Intersect([
        IpAddressListSchema,
        Type.Any({
          description:
            '<p>A list of gateway IP addresses on which the associated Amazon FSx file system is available.</p> <note> <p>If multiple file systems are associated with this gateway, this field is required.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointNetworkConfiguration',
    description:
      'Specifies network configuration information for the gateway associated with the Amazon FSx file system.',
  },
)

export type EndpointNetworkConfiguration = Static<typeof EndpointNetworkConfigurationSchema>

export const AssociateFileSystemInputSchema = Type.Object(
  {
    UserName: Type.Intersect([
      DomainUserNameSchema,
      Type.Any({
        description:
          'The user name of the user credential that has permission to access the root share D$ of the Amazon FSx file system. The user account must belong to the Amazon FSx delegated admin user group.',
      }),
    ]),
    Password: Type.Intersect([
      DomainUserPasswordSchema,
      Type.Any({ description: 'The password of the user credential.' }),
    ]),
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'A unique string value that you supply that is used by the FSx File Gateway to ensure idempotent file system association creation.',
      }),
    ]),
    GatewayARN: GatewayARNSchema,
    LocationARN: Type.Intersect([
      FileSystemLocationARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Amazon FSx file system to associate with the FSx File Gateway.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of up to 50 tags that can be assigned to the file system association. Each tag is a key-value pair.',
        }),
      ]),
    ),
    AuditDestinationARN: Type.Optional(
      Type.Intersect([
        AuditDestinationARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the storage used for the audit logs.',
        }),
      ]),
    ),
    CacheAttributes: Type.Optional(CacheAttributesSchema),
    EndpointNetworkConfiguration: Type.Optional(
      Type.Intersect([
        EndpointNetworkConfigurationSchema,
        Type.Any({
          description:
            "<p>Specifies the network configuration information for the gateway associated with the Amazon FSx file system.</p> <note> <p>If multiple file systems are associated with this gateway, this parameter's <code>IpAddresses</code> field is required.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'AssociateFileSystemInput' },
)

export type AssociateFileSystemInput = Static<typeof AssociateFileSystemInputSchema>

export const VolumeARNSchema = Type.String({ ref: 'VolumeARN', minLength: 50, maxLength: 500 })

export type VolumeARN = Static<typeof VolumeARNSchema>

export const TargetARNSchema = Type.String({ ref: 'TargetARN', minLength: 50, maxLength: 800 })

export type TargetARN = Static<typeof TargetARNSchema>

export const AttachVolumeOutputSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the volume that was attached to the gateway.',
        }),
      ]),
    ),
    TargetARN: Type.Optional(
      Type.Intersect([
        TargetARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name for the initiator that was used to connect to the target.',
        }),
      ]),
    ),
  },
  { ref: 'AttachVolumeOutput', description: 'AttachVolumeOutput' },
)

export type AttachVolumeOutput = Static<typeof AttachVolumeOutputSchema>

export const TargetNameSchema = Type.String({
  ref: 'TargetName',
  pattern: '^[-\\.;a-z0-9]+$',
  minLength: 1,
  maxLength: 200,
})

export type TargetName = Static<typeof TargetNameSchema>

export const NetworkInterfaceIdSchema = Type.String({
  ref: 'NetworkInterfaceId',
  pattern: '\\A(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|[0-1]?\\d?\\d)){3}\\z',
})

export type NetworkInterfaceId = Static<typeof NetworkInterfaceIdSchema>

export const AttachVolumeInputSchema = Type.Object(
  {
    GatewayARN: Type.Intersect([
      GatewayARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the gateway that you want to attach the volume to.',
      }),
    ]),
    TargetName: Type.Optional(
      Type.Intersect([
        TargetNameSchema,
        Type.Any({
          description:
            "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
        }),
      ]),
    ),
    VolumeARN: Type.Intersect([
      VolumeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the volume to attach to the specified gateway.',
      }),
    ]),
    NetworkInterfaceId: Type.Intersect([
      NetworkInterfaceIdSchema,
      Type.Any({
        description:
          '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
      }),
    ]),
    DiskId: Type.Optional(
      Type.Intersect([
        DiskIdSchema,
        Type.Any({
          description:
            'The unique device ID or other distinguishing data that identifies the local disk used to create the volume. This value is only required when you are attaching a stored volume.',
        }),
      ]),
    ),
  },
  { ref: 'AttachVolumeInput', description: 'AttachVolumeInput' },
)

export type AttachVolumeInput = Static<typeof AttachVolumeInputSchema>

export const CancelArchivalOutputSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the virtual tape for which archiving was canceled.',
        }),
      ]),
    ),
  },
  {
    ref: 'CancelArchivalOutput',
    description: 'CancelArchivalOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/AMZN01A2A4' }],
  },
)

export type CancelArchivalOutput = Static<typeof CancelArchivalOutputSchema>

export const CancelArchivalInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    TapeARN: Type.Intersect([
      TapeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the virtual tape you want to cancel archiving for.',
      }),
    ]),
  },
  { ref: 'CancelArchivalInput', description: 'CancelArchivalInput' },
)

export type CancelArchivalInput = Static<typeof CancelArchivalInputSchema>

export const CancelRetrievalOutputSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the virtual tape for which retrieval was canceled.',
        }),
      ]),
    ),
  },
  {
    ref: 'CancelRetrievalOutput',
    description: 'CancelRetrievalOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/AMZN01A2A4' }],
  },
)

export type CancelRetrievalOutput = Static<typeof CancelRetrievalOutputSchema>

export const CancelRetrievalInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    TapeARN: Type.Intersect([
      TapeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the virtual tape you want to cancel retrieval for.',
      }),
    ]),
  },
  { ref: 'CancelRetrievalInput', description: 'CancelRetrievalInput' },
)

export type CancelRetrievalInput = Static<typeof CancelRetrievalInputSchema>

export const CreateCachediSCSIVolumeOutputSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the configured volume.' }),
      ]),
    ),
    TargetARN: Type.Optional(
      Type.Intersect([
        TargetARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name that initiators can use to connect to the target.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateCachediSCSIVolumeOutput',
    examples: [
      {
        TargetARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  },
)

export type CreateCachediSCSIVolumeOutput = Static<typeof CreateCachediSCSIVolumeOutputSchema>

export const LongSchema = Type.Integer({ ref: 'long' })

export type Long = Static<typeof LongSchema>

export const SnapshotIdSchema = Type.String({
  ref: 'SnapshotId',
  pattern: '\\Asnap-([0-9A-Fa-f]{8}|[0-9A-Fa-f]{17})\\z',
})

export type SnapshotId = Static<typeof SnapshotIdSchema>

export const Boolean2Schema = Type.Boolean({ ref: 'Boolean' })

export type Boolean2 = Static<typeof Boolean2Schema>

export const KMSKeySchema = Type.String({
  ref: 'KMSKey',
  pattern:
    '(^arn:(aws|aws-cn|aws-us-gov):kms:([a-zA-Z0-9-]+):([0-9]+):(key|alias)/(\\S+)$)|(^alias/(\\S+)$)',
  minLength: 7,
  maxLength: 2048,
  description:
    'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
})

export type KMSKey = Static<typeof KMSKeySchema>

export const CreateCachediSCSIVolumeInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    VolumeSizeInBytes: Type.Intersect([
      LongSchema,
      Type.Any({ description: 'The size of the volume in bytes.' }),
    ]),
    SnapshotId: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({
          description:
            'The snapshot ID (e.g. "snap-1122aabb") of the snapshot to restore as the new cached volume. Specify this field if you want to create the iSCSI storage volume from a snapshot; otherwise, do not include this field. To list snapshots for your account use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.',
        }),
      ]),
    ),
    TargetName: Type.Intersect([
      TargetNameSchema,
      Type.Any({
        description:
          "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
      }),
    ]),
    SourceVolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({
          description:
            "The ARN for an existing volume. Specifying this ARN makes the new volume into an exact copy of the specified existing volume's latest recovery point. The <code>VolumeSizeInBytes</code> value for this new volume must be equal to or larger than the size of the existing volume, in bytes.",
        }),
      ]),
    ),
    NetworkInterfaceId: Type.Intersect([
      NetworkInterfaceIdSchema,
      Type.Any({
        description:
          '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
      }),
    ]),
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'A unique identifier that you use to retry a request. If you retry a request, use the same <code>ClientToken</code> you specified in the initial request.',
      }),
    ]),
    KMSEncrypted: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>A list of up to 50 tags that you can assign to a cached volume. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers that you can represent in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256 characters.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'CreateCachediSCSIVolumeInput' },
)

export type CreateCachediSCSIVolumeInput = Static<typeof CreateCachediSCSIVolumeInputSchema>

export const FileShareARNSchema = Type.String({
  ref: 'FileShareARN',
  minLength: 50,
  maxLength: 500,
  description: 'The Amazon Resource Name (ARN) of the file share.',
})

export type FileShareARN = Static<typeof FileShareARNSchema>

export const CreateNFSFileShareOutputSchema = Type.Object(
  {
    FileShareARN: Type.Optional(
      Type.Intersect([
        FileShareARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the newly created file share.',
        }),
      ]),
    ),
  },
  { ref: 'CreateNFSFileShareOutput', description: 'CreateNFSFileShareOutput' },
)

export type CreateNFSFileShareOutput = Static<typeof CreateNFSFileShareOutputSchema>

export const PermissionModeSchema = Type.String({
  ref: 'PermissionMode',
  pattern: '^[0-7]{4}$',
  minLength: 1,
  maxLength: 4,
})

export type PermissionMode = Static<typeof PermissionModeSchema>

export const PermissionIdSchema = Type.Integer({
  ref: 'PermissionId',
  minimum: 0,
  maximum: 4294967294,
})

export type PermissionId = Static<typeof PermissionIdSchema>

export const NFSFileShareDefaultsSchema = Type.Object(
  {
    FileMode: Type.Optional(
      Type.Intersect([
        PermissionModeSchema,
        Type.Any({
          description:
            'The Unix file mode in the form "nnnn". For example, <code>0666</code> represents the default file mode inside the file share. The default value is <code>0666</code>.',
        }),
      ]),
    ),
    DirectoryMode: Type.Optional(
      Type.Intersect([
        PermissionModeSchema,
        Type.Any({
          description:
            'The Unix directory mode in the form "nnnn". For example, <code>0666</code> represents the default access mode for all directories inside the file share. The default value is <code>0777</code>.',
        }),
      ]),
    ),
    GroupId: Type.Optional(
      Type.Intersect([
        PermissionIdSchema,
        Type.Any({
          description:
            'The default group ID for the file share (unless the files have another group ID specified). The default value is <code>nfsnobody</code>.',
        }),
      ]),
    ),
    OwnerId: Type.Optional(
      Type.Intersect([
        PermissionIdSchema,
        Type.Any({
          description:
            'The default owner ID for files in the file share (unless the files have another owner ID specified). The default value is <code>nfsnobody</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'NFSFileShareDefaults',
    description:
      "Describes Network File System (NFS) file share default values. Files and folders stored as Amazon S3 objects in S3 buckets don't, by default, have Unix file permissions assigned to them. Upon discovery in an S3 bucket by Storage Gateway, the S3 objects that represent files and folders are assigned these default Unix permissions. This operation is only supported for S3 File Gateways.",
  },
)

export type NFSFileShareDefaults = Static<typeof NFSFileShareDefaultsSchema>

export const RoleSchema = Type.String({
  ref: 'Role',
  pattern: '^arn:(aws|aws-cn|aws-us-gov):iam::([0-9]+):role/(\\S+)$',
  minLength: 20,
  maxLength: 2048,
  description:
    'The ARN of the IAM role that an S3 File Gateway assumes when it accesses the underlying storage.',
})

export type Role = Static<typeof RoleSchema>

export const LocationARNSchema = Type.String({
  ref: 'LocationARN',
  minLength: 16,
  maxLength: 1400,
  description:
    '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
})

export type LocationARN = Static<typeof LocationARNSchema>

export const StorageClassSchema = Type.String({
  ref: 'StorageClass',
  minLength: 5,
  maxLength: 50,
  description: '<p/>',
})

export type StorageClass = Static<typeof StorageClassSchema>

export const ObjectACLSchema = Type.Union(
  [
    Type.Literal('private'),
    Type.Literal('public-read'),
    Type.Literal('public-read-write'),
    Type.Literal('authenticated-read'),
    Type.Literal('bucket-owner-read'),
    Type.Literal('bucket-owner-full-control'),
    Type.Literal('aws-exec-read'),
  ],
  {
    ref: 'ObjectACL',
    description:
      'A value that sets the access control list (ACL) permission for objects in the S3 bucket that an S3 File Gateway puts objects into. The default value is <code>private</code>.',
  },
)

export type ObjectACL = Static<typeof ObjectACLSchema>

export const IPV4AddressCIDRSchema = Type.String({
  ref: 'IPV4AddressCIDR',
  pattern:
    '^(([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])(\\/([0-9]|[1-2][0-9]|3[0-2]))?$',
})

export type IPV4AddressCIDR = Static<typeof IPV4AddressCIDRSchema>

export const FileShareClientListSchema = Type.Array(IPV4AddressCIDRSchema, {
  ref: 'FileShareClientList',
  minItems: 1,
  maxItems: 100,
  description:
    'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
})

export type FileShareClientList = Static<typeof FileShareClientListSchema>

export const SquashSchema = Type.String({
  ref: 'Squash',
  minLength: 5,
  maxLength: 15,
  description:
    '<p>The user mapped to anonymous user. Valid options are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
})

export type Squash = Static<typeof SquashSchema>

export const FileShareNameSchema = Type.String({
  ref: 'FileShareName',
  minLength: 1,
  maxLength: 255,
})

export type FileShareName = Static<typeof FileShareNameSchema>

export const NotificationPolicySchema = Type.String({
  ref: 'NotificationPolicy',
  pattern: '^\\{[\\w\\s:\\{\\}\\[\\]"]*}$',
  minLength: 2,
  maxLength: 100,
})

export type NotificationPolicy = Static<typeof NotificationPolicySchema>

export const DNSHostNameSchema = Type.String({
  ref: 'DNSHostName',
  pattern: '^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])$',
  minLength: 1,
  maxLength: 255,
})

export type DNSHostName = Static<typeof DNSHostNameSchema>

export const CreateNFSFileShareInputSchema = Type.Object(
  {
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'A unique string value that you supply that is used by S3 File Gateway to ensure idempotent file share creation.',
      }),
    ]),
    NFSFileShareDefaults: Type.Optional(
      Type.Intersect([
        NFSFileShareDefaultsSchema,
        Type.Any({ description: 'File share default values. Optional.' }),
      ]),
    ),
    GatewayARN: Type.Intersect([
      GatewayARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the S3 File Gateway on which you want to create a file share.',
      }),
    ]),
    KMSEncrypted: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
        }),
      ]),
    ),
    Role: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'The ARN of the Identity and Access Management (IAM) role that an S3 File Gateway assumes when it accesses the underlying storage.',
      }),
    ]),
    LocationARN: Type.Intersect([
      LocationARNSchema,
      Type.Any({
        description:
          '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
      }),
    ]),
    DefaultStorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
        }),
      ]),
    ),
    ObjectACL: Type.Optional(
      Type.Intersect([
        ObjectACLSchema,
        Type.Any({
          description:
            'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
        }),
      ]),
    ),
    ClientList: Type.Optional(
      Type.Intersect([
        FileShareClientListSchema,
        Type.Any({
          description:
            'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
        }),
      ]),
    ),
    Squash: Type.Optional(
      Type.Intersect([
        SquashSchema,
        Type.Any({
          description:
            '<p>A value that maps a user to anonymous user.</p> <p>Valid values are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
        }),
      ]),
    ),
    ReadOnly: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    GuessMIMETypeEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    RequesterPays: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>A list of up to 50 tags that can be assigned to the NFS file share. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
      ]),
    ),
    FileShareName: Type.Optional(
      Type.Intersect([
        FileShareNameSchema,
        Type.Any({
          description:
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
        }),
      ]),
    ),
    CacheAttributes: Type.Optional(
      Type.Intersect([
        CacheAttributesSchema,
        Type.Any({ description: 'Specifies refresh cache information for the file share.' }),
      ]),
    ),
    NotificationPolicy: Type.Optional(
      Type.Intersect([
        NotificationPolicySchema,
        Type.Any({
          description:
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
        }),
      ]),
    ),
    VPCEndpointDNSName: Type.Optional(
      Type.Intersect([
        DNSHostNameSchema,
        Type.Any({
          description:
            '<p>Specifies the DNS name for the VPC endpoint that the NFS file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
        }),
      ]),
    ),
    BucketRegion: Type.Optional(
      Type.Intersect([
        RegionIdSchema,
        Type.Any({
          description:
            '<p>Specifies the Region of the S3 bucket where the NFS file share stores files.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
        }),
      ]),
    ),
    AuditDestinationARN: Type.Optional(
      Type.Intersect([
        AuditDestinationARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
        }),
      ]),
    ),
  },
  { ref: 'CreateNFSFileShareInput', description: 'CreateNFSFileShareInput' },
)

export type CreateNFSFileShareInput = Static<typeof CreateNFSFileShareInputSchema>

export const CreateSMBFileShareOutputSchema = Type.Object(
  {
    FileShareARN: Type.Optional(
      Type.Intersect([
        FileShareARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the newly created file share.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSMBFileShareOutput', description: 'CreateSMBFileShareOutput' },
)

export type CreateSMBFileShareOutput = Static<typeof CreateSMBFileShareOutputSchema>

export const UserListUserSchema = Type.String({ ref: 'UserListUser', minLength: 1, maxLength: 64 })

export type UserListUser = Static<typeof UserListUserSchema>

export const UserListSchema = Type.Array(UserListUserSchema, {
  ref: 'UserList',
  minItems: 0,
  maxItems: 100,
})

export type UserList = Static<typeof UserListSchema>

export const AuthenticationSchema = Type.String({
  ref: 'Authentication',
  minLength: 5,
  maxLength: 15,
  description:
    '<p>The authentication method of the file share. The default is <code>ActiveDirectory</code>.</p> <p>Valid Values: <code>ActiveDirectory</code> | <code>GuestAccess</code> </p>',
})

export type Authentication = Static<typeof AuthenticationSchema>

export const CaseSensitivitySchema = Type.Union(
  [Type.Literal('ClientSpecified'), Type.Literal('CaseSensitive')],
  { ref: 'CaseSensitivity' },
)

export type CaseSensitivity = Static<typeof CaseSensitivitySchema>

export const CreateSMBFileShareInputSchema = Type.Object(
  {
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          'A unique string value that you supply that is used by S3 File Gateway to ensure idempotent file share creation.',
      }),
    ]),
    GatewayARN: Type.Intersect([
      GatewayARNSchema,
      Type.Any({
        description: 'The ARN of the S3 File Gateway on which you want to create a file share.',
      }),
    ]),
    KMSEncrypted: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
        }),
      ]),
    ),
    Role: Type.Intersect([
      RoleSchema,
      Type.Any({
        description:
          'The ARN of the Identity and Access Management (IAM) role that an S3 File Gateway assumes when it accesses the underlying storage.',
      }),
    ]),
    LocationARN: Type.Intersect([
      LocationARNSchema,
      Type.Any({
        description:
          '<p>A custom ARN for the backend storage used for storing data for file shares. It includes a resource ARN with an optional prefix concatenation. The prefix must end with a forward slash (/).</p> <note> <p>You can specify LocationARN as a bucket ARN, access point ARN or access point alias, as shown in the following examples.</p> <p>Bucket ARN:</p> <p> <code>arn:aws:s3:::my-bucket/prefix/</code> </p> <p>Access point ARN:</p> <p> <code>arn:aws:s3:region:account-id:accesspoint/access-point-name/prefix/</code> </p> <p>If you specify an access point, the bucket policy must be configured to delegate access control to the access point. For information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-points-policies.html#access-points-delegating-control">Delegating access control to access points</a> in the <i>Amazon S3 User Guide</i>.</p> <p>Access point alias:</p> <p> <code>test-ap-ab123cdef4gehijklmn5opqrstuvuse1a-s3alias</code> </p> </note>',
      }),
    ]),
    DefaultStorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
        }),
      ]),
    ),
    ObjectACL: Type.Optional(
      Type.Intersect([
        ObjectACLSchema,
        Type.Any({
          description:
            'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
        }),
      ]),
    ),
    ReadOnly: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    GuessMIMETypeEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    RequesterPays: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    SMBACLEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Set this value to <code>true</code> to enable access control list (ACL) on the SMB file share. Set it to <code>false</code> to map file and directory permissions to the POSIX permissions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    AccessBasedEnumeration: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            'The files and folders on this share will only be visible to users with read access.',
        }),
      ]),
    ),
    AdminUserList: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({
          description:
            '<p>A list of users or groups in the Active Directory that will be granted administrator privileges on the file share. These users can do all file operations as the super-user. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>.</p> <important> <p>Use this option very carefully, because any user in this list can do anything they like on the file share, regardless of file permissions.</p> </important>',
        }),
      ]),
    ),
    ValidUserList: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({
          description:
            'A list of users or groups in the Active Directory that are allowed to access the file <a href=""/> share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
        }),
      ]),
    ),
    InvalidUserList: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({
          description:
            'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
        }),
      ]),
    ),
    AuditDestinationARN: Type.Optional(
      Type.Intersect([
        AuditDestinationARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
        }),
      ]),
    ),
    Authentication: Type.Optional(
      Type.Intersect([
        AuthenticationSchema,
        Type.Any({
          description:
            '<p>The authentication method that users use to access the file share. The default is <code>ActiveDirectory</code>.</p> <p>Valid Values: <code>ActiveDirectory</code> | <code>GuestAccess</code> </p>',
        }),
      ]),
    ),
    CaseSensitivity: Type.Optional(
      Type.Intersect([
        CaseSensitivitySchema,
        Type.Any({
          description:
            'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>A list of up to 50 tags that can be assigned to the NFS file share. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
      ]),
    ),
    FileShareName: Type.Optional(
      Type.Intersect([
        FileShareNameSchema,
        Type.Any({
          description:
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
        }),
      ]),
    ),
    CacheAttributes: Type.Optional(
      Type.Intersect([
        CacheAttributesSchema,
        Type.Any({ description: 'Specifies refresh cache information for the file share.' }),
      ]),
    ),
    NotificationPolicy: Type.Optional(
      Type.Intersect([
        NotificationPolicySchema,
        Type.Any({
          description:
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
        }),
      ]),
    ),
    VPCEndpointDNSName: Type.Optional(
      Type.Intersect([
        DNSHostNameSchema,
        Type.Any({
          description:
            '<p>Specifies the DNS name for the VPC endpoint that the SMB file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
        }),
      ]),
    ),
    BucketRegion: Type.Optional(
      Type.Intersect([
        RegionIdSchema,
        Type.Any({
          description:
            '<p>Specifies the Region of the S3 bucket where the SMB file share stores files.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
        }),
      ]),
    ),
    OplocksEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateSMBFileShareInput', description: 'CreateSMBFileShareInput' },
)

export type CreateSMBFileShareInput = Static<typeof CreateSMBFileShareInputSchema>

export const CreateSnapshotOutputSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the volume of which the snapshot was taken.',
        }),
      ]),
    ),
    SnapshotId: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({
          description:
            'The snapshot ID that is used to refer to the snapshot in future operations such as describing snapshots (Amazon Elastic Compute Cloud API <code>DescribeSnapshots</code>) or creating a volume from a snapshot (<a>CreateStorediSCSIVolume</a>).',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateSnapshotOutput',
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        SnapshotId: 'snap-78e22663',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  },
)

export type CreateSnapshotOutput = Static<typeof CreateSnapshotOutputSchema>

export const SnapshotDescriptionSchema = Type.String({
  ref: 'SnapshotDescription',
  minLength: 1,
  maxLength: 255,
})

export type SnapshotDescription = Static<typeof SnapshotDescriptionSchema>

export const CreateSnapshotInputSchema = Type.Object(
  {
    VolumeARN: Type.Intersect([
      VolumeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
      }),
    ]),
    SnapshotDescription: Type.Intersect([
      SnapshotDescriptionSchema,
      Type.Any({
        description:
          'Textual description of the snapshot that appears in the Amazon EC2 console, Elastic Block Store snapshots panel in the <b>Description</b> field, and in the Storage Gateway snapshot <b>Details</b> pane, <b>Description</b> field.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'CreateSnapshotInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateSnapshotInput$SnapshotDescription</a> </p> </li> <li> <p> <a>CreateSnapshotInput$VolumeARN</a> </p> </li> </ul>',
  },
)

export type CreateSnapshotInput = Static<typeof CreateSnapshotInputSchema>

export const ServiceUnavailableErrorSchema = Type.Any({ ref: 'ServiceUnavailableError' })

export type ServiceUnavailableError = Static<typeof ServiceUnavailableErrorSchema>

export const StringSchema = Type.String({ ref: 'string' })

export type String = Static<typeof StringSchema>

export const CreateSnapshotFromVolumeRecoveryPointOutputSchema = Type.Object(
  {
    SnapshotId: Type.Optional(
      Type.Intersect([SnapshotIdSchema, Type.Any({ description: 'The ID of the snapshot.' })]),
    ),
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
        }),
      ]),
    ),
    VolumeRecoveryPointTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the volume was created from the recovery point.' }),
      ]),
    ),
  },
  {
    ref: 'CreateSnapshotFromVolumeRecoveryPointOutput',
    examples: [
      {
        SnapshotId: 'snap-78e22663',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
        VolumeRecoveryPointTime: '2017-06-30T10:10:10.000Z',
      },
    ],
  },
)

export type CreateSnapshotFromVolumeRecoveryPointOutput = Static<
  typeof CreateSnapshotFromVolumeRecoveryPointOutputSchema
>

export const CreateSnapshotFromVolumeRecoveryPointInputSchema = Type.Object(
  {
    VolumeARN: Type.Intersect([
      VolumeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
      }),
    ]),
    SnapshotDescription: Type.Intersect([
      SnapshotDescriptionSchema,
      Type.Any({
        description:
          'Textual description of the snapshot that appears in the Amazon EC2 console, Elastic Block Store snapshots panel in the <b>Description</b> field, and in the Storage Gateway snapshot <b>Details</b> pane, <b>Description</b> field.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'CreateSnapshotFromVolumeRecoveryPointInput' },
)

export type CreateSnapshotFromVolumeRecoveryPointInput = Static<
  typeof CreateSnapshotFromVolumeRecoveryPointInputSchema
>

export const CreateStorediSCSIVolumeOutputSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the configured volume.' }),
      ]),
    ),
    VolumeSizeInBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The size of the volume in bytes.' })]),
    ),
    TargetARN: Type.Optional(
      Type.Intersect([
        TargetARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the volume target, which includes the iSCSI name that initiators can use to connect to the target.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateStorediSCSIVolumeOutput',
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        TargetARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
        VolumeSizeInBytes: 1099511627776,
      },
    ],
  },
)

export type CreateStorediSCSIVolumeOutput = Static<typeof CreateStorediSCSIVolumeOutputSchema>

export const CreateStorediSCSIVolumeInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    DiskId: Type.Intersect([
      DiskIdSchema,
      Type.Any({
        description:
          'The unique identifier for the gateway local disk that is configured as a stored volume. Use <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/API_ListLocalDisks.html">ListLocalDisks</a> to list disk IDs for a gateway.',
      }),
    ]),
    SnapshotId: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({
          description:
            'The snapshot ID (e.g., "snap-1122aabb") of the snapshot to restore as the new stored volume. Specify this field if you want to create the iSCSI storage volume from a snapshot; otherwise, do not include this field. To list snapshots for your account use <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/ApiReference-query-DescribeSnapshots.html">DescribeSnapshots</a> in the <i>Amazon Elastic Compute Cloud API Reference</i>.',
        }),
      ]),
    ),
    PreserveExistingData: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '<p>Set to <code>true</code> if you want to preserve the data on the local disk. Otherwise, set to <code>false</code> to create an empty volume.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
      }),
    ]),
    TargetName: Type.Intersect([
      TargetNameSchema,
      Type.Any({
        description:
          "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
      }),
    ]),
    NetworkInterfaceId: Type.Intersect([
      NetworkInterfaceIdSchema,
      Type.Any({
        description:
          '<p>The network interface of the gateway on which to expose the iSCSI target. Only IPv4 addresses are accepted. Use <a>DescribeGatewayInformation</a> to get a list of the network interfaces available on a gateway.</p> <p>Valid Values: A valid IP address.</p>',
      }),
    ]),
    KMSEncrypted: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>A list of up to 50 tags that can be assigned to a stored volume. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'CreateStorediSCSIVolumeInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>CreateStorediSCSIVolumeInput$DiskId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$NetworkInterfaceId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$PreserveExistingData</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$SnapshotId</a> </p> </li> <li> <p> <a>CreateStorediSCSIVolumeInput$TargetName</a> </p> </li> </ul>',
  },
)

export type CreateStorediSCSIVolumeInput = Static<typeof CreateStorediSCSIVolumeInputSchema>

export const PoolARNSchema = Type.String({ ref: 'PoolARN', minLength: 50, maxLength: 500 })

export type PoolARN = Static<typeof PoolARNSchema>

export const CreateTapePoolOutputSchema = Type.Object(
  {
    PoolARN: Type.Optional(
      Type.Intersect([
        PoolARNSchema,
        Type.Any({
          description:
            'The unique Amazon Resource Name (ARN) that represents the custom tape pool. Use the <a>ListTapePools</a> operation to return a list of tape pools for your account and Amazon Web Services Region.',
        }),
      ]),
    ),
  },
  { ref: 'CreateTapePoolOutput' },
)

export type CreateTapePoolOutput = Static<typeof CreateTapePoolOutputSchema>

export const PoolNameSchema = Type.String({
  ref: 'PoolName',
  pattern: '^[ -\\.0-\\[\\]-~]*[!-\\.0-\\[\\]-~][ -\\.0-\\[\\]-~]*$',
  minLength: 1,
  maxLength: 100,
})

export type PoolName = Static<typeof PoolNameSchema>

export const TapeStorageClassSchema = Type.Union(
  [Type.Literal('DEEP_ARCHIVE'), Type.Literal('GLACIER')],
  { ref: 'TapeStorageClass' },
)

export type TapeStorageClass = Static<typeof TapeStorageClassSchema>

export const RetentionLockTypeSchema = Type.Union(
  [Type.Literal('COMPLIANCE'), Type.Literal('GOVERNANCE'), Type.Literal('NONE')],
  { ref: 'RetentionLockType' },
)

export type RetentionLockType = Static<typeof RetentionLockTypeSchema>

export const RetentionLockTimeInDaysSchema = Type.Integer({
  ref: 'RetentionLockTimeInDays',
  minimum: 0,
  maximum: 36500,
})

export type RetentionLockTimeInDays = Static<typeof RetentionLockTimeInDaysSchema>

export const CreateTapePoolInputSchema = Type.Object(
  {
    PoolName: Type.Intersect([
      PoolNameSchema,
      Type.Any({ description: 'The name of the new custom tape pool.' }),
    ]),
    StorageClass: Type.Intersect([
      TapeStorageClassSchema,
      Type.Any({
        description:
          'The storage class that is associated with the new custom pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
      }),
    ]),
    RetentionLockType: Type.Optional(
      Type.Intersect([
        RetentionLockTypeSchema,
        Type.Any({
          description:
            'Tape retention lock can be configured in two modes. When configured in governance mode, Amazon Web Services accounts with specific IAM permissions are authorized to remove the tape retention lock from archived virtual tapes. When configured in compliance mode, the tape retention lock cannot be removed by any user, including the root Amazon Web Services account.',
        }),
      ]),
    ),
    RetentionLockTimeInDays: Type.Optional(
      Type.Intersect([
        RetentionLockTimeInDaysSchema,
        Type.Any({
          description:
            'Tape retention lock time is set in days. Tape retention lock can be enabled for up to 100 years (36,500 days).',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>A list of up to 50 tags that can be assigned to tape pool. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'CreateTapePoolInput' },
)

export type CreateTapePoolInput = Static<typeof CreateTapePoolInputSchema>

export const CreateTapeWithBarcodeOutputSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({
          description:
            'A unique Amazon Resource Name (ARN) that represents the virtual tape that was created.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateTapeWithBarcodeOutput',
    description: 'CreateTapeOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST12345' }],
  },
)

export type CreateTapeWithBarcodeOutput = Static<typeof CreateTapeWithBarcodeOutputSchema>

export const TapeSizeSchema = Type.Integer({ ref: 'TapeSize' })

export type TapeSize = Static<typeof TapeSizeSchema>

export const TapeBarcodeSchema = Type.String({
  ref: 'TapeBarcode',
  pattern: '^[A-Z0-9]*$',
  minLength: 5,
  maxLength: 16,
})

export type TapeBarcode = Static<typeof TapeBarcodeSchema>

export const CreateTapeWithBarcodeInputSchema = Type.Object(
  {
    GatewayARN: Type.Intersect([
      GatewayARNSchema,
      Type.Any({
        description:
          'The unique Amazon Resource Name (ARN) that represents the gateway to associate the virtual tape with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
      }),
    ]),
    TapeSizeInBytes: Type.Intersect([
      TapeSizeSchema,
      Type.Any({
        description:
          '<p>The size, in bytes, of the virtual tape that you want to create.</p> <note> <p>The size must be aligned by gigabyte (1024*1024*1024 bytes).</p> </note>',
      }),
    ]),
    TapeBarcode: Type.Intersect([
      TapeBarcodeSchema,
      Type.Any({
        description:
          '<p>The barcode that you want to assign to the tape.</p> <note> <p>Barcodes cannot be reused. This includes barcodes used for tapes that have been deleted.</p> </note>',
      }),
    ]),
    KMSEncrypted: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
        }),
      ]),
    ),
    PoolId: Type.Optional(
      Type.Intersect([
        PoolIdSchema,
        Type.Any({
          description:
            'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Deep Archive) that corresponds to the pool.',
        }),
      ]),
    ),
    Worm: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <code>TRUE</code> if the tape you are creating is to be configured as a write-once-read-many (WORM) tape.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>A list of up to 50 tags that can be assigned to a virtual tape that has a barcode. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'CreateTapeWithBarcodeInput', description: 'CreateTapeWithBarcodeInput' },
)

export type CreateTapeWithBarcodeInput = Static<typeof CreateTapeWithBarcodeInputSchema>

export const TapeARNsSchema = Type.Array(TapeARNSchema, {
  ref: 'TapeARNs',
  description:
    "The Amazon Resource Name (ARN) of each of the tapes you want to list. If you don't specify a tape ARN, the response lists all tapes in both your VTL and VTS.",
})

export type TapeARNs = Static<typeof TapeARNsSchema>

export const CreateTapesOutputSchema = Type.Object(
  {
    TapeARNs: Type.Optional(
      Type.Intersect([
        TapeARNsSchema,
        Type.Any({
          description:
            'A list of unique Amazon Resource Names (ARNs) that represents the virtual tapes that were created.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateTapesOutput',
    description: 'CreateTapeOutput',
    examples: [
      {
        TapeARNs: [
          'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST38A29D',
          'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST3AA29F',
          'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST3BA29E',
        ],
      },
    ],
  },
)

export type CreateTapesOutput = Static<typeof CreateTapesOutputSchema>

export const NumTapesToCreateSchema = Type.Integer({
  ref: 'NumTapesToCreate',
  minimum: 1,
  maximum: 10,
})

export type NumTapesToCreate = Static<typeof NumTapesToCreateSchema>

export const TapeBarcodePrefixSchema = Type.String({
  ref: 'TapeBarcodePrefix',
  pattern: '^[A-Z]*$',
  minLength: 1,
  maxLength: 4,
})

export type TapeBarcodePrefix = Static<typeof TapeBarcodePrefixSchema>

export const CreateTapesInputSchema = Type.Object(
  {
    GatewayARN: Type.Intersect([
      GatewayARNSchema,
      Type.Any({
        description:
          'The unique Amazon Resource Name (ARN) that represents the gateway to associate the virtual tapes with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
      }),
    ]),
    TapeSizeInBytes: Type.Intersect([
      TapeSizeSchema,
      Type.Any({
        description:
          '<p>The size, in bytes, of the virtual tapes that you want to create.</p> <note> <p>The size must be aligned by gigabyte (1024*1024*1024 bytes).</p> </note>',
      }),
    ]),
    ClientToken: Type.Intersect([
      ClientTokenSchema,
      Type.Any({
        description:
          '<p>A unique identifier that you use to retry a request. If you retry a request, use the same <code>ClientToken</code> you specified in the initial request.</p> <note> <p>Using the same <code>ClientToken</code> prevents creating the tape multiple times.</p> </note>',
      }),
    ]),
    NumTapesToCreate: Type.Intersect([
      NumTapesToCreateSchema,
      Type.Any({ description: 'The number of virtual tapes that you want to create.' }),
    ]),
    TapeBarcodePrefix: Type.Intersect([
      TapeBarcodePrefixSchema,
      Type.Any({
        description:
          '<p>A prefix that you append to the barcode of the virtual tape you are creating. This prefix makes the barcode unique.</p> <note> <p>The prefix must be 1-4 characters in length and must be one of the uppercase letters from A to Z.</p> </note>',
      }),
    ]),
    KMSEncrypted: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
        }),
      ]),
    ),
    PoolId: Type.Optional(
      Type.Intersect([
        PoolIdSchema,
        Type.Any({
          description:
            'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
        }),
      ]),
    ),
    Worm: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <code>TRUE</code> if the tape you are creating is to be configured as a write-once-read-many (WORM) tape.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>A list of up to 50 tags that can be assigned to a virtual tape. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
      ]),
    ),
  },
  { ref: 'CreateTapesInput', description: 'CreateTapesInput' },
)

export type CreateTapesInput = Static<typeof CreateTapesInputSchema>

export const DeleteAutomaticTapeCreationPolicyOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  { ref: 'DeleteAutomaticTapeCreationPolicyOutput' },
)

export type DeleteAutomaticTapeCreationPolicyOutput = Static<
  typeof DeleteAutomaticTapeCreationPolicyOutputSchema
>

export const DeleteAutomaticTapeCreationPolicyInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  { ref: 'DeleteAutomaticTapeCreationPolicyInput' },
)

export type DeleteAutomaticTapeCreationPolicyInput = Static<
  typeof DeleteAutomaticTapeCreationPolicyInputSchema
>

export const DeleteBandwidthRateLimitOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'DeleteBandwidthRateLimitOutput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose bandwidth rate information was deleted.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  },
)

export type DeleteBandwidthRateLimitOutput = Static<typeof DeleteBandwidthRateLimitOutputSchema>

export const BandwidthTypeSchema = Type.String({
  ref: 'BandwidthType',
  minLength: 3,
  maxLength: 25,
})

export type BandwidthType = Static<typeof BandwidthTypeSchema>

export const DeleteBandwidthRateLimitInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    BandwidthType: Type.Intersect([
      BandwidthTypeSchema,
      Type.Any({
        description:
          '<p>One of the BandwidthType values that indicates the gateway bandwidth rate limit to delete.</p> <p>Valid Values: <code>UPLOAD</code> | <code>DOWNLOAD</code> | <code>ALL</code> </p>',
      }),
    ]),
  },
  {
    ref: 'DeleteBandwidthRateLimitInput',
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>DeleteBandwidthRateLimitInput$BandwidthType</a> </p> </li> </ul>',
  },
)

export type DeleteBandwidthRateLimitInput = Static<typeof DeleteBandwidthRateLimitInputSchema>

export const IqnNameSchema = Type.String({
  ref: 'IqnName',
  pattern: '[0-9a-z:.-]+',
  minLength: 1,
  maxLength: 255,
})

export type IqnName = Static<typeof IqnNameSchema>

export const DeleteChapCredentialsOutputSchema = Type.Object(
  {
    TargetARN: Type.Optional(
      Type.Intersect([
        TargetARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the target.' }),
      ]),
    ),
    InitiatorName: Type.Optional(
      Type.Intersect([
        IqnNameSchema,
        Type.Any({ description: 'The iSCSI initiator that connects to the target.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteChapCredentialsOutput',
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        InitiatorName: 'iqn.1991-05.com.microsoft:computername.domain.example.com',
        TargetARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
      },
    ],
  },
)

export type DeleteChapCredentialsOutput = Static<typeof DeleteChapCredentialsOutputSchema>

export const DeleteChapCredentialsInputSchema = Type.Object(
  {
    TargetARN: Type.Intersect([
      TargetARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
      }),
    ]),
    InitiatorName: Type.Intersect([
      IqnNameSchema,
      Type.Any({ description: 'The iSCSI initiator that connects to the target.' }),
    ]),
  },
  {
    ref: 'DeleteChapCredentialsInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>DeleteChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>DeleteChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
  },
)

export type DeleteChapCredentialsInput = Static<typeof DeleteChapCredentialsInputSchema>

export const DeleteFileShareOutputSchema = Type.Object(
  {
    FileShareARN: Type.Optional(
      Type.Intersect([
        FileShareARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the deleted file share.' }),
      ]),
    ),
  },
  { ref: 'DeleteFileShareOutput', description: 'DeleteFileShareOutput' },
)

export type DeleteFileShareOutput = Static<typeof DeleteFileShareOutputSchema>

export const DeleteFileShareInputSchema = Type.Object(
  {
    FileShareARN: Type.Intersect([
      FileShareARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the file share to be deleted.' }),
    ]),
    ForceDelete: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>If this value is set to <code>true</code>, the operation deletes a file share immediately and aborts all data uploads to Amazon Web Services. Otherwise, the file share is not deleted until all data is uploaded to Amazon Web Services. This process aborts the data upload process, and the file share enters the <code>FORCE_DELETING</code> status.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteFileShareInput', description: 'DeleteFileShareInput' },
)

export type DeleteFileShareInput = Static<typeof DeleteFileShareInputSchema>

export const DeleteGatewayOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'DeleteGatewayOutput',
    description: 'A JSON object containing the ID of the deleted gateway.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  },
)

export type DeleteGatewayOutput = Static<typeof DeleteGatewayOutputSchema>

export const DeleteGatewayInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  {
    ref: 'DeleteGatewayInput',
    description: 'A JSON object containing the ID of the gateway to delete.',
  },
)

export type DeleteGatewayInput = Static<typeof DeleteGatewayInputSchema>

export const DeleteSnapshotScheduleOutputSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({ description: 'The volume which snapshot schedule was deleted.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteSnapshotScheduleOutput',
    examples: [
      {
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  },
)

export type DeleteSnapshotScheduleOutput = Static<typeof DeleteSnapshotScheduleOutputSchema>

export const DeleteSnapshotScheduleInputSchema = Type.Object(
  {
    VolumeARN: Type.Intersect([
      VolumeARNSchema,
      Type.Any({ description: 'The volume which snapshot schedule to delete.' }),
    ]),
  },
  { ref: 'DeleteSnapshotScheduleInput' },
)

export type DeleteSnapshotScheduleInput = Static<typeof DeleteSnapshotScheduleInputSchema>

export const DeleteTapeOutputSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the deleted virtual tape.' }),
      ]),
    ),
  },
  {
    ref: 'DeleteTapeOutput',
    description: 'DeleteTapeOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST05A2A0' }],
  },
)

export type DeleteTapeOutput = Static<typeof DeleteTapeOutputSchema>

export const DeleteTapeInputSchema = Type.Object(
  {
    GatewayARN: Type.Intersect([
      GatewayARNSchema,
      Type.Any({
        description:
          'The unique Amazon Resource Name (ARN) of the gateway that the virtual tape to delete is associated with. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
      }),
    ]),
    TapeARN: Type.Intersect([
      TapeARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the virtual tape to delete.' }),
    ]),
    BypassGovernanceRetention: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Set to <code>TRUE</code> to delete an archived tape that belongs to a custom pool with tape retention lock. Only archived tapes with tape retention lock set to <code>governance</code> can be deleted. Archived tapes with tape retention lock set to <code>compliance</code> can't be deleted.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteTapeInput', description: 'DeleteTapeInput' },
)

export type DeleteTapeInput = Static<typeof DeleteTapeInputSchema>

export const DeleteTapeArchiveOutputSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the virtual tape that was deleted from the virtual tape shelf (VTS).',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteTapeArchiveOutput',
    description: 'DeleteTapeArchiveOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:204469490176:tape/TEST05A2A0' }],
  },
)

export type DeleteTapeArchiveOutput = Static<typeof DeleteTapeArchiveOutputSchema>

export const DeleteTapeArchiveInputSchema = Type.Object(
  {
    TapeARN: Type.Intersect([
      TapeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the virtual tape to delete from the virtual tape shelf (VTS).',
      }),
    ]),
    BypassGovernanceRetention: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "Set to <code>TRUE</code> to delete an archived tape that belongs to a custom pool with tape retention lock. Only archived tapes with tape retention lock set to <code>governance</code> can be deleted. Archived tapes with tape retention lock set to <code>compliance</code> can't be deleted.",
        }),
      ]),
    ),
  },
  { ref: 'DeleteTapeArchiveInput', description: 'DeleteTapeArchiveInput' },
)

export type DeleteTapeArchiveInput = Static<typeof DeleteTapeArchiveInputSchema>

export const DeleteTapePoolOutputSchema = Type.Object(
  {
    PoolARN: Type.Optional(
      Type.Intersect([
        PoolARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the custom tape pool being deleted.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteTapePoolOutput' },
)

export type DeleteTapePoolOutput = Static<typeof DeleteTapePoolOutputSchema>

export const DeleteTapePoolInputSchema = Type.Object(
  {
    PoolARN: Type.Intersect([
      PoolARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the custom tape pool to delete.',
      }),
    ]),
  },
  { ref: 'DeleteTapePoolInput' },
)

export type DeleteTapePoolInput = Static<typeof DeleteTapePoolInputSchema>

export const DeleteVolumeOutputSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the storage volume that was deleted. It is the same ARN you provided in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'DeleteVolumeOutput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the storage volume that was deleted.',
    examples: [
      {
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  },
)

export type DeleteVolumeOutput = Static<typeof DeleteVolumeOutputSchema>

export const DeleteVolumeInputSchema = Type.Object(
  {
    VolumeARN: Type.Intersect([
      VolumeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
      }),
    ]),
  },
  {
    ref: 'DeleteVolumeInput',
    description: 'A JSON object containing the <a>DeleteVolumeInput$VolumeARN</a> to delete.',
  },
)

export type DeleteVolumeInput = Static<typeof DeleteVolumeInputSchema>

export const AvailabilityMonitorTestStatusSchema = Type.Union(
  [Type.Literal('COMPLETE'), Type.Literal('FAILED'), Type.Literal('PENDING')],
  { ref: 'AvailabilityMonitorTestStatus' },
)

export type AvailabilityMonitorTestStatus = Static<typeof AvailabilityMonitorTestStatusSchema>

export const TimeSchema = Type.String({ ref: 'Time', format: 'date-time' })

export type Time = Static<typeof TimeSchema>

export const DescribeAvailabilityMonitorTestOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    Status: Type.Optional(
      Type.Intersect([
        AvailabilityMonitorTestStatusSchema,
        Type.Any({
          description:
            "The status of the high availability monitoring test. If a test hasn't been performed, the value of this field is null.",
        }),
      ]),
    ),
    StartTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            "The time the high availability monitoring test was started. If a test hasn't been performed, the value of this field is null.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeAvailabilityMonitorTestOutput' },
)

export type DescribeAvailabilityMonitorTestOutput = Static<
  typeof DescribeAvailabilityMonitorTestOutputSchema
>

export const DescribeAvailabilityMonitorTestInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  { ref: 'DescribeAvailabilityMonitorTestInput' },
)

export type DescribeAvailabilityMonitorTestInput = Static<
  typeof DescribeAvailabilityMonitorTestInputSchema
>

export const BandwidthUploadRateLimitSchema = Type.Integer({
  ref: 'BandwidthUploadRateLimit',
  minimum: 51200,
})

export type BandwidthUploadRateLimit = Static<typeof BandwidthUploadRateLimitSchema>

export const BandwidthDownloadRateLimitSchema = Type.Integer({
  ref: 'BandwidthDownloadRateLimit',
  minimum: 102400,
})

export type BandwidthDownloadRateLimit = Static<typeof BandwidthDownloadRateLimitSchema>

export const DescribeBandwidthRateLimitOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    AverageUploadRateLimitInBitsPerSec: Type.Optional(
      Type.Intersect([
        BandwidthUploadRateLimitSchema,
        Type.Any({
          description:
            'The average upload bandwidth rate limit in bits per second. This field does not appear in the response if the upload rate limit is not set.',
        }),
      ]),
    ),
    AverageDownloadRateLimitInBitsPerSec: Type.Optional(
      Type.Intersect([
        BandwidthDownloadRateLimitSchema,
        Type.Any({
          description:
            'The average download bandwidth rate limit in bits per second. This field does not appear in the response if the download rate limit is not set.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeBandwidthRateLimitOutput',
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        AverageDownloadRateLimitInBitsPerSec: 204800,
        AverageUploadRateLimitInBitsPerSec: 102400,
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      },
    ],
  },
)

export type DescribeBandwidthRateLimitOutput = Static<typeof DescribeBandwidthRateLimitOutputSchema>

export const DescribeBandwidthRateLimitInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  {
    ref: 'DescribeBandwidthRateLimitInput',
    description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.',
  },
)

export type DescribeBandwidthRateLimitInput = Static<typeof DescribeBandwidthRateLimitInputSchema>

export const HourOfDaySchema = Type.Integer({ ref: 'HourOfDay', minimum: 0, maximum: 23 })

export type HourOfDay = Static<typeof HourOfDaySchema>

export const MinuteOfHourSchema = Type.Integer({ ref: 'MinuteOfHour', minimum: 0, maximum: 59 })

export type MinuteOfHour = Static<typeof MinuteOfHourSchema>

export const DayOfWeekSchema = Type.Integer({ ref: 'DayOfWeek', minimum: 0, maximum: 6 })

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const DaysOfWeekSchema = Type.Array(DayOfWeekSchema, {
  ref: 'DaysOfWeek',
  minItems: 1,
  maxItems: 7,
})

export type DaysOfWeek = Static<typeof DaysOfWeekSchema>

export const BandwidthRateLimitIntervalSchema = Type.Object(
  {
    StartHourOfDay: Type.Intersect([
      HourOfDaySchema,
      Type.Any({
        description: ' The hour of the day to start the bandwidth rate limit interval. ',
      }),
    ]),
    StartMinuteOfHour: Type.Intersect([
      MinuteOfHourSchema,
      Type.Any({
        description:
          ' The minute of the hour to start the bandwidth rate limit interval. The interval begins at the start of that minute. To begin an interval exactly at the start of the hour, use the value <code>0</code>. ',
      }),
    ]),
    EndHourOfDay: Type.Intersect([
      HourOfDaySchema,
      Type.Any({ description: ' The hour of the day to end the bandwidth rate limit interval. ' }),
    ]),
    EndMinuteOfHour: Type.Intersect([
      MinuteOfHourSchema,
      Type.Any({
        description:
          '<p> The minute of the hour to end the bandwidth rate limit interval. </p> <important> <p> The bandwidth rate limit interval ends at the end of the minute. To end an interval at the end of an hour, use the value <code>59</code>. </p> </important>',
      }),
    ]),
    DaysOfWeek: Type.Intersect([
      DaysOfWeekSchema,
      Type.Any({
        description:
          ' The days of the week component of the bandwidth rate limit interval, represented as ordinal numbers from 0 to 6, where 0 represents Sunday and 6 represents Saturday. ',
      }),
    ]),
    AverageUploadRateLimitInBitsPerSec: Type.Optional(
      Type.Intersect([
        BandwidthUploadRateLimitSchema,
        Type.Any({
          description:
            ' The average upload rate limit component of the bandwidth rate limit interval, in bits per second. This field does not appear in the response if the upload rate limit is not set. ',
        }),
      ]),
    ),
    AverageDownloadRateLimitInBitsPerSec: Type.Optional(
      Type.Intersect([
        BandwidthDownloadRateLimitSchema,
        Type.Any({
          description:
            ' The average download rate limit component of the bandwidth rate limit interval, in bits per second. This field does not appear in the response if the download rate limit is not set. ',
        }),
      ]),
    ),
  },
  {
    ref: 'BandwidthRateLimitInterval',
    description:
      ' Describes a bandwidth rate limit interval for a gateway. A bandwidth rate limit schedule consists of one or more bandwidth rate limit intervals. A bandwidth rate limit interval defines a period of time on one or more days of the week, during which bandwidth rate limits are specified for uploading, downloading, or both. ',
  },
)

export type BandwidthRateLimitInterval = Static<typeof BandwidthRateLimitIntervalSchema>

export const BandwidthRateLimitIntervalsSchema = Type.Array(BandwidthRateLimitIntervalSchema, {
  ref: 'BandwidthRateLimitIntervals',
  minItems: 0,
  maxItems: 20,
})

export type BandwidthRateLimitIntervals = Static<typeof BandwidthRateLimitIntervalsSchema>

export const DescribeBandwidthRateLimitScheduleOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    BandwidthRateLimitIntervals: Type.Optional(
      Type.Intersect([
        BandwidthRateLimitIntervalsSchema,
        Type.Any({
          description:
            ' An array that contains the bandwidth rate limit intervals for a tape or volume gateway. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeBandwidthRateLimitScheduleOutput' },
)

export type DescribeBandwidthRateLimitScheduleOutput = Static<
  typeof DescribeBandwidthRateLimitScheduleOutputSchema
>

export const DescribeBandwidthRateLimitScheduleInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  { ref: 'DescribeBandwidthRateLimitScheduleInput' },
)

export type DescribeBandwidthRateLimitScheduleInput = Static<
  typeof DescribeBandwidthRateLimitScheduleInputSchema
>

export const DoubleSchema = Type.Number({ ref: 'double' })

export type Double = Static<typeof DoubleSchema>

export const DescribeCacheOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    DiskIds: Type.Optional(
      Type.Intersect([
        DiskIdsSchema,
        Type.Any({
          description:
            'An array of strings that identify disks that are to be configured as working storage. Each string has a minimum length of 1 and maximum length of 300. You can get the disk IDs from the <a>ListLocalDisks</a> API.',
        }),
      ]),
    ),
    CacheAllocatedInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The amount of cache in bytes allocated to a gateway.' }),
      ]),
    ),
    CacheUsedPercentage: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "Percent use of the gateway's cache storage. This metric applies only to the gateway-cached volume setup. The sample is taken at the end of the reporting period.",
        }),
      ]),
    ),
    CacheDirtyPercentage: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            "The file share's contribution to the overall percentage of the gateway's cache that has not been persisted to Amazon Web Services. The sample is taken at the end of the reporting period.",
        }),
      ]),
    ),
    CacheHitPercentage: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'Percent of application read operations from the file shares that are served from cache. The sample is taken at the end of the reporting period.',
        }),
      ]),
    ),
    CacheMissPercentage: Type.Optional(
      Type.Intersect([
        DoubleSchema,
        Type.Any({
          description:
            'Percent of application read operations from the file shares that are not served from cache. The sample is taken at the end of the reporting period.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeCacheOutput',
    examples: [
      {
        CacheAllocatedInBytes: 2199023255552,
        CacheDirtyPercentage: 0.07,
        CacheHitPercentage: 99.68,
        CacheMissPercentage: 0.32,
        CacheUsedPercentage: 0.07,
        DiskIds: ['pci-0000:03:00.0-scsi-0:0:0:0', 'pci-0000:04:00.0-scsi-0:1:0:0'],
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      },
    ],
  },
)

export type DescribeCacheOutput = Static<typeof DescribeCacheOutputSchema>

export const DescribeCacheInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  { ref: 'DescribeCacheInput' },
)

export type DescribeCacheInput = Static<typeof DescribeCacheInputSchema>

export const VolumeIdSchema = Type.String({ ref: 'VolumeId', minLength: 12, maxLength: 30 })

export type VolumeId = Static<typeof VolumeIdSchema>

export const VolumeTypeSchema = Type.String({ ref: 'VolumeType', minLength: 3, maxLength: 100 })

export type VolumeType = Static<typeof VolumeTypeSchema>

export const VolumeStatusSchema = Type.String({ ref: 'VolumeStatus', minLength: 3, maxLength: 50 })

export type VolumeStatus = Static<typeof VolumeStatusSchema>

export const VolumeAttachmentStatusSchema = Type.String({
  ref: 'VolumeAttachmentStatus',
  minLength: 3,
  maxLength: 50,
})

export type VolumeAttachmentStatus = Static<typeof VolumeAttachmentStatusSchema>

export const DoubleObjectSchema = Type.Number({ ref: 'DoubleObject' })

export type DoubleObject = Static<typeof DoubleObjectSchema>

export const IntegerSchema = Type.Integer({ ref: 'integer' })

export type Integer = Static<typeof IntegerSchema>

export const PositiveIntObjectSchema = Type.Integer({ ref: 'PositiveIntObject', minimum: 1 })

export type PositiveIntObject = Static<typeof PositiveIntObjectSchema>

export const VolumeiSCSIAttributesSchema = Type.Object(
  {
    TargetARN: Type.Optional(
      Type.Intersect([
        TargetARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the volume target.' }),
      ]),
    ),
    NetworkInterfaceId: Type.Optional(
      Type.Intersect([
        NetworkInterfaceIdSchema,
        Type.Any({ description: 'The network interface identifier.' }),
      ]),
    ),
    NetworkInterfacePort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port used to communicate with iSCSI targets.' }),
      ]),
    ),
    LunNumber: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({ description: 'The logical disk number.' }),
      ]),
    ),
    ChapEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether mutual CHAP is enabled for the iSCSI target.' }),
      ]),
    ),
  },
  { ref: 'VolumeiSCSIAttributes', description: 'Lists iSCSI information about a volume.' },
)

export type VolumeiSCSIAttributes = Static<typeof VolumeiSCSIAttributesSchema>

export const CreatedDateSchema = Type.String({ ref: 'CreatedDate', format: 'date-time' })

export type CreatedDate = Static<typeof CreatedDateSchema>

export const VolumeUsedInBytesSchema = Type.Integer({ ref: 'VolumeUsedInBytes' })

export type VolumeUsedInBytes = Static<typeof VolumeUsedInBytesSchema>

export const CachediSCSIVolumeSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the storage volume.' }),
      ]),
    ),
    VolumeId: Type.Optional(
      Type.Intersect([
        VolumeIdSchema,
        Type.Any({ description: 'The unique identifier of the volume, e.g., vol-AE4B946D.' }),
      ]),
    ),
    VolumeType: Type.Optional(
      Type.Intersect([
        VolumeTypeSchema,
        Type.Any({
          description:
            'One of the VolumeType enumeration values that describes the type of the volume.',
        }),
      ]),
    ),
    VolumeStatus: Type.Optional(
      Type.Intersect([
        VolumeStatusSchema,
        Type.Any({
          description:
            'One of the VolumeStatus values that indicates the state of the storage volume.',
        }),
      ]),
    ),
    VolumeAttachmentStatus: Type.Optional(
      Type.Intersect([
        VolumeAttachmentStatusSchema,
        Type.Any({
          description:
            'A value that indicates whether a storage volume is attached to or detached from a gateway. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/managing-volumes.html#attach-detach-volume">Moving your volumes to a different gateway</a>.',
        }),
      ]),
    ),
    VolumeSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({ description: 'The size, in bytes, of the volume capacity.' }),
      ]),
    ),
    VolumeProgress: Type.Optional(
      Type.Intersect([
        DoubleObjectSchema,
        Type.Any({
          description:
            'Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the cached volume is not restoring or bootstrapping.',
        }),
      ]),
    ),
    SourceSnapshotId: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({
          description:
            'If the cached volume was created from a snapshot, this field contains the snapshot ID used, e.g., snap-78e22663. Otherwise, this field is not included.',
        }),
      ]),
    ),
    VolumeiSCSIAttributes: Type.Optional(
      Type.Intersect([
        VolumeiSCSIAttributesSchema,
        Type.Any({
          description:
            'An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        CreatedDateSchema,
        Type.Any({
          description:
            'The date the volume was created. Volumes created prior to March 28, 2017 don’t have this timestamp.',
        }),
      ]),
    ),
    VolumeUsedInBytes: Type.Optional(
      Type.Intersect([
        VolumeUsedInBytesSchema,
        Type.Any({
          description:
            '<p>The size of the data stored on the volume in bytes. This value is calculated based on the number of blocks that are touched, instead of the actual amount of data written. This value can be useful for sequential write patterns but less accurate for random write patterns. <code>VolumeUsedInBytes</code> is different from the compressed size of the volume, which is the value that is used to calculate your bill.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> <p>If you use a delete tool that overwrites the data on your volume with random data, your usage will not be reduced. This is because the random data is not compressible. If you want to reduce the amount of billed storage on your volume, we recommend overwriting your files with zeros to compress the data to a negligible amount of actual storage.</p> </note>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(KMSKeySchema),
    TargetName: Type.Optional(
      Type.Intersect([
        TargetNameSchema,
        Type.Any({
          description:
            "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CachediSCSIVolume', description: 'Describes an iSCSI cached volume.' },
)

export type CachediSCSIVolume = Static<typeof CachediSCSIVolumeSchema>

export const CachediSCSIVolumesSchema = Type.Array(CachediSCSIVolumeSchema, {
  ref: 'CachediSCSIVolumes',
})

export type CachediSCSIVolumes = Static<typeof CachediSCSIVolumesSchema>

export const DescribeCachediSCSIVolumesOutputSchema = Type.Object(
  {
    CachediSCSIVolumes: Type.Optional(
      Type.Intersect([
        CachediSCSIVolumesSchema,
        Type.Any({
          description:
            'An array of objects where each object contains metadata about one cached volume.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeCachediSCSIVolumesOutput',
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        CachediSCSIVolumes: [
          {
            VolumeARN:
              'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
            VolumeId: 'vol-1122AABB',
            VolumeSizeInBytes: 1099511627776,
            VolumeStatus: 'AVAILABLE',
            VolumeType: 'CACHED iSCSI',
            VolumeiSCSIAttributes: {
              ChapEnabled: true,
              LunNumber: 1,
              NetworkInterfaceId: '10.243.43.207',
              NetworkInterfacePort: 3260,
              TargetARN:
                'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
            },
          },
        ],
      },
    ],
  },
)

export type DescribeCachediSCSIVolumesOutput = Static<typeof DescribeCachediSCSIVolumesOutputSchema>

export const VolumeARNsSchema = Type.Array(VolumeARNSchema, { ref: 'VolumeARNs' })

export type VolumeARNs = Static<typeof VolumeARNsSchema>

export const DescribeCachediSCSIVolumesInputSchema = Type.Object(
  {
    VolumeARNs: Type.Intersect([
      VolumeARNsSchema,
      Type.Any({
        description:
          'An array of strings where each string represents the Amazon Resource Name (ARN) of a cached volume. All of the specified cached volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.',
      }),
    ]),
  },
  { ref: 'DescribeCachediSCSIVolumesInput' },
)

export type DescribeCachediSCSIVolumesInput = Static<typeof DescribeCachediSCSIVolumesInputSchema>

export const ChapSecretSchema = Type.String({ ref: 'ChapSecret', minLength: 1, maxLength: 100 })

export type ChapSecret = Static<typeof ChapSecretSchema>

export const ChapInfoSchema = Type.Object(
  {
    TargetARN: Type.Optional(
      Type.Intersect([
        TargetARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the volume.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
        }),
      ]),
    ),
    SecretToAuthenticateInitiator: Type.Optional(
      Type.Intersect([
        ChapSecretSchema,
        Type.Any({
          description:
            'The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.',
        }),
      ]),
    ),
    InitiatorName: Type.Optional(
      Type.Intersect([
        IqnNameSchema,
        Type.Any({ description: 'The iSCSI initiator that connects to the target.' }),
      ]),
    ),
    SecretToAuthenticateTarget: Type.Optional(
      Type.Intersect([
        ChapSecretSchema,
        Type.Any({
          description:
            'The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g., Windows client).',
        }),
      ]),
    ),
  },
  {
    ref: 'ChapInfo',
    description:
      'Describes Challenge-Handshake Authentication Protocol (CHAP) information that supports authentication between your gateway and iSCSI initiators.',
  },
)

export type ChapInfo = Static<typeof ChapInfoSchema>

export const ChapCredentialsSchema = Type.Array(ChapInfoSchema, { ref: 'ChapCredentials' })

export type ChapCredentials = Static<typeof ChapCredentialsSchema>

export const DescribeChapCredentialsOutputSchema = Type.Object(
  {
    ChapCredentials: Type.Optional(
      Type.Intersect([
        ChapCredentialsSchema,
        Type.Any({
          description:
            '<p>An array of <a>ChapInfo</a> objects that represent CHAP credentials. Each object in the array contains CHAP credential information for one target-initiator pair. If no CHAP credentials are set, an empty array is returned. CHAP credential information is provided in a JSON object with the following fields:</p> <ul> <li> <p> <b>InitiatorName</b>: The iSCSI initiator that connects to the target.</p> </li> <li> <p> <b>SecretToAuthenticateInitiator</b>: The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.</p> </li> <li> <p> <b>SecretToAuthenticateTarget</b>: The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g. Windows client).</p> </li> <li> <p> <b>TargetARN</b>: The Amazon Resource Name (ARN) of the storage volume.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeChapCredentialsOutput',
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        ChapCredentials: [
          {
            InitiatorName: 'iqn.1991-05.com.microsoft:computername.domain.example.com',
            SecretToAuthenticateInitiator: '111111111111',
            SecretToAuthenticateTarget: '222222222222',
            TargetARN:
              'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
          },
        ],
      },
    ],
  },
)

export type DescribeChapCredentialsOutput = Static<typeof DescribeChapCredentialsOutputSchema>

export const DescribeChapCredentialsInputSchema = Type.Object(
  {
    TargetARN: Type.Intersect([
      TargetARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return to retrieve the TargetARN for specified VolumeARN.',
      }),
    ]),
  },
  {
    ref: 'DescribeChapCredentialsInput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the iSCSI volume target.',
  },
)

export type DescribeChapCredentialsInput = Static<typeof DescribeChapCredentialsInputSchema>

export const FileSystemAssociationStatusSchema = Type.String({
  ref: 'FileSystemAssociationStatus',
  minLength: 3,
  maxLength: 50,
})

export type FileSystemAssociationStatus = Static<typeof FileSystemAssociationStatusSchema>

export const FileSystemAssociationSyncErrorCodeSchema = Type.String({
  ref: 'FileSystemAssociationSyncErrorCode',
})

export type FileSystemAssociationSyncErrorCode = Static<
  typeof FileSystemAssociationSyncErrorCodeSchema
>

export const FileSystemAssociationStatusDetailSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        FileSystemAssociationSyncErrorCodeSchema,
        Type.Any({ description: 'The error code for a given file system association status.' }),
      ]),
    ),
  },
  {
    ref: 'FileSystemAssociationStatusDetail',
    description: 'Detailed information on file system association status.',
  },
)

export type FileSystemAssociationStatusDetail = Static<
  typeof FileSystemAssociationStatusDetailSchema
>

export const FileSystemAssociationStatusDetailsSchema = Type.Array(
  FileSystemAssociationStatusDetailSchema,
  { ref: 'FileSystemAssociationStatusDetails' },
)

export type FileSystemAssociationStatusDetails = Static<
  typeof FileSystemAssociationStatusDetailsSchema
>

export const FileSystemAssociationInfoSchema = Type.Object(
  {
    FileSystemAssociationARN: Type.Optional(
      Type.Intersect([
        FileSystemAssociationARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the file system association.' }),
      ]),
    ),
    LocationARN: Type.Optional(
      Type.Intersect([
        FileSystemLocationARNSchema,
        Type.Any({
          description:
            'The ARN of the backend Amazon FSx file system used for storing file data. For information, see <a href="https://docs.aws.amazon.com/fsx/latest/APIReference/API_FileSystem.html">FileSystem</a> in the <i>Amazon FSx API Reference</i>.',
        }),
      ]),
    ),
    FileSystemAssociationStatus: Type.Optional(
      Type.Intersect([
        FileSystemAssociationStatusSchema,
        Type.Any({
          description:
            'The status of the file system association. Valid Values: <code>AVAILABLE</code> | <code>CREATING</code> | <code>DELETING</code> | <code>FORCE_DELETING</code> | <code>UPDATING</code> | <code>ERROR</code> ',
        }),
      ]),
    ),
    AuditDestinationARN: Type.Optional(
      Type.Intersect([
        AuditDestinationARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the storage used for the audit logs.',
        }),
      ]),
    ),
    GatewayARN: Type.Optional(GatewayARNSchema),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of up to 50 tags assigned to the SMB file share, sorted alphabetically by key name. Each tag is a key-value pair.',
        }),
      ]),
    ),
    CacheAttributes: Type.Optional(CacheAttributesSchema),
    EndpointNetworkConfiguration: Type.Optional(
      Type.Intersect([
        EndpointNetworkConfigurationSchema,
        Type.Any({
          description:
            "<p>Specifies network configuration information for the gateway associated with the Amazon FSx file system.</p> <note> <p>If multiple file systems are associated with this gateway, this parameter's <code>IpAddresses</code> field is required.</p> </note>",
        }),
      ]),
    ),
    FileSystemAssociationStatusDetails: Type.Optional(
      Type.Intersect([
        FileSystemAssociationStatusDetailsSchema,
        Type.Any({
          description:
            'An array containing the FileSystemAssociationStatusDetail data type, which provides detailed information on file system association status.',
        }),
      ]),
    ),
  },
  {
    ref: 'FileSystemAssociationInfo',
    description:
      'Describes the object returned by <code>DescribeFileSystemAssociations</code> that describes a created file system association.',
  },
)

export type FileSystemAssociationInfo = Static<typeof FileSystemAssociationInfoSchema>

export const FileSystemAssociationInfoListSchema = Type.Array(FileSystemAssociationInfoSchema, {
  ref: 'FileSystemAssociationInfoList',
})

export type FileSystemAssociationInfoList = Static<typeof FileSystemAssociationInfoListSchema>

export const DescribeFileSystemAssociationsOutputSchema = Type.Object(
  {
    FileSystemAssociationInfoList: Type.Optional(
      Type.Intersect([
        FileSystemAssociationInfoListSchema,
        Type.Any({
          description:
            'An array containing the <code>FileSystemAssociationInfo</code> data type of each file system association to be described. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFileSystemAssociationsOutput' },
)

export type DescribeFileSystemAssociationsOutput = Static<
  typeof DescribeFileSystemAssociationsOutputSchema
>

export const FileSystemAssociationARNListSchema = Type.Array(FileSystemAssociationARNSchema, {
  ref: 'FileSystemAssociationARNList',
  minItems: 1,
  maxItems: 10,
})

export type FileSystemAssociationARNList = Static<typeof FileSystemAssociationARNListSchema>

export const DescribeFileSystemAssociationsInputSchema = Type.Object(
  {
    FileSystemAssociationARNList: Type.Intersect([
      FileSystemAssociationARNListSchema,
      Type.Any({
        description:
          'An array containing the Amazon Resource Name (ARN) of each file system association to be described.',
      }),
    ]),
  },
  { ref: 'DescribeFileSystemAssociationsInput' },
)

export type DescribeFileSystemAssociationsInput = Static<
  typeof DescribeFileSystemAssociationsInputSchema
>

export const GatewayIdSchema = Type.String({ ref: 'GatewayId', minLength: 12, maxLength: 30 })

export type GatewayId = Static<typeof GatewayIdSchema>

export const GatewayStateSchema = Type.String({ ref: 'GatewayState', minLength: 2, maxLength: 25 })

export type GatewayState = Static<typeof GatewayStateSchema>

export const NetworkInterfaceSchema = Type.Object(
  {
    Ipv4Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Internet Protocol version 4 (IPv4) address of the interface.',
        }),
      ]),
    ),
    MacAddress: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The Media Access Control (MAC) address of the interface.</p> <note> <p>This is currently unsupported and will not be returned in output.</p> </note>',
        }),
      ]),
    ),
    Ipv6Address: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Internet Protocol version 6 (IPv6) address of the interface. <i>Currently not supported</i>.',
        }),
      ]),
    ),
  },
  { ref: 'NetworkInterface', description: "Describes a gateway's network interface." },
)

export type NetworkInterface = Static<typeof NetworkInterfaceSchema>

export const GatewayNetworkInterfacesSchema = Type.Array(NetworkInterfaceSchema, {
  ref: 'GatewayNetworkInterfaces',
})

export type GatewayNetworkInterfaces = Static<typeof GatewayNetworkInterfacesSchema>

export const NextUpdateAvailabilityDateSchema = Type.String({
  ref: 'NextUpdateAvailabilityDate',
  minLength: 1,
  maxLength: 25,
})

export type NextUpdateAvailabilityDate = Static<typeof NextUpdateAvailabilityDateSchema>

export const LastSoftwareUpdateSchema = Type.String({
  ref: 'LastSoftwareUpdate',
  minLength: 1,
  maxLength: 25,
})

export type LastSoftwareUpdate = Static<typeof LastSoftwareUpdateSchema>

export const Ec2InstanceIdSchema = Type.String({ ref: 'Ec2InstanceId' })

export type Ec2InstanceId = Static<typeof Ec2InstanceIdSchema>

export const Ec2InstanceRegionSchema = Type.String({ ref: 'Ec2InstanceRegion' })

export type Ec2InstanceRegion = Static<typeof Ec2InstanceRegionSchema>

export const CloudWatchLogGroupARNSchema = Type.String({
  ref: 'CloudWatchLogGroupARN',
  maxLength: 562,
})

export type CloudWatchLogGroupARN = Static<typeof CloudWatchLogGroupARNSchema>

export const HostEnvironmentSchema = Type.Union(
  [
    Type.Literal('VMWARE'),
    Type.Literal('HYPER-V'),
    Type.Literal('EC2'),
    Type.Literal('KVM'),
    Type.Literal('OTHER'),
    Type.Literal('SNOWBALL'),
  ],
  { ref: 'HostEnvironment' },
)

export type HostEnvironment = Static<typeof HostEnvironmentSchema>

export const EndpointTypeSchema = Type.String({ ref: 'EndpointType', minLength: 4, maxLength: 8 })

export type EndpointType = Static<typeof EndpointTypeSchema>

export const SoftwareUpdatesEndDateSchema = Type.String({
  ref: 'SoftwareUpdatesEndDate',
  minLength: 1,
  maxLength: 25,
})

export type SoftwareUpdatesEndDate = Static<typeof SoftwareUpdatesEndDateSchema>

export const DeprecationDateSchema = Type.String({
  ref: 'DeprecationDate',
  minLength: 1,
  maxLength: 25,
})

export type DeprecationDate = Static<typeof DeprecationDateSchema>

export const GatewayCapacitySchema = Type.Union(
  [Type.Literal('Small'), Type.Literal('Medium'), Type.Literal('Large')],
  { ref: 'GatewayCapacity' },
)

export type GatewayCapacity = Static<typeof GatewayCapacitySchema>

export const SupportedGatewayCapacitiesSchema = Type.Array(GatewayCapacitySchema, {
  ref: 'SupportedGatewayCapacities',
})

export type SupportedGatewayCapacities = Static<typeof SupportedGatewayCapacitiesSchema>

export const HostEnvironmentIdSchema = Type.String({
  ref: 'HostEnvironmentId',
  minLength: 1,
  maxLength: 1024,
})

export type HostEnvironmentId = Static<typeof HostEnvironmentIdSchema>

export const DescribeGatewayInformationOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    GatewayId: Type.Optional(
      Type.Intersect([
        GatewayIdSchema,
        Type.Any({
          description:
            'The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.',
        }),
      ]),
    ),
    GatewayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name you configured for your gateway.' }),
      ]),
    ),
    GatewayTimezone: Type.Optional(
      Type.Intersect([
        GatewayTimezoneSchema,
        Type.Any({
          description: 'A value that indicates the time zone configured for the gateway.',
        }),
      ]),
    ),
    GatewayState: Type.Optional(
      Type.Intersect([
        GatewayStateSchema,
        Type.Any({ description: 'A value that indicates the operating state of the gateway.' }),
      ]),
    ),
    GatewayNetworkInterfaces: Type.Optional(
      Type.Intersect([
        GatewayNetworkInterfacesSchema,
        Type.Any({
          description:
            'A <a>NetworkInterface</a> array that contains descriptions of the gateway network interfaces.',
        }),
      ]),
    ),
    GatewayType: Type.Optional(
      Type.Intersect([GatewayTypeSchema, Type.Any({ description: 'The type of the gateway.' })]),
    ),
    NextUpdateAvailabilityDate: Type.Optional(
      Type.Intersect([
        NextUpdateAvailabilityDateSchema,
        Type.Any({
          description:
            'The date on which an update to the gateway is available. This date is in the time zone of the gateway. If the gateway is not available for an update this field is not returned in the response.',
        }),
      ]),
    ),
    LastSoftwareUpdate: Type.Optional(
      Type.Intersect([
        LastSoftwareUpdateSchema,
        Type.Any({
          description:
            'The date on which the last software update was applied to the gateway. If the gateway has never been updated, this field does not return a value in the response. This only only exist and returns once it have been chosen and set by the SGW service, based on the OS version of the gateway VM',
        }),
      ]),
    ),
    Ec2InstanceId: Type.Optional(
      Type.Intersect([
        Ec2InstanceIdSchema,
        Type.Any({
          description: 'The ID of the Amazon EC2 instance that was used to launch the gateway.',
        }),
      ]),
    ),
    Ec2InstanceRegion: Type.Optional(
      Type.Intersect([
        Ec2InstanceRegionSchema,
        Type.Any({
          description: 'The Amazon Web Services Region where the Amazon EC2 instance is located.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of up to 50 tags assigned to the gateway, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
        }),
      ]),
    ),
    VPCEndpoint: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The configuration settings for the virtual private cloud (VPC) endpoint for your gateway.',
        }),
      ]),
    ),
    CloudWatchLogGroupARN: Type.Optional(
      Type.Intersect([
        CloudWatchLogGroupARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that is used to monitor events in the gateway. This field only only exist and returns once it have been chosen and set by the SGW service, based on the OS version of the gateway VM',
        }),
      ]),
    ),
    HostEnvironment: Type.Optional(
      Type.Intersect([
        HostEnvironmentSchema,
        Type.Any({
          description: 'The type of hardware or software platform on which the gateway is running.',
        }),
      ]),
    ),
    EndpointType: Type.Optional(
      Type.Intersect([
        EndpointTypeSchema,
        Type.Any({
          description:
            '<p>The type of endpoint for your gateway.</p> <p>Valid Values: <code>STANDARD</code> | <code>FIPS</code> </p>',
        }),
      ]),
    ),
    SoftwareUpdatesEndDate: Type.Optional(
      Type.Intersect([
        SoftwareUpdatesEndDateSchema,
        Type.Any({
          description:
            'Date after which this gateway will not receive software updates for new features.',
        }),
      ]),
    ),
    DeprecationDate: Type.Optional(
      Type.Intersect([
        DeprecationDateSchema,
        Type.Any({
          description:
            'Date after which this gateway will not receive software updates for new features and bug fixes.',
        }),
      ]),
    ),
    GatewayCapacity: Type.Optional(
      Type.Intersect([
        GatewayCapacitySchema,
        Type.Any({ description: "Specifies the size of the gateway's metadata cache." }),
      ]),
    ),
    SupportedGatewayCapacities: Type.Optional(
      Type.Intersect([
        SupportedGatewayCapacitiesSchema,
        Type.Any({
          description:
            'A list of the metadata cache sizes that the gateway can support based on its current hardware specifications.',
        }),
      ]),
    ),
    HostEnvironmentId: Type.Optional(
      Type.Intersect([
        HostEnvironmentIdSchema,
        Type.Any({
          description:
            'A unique identifier for the specific instance of the host platform running the gateway. This value is only available for certain host environments, and its format depends on the host environment type.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeGatewayInformationOutput',
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        GatewayId: 'sgw-AABB1122',
        GatewayName: 'My_Gateway',
        GatewayNetworkInterfaces: [{ Ipv4Address: '10.35.69.216' }],
        GatewayState: 'STATE_RUNNING',
        GatewayTimezone: 'GMT-8:00',
        GatewayType: 'STORED',
        LastSoftwareUpdate: '2016-01-02T16:00:00',
        NextUpdateAvailabilityDate: '2017-01-02T16:00:00',
      },
    ],
  },
)

export type DescribeGatewayInformationOutput = Static<typeof DescribeGatewayInformationOutputSchema>

export const DescribeGatewayInformationInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  {
    ref: 'DescribeGatewayInformationInput',
    description: 'A JSON object containing the ID of the gateway.',
  },
)

export type DescribeGatewayInformationInput = Static<typeof DescribeGatewayInformationInputSchema>

export const DayOfMonthSchema = Type.Integer({ ref: 'DayOfMonth', minimum: 1, maximum: 28 })

export type DayOfMonth = Static<typeof DayOfMonthSchema>

export const DescribeMaintenanceStartTimeOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    HourOfDay: Type.Optional(
      Type.Intersect([
        HourOfDaySchema,
        Type.Any({
          description:
            'The hour component of the maintenance start time represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
        }),
      ]),
    ),
    MinuteOfHour: Type.Optional(
      Type.Intersect([
        MinuteOfHourSchema,
        Type.Any({
          description:
            'The minute component of the maintenance start time represented as <i>mm</i>, where <i>mm</i> is the minute (0 to 59). The minute of the hour is in the time zone of the gateway.',
        }),
      ]),
    ),
    DayOfWeek: Type.Optional(
      Type.Intersect([
        DayOfWeekSchema,
        Type.Any({
          description:
            'An ordinal number between 0 and 6 that represents the day of the week, where 0 represents Sunday and 6 represents Saturday. The day of week is in the time zone of the gateway.',
        }),
      ]),
    ),
    DayOfMonth: Type.Optional(
      Type.Intersect([
        DayOfMonthSchema,
        Type.Any({
          description:
            'The day of the month component of the maintenance start time represented as an ordinal number from 1 to 28, where 1 represents the first day of the month and 28 represents the last day of the month.',
        }),
      ]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        GatewayTimezoneSchema,
        Type.Any({
          description:
            'A value that indicates the time zone that is set for the gateway. The start time and day of week specified should be in the time zone of the gateway.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeMaintenanceStartTimeOutput',
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>DescribeMaintenanceStartTimeOutput$DayOfMonth</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$DayOfWeek</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$HourOfDay</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$MinuteOfHour</a> </p> </li> <li> <p> <a>DescribeMaintenanceStartTimeOutput$Timezone</a> </p> </li> </ul>',
    examples: [
      {
        DayOfWeek: 2,
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        HourOfDay: 15,
        MinuteOfHour: 35,
        Timezone: 'GMT+7:00',
      },
    ],
  },
)

export type DescribeMaintenanceStartTimeOutput = Static<
  typeof DescribeMaintenanceStartTimeOutputSchema
>

export const DescribeMaintenanceStartTimeInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  {
    ref: 'DescribeMaintenanceStartTimeInput',
    description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.',
  },
)

export type DescribeMaintenanceStartTimeInput = Static<
  typeof DescribeMaintenanceStartTimeInputSchema
>

export const FileShareIdSchema = Type.String({
  ref: 'FileShareId',
  minLength: 12,
  maxLength: 30,
  description: 'The ID of the file share.',
})

export type FileShareId = Static<typeof FileShareIdSchema>

export const FileShareStatusSchema = Type.String({
  ref: 'FileShareStatus',
  minLength: 3,
  maxLength: 50,
  description:
    '<p>The status of the file share.</p> <p>Valid Values: <code>CREATING</code> | <code>UPDATING</code> | <code>AVAILABLE</code> | <code>DELETING</code> </p>',
})

export type FileShareStatus = Static<typeof FileShareStatusSchema>

export const PathSchema = Type.String({
  ref: 'Path',
  description: 'The file share path used by the NFS client to identify the mount point.',
})

export type Path = Static<typeof PathSchema>

export const NFSFileShareInfoSchema = Type.Object(
  {
    NFSFileShareDefaults: Type.Optional(NFSFileShareDefaultsSchema),
    FileShareARN: Type.Optional(FileShareARNSchema),
    FileShareId: Type.Optional(FileShareIdSchema),
    FileShareStatus: Type.Optional(FileShareStatusSchema),
    GatewayARN: Type.Optional(GatewayARNSchema),
    KMSEncrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(KMSKeySchema),
    Path: Type.Optional(PathSchema),
    Role: Type.Optional(RoleSchema),
    LocationARN: Type.Optional(LocationARNSchema),
    DefaultStorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
        }),
      ]),
    ),
    ObjectACL: Type.Optional(ObjectACLSchema),
    ClientList: Type.Optional(FileShareClientListSchema),
    Squash: Type.Optional(SquashSchema),
    ReadOnly: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    GuessMIMETypeEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    RequesterPays: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of up to 50 tags assigned to the NFS file share, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
        }),
      ]),
    ),
    FileShareName: Type.Optional(
      Type.Intersect([
        FileShareNameSchema,
        Type.Any({
          description:
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
        }),
      ]),
    ),
    CacheAttributes: Type.Optional(
      Type.Intersect([
        CacheAttributesSchema,
        Type.Any({ description: 'Refresh cache information for the file share.' }),
      ]),
    ),
    NotificationPolicy: Type.Optional(
      Type.Intersect([
        NotificationPolicySchema,
        Type.Any({
          description:
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
        }),
      ]),
    ),
    VPCEndpointDNSName: Type.Optional(
      Type.Intersect([
        DNSHostNameSchema,
        Type.Any({
          description:
            '<p>Specifies the DNS name for the VPC endpoint that the NFS file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
        }),
      ]),
    ),
    BucketRegion: Type.Optional(
      Type.Intersect([
        RegionIdSchema,
        Type.Any({
          description:
            '<p>Specifies the Region of the S3 bucket where the NFS file share stores files.</p> <note> <p>This parameter is required for NFS file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
        }),
      ]),
    ),
    AuditDestinationARN: Type.Optional(
      Type.Intersect([
        AuditDestinationARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
        }),
      ]),
    ),
  },
  {
    ref: 'NFSFileShareInfo',
    description:
      'The Unix file permissions and ownership information assigned, by default, to native S3 objects when an S3 File Gateway discovers them in S3 buckets. This operation is only supported in S3 File Gateways.',
  },
)

export type NFSFileShareInfo = Static<typeof NFSFileShareInfoSchema>

export const NFSFileShareInfoListSchema = Type.Array(NFSFileShareInfoSchema, {
  ref: 'NFSFileShareInfoList',
})

export type NFSFileShareInfoList = Static<typeof NFSFileShareInfoListSchema>

export const DescribeNFSFileSharesOutputSchema = Type.Object(
  {
    NFSFileShareInfoList: Type.Optional(
      Type.Intersect([
        NFSFileShareInfoListSchema,
        Type.Any({
          description: 'An array containing a description for each requested file share.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeNFSFileSharesOutput', description: 'DescribeNFSFileSharesOutput' },
)

export type DescribeNFSFileSharesOutput = Static<typeof DescribeNFSFileSharesOutputSchema>

export const FileShareARNListSchema = Type.Array(FileShareARNSchema, {
  ref: 'FileShareARNList',
  minItems: 1,
  maxItems: 10,
})

export type FileShareARNList = Static<typeof FileShareARNListSchema>

export const DescribeNFSFileSharesInputSchema = Type.Object(
  {
    FileShareARNList: Type.Intersect([
      FileShareARNListSchema,
      Type.Any({
        description:
          'An array containing the Amazon Resource Name (ARN) of each file share to be described.',
      }),
    ]),
  },
  { ref: 'DescribeNFSFileSharesInput', description: 'DescribeNFSFileSharesInput' },
)

export type DescribeNFSFileSharesInput = Static<typeof DescribeNFSFileSharesInputSchema>

export const SMBFileShareInfoSchema = Type.Object(
  {
    FileShareARN: Type.Optional(FileShareARNSchema),
    FileShareId: Type.Optional(FileShareIdSchema),
    FileShareStatus: Type.Optional(FileShareStatusSchema),
    GatewayARN: Type.Optional(GatewayARNSchema),
    KMSEncrypted: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(KMSKeySchema),
    Path: Type.Optional(
      Type.Intersect([
        PathSchema,
        Type.Any({
          description: 'The file share path used by the SMB client to identify the mount point.',
        }),
      ]),
    ),
    Role: Type.Optional(RoleSchema),
    LocationARN: Type.Optional(LocationARNSchema),
    DefaultStorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
        }),
      ]),
    ),
    ObjectACL: Type.Optional(ObjectACLSchema),
    ReadOnly: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    GuessMIMETypeEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    RequesterPays: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    SMBACLEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>If this value is set to <code>true</code>, it indicates that access control list (ACL) is enabled on the SMB file share. If it is set to <code>false</code>, it indicates that file and directory permissions are mapped to the POSIX permission.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p>',
        }),
      ]),
    ),
    AccessBasedEnumeration: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description: 'Indicates whether <code>AccessBasedEnumeration</code> is enabled.',
        }),
      ]),
    ),
    AdminUserList: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({
          description:
            'A list of users or groups in the Active Directory that have administrator rights to the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
        }),
      ]),
    ),
    ValidUserList: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({
          description:
            'A list of users or groups in the Active Directory that are allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
        }),
      ]),
    ),
    InvalidUserList: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({
          description:
            'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
        }),
      ]),
    ),
    AuditDestinationARN: Type.Optional(
      Type.Intersect([
        AuditDestinationARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
        }),
      ]),
    ),
    Authentication: Type.Optional(AuthenticationSchema),
    CaseSensitivity: Type.Optional(
      Type.Intersect([
        CaseSensitivitySchema,
        Type.Any({
          description:
            'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of up to 50 tags assigned to the SMB file share, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
        }),
      ]),
    ),
    FileShareName: Type.Optional(
      Type.Intersect([
        FileShareNameSchema,
        Type.Any({
          description:
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
        }),
      ]),
    ),
    CacheAttributes: Type.Optional(
      Type.Intersect([
        CacheAttributesSchema,
        Type.Any({ description: 'Refresh cache information for the file share.' }),
      ]),
    ),
    NotificationPolicy: Type.Optional(
      Type.Intersect([
        NotificationPolicySchema,
        Type.Any({
          description:
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
        }),
      ]),
    ),
    VPCEndpointDNSName: Type.Optional(
      Type.Intersect([
        DNSHostNameSchema,
        Type.Any({
          description:
            '<p>Specifies the DNS name for the VPC endpoint that the SMB file share uses to connect to Amazon S3.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
        }),
      ]),
    ),
    BucketRegion: Type.Optional(
      Type.Intersect([
        RegionIdSchema,
        Type.Any({
          description:
            '<p>Specifies the Region of the S3 bucket where the SMB file share stores files.</p> <note> <p>This parameter is required for SMB file shares that connect to Amazon S3 through a VPC endpoint, a VPC access point, or an access point alias that points to a VPC access point.</p> </note>',
        }),
      ]),
    ),
    OplocksEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SMBFileShareInfo',
    description:
      'The Windows file permissions and ownership information assigned, by default, to native S3 objects when S3 File Gateway discovers them in S3 buckets. This operation is only supported for S3 File Gateways.',
  },
)

export type SMBFileShareInfo = Static<typeof SMBFileShareInfoSchema>

export const SMBFileShareInfoListSchema = Type.Array(SMBFileShareInfoSchema, {
  ref: 'SMBFileShareInfoList',
})

export type SMBFileShareInfoList = Static<typeof SMBFileShareInfoListSchema>

export const DescribeSMBFileSharesOutputSchema = Type.Object(
  {
    SMBFileShareInfoList: Type.Optional(
      Type.Intersect([
        SMBFileShareInfoListSchema,
        Type.Any({
          description: 'An array containing a description for each requested file share.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSMBFileSharesOutput', description: 'DescribeSMBFileSharesOutput' },
)

export type DescribeSMBFileSharesOutput = Static<typeof DescribeSMBFileSharesOutputSchema>

export const DescribeSMBFileSharesInputSchema = Type.Object(
  {
    FileShareARNList: Type.Intersect([
      FileShareARNListSchema,
      Type.Any({
        description:
          'An array containing the Amazon Resource Name (ARN) of each file share to be described.',
      }),
    ]),
  },
  { ref: 'DescribeSMBFileSharesInput', description: 'DescribeSMBFileSharesInput' },
)

export type DescribeSMBFileSharesInput = Static<typeof DescribeSMBFileSharesInputSchema>

export const DomainNameSchema = Type.String({
  ref: 'DomainName',
  pattern: '^([a-zA-Z0-9]+[\\\\.-])+([a-zA-Z0-9])+$',
  minLength: 1,
  maxLength: 1024,
})

export type DomainName = Static<typeof DomainNameSchema>

export const ActiveDirectoryStatusSchema = Type.Union(
  [
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('DETACHED'),
    Type.Literal('JOINED'),
    Type.Literal('JOINING'),
    Type.Literal('NETWORK_ERROR'),
    Type.Literal('TIMEOUT'),
    Type.Literal('UNKNOWN_ERROR'),
  ],
  { ref: 'ActiveDirectoryStatus' },
)

export type ActiveDirectoryStatus = Static<typeof ActiveDirectoryStatusSchema>

export const SMBSecurityStrategySchema = Type.Union(
  [
    Type.Literal('ClientSpecified'),
    Type.Literal('MandatorySigning'),
    Type.Literal('MandatoryEncryption'),
  ],
  { ref: 'SMBSecurityStrategy' },
)

export type SMBSecurityStrategy = Static<typeof SMBSecurityStrategySchema>

export const SMBLocalGroupsSchema = Type.Object(
  {
    GatewayAdmins: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({
          description:
            '<p>A list of Active Directory users and groups that have local Gateway Admin permissions. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>DOMAIN\\group1</code>, and <code>group1</code>.</p> <p>Gateway Admins can use the Shared Folders Microsoft Management Console snap-in to force-close files that are open and locked.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'SMBLocalGroups',
    description:
      'A list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
  },
)

export type SMBLocalGroups = Static<typeof SMBLocalGroupsSchema>

export const DescribeSMBSettingsOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: 'The name of the domain that the gateway is joined to.' }),
      ]),
    ),
    ActiveDirectoryStatus: Type.Optional(
      Type.Intersect([
        ActiveDirectoryStatusSchema,
        Type.Any({
          description:
            "<p>Indicates the status of a gateway that is a member of the Active Directory domain.</p> <ul> <li> <p> <code>ACCESS_DENIED</code>: Indicates that the <code>JoinDomain</code> operation failed due to an authentication error.</p> </li> <li> <p> <code>DETACHED</code>: Indicates that gateway is not joined to a domain.</p> </li> <li> <p> <code>JOINED</code>: Indicates that the gateway has successfully joined a domain.</p> </li> <li> <p> <code>JOINING</code>: Indicates that a <code>JoinDomain</code> operation is in progress.</p> </li> <li> <p> <code>NETWORK_ERROR</code>: Indicates that <code>JoinDomain</code> operation failed due to a network or connectivity error.</p> </li> <li> <p> <code>TIMEOUT</code>: Indicates that the <code>JoinDomain</code> operation failed because the operation didn't complete within the allotted time.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code>: Indicates that the <code>JoinDomain</code> operation failed due to another type of error.</p> </li> </ul>",
        }),
      ]),
    ),
    SMBGuestPasswordSet: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>This value is <code>true</code> if a password for the guest user <code>smbguest</code> is set, otherwise <code>false</code>. Only supported for S3 File Gateways.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    SMBSecurityStrategy: Type.Optional(
      Type.Intersect([
        SMBSecurityStrategySchema,
        Type.Any({
          description:
            '<p>The type of security strategy that was specified for file gateway.</p> <ul> <li> <p> <code>ClientSpecified</code>: If you use this option, requests are established based on what is negotiated by the client. This option is recommended when you want to maximize compatibility across different clients in your environment. Only supported for S3 File Gateways.</p> </li> <li> <p> <code>MandatorySigning</code>: If you use this option, file gateway only allows connections from SMBv2 or SMBv3 clients that have signing enabled. This option works with SMB clients on Microsoft Windows Vista, Windows Server 2008 or newer.</p> </li> <li> <p> <code>MandatoryEncryption</code>: If you use this option, file gateway only allows connections from SMBv3 clients that have encryption enabled. This option is highly recommended for environments that handle sensitive data. This option works with SMB clients on Microsoft Windows 8, Windows Server 2012 or newer.</p> </li> </ul>',
        }),
      ]),
    ),
    FileSharesVisible: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            'The shares on this gateway appear when listing shares. Only supported for S3 File Gateways. ',
        }),
      ]),
    ),
    SMBLocalGroups: Type.Optional(
      Type.Intersect([
        SMBLocalGroupsSchema,
        Type.Any({
          description:
            'A list of Active Directory users and groups that have special permissions for SMB file shares on the gateway.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSMBSettingsOutput' },
)

export type DescribeSMBSettingsOutput = Static<typeof DescribeSMBSettingsOutputSchema>

export const DescribeSMBSettingsInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  { ref: 'DescribeSMBSettingsInput' },
)

export type DescribeSMBSettingsInput = Static<typeof DescribeSMBSettingsInputSchema>

export const RecurrenceInHoursSchema = Type.Integer({
  ref: 'RecurrenceInHours',
  minimum: 1,
  maximum: 24,
})

export type RecurrenceInHours = Static<typeof RecurrenceInHoursSchema>

export const DescriptionSchema = Type.String({ ref: 'Description', minLength: 1, maxLength: 255 })

export type Description = Static<typeof DescriptionSchema>

export const DescribeSnapshotScheduleOutputSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the volume that was specified in the request.',
        }),
      ]),
    ),
    StartAt: Type.Optional(
      Type.Intersect([
        HourOfDaySchema,
        Type.Any({
          description:
            'The hour of the day at which the snapshot schedule begins represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
        }),
      ]),
    ),
    RecurrenceInHours: Type.Optional(
      Type.Intersect([
        RecurrenceInHoursSchema,
        Type.Any({ description: 'The number of hours between snapshots.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([DescriptionSchema, Type.Any({ description: 'The snapshot description.' })]),
    ),
    Timezone: Type.Optional(
      Type.Intersect([
        GatewayTimezoneSchema,
        Type.Any({ description: 'A value that indicates the time zone of the gateway.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            'A list of up to 50 tags assigned to the snapshot schedule, sorted alphabetically by key name. Each tag is a key-value pair. For a gateway with more than 10 tags assigned, you can view all tags using the <code>ListTagsForResource</code> API operation.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeSnapshotScheduleOutput',
    examples: [
      {
        Description: 'sgw-AABB1122:vol-AABB1122:Schedule',
        RecurrenceInHours: 24,
        StartAt: 6,
        Timezone: 'GMT+7:00',
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  },
)

export type DescribeSnapshotScheduleOutput = Static<typeof DescribeSnapshotScheduleOutputSchema>

export const DescribeSnapshotScheduleInputSchema = Type.Object(
  {
    VolumeARN: Type.Intersect([
      VolumeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
      }),
    ]),
  },
  {
    ref: 'DescribeSnapshotScheduleInput',
    description:
      'A JSON object containing the <a>DescribeSnapshotScheduleInput$VolumeARN</a> of the volume.',
  },
)

export type DescribeSnapshotScheduleInput = Static<typeof DescribeSnapshotScheduleInputSchema>

export const StorediSCSIVolumeSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the storage volume.' }),
      ]),
    ),
    VolumeId: Type.Optional(
      Type.Intersect([
        VolumeIdSchema,
        Type.Any({ description: 'The unique identifier of the volume, e.g., vol-AE4B946D.' }),
      ]),
    ),
    VolumeType: Type.Optional(
      Type.Intersect([
        VolumeTypeSchema,
        Type.Any({
          description:
            'One of the VolumeType enumeration values describing the type of the volume.',
        }),
      ]),
    ),
    VolumeStatus: Type.Optional(
      Type.Intersect([
        VolumeStatusSchema,
        Type.Any({
          description:
            'One of the VolumeStatus values that indicates the state of the storage volume.',
        }),
      ]),
    ),
    VolumeAttachmentStatus: Type.Optional(
      Type.Intersect([
        VolumeAttachmentStatusSchema,
        Type.Any({
          description:
            'A value that indicates whether a storage volume is attached to, detached from, or is in the process of detaching from a gateway. For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/managing-volumes.html#attach-detach-volume">Moving your volumes to a different gateway</a>.',
        }),
      ]),
    ),
    VolumeSizeInBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The size of the volume in bytes.' })]),
    ),
    VolumeProgress: Type.Optional(
      Type.Intersect([
        DoubleObjectSchema,
        Type.Any({
          description:
            'Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the stored volume is not restoring or bootstrapping.',
        }),
      ]),
    ),
    VolumeDiskId: Type.Optional(
      Type.Intersect([
        DiskIdSchema,
        Type.Any({
          description:
            'The ID of the local disk that was specified in the <a>CreateStorediSCSIVolume</a> operation.',
        }),
      ]),
    ),
    SourceSnapshotId: Type.Optional(
      Type.Intersect([
        SnapshotIdSchema,
        Type.Any({
          description:
            'If the stored volume was created from a snapshot, this field contains the snapshot ID used, e.g. snap-78e22663. Otherwise, this field is not included.',
        }),
      ]),
    ),
    PreservedExistingData: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates if when the stored volume was created, existing data on the underlying local disk was preserved.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    VolumeiSCSIAttributes: Type.Optional(
      Type.Intersect([
        VolumeiSCSIAttributesSchema,
        Type.Any({
          description:
            'An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        CreatedDateSchema,
        Type.Any({
          description:
            'The date the volume was created. Volumes created prior to March 28, 2017 don’t have this timestamp.',
        }),
      ]),
    ),
    VolumeUsedInBytes: Type.Optional(
      Type.Intersect([
        VolumeUsedInBytesSchema,
        Type.Any({
          description:
            '<p>The size of the data stored on the volume in bytes. This value is calculated based on the number of blocks that are touched, instead of the actual amount of data written. This value can be useful for sequential write patterns but less accurate for random write patterns. <code>VolumeUsedInBytes</code> is different from the compressed size of the volume, which is the value that is used to calculate your bill.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> </note>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(KMSKeySchema),
    TargetName: Type.Optional(
      Type.Intersect([
        TargetNameSchema,
        Type.Any({
          description:
            "<p>The name of the iSCSI target used by an initiator to connect to a volume and used as a suffix for the target ARN. For example, specifying <code>TargetName</code> as <i>myvolume</i> results in the target ARN of <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume</code>. The target name must be unique across all volumes on a gateway.</p> <p>If you don't specify a value, Storage Gateway uses the value that was previously used for this volume as the new target name.</p>",
        }),
      ]),
    ),
  },
  { ref: 'StorediSCSIVolume', description: 'Describes an iSCSI stored volume.' },
)

export type StorediSCSIVolume = Static<typeof StorediSCSIVolumeSchema>

export const StorediSCSIVolumesSchema = Type.Array(StorediSCSIVolumeSchema, {
  ref: 'StorediSCSIVolumes',
})

export type StorediSCSIVolumes = Static<typeof StorediSCSIVolumesSchema>

export const DescribeStorediSCSIVolumesOutputSchema = Type.Object(
  {
    StorediSCSIVolumes: Type.Optional(
      Type.Intersect([
        StorediSCSIVolumesSchema,
        Type.Any({
          description:
            '<p>Describes a single unit of output from <a>DescribeStorediSCSIVolumes</a>. The following fields are returned:</p> <ul> <li> <p> <code>ChapEnabled</code>: Indicates whether mutual CHAP is enabled for the iSCSI target.</p> </li> <li> <p> <code>LunNumber</code>: The logical disk number.</p> </li> <li> <p> <code>NetworkInterfaceId</code>: The network interface ID of the stored volume that initiator use to map the stored volume as an iSCSI target.</p> </li> <li> <p> <code>NetworkInterfacePort</code>: The port used to communicate with iSCSI targets.</p> </li> <li> <p> <code>PreservedExistingData</code>: Indicates when the stored volume was created, existing data on the underlying local disk was preserved.</p> </li> <li> <p> <code>SourceSnapshotId</code>: If the stored volume was created from a snapshot, this field contains the snapshot ID used, e.g. <code>snap-1122aabb</code>. Otherwise, this field is not included.</p> </li> <li> <p> <code>StorediSCSIVolumes</code>: An array of StorediSCSIVolume objects where each object contains metadata about one stored volume.</p> </li> <li> <p> <code>TargetARN</code>: The Amazon Resource Name (ARN) of the volume target.</p> </li> <li> <p> <code>VolumeARN</code>: The Amazon Resource Name (ARN) of the stored volume.</p> </li> <li> <p> <code>VolumeDiskId</code>: The disk ID of the local disk that was specified in the <a>CreateStorediSCSIVolume</a> operation.</p> </li> <li> <p> <code>VolumeId</code>: The unique identifier of the storage volume, e.g. <code>vol-1122AABB</code>.</p> </li> <li> <p> <code>VolumeiSCSIAttributes</code>: An <a>VolumeiSCSIAttributes</a> object that represents a collection of iSCSI attributes for one stored volume.</p> </li> <li> <p> <code>VolumeProgress</code>: Represents the percentage complete if the volume is restoring or bootstrapping that represents the percent of data transferred. This field does not appear in the response if the stored volume is not restoring or bootstrapping.</p> </li> <li> <p> <code>VolumeSizeInBytes</code>: The size of the volume in bytes.</p> </li> <li> <p> <code>VolumeStatus</code>: One of the <code>VolumeStatus</code> values that indicates the state of the volume.</p> </li> <li> <p> <code>VolumeType</code>: One of the enumeration values describing the type of the volume. Currently, only <code>STORED</code> volumes are supported.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeStorediSCSIVolumesOutput',
    examples: [
      {
        StorediSCSIVolumes: [
          {
            PreservedExistingData: false,
            VolumeARN:
              'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
            VolumeDiskId: 'pci-0000:03:00.0-scsi-0:0:0:0',
            VolumeId: 'vol-1122AABB',
            VolumeProgress: 23.7,
            VolumeSizeInBytes: 1099511627776,
            VolumeStatus: 'BOOTSTRAPPING',
            VolumeiSCSIAttributes: {
              ChapEnabled: true,
              NetworkInterfaceId: '10.243.43.207',
              NetworkInterfacePort: 3260,
              TargetARN:
                'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
            },
          },
        ],
      },
    ],
  },
)

export type DescribeStorediSCSIVolumesOutput = Static<typeof DescribeStorediSCSIVolumesOutputSchema>

export const DescribeStorediSCSIVolumesInputSchema = Type.Object(
  {
    VolumeARNs: Type.Intersect([
      VolumeARNsSchema,
      Type.Any({
        description:
          'An array of strings where each string represents the Amazon Resource Name (ARN) of a stored volume. All of the specified stored volumes must be from the same gateway. Use <a>ListVolumes</a> to get volume ARNs for a gateway.',
      }),
    ]),
  },
  {
    ref: 'DescribeStorediSCSIVolumesInput',
    description:
      'A JSON object containing a list of <a>DescribeStorediSCSIVolumesInput$VolumeARNs</a>.',
  },
)

export type DescribeStorediSCSIVolumesInput = Static<typeof DescribeStorediSCSIVolumesInputSchema>

export const TapeArchiveStatusSchema = Type.String({ ref: 'TapeArchiveStatus' })

export type TapeArchiveStatus = Static<typeof TapeArchiveStatusSchema>

export const TapeUsageSchema = Type.Integer({ ref: 'TapeUsage' })

export type TapeUsage = Static<typeof TapeUsageSchema>

export const TapeArchiveSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of an archived virtual tape.' }),
      ]),
    ),
    TapeBarcode: Type.Optional(
      Type.Intersect([
        TapeBarcodeSchema,
        Type.Any({ description: 'The barcode that identifies the archived virtual tape.' }),
      ]),
    ),
    TapeCreatedDate: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The date the virtual tape was created.' }),
      ]),
    ),
    TapeSizeInBytes: Type.Optional(
      Type.Intersect([
        TapeSizeSchema,
        Type.Any({ description: 'The size, in bytes, of the archived virtual tape.' }),
      ]),
    ),
    CompletionTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            "<p>The time that the archiving of the virtual tape was completed.</p> <p>The default timestamp format is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
        }),
      ]),
    ),
    RetrievedTo: Type.Optional(
      Type.Intersect([
        GatewayARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the tape gateway that the virtual tape is being retrieved to.</p> <p>The virtual tape is retrieved from the virtual tape shelf (VTS).</p>',
        }),
      ]),
    ),
    TapeStatus: Type.Optional(
      Type.Intersect([
        TapeArchiveStatusSchema,
        Type.Any({ description: 'The current state of the archived virtual tape.' }),
      ]),
    ),
    TapeUsedInBytes: Type.Optional(
      Type.Intersect([
        TapeUsageSchema,
        Type.Any({
          description:
            '<p>The size, in bytes, of data stored on the virtual tape.</p> <note> <p>This value is not available for tapes created prior to May 13, 2015.</p> </note>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(KMSKeySchema),
    PoolId: Type.Optional(
      Type.Intersect([
        PoolIdSchema,
        Type.Any({
          description:
            'The ID of the pool that was used to archive the tape. The tapes in this pool are archived in the S3 storage class that is associated with the pool.',
        }),
      ]),
    ),
    Worm: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <code>true</code> if the archived tape is stored as write-once-read-many (WORM).',
        }),
      ]),
    ),
    RetentionStartDate: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            'If the archived tape is subject to tape retention lock, the date that the archived tape started being retained.',
        }),
      ]),
    ),
    PoolEntryDate: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            "<p>The time that the tape entered the custom tape pool.</p> <p>The default timestamp format is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'TapeArchive',
    description: 'Represents a virtual tape that is archived in the virtual tape shelf (VTS).',
  },
)

export type TapeArchive = Static<typeof TapeArchiveSchema>

export const TapeArchivesSchema = Type.Array(TapeArchiveSchema, { ref: 'TapeArchives' })

export type TapeArchives = Static<typeof TapeArchivesSchema>

export const MarkerSchema = Type.String({ ref: 'Marker', minLength: 1, maxLength: 1000 })

export type Marker = Static<typeof MarkerSchema>

export const DescribeTapeArchivesOutputSchema = Type.Object(
  {
    TapeArchives: Type.Optional(
      Type.Intersect([
        TapeArchivesSchema,
        Type.Any({
          description:
            'An array of virtual tape objects in the virtual tape shelf (VTS). The description includes of the Amazon Resource Name (ARN) of the virtual tapes. The information returned includes the Amazon Resource Names (ARNs) of the tapes, size of the tapes, status of the tapes, progress of the description, and tape barcode.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which the virtual tapes that were fetched for description ended. Use this marker in your next request to fetch the next set of virtual tapes in the virtual tape shelf (VTS). If there are no more virtual tapes to describe, this field does not appear in the response.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeTapeArchivesOutput',
    description: 'DescribeTapeArchivesOutput',
    examples: [
      {
        Marker: '1',
        TapeArchives: [
          {
            CompletionTime: '2016-12-16T13:50Z',
            TapeARN: 'arn:aws:storagegateway:us-east-1:999999999:tape/AM08A1AD',
            TapeBarcode: 'AM08A1AD',
            TapeSizeInBytes: 107374182400,
            TapeStatus: 'ARCHIVED',
          },
          {
            CompletionTime: '2016-12-16T13:59Z',
            TapeARN: 'arn:aws:storagegateway:us-east-1:999999999:tape/AMZN01A2A4',
            TapeBarcode: 'AMZN01A2A4',
            TapeSizeInBytes: 429496729600,
            TapeStatus: 'ARCHIVED',
          },
        ],
      },
    ],
  },
)

export type DescribeTapeArchivesOutput = Static<typeof DescribeTapeArchivesOutputSchema>

export const DescribeTapeArchivesInputSchema = Type.Object(
  {
    TapeARNs: Type.Optional(
      Type.Intersect([
        TapeARNsSchema,
        Type.Any({
          description:
            'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to begin describing virtual tapes.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({
          description:
            'Specifies that the number of virtual tapes described be limited to the specified number.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTapeArchivesInput', description: 'DescribeTapeArchivesInput' },
)

export type DescribeTapeArchivesInput = Static<typeof DescribeTapeArchivesInputSchema>

export const TapeRecoveryPointStatusSchema = Type.String({ ref: 'TapeRecoveryPointStatus' })

export type TapeRecoveryPointStatus = Static<typeof TapeRecoveryPointStatusSchema>

export const TapeRecoveryPointInfoSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the virtual tape.' }),
      ]),
    ),
    TapeRecoveryPointTime: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            "<p>The time when the point-in-time view of the virtual tape was replicated for later recovery.</p> <p>The default timestamp format of the tape recovery point time is in the ISO8601 extended YYYY-MM-DD'T'HH:MM:SS'Z' format.</p>",
        }),
      ]),
    ),
    TapeSizeInBytes: Type.Optional(
      Type.Intersect([
        TapeSizeSchema,
        Type.Any({ description: 'The size, in bytes, of the virtual tapes to recover.' }),
      ]),
    ),
    TapeStatus: Type.Optional(
      Type.Intersect([
        TapeRecoveryPointStatusSchema,
        Type.Any({ description: 'The status of the virtual tapes.' }),
      ]),
    ),
  },
  { ref: 'TapeRecoveryPointInfo', description: 'Describes a recovery point.' },
)

export type TapeRecoveryPointInfo = Static<typeof TapeRecoveryPointInfoSchema>

export const TapeRecoveryPointInfosSchema = Type.Array(TapeRecoveryPointInfoSchema, {
  ref: 'TapeRecoveryPointInfos',
})

export type TapeRecoveryPointInfos = Static<typeof TapeRecoveryPointInfosSchema>

export const DescribeTapeRecoveryPointsOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    TapeRecoveryPointInfos: Type.Optional(
      Type.Intersect([
        TapeRecoveryPointInfosSchema,
        Type.Any({
          description:
            'An array of TapeRecoveryPointInfos that are available for the specified gateway.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            '<p>An opaque string that indicates the position at which the virtual tape recovery points that were listed for description ended.</p> <p>Use this marker in your next request to list the next set of virtual tape recovery points in the list. If there are no more recovery points to describe, this field does not appear in the response.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeTapeRecoveryPointsOutput',
    description: 'DescribeTapeRecoveryPointsOutput',
    examples: [
      {
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        Marker: '1',
        TapeRecoveryPointInfos: [
          {
            TapeARN: 'arn:aws:storagegateway:us-east-1:999999999:tape/AMZN01A2A4',
            TapeRecoveryPointTime: '2016-12-16T13:50Z',
            TapeSizeInBytes: 1471550497,
            TapeStatus: 'AVAILABLE',
          },
        ],
      },
    ],
  },
)

export type DescribeTapeRecoveryPointsOutput = Static<typeof DescribeTapeRecoveryPointsOutputSchema>

export const DescribeTapeRecoveryPointsInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to begin describing the virtual tape recovery points.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({
          description:
            'Specifies that the number of virtual tape recovery points that are described be limited to the specified number.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTapeRecoveryPointsInput', description: 'DescribeTapeRecoveryPointsInput' },
)

export type DescribeTapeRecoveryPointsInput = Static<typeof DescribeTapeRecoveryPointsInputSchema>

export const TapeStatusSchema = Type.String({ ref: 'TapeStatus' })

export type TapeStatus = Static<typeof TapeStatusSchema>

export const VTLDeviceARNSchema = Type.String({
  ref: 'VTLDeviceARN',
  minLength: 50,
  maxLength: 500,
})

export type VTLDeviceARN = Static<typeof VTLDeviceARNSchema>

export const TapeSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the virtual tape.' }),
      ]),
    ),
    TapeBarcode: Type.Optional(
      Type.Intersect([
        TapeBarcodeSchema,
        Type.Any({ description: 'The barcode that identifies a specific virtual tape.' }),
      ]),
    ),
    TapeCreatedDate: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The date the virtual tape was created.' }),
      ]),
    ),
    TapeSizeInBytes: Type.Optional(
      Type.Intersect([
        TapeSizeSchema,
        Type.Any({ description: 'The size, in bytes, of the virtual tape capacity.' }),
      ]),
    ),
    TapeStatus: Type.Optional(
      Type.Intersect([
        TapeStatusSchema,
        Type.Any({ description: 'The current state of the virtual tape.' }),
      ]),
    ),
    VTLDevice: Type.Optional(
      Type.Intersect([
        VTLDeviceARNSchema,
        Type.Any({
          description:
            'The virtual tape library (VTL) device that the virtual tape is associated with.',
        }),
      ]),
    ),
    Progress: Type.Optional(
      Type.Intersect([
        DoubleObjectSchema,
        Type.Any({
          description:
            '<p>For archiving virtual tapes, indicates how much data remains to be uploaded before archiving is complete.</p> <p>Range: 0 (not started) to 100 (complete).</p>',
        }),
      ]),
    ),
    TapeUsedInBytes: Type.Optional(
      Type.Intersect([
        TapeUsageSchema,
        Type.Any({
          description:
            '<p>The size, in bytes, of data stored on the virtual tape.</p> <note> <p>This value is not available for tapes created prior to May 13, 2015.</p> </note>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(KMSKeySchema),
    PoolId: Type.Optional(
      Type.Intersect([
        PoolIdSchema,
        Type.Any({
          description:
            'The ID of the pool that contains tapes that will be archived. The tapes in this pool are archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
        }),
      ]),
    ),
    Worm: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If the tape is archived as write-once-read-many (WORM), this value is <code>true</code>.',
        }),
      ]),
    ),
    RetentionStartDate: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description: 'The date that the tape is first archived with tape retention lock enabled.',
        }),
      ]),
    ),
    PoolEntryDate: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The date that the tape enters a custom tape pool.' }),
      ]),
    ),
  },
  { ref: 'Tape', description: 'Describes a virtual tape object.' },
)

export type Tape = Static<typeof TapeSchema>

export const TapesSchema = Type.Array(TapeSchema, { ref: 'Tapes' })

export type Tapes = Static<typeof TapesSchema>

export const DescribeTapesOutputSchema = Type.Object(
  {
    Tapes: Type.Optional(
      Type.Intersect([
        TapesSchema,
        Type.Any({ description: 'An array of virtual tape descriptions.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            '<p>An opaque string that can be used as part of a subsequent <code>DescribeTapes</code> call to retrieve the next page of results.</p> <p>If a response does not contain a marker, then there are no more results to be retrieved.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeTapesOutput',
    description: 'DescribeTapesOutput',
    examples: [
      {
        Marker: '1',
        Tapes: [
          {
            TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST04A2A1',
            TapeBarcode: 'TEST04A2A1',
            TapeSizeInBytes: 107374182400,
            TapeStatus: 'AVAILABLE',
          },
          {
            TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST05A2A0',
            TapeBarcode: 'TEST05A2A0',
            TapeSizeInBytes: 107374182400,
            TapeStatus: 'AVAILABLE',
          },
        ],
      },
    ],
  },
)

export type DescribeTapesOutput = Static<typeof DescribeTapesOutputSchema>

export const DescribeTapesInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    TapeARNs: Type.Optional(
      Type.Intersect([
        TapeARNsSchema,
        Type.Any({
          description:
            'Specifies one or more unique Amazon Resource Names (ARNs) that represent the virtual tapes you want to describe. If this parameter is not specified, Tape gateway returns a description of all virtual tapes associated with the specified gateway.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            '<p>A marker value, obtained in a previous call to <code>DescribeTapes</code>. This marker indicates which page of results to retrieve.</p> <p>If not specified, the first page of results is retrieved.</p>',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({
          description:
            '<p>Specifies that the number of virtual tapes described be limited to the specified number.</p> <note> <p>Amazon Web Services may impose its own limit, if this field is not set.</p> </note>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTapesInput', description: 'DescribeTapesInput' },
)

export type DescribeTapesInput = Static<typeof DescribeTapesInputSchema>

export const DescribeUploadBufferOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    DiskIds: Type.Optional(
      Type.Intersect([
        DiskIdsSchema,
        Type.Any({
          description:
            "An array of the gateway's local disk IDs that are configured as working storage. Each local disk ID is specified as a string (minimum length of 1 and maximum length of 300). If no local disks are configured as working storage, then the DiskIds array is empty.",
        }),
      ]),
    ),
    UploadBufferUsedInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: "The total number of bytes being used in the gateway's upload buffer.",
        }),
      ]),
    ),
    UploadBufferAllocatedInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description: "The total number of bytes allocated in the gateway's as upload buffer.",
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeUploadBufferOutput',
    examples: [
      {
        DiskIds: ['pci-0000:03:00.0-scsi-0:0:0:0', 'pci-0000:04:00.0-scsi-0:1:0:0'],
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        UploadBufferAllocatedInBytes: 161061273600,
        UploadBufferUsedInBytes: 0,
      },
    ],
  },
)

export type DescribeUploadBufferOutput = Static<typeof DescribeUploadBufferOutputSchema>

export const DescribeUploadBufferInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  { ref: 'DescribeUploadBufferInput' },
)

export type DescribeUploadBufferInput = Static<typeof DescribeUploadBufferInputSchema>

export const VTLDeviceTypeSchema = Type.String({ ref: 'VTLDeviceType' })

export type VTLDeviceType = Static<typeof VTLDeviceTypeSchema>

export const VTLDeviceVendorSchema = Type.String({ ref: 'VTLDeviceVendor' })

export type VTLDeviceVendor = Static<typeof VTLDeviceVendorSchema>

export const VTLDeviceProductIdentifierSchema = Type.String({ ref: 'VTLDeviceProductIdentifier' })

export type VTLDeviceProductIdentifier = Static<typeof VTLDeviceProductIdentifierSchema>

export const DeviceiSCSIAttributesSchema = Type.Object(
  {
    TargetARN: Type.Optional(
      Type.Intersect([
        TargetARNSchema,
        Type.Any({
          description:
            'Specifies the unique Amazon Resource Name (ARN) that encodes the iSCSI qualified name(iqn) of a tape drive or media changer target.',
        }),
      ]),
    ),
    NetworkInterfaceId: Type.Optional(
      Type.Intersect([
        NetworkInterfaceIdSchema,
        Type.Any({ description: 'The network interface identifier of the VTL device.' }),
      ]),
    ),
    NetworkInterfacePort: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The port used to communicate with iSCSI VTL device targets.' }),
      ]),
    ),
    ChapEnabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({ description: 'Indicates whether mutual CHAP is enabled for the iSCSI target.' }),
      ]),
    ),
  },
  { ref: 'DeviceiSCSIAttributes', description: 'Lists iSCSI information about a VTL device.' },
)

export type DeviceiSCSIAttributes = Static<typeof DeviceiSCSIAttributesSchema>

export const VTLDeviceSchema = Type.Object(
  {
    VTLDeviceARN: Type.Optional(
      Type.Intersect([
        VTLDeviceARNSchema,
        Type.Any({
          description:
            'Specifies the unique Amazon Resource Name (ARN) of the device (tape drive or media changer).',
        }),
      ]),
    ),
    VTLDeviceType: Type.Optional(
      Type.Intersect([
        VTLDeviceTypeSchema,
        Type.Any({ description: 'Specifies the type of device that the VTL device emulates.' }),
      ]),
    ),
    VTLDeviceVendor: Type.Optional(
      Type.Intersect([
        VTLDeviceVendorSchema,
        Type.Any({
          description: 'Specifies the vendor of the device that the VTL device object emulates.',
        }),
      ]),
    ),
    VTLDeviceProductIdentifier: Type.Optional(
      Type.Intersect([
        VTLDeviceProductIdentifierSchema,
        Type.Any({
          description: 'Specifies the model number of device that the VTL device emulates.',
        }),
      ]),
    ),
    DeviceiSCSIAttributes: Type.Optional(
      Type.Intersect([
        DeviceiSCSIAttributesSchema,
        Type.Any({ description: 'A list of iSCSI information about a VTL device.' }),
      ]),
    ),
  },
  { ref: 'VTLDevice', description: 'Represents a device object associated with a tape gateway.' },
)

export type VTLDevice = Static<typeof VTLDeviceSchema>

export const VTLDevicesSchema = Type.Array(VTLDeviceSchema, { ref: 'VTLDevices' })

export type VTLDevices = Static<typeof VTLDevicesSchema>

export const DescribeVTLDevicesOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    VTLDevices: Type.Optional(
      Type.Intersect([
        VTLDevicesSchema,
        Type.Any({
          description:
            'An array of VTL device objects composed of the Amazon Resource Name (ARN) of the VTL devices.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which the VTL devices that were fetched for description ended. Use the marker in your next request to fetch the next set of VTL devices in the list. If there are no more VTL devices to describe, this field does not appear in the response.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeVTLDevicesOutput',
    description: 'DescribeVTLDevicesOutput',
    examples: [
      {
        GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B',
        Marker: '1',
        VTLDevices: [
          {
            DeviceiSCSIAttributes: {
              ChapEnabled: false,
              NetworkInterfaceId: '10.243.43.207',
              NetworkInterfacePort: 3260,
              TargetARN:
                'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:sgw-1fad4876-mediachanger',
            },
            VTLDeviceARN:
              'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/device/AMZN_SGW-1FAD4876_MEDIACHANGER_00001',
            VTLDeviceProductIdentifier: 'L700',
            VTLDeviceType: 'Medium Changer',
            VTLDeviceVendor: 'STK',
          },
          {
            DeviceiSCSIAttributes: {
              ChapEnabled: false,
              NetworkInterfaceId: '10.243.43.209',
              NetworkInterfacePort: 3260,
              TargetARN:
                'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:sgw-1fad4876-tapedrive-01',
            },
            VTLDeviceARN:
              'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/device/AMZN_SGW-1FAD4876_TAPEDRIVE_00001',
            VTLDeviceProductIdentifier: 'ULT3580-TD5',
            VTLDeviceType: 'Tape Drive',
            VTLDeviceVendor: 'IBM',
          },
          {
            DeviceiSCSIAttributes: {
              ChapEnabled: false,
              NetworkInterfaceId: '10.243.43.209',
              NetworkInterfacePort: 3260,
              TargetARN:
                'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:sgw-1fad4876-tapedrive-02',
            },
            VTLDeviceARN:
              'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/device/AMZN_SGW-1FAD4876_TAPEDRIVE_00002',
            VTLDeviceProductIdentifier: 'ULT3580-TD5',
            VTLDeviceType: 'Tape Drive',
            VTLDeviceVendor: 'IBM',
          },
        ],
      },
    ],
  },
)

export type DescribeVTLDevicesOutput = Static<typeof DescribeVTLDevicesOutputSchema>

export const VTLDeviceARNsSchema = Type.Array(VTLDeviceARNSchema, { ref: 'VTLDeviceARNs' })

export type VTLDeviceARNs = Static<typeof VTLDeviceARNsSchema>

export const DescribeVTLDevicesInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    VTLDeviceARNs: Type.Optional(
      Type.Intersect([
        VTLDeviceARNsSchema,
        Type.Any({
          description:
            '<p>An array of strings, where each string represents the Amazon Resource Name (ARN) of a VTL device.</p> <note> <p>All of the specified VTL devices must be from the same gateway. If no VTL devices are specified, the result will contain all devices on the specified gateway.</p> </note>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to begin describing the VTL devices.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({
          description:
            'Specifies that the number of VTL devices described be limited to the specified number.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeVTLDevicesInput', description: 'DescribeVTLDevicesInput' },
)

export type DescribeVTLDevicesInput = Static<typeof DescribeVTLDevicesInputSchema>

export const DescribeWorkingStorageOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    DiskIds: Type.Optional(
      Type.Intersect([
        DiskIdsSchema,
        Type.Any({
          description:
            "An array of the gateway's local disk IDs that are configured as working storage. Each local disk ID is specified as a string (minimum length of 1 and maximum length of 300). If no local disks are configured as working storage, then the DiskIds array is empty.",
        }),
      ]),
    ),
    WorkingStorageUsedInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total working storage in bytes in use by the gateway. If no working storage is configured for the gateway, this field returns 0.',
        }),
      ]),
    ),
    WorkingStorageAllocatedInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The total working storage in bytes allocated for the gateway. If no working storage is configured for the gateway, this field returns 0.',
        }),
      ]),
    ),
  },
  {
    ref: 'DescribeWorkingStorageOutput',
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        DiskIds: ['pci-0000:03:00.0-scsi-0:0:0:0', 'pci-0000:03:00.0-scsi-0:0:1:0'],
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        WorkingStorageAllocatedInBytes: 2199023255552,
        WorkingStorageUsedInBytes: 789207040,
      },
    ],
  },
)

export type DescribeWorkingStorageOutput = Static<typeof DescribeWorkingStorageOutputSchema>

export const DescribeWorkingStorageInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  {
    ref: 'DescribeWorkingStorageInput',
    description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.',
  },
)

export type DescribeWorkingStorageInput = Static<typeof DescribeWorkingStorageInputSchema>

export const DetachVolumeOutputSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the volume that was detached.',
        }),
      ]),
    ),
  },
  { ref: 'DetachVolumeOutput', description: 'AttachVolumeOutput' },
)

export type DetachVolumeOutput = Static<typeof DetachVolumeOutputSchema>

export const DetachVolumeInputSchema = Type.Object(
  {
    VolumeARN: Type.Intersect([
      VolumeARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the volume to detach from the gateway.',
      }),
    ]),
    ForceDetach: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to forcibly remove the iSCSI connection of the target volume and detach the volume. The default is <code>false</code>. If this value is set to <code>false</code>, you must manually disconnect the iSCSI connection from the target volume.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'DetachVolumeInput', description: 'AttachVolumeInput' },
)

export type DetachVolumeInput = Static<typeof DetachVolumeInputSchema>

export const DisableGatewayOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(
      Type.Intersect([
        GatewayARNSchema,
        Type.Any({ description: 'The unique Amazon Resource Name (ARN) of the disabled gateway.' }),
      ]),
    ),
  },
  {
    ref: 'DisableGatewayOutput',
    description: 'DisableGatewayOutput',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  },
)

export type DisableGatewayOutput = Static<typeof DisableGatewayOutputSchema>

export const DisableGatewayInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  { ref: 'DisableGatewayInput', description: 'DisableGatewayInput' },
)

export type DisableGatewayInput = Static<typeof DisableGatewayInputSchema>

export const DisassociateFileSystemOutputSchema = Type.Object(
  {
    FileSystemAssociationARN: Type.Optional(
      Type.Intersect([
        FileSystemAssociationARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the deleted file system association.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateFileSystemOutput' },
)

export type DisassociateFileSystemOutput = Static<typeof DisassociateFileSystemOutputSchema>

export const DisassociateFileSystemInputSchema = Type.Object(
  {
    FileSystemAssociationARN: Type.Intersect([
      FileSystemAssociationARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the file system association to be deleted.',
      }),
    ]),
    ForceDelete: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'If this value is set to true, the operation disassociates an Amazon FSx file system immediately. It ends all data uploads to the file system, and the file system association enters the <code>FORCE_DELETING</code> status. If this value is set to false, the Amazon FSx file system does not disassociate until all data is uploaded.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateFileSystemInput' },
)

export type DisassociateFileSystemInput = Static<typeof DisassociateFileSystemInputSchema>

export const JoinDomainOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(
      Type.Intersect([
        GatewayARNSchema,
        Type.Any({
          description:
            'The unique Amazon Resource Name (ARN) of the gateway that joined the domain.',
        }),
      ]),
    ),
    ActiveDirectoryStatus: Type.Optional(
      Type.Intersect([
        ActiveDirectoryStatusSchema,
        Type.Any({
          description:
            "<p>Indicates the status of the gateway as a member of the Active Directory domain.</p> <ul> <li> <p> <code>ACCESS_DENIED</code>: Indicates that the <code>JoinDomain</code> operation failed due to an authentication error.</p> </li> <li> <p> <code>DETACHED</code>: Indicates that gateway is not joined to a domain.</p> </li> <li> <p> <code>JOINED</code>: Indicates that the gateway has successfully joined a domain.</p> </li> <li> <p> <code>JOINING</code>: Indicates that a <code>JoinDomain</code> operation is in progress.</p> </li> <li> <p> <code>NETWORK_ERROR</code>: Indicates that <code>JoinDomain</code> operation failed due to a network or connectivity error.</p> </li> <li> <p> <code>TIMEOUT</code>: Indicates that the <code>JoinDomain</code> operation failed because the operation didn't complete within the allotted time.</p> </li> <li> <p> <code>UNKNOWN_ERROR</code>: Indicates that the <code>JoinDomain</code> operation failed due to another type of error.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  { ref: 'JoinDomainOutput', description: 'JoinDomainOutput' },
)

export type JoinDomainOutput = Static<typeof JoinDomainOutputSchema>

export const OrganizationalUnitSchema = Type.String({
  ref: 'OrganizationalUnit',
  minLength: 1,
  maxLength: 1024,
})

export type OrganizationalUnit = Static<typeof OrganizationalUnitSchema>

export const HostSchema = Type.String({
  ref: 'Host',
  pattern: '^(([a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9\\-]*[A-Za-z0-9])(:(\\d+))?$',
  minLength: 6,
  maxLength: 1024,
})

export type Host = Static<typeof HostSchema>

export const HostsSchema = Type.Array(HostSchema, { ref: 'Hosts' })

export type Hosts = Static<typeof HostsSchema>

export const TimeoutInSecondsSchema = Type.Integer({
  ref: 'TimeoutInSeconds',
  minimum: 0,
  maximum: 3600,
})

export type TimeoutInSeconds = Static<typeof TimeoutInSecondsSchema>

export const JoinDomainInputSchema = Type.Object(
  {
    GatewayARN: Type.Intersect([
      GatewayARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the gateway. Use the <code>ListGateways</code> operation to return a list of gateways for your account and Amazon Web Services Region.',
      }),
    ]),
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain that you want the gateway to join.' }),
    ]),
    OrganizationalUnit: Type.Optional(
      Type.Intersect([
        OrganizationalUnitSchema,
        Type.Any({
          description:
            'The organizational unit (OU) is a container in an Active Directory that can hold users, groups, computers, and other OUs and this parameter specifies the OU that the gateway will join within the AD domain.',
        }),
      ]),
    ),
    DomainControllers: Type.Optional(
      Type.Intersect([
        HostsSchema,
        Type.Any({
          description:
            'List of IPv4 addresses, NetBIOS names, or host names of your domain server. If you need to specify the port number include it after the colon (“:”). For example, <code>mydc.mydomain.com:389</code>.',
        }),
      ]),
    ),
    TimeoutInSeconds: Type.Optional(
      Type.Intersect([
        TimeoutInSecondsSchema,
        Type.Any({
          description:
            'Specifies the time in seconds, in which the <code>JoinDomain</code> operation must complete. The default is 20 seconds.',
        }),
      ]),
    ),
    UserName: Type.Intersect([
      DomainUserNameSchema,
      Type.Any({
        description:
          'Sets the user name of user who has permission to add the gateway to the Active Directory domain. The domain user account should be enabled to join computers to the domain. For example, you can use the domain administrator account or an account with delegated permissions to join computers to the domain.',
      }),
    ]),
    Password: Type.Intersect([
      DomainUserPasswordSchema,
      Type.Any({
        description:
          'Sets the password of the user who has permission to add the gateway to the Active Directory domain.',
      }),
    ]),
  },
  { ref: 'JoinDomainInput', description: 'JoinDomainInput' },
)

export type JoinDomainInput = Static<typeof JoinDomainInputSchema>

export const MinimumNumTapesSchema = Type.Integer({
  ref: 'MinimumNumTapes',
  minimum: 1,
  maximum: 10,
})

export type MinimumNumTapes = Static<typeof MinimumNumTapesSchema>

export const AutomaticTapeCreationRuleSchema = Type.Object(
  {
    TapeBarcodePrefix: Type.Intersect([
      TapeBarcodePrefixSchema,
      Type.Any({
        description:
          '<p>A prefix that you append to the barcode of the virtual tape that you are creating. This prefix makes the barcode unique.</p> <note> <p>The prefix must be 1-4 characters in length and must be one of the uppercase letters from A to Z.</p> </note>',
      }),
    ]),
    PoolId: Type.Intersect([
      PoolIdSchema,
      Type.Any({
        description:
          'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the Amazon S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
      }),
    ]),
    TapeSizeInBytes: Type.Intersect([
      TapeSizeSchema,
      Type.Any({ description: 'The size, in bytes, of the virtual tape capacity.' }),
    ]),
    MinimumNumTapes: Type.Intersect([
      MinimumNumTapesSchema,
      Type.Any({
        description:
          'The minimum number of available virtual tapes that the gateway maintains at all times. If the number of tapes on the gateway goes below this value, the gateway creates as many new tapes as are needed to have <code>MinimumNumTapes</code> on the gateway. For more information about automatic tape creation, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/GettingStartedCreateTapes.html#CreateTapesAutomatically">Creating Tapes Automatically</a>.',
      }),
    ]),
    Worm: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Set to <code>true</code> to indicate that tapes are to be archived as write-once-read-many (WORM). Set to <code>false</code> when WORM is not enabled for tapes.',
        }),
      ]),
    ),
  },
  {
    ref: 'AutomaticTapeCreationRule',
    description:
      'An automatic tape creation policy consists of automatic tape creation rules where each rule defines when and how to create new tapes. For more information about automatic tape creation, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/GettingStartedCreateTapes.html#CreateTapesAutomatically">Creating Tapes Automatically</a>.',
  },
)

export type AutomaticTapeCreationRule = Static<typeof AutomaticTapeCreationRuleSchema>

export const AutomaticTapeCreationRulesSchema = Type.Array(AutomaticTapeCreationRuleSchema, {
  ref: 'AutomaticTapeCreationRules',
  minItems: 1,
  maxItems: 10,
})

export type AutomaticTapeCreationRules = Static<typeof AutomaticTapeCreationRulesSchema>

export const AutomaticTapeCreationPolicyInfoSchema = Type.Object(
  {
    AutomaticTapeCreationRules: Type.Optional(
      Type.Intersect([
        AutomaticTapeCreationRulesSchema,
        Type.Any({
          description:
            'An automatic tape creation policy consists of a list of automatic tape creation rules. This returns the rules that determine when and how to automatically create new tapes.',
        }),
      ]),
    ),
    GatewayARN: Type.Optional(GatewayARNSchema),
  },
  {
    ref: 'AutomaticTapeCreationPolicyInfo',
    description:
      "Information about the gateway's automatic tape creation policies, including the automatic tape creation rules and the gateway that is using the policies.",
  },
)

export type AutomaticTapeCreationPolicyInfo = Static<typeof AutomaticTapeCreationPolicyInfoSchema>

export const AutomaticTapeCreationPolicyInfosSchema = Type.Array(
  AutomaticTapeCreationPolicyInfoSchema,
  { ref: 'AutomaticTapeCreationPolicyInfos' },
)

export type AutomaticTapeCreationPolicyInfos = Static<typeof AutomaticTapeCreationPolicyInfosSchema>

export const ListAutomaticTapeCreationPoliciesOutputSchema = Type.Object(
  {
    AutomaticTapeCreationPolicyInfos: Type.Optional(
      Type.Intersect([
        AutomaticTapeCreationPolicyInfosSchema,
        Type.Any({
          description:
            "Gets a listing of information about the gateway's automatic tape creation policies, including the automatic tape creation rules and the gateway that is using the policies.",
        }),
      ]),
    ),
  },
  { ref: 'ListAutomaticTapeCreationPoliciesOutput' },
)

export type ListAutomaticTapeCreationPoliciesOutput = Static<
  typeof ListAutomaticTapeCreationPoliciesOutputSchema
>

export const ListAutomaticTapeCreationPoliciesInputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  { ref: 'ListAutomaticTapeCreationPoliciesInput' },
)

export type ListAutomaticTapeCreationPoliciesInput = Static<
  typeof ListAutomaticTapeCreationPoliciesInputSchema
>

export const FileShareTypeSchema = Type.Union([Type.Literal('NFS'), Type.Literal('SMB')], {
  ref: 'FileShareType',
  description: 'The type of the file share.',
})

export type FileShareType = Static<typeof FileShareTypeSchema>

export const FileShareInfoSchema = Type.Object(
  {
    FileShareType: Type.Optional(FileShareTypeSchema),
    FileShareARN: Type.Optional(FileShareARNSchema),
    FileShareId: Type.Optional(FileShareIdSchema),
    FileShareStatus: Type.Optional(FileShareStatusSchema),
    GatewayARN: Type.Optional(GatewayARNSchema),
  },
  { ref: 'FileShareInfo', description: 'Describes a file share. Only supported S3 File Gateway.' },
)

export type FileShareInfo = Static<typeof FileShareInfoSchema>

export const FileShareInfoListSchema = Type.Array(FileShareInfoSchema, { ref: 'FileShareInfoList' })

export type FileShareInfoList = Static<typeof FileShareInfoListSchema>

export const ListFileSharesOutputSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If the request includes <code>Marker</code>, the response returns that value in this field.',
        }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If a value is present, there are more file shares to return. In a subsequent request, use <code>NextMarker</code> as the value for <code>Marker</code> to retrieve the next set of file shares.',
        }),
      ]),
    ),
    FileShareInfoList: Type.Optional(
      Type.Intersect([
        FileShareInfoListSchema,
        Type.Any({
          description: "An array of information about the S3 File Gateway's file shares.",
        }),
      ]),
    ),
  },
  { ref: 'ListFileSharesOutput', description: 'ListFileShareOutput' },
)

export type ListFileSharesOutput = Static<typeof ListFileSharesOutputSchema>

export const ListFileSharesInputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(
      Type.Intersect([
        GatewayARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the gateway whose file shares you want to list. If this field is not present, all file shares under your account are listed.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({
          description:
            'The maximum number of file shares to return in the response. The value must be an integer with a value greater than zero. Optional.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'Opaque pagination token returned from a previous ListFileShares operation. If present, <code>Marker</code> specifies where to continue the list from after a previous call to ListFileShares. Optional.',
        }),
      ]),
    ),
  },
  { ref: 'ListFileSharesInput', description: 'ListFileShareInput' },
)

export type ListFileSharesInput = Static<typeof ListFileSharesInputSchema>

export const FileSystemAssociationIdSchema = Type.String({
  ref: 'FileSystemAssociationId',
  minLength: 10,
  maxLength: 30,
})

export type FileSystemAssociationId = Static<typeof FileSystemAssociationIdSchema>

export const FileSystemAssociationSummarySchema = Type.Object(
  {
    FileSystemAssociationId: Type.Optional(
      Type.Intersect([
        FileSystemAssociationIdSchema,
        Type.Any({ description: 'The ID of the file system association.' }),
      ]),
    ),
    FileSystemAssociationARN: Type.Optional(
      Type.Intersect([
        FileSystemAssociationARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the file system association.' }),
      ]),
    ),
    FileSystemAssociationStatus: Type.Optional(
      Type.Intersect([
        FileSystemAssociationStatusSchema,
        Type.Any({
          description:
            'The status of the file share. Valid Values: <code>AVAILABLE</code> | <code>CREATING</code> | <code>DELETING</code> | <code>FORCE_DELETING</code> | <code>UPDATING</code> | <code>ERROR</code> ',
        }),
      ]),
    ),
    GatewayARN: Type.Optional(GatewayARNSchema),
  },
  {
    ref: 'FileSystemAssociationSummary',
    description:
      'Gets the summary returned by <code>ListFileSystemAssociation</code>, which is a summary of a created file system association.',
  },
)

export type FileSystemAssociationSummary = Static<typeof FileSystemAssociationSummarySchema>

export const FileSystemAssociationSummaryListSchema = Type.Array(
  FileSystemAssociationSummarySchema,
  { ref: 'FileSystemAssociationSummaryList' },
)

export type FileSystemAssociationSummaryList = Static<typeof FileSystemAssociationSummaryListSchema>

export const ListFileSystemAssociationsOutputSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If the request includes <code>Marker</code>, the response returns that value in this field.',
        }),
      ]),
    ),
    NextMarker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'If a value is present, there are more file system associations to return. In a subsequent request, use <code>NextMarker</code> as the value for <code>Marker</code> to retrieve the next set of file system associations.',
        }),
      ]),
    ),
    FileSystemAssociationSummaryList: Type.Optional(
      Type.Intersect([
        FileSystemAssociationSummaryListSchema,
        Type.Any({
          description:
            "An array of information about the Amazon FSx gateway's file system associations.",
        }),
      ]),
    ),
  },
  { ref: 'ListFileSystemAssociationsOutput' },
)

export type ListFileSystemAssociationsOutput = Static<typeof ListFileSystemAssociationsOutputSchema>

export const ListFileSystemAssociationsInputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({
          description:
            'The maximum number of file system associations to return in the response. If present, <code>Limit</code> must be an integer with a value greater than zero. Optional.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'Opaque pagination token returned from a previous <code>ListFileSystemAssociations</code> operation. If present, <code>Marker</code> specifies where to continue the list from after a previous call to <code>ListFileSystemAssociations</code>. Optional.',
        }),
      ]),
    ),
  },
  { ref: 'ListFileSystemAssociationsInput' },
)

export type ListFileSystemAssociationsInput = Static<typeof ListFileSystemAssociationsInputSchema>

export const GatewayOperationalStateSchema = Type.String({
  ref: 'GatewayOperationalState',
  minLength: 2,
  maxLength: 25,
})

export type GatewayOperationalState = Static<typeof GatewayOperationalStateSchema>

export const GatewayInfoSchema = Type.Object(
  {
    GatewayId: Type.Optional(
      Type.Intersect([
        GatewayIdSchema,
        Type.Any({
          description:
            'The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.',
        }),
      ]),
    ),
    GatewayARN: Type.Optional(
      Type.Intersect([
        GatewayARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
        }),
      ]),
    ),
    GatewayType: Type.Optional(
      Type.Intersect([GatewayTypeSchema, Type.Any({ description: 'The type of the gateway.' })]),
    ),
    GatewayOperationalState: Type.Optional(
      Type.Intersect([
        GatewayOperationalStateSchema,
        Type.Any({
          description:
            '<p>The state of the gateway.</p> <p>Valid Values: <code>DISABLED</code> | <code>ACTIVE</code> </p>',
        }),
      ]),
    ),
    GatewayName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the gateway.' })]),
    ),
    Ec2InstanceId: Type.Optional(
      Type.Intersect([
        Ec2InstanceIdSchema,
        Type.Any({
          description: 'The ID of the Amazon EC2 instance that was used to launch the gateway.',
        }),
      ]),
    ),
    Ec2InstanceRegion: Type.Optional(
      Type.Intersect([
        Ec2InstanceRegionSchema,
        Type.Any({
          description: 'The Amazon Web Services Region where the Amazon EC2 instance is located.',
        }),
      ]),
    ),
    HostEnvironment: Type.Optional(
      Type.Intersect([
        HostEnvironmentSchema,
        Type.Any({
          description: 'The type of hardware or software platform on which the gateway is running.',
        }),
      ]),
    ),
    HostEnvironmentId: Type.Optional(
      Type.Intersect([
        HostEnvironmentIdSchema,
        Type.Any({
          description:
            'A unique identifier for the specific instance of the host platform running the gateway. This value is only available for certain host environments, and its format depends on the host environment type.',
        }),
      ]),
    ),
  },
  { ref: 'GatewayInfo', description: 'Describes a gateway object.' },
)

export type GatewayInfo = Static<typeof GatewayInfoSchema>

export const GatewaysSchema = Type.Array(GatewayInfoSchema, { ref: 'Gateways' })

export type Gateways = Static<typeof GatewaysSchema>

export const ListGatewaysOutputSchema = Type.Object(
  {
    Gateways: Type.Optional(
      Type.Intersect([
        GatewaysSchema,
        Type.Any({ description: 'An array of <a>GatewayInfo</a> objects.' }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'Use the marker in your next request to fetch the next set of gateways in the list. If there are no more gateways to list, this field does not appear in the response.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListGatewaysOutput',
    examples: [
      {
        Gateways: [
          { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
          { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-23A4567C' },
        ],
        Marker: '1',
      },
    ],
  },
)

export type ListGatewaysOutput = Static<typeof ListGatewaysOutputSchema>

export const ListGatewaysInputSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to begin the returned list of gateways.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({
          description:
            'Specifies that the list of gateways returned be limited to the specified number of items.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListGatewaysInput',
    description:
      '<p>A JSON object containing zero or more of the following fields:</p> <ul> <li> <p> <a>ListGatewaysInput$Limit</a> </p> </li> <li> <p> <a>ListGatewaysInput$Marker</a> </p> </li> </ul>',
  },
)

export type ListGatewaysInput = Static<typeof ListGatewaysInputSchema>

export const DiskAllocationTypeSchema = Type.String({
  ref: 'DiskAllocationType',
  minLength: 3,
  maxLength: 100,
  description:
    '<p>One of the <code>DiskAllocationType</code> enumeration values that identifies how a local disk is used.</p> <p>Valid Values: <code>UPLOAD_BUFFER</code> | <code>CACHE_STORAGE</code> </p>',
})

export type DiskAllocationType = Static<typeof DiskAllocationTypeSchema>

export const DiskAttributeSchema = Type.String({
  ref: 'DiskAttribute',
  minLength: 1,
  maxLength: 64,
})

export type DiskAttribute = Static<typeof DiskAttributeSchema>

export const DiskAttributeListSchema = Type.Array(DiskAttributeSchema, {
  ref: 'DiskAttributeList',
  minItems: 0,
  maxItems: 10,
  description: 'A list of values that represents attributes of a local disk.',
})

export type DiskAttributeList = Static<typeof DiskAttributeListSchema>

export const DiskSchema = Type.Object(
  {
    DiskId: Type.Optional(
      Type.Intersect([
        DiskIdSchema,
        Type.Any({
          description:
            'The unique device ID or other distinguishing data that identifies a local disk.',
        }),
      ]),
    ),
    DiskPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The path of a local disk in the gateway virtual machine (VM).' }),
      ]),
    ),
    DiskNode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The device node of a local disk as assigned by the virtualization environment.',
        }),
      ]),
    ),
    DiskStatus: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A value that represents the status of a local disk.' }),
      ]),
    ),
    DiskSizeInBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The local disk size in bytes.' })]),
    ),
    DiskAllocationType: Type.Optional(DiskAllocationTypeSchema),
    DiskAllocationResource: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The iSCSI qualified name (IQN) that is defined for a disk. This field is not included in the response if the local disk is not defined as an iSCSI target. The format of this field is <i>targetIqn::LUNNumber::region-volumeId</i>.',
        }),
      ]),
    ),
    DiskAttributeList: Type.Optional(DiskAttributeListSchema),
  },
  { ref: 'Disk', description: "Represents a gateway's local disk." },
)

export type Disk = Static<typeof DiskSchema>

export const DisksSchema = Type.Array(DiskSchema, { ref: 'Disks' })

export type Disks = Static<typeof DisksSchema>

export const ListLocalDisksOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    Disks: Type.Optional(
      Type.Intersect([
        DisksSchema,
        Type.Any({
          description:
            '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListLocalDisksOutput$Disks</a> </p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'ListLocalDisksOutput',
    examples: [
      {
        Disks: [
          {
            DiskAllocationType: 'CACHE_STORAGE',
            DiskId: 'pci-0000:03:00.0-scsi-0:0:0:0',
            DiskNode: 'SCSI(0:0)',
            DiskPath: '/dev/sda',
            DiskSizeInBytes: 1099511627776,
            DiskStatus: 'missing',
          },
          {
            DiskAllocationResource: '',
            DiskAllocationType: 'UPLOAD_BUFFER',
            DiskId: 'pci-0000:03:00.0-scsi-0:0:1:0',
            DiskNode: 'SCSI(0:1)',
            DiskPath: '/dev/sdb',
            DiskSizeInBytes: 1099511627776,
            DiskStatus: 'present',
          },
        ],
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
      },
    ],
  },
)

export type ListLocalDisksOutput = Static<typeof ListLocalDisksOutputSchema>

export const ListLocalDisksInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  {
    ref: 'ListLocalDisksInput',
    description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway.',
  },
)

export type ListLocalDisksInput = Static<typeof ListLocalDisksInputSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to stop returning the list of tags.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'An array that contains the tags for the specified resource.' }),
      ]),
    ),
  },
  {
    ref: 'ListTagsForResourceOutput',
    description: 'ListTagsForResourceOutput',
    examples: [
      {
        Marker: '1',
        ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B',
        Tags: [{ Key: 'Dev Gatgeway Region', Value: 'East Coast' }],
      },
    ],
  },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource for which you want to list tags.',
      }),
    ]),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'An opaque string that indicates the position at which to begin returning the list of tags.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({
          description:
            'Specifies that the list of tags returned be limited to the specified number of items.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceInput', description: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const PoolStatusSchema = Type.Union([Type.Literal('ACTIVE'), Type.Literal('DELETED')], {
  ref: 'PoolStatus',
})

export type PoolStatus = Static<typeof PoolStatusSchema>

export const PoolInfoSchema = Type.Object(
  {
    PoolARN: Type.Optional(
      Type.Intersect([
        PoolARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the custom tape pool. Use the <a>ListTapePools</a> operation to return a list of custom tape pools for your account and Amazon Web Services Region.',
        }),
      ]),
    ),
    PoolName: Type.Optional(
      Type.Intersect([
        PoolNameSchema,
        Type.Any({
          description:
            "The name of the custom tape pool. <code>PoolName</code> can use all ASCII characters, except '/' and '\\'.",
        }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        TapeStorageClassSchema,
        Type.Any({
          description:
            'The storage class that is associated with the custom pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
        }),
      ]),
    ),
    RetentionLockType: Type.Optional(
      Type.Intersect([
        RetentionLockTypeSchema,
        Type.Any({
          description:
            'Tape retention lock type, which can be configured in two modes. When configured in governance mode, Amazon Web Services accounts with specific IAM permissions are authorized to remove the tape retention lock from archived virtual tapes. When configured in compliance mode, the tape retention lock cannot be removed by any user, including the root Amazon Web Services account.',
        }),
      ]),
    ),
    RetentionLockTimeInDays: Type.Optional(
      Type.Intersect([
        RetentionLockTimeInDaysSchema,
        Type.Any({
          description:
            'Tape retention lock time is set in days. Tape retention lock can be enabled for up to 100 years (36,500 days).',
        }),
      ]),
    ),
    PoolStatus: Type.Optional(
      Type.Intersect([
        PoolStatusSchema,
        Type.Any({
          description:
            'Status of the custom tape pool. Pool can be <code>ACTIVE</code> or <code>DELETED</code>.',
        }),
      ]),
    ),
  },
  { ref: 'PoolInfo', description: 'Describes a custom tape pool.' },
)

export type PoolInfo = Static<typeof PoolInfoSchema>

export const PoolInfosSchema = Type.Array(PoolInfoSchema, { ref: 'PoolInfos' })

export type PoolInfos = Static<typeof PoolInfosSchema>

export const ListTapePoolsOutputSchema = Type.Object(
  {
    PoolInfos: Type.Optional(
      Type.Intersect([
        PoolInfosSchema,
        Type.Any({
          description:
            'An array of <code>PoolInfo</code> objects, where each object describes a single custom tape pool. If there are no custom tape pools, the <code>PoolInfos</code> is an empty array. ',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'A string that indicates the position at which to begin the returned list of tape pools. Use the marker in your next request to continue pagination of tape pools. If there are no more tape pools to list, this element does not appear in the response body. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTapePoolsOutput' },
)

export type ListTapePoolsOutput = Static<typeof ListTapePoolsOutputSchema>

export const PoolARNsSchema = Type.Array(PoolARNSchema, { ref: 'PoolARNs' })

export type PoolARNs = Static<typeof PoolARNsSchema>

export const ListTapePoolsInputSchema = Type.Object(
  {
    PoolARNs: Type.Optional(
      Type.Intersect([
        PoolARNsSchema,
        Type.Any({
          description:
            "The Amazon Resource Name (ARN) of each of the custom tape pools you want to list. If you don't specify a custom tape pool ARN, the response lists all custom tape pools. ",
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'A string that indicates the position at which to begin the returned list of tape pools.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({
          description:
            'An optional number limit for the tape pools in the list returned by this call.',
        }),
      ]),
    ),
  },
  { ref: 'ListTapePoolsInput' },
)

export type ListTapePoolsInput = Static<typeof ListTapePoolsInputSchema>

export const TapeInfoSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of a virtual tape.' }),
      ]),
    ),
    TapeBarcode: Type.Optional(
      Type.Intersect([
        TapeBarcodeSchema,
        Type.Any({ description: 'The barcode that identifies a specific virtual tape.' }),
      ]),
    ),
    TapeSizeInBytes: Type.Optional(
      Type.Intersect([
        TapeSizeSchema,
        Type.Any({ description: 'The size, in bytes, of a virtual tape.' }),
      ]),
    ),
    TapeStatus: Type.Optional(
      Type.Intersect([TapeStatusSchema, Type.Any({ description: 'The status of the tape.' })]),
    ),
    GatewayARN: Type.Optional(
      Type.Intersect([
        GatewayARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the gateway. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.',
        }),
      ]),
    ),
    PoolId: Type.Optional(
      Type.Intersect([
        PoolIdSchema,
        Type.Any({
          description:
            'The ID of the pool that you want to add your tape to for archiving. The tape in this pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
        }),
      ]),
    ),
    RetentionStartDate: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({ description: 'The date that the tape became subject to tape retention lock.' }),
      ]),
    ),
    PoolEntryDate: Type.Optional(
      Type.Intersect([
        TimeSchema,
        Type.Any({
          description:
            'The date that the tape entered the custom tape pool with tape retention lock enabled.',
        }),
      ]),
    ),
  },
  { ref: 'TapeInfo', description: 'Describes a virtual tape.' },
)

export type TapeInfo = Static<typeof TapeInfoSchema>

export const TapeInfosSchema = Type.Array(TapeInfoSchema, {
  ref: 'TapeInfos',
  description:
    'An array of <a>TapeInfo</a> objects, where each object describes a single tape. If there are no tapes in the tape library or VTS, then the <code>TapeInfos</code> is an empty array.',
})

export type TapeInfos = Static<typeof TapeInfosSchema>

export const ListTapesOutputSchema = Type.Object(
  {
    TapeInfos: Type.Optional(TapeInfosSchema),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'A string that indicates the position at which to begin returning the next list of tapes. Use the marker in your next request to continue pagination of tapes. If there are no more tapes to list, this element does not appear in the response body.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTapesOutput',
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListTapesOutput$Marker</a> </p> </li> <li> <p> <a>ListTapesOutput$VolumeInfos</a> </p> </li> </ul>',
  },
)

export type ListTapesOutput = Static<typeof ListTapesOutputSchema>

export const ListTapesInputSchema = Type.Object(
  {
    TapeARNs: Type.Optional(TapeARNsSchema),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'A string that indicates the position at which to begin the returned list of tapes.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({
          description: 'An optional number limit for the tapes in the list returned by this call.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTapesInput',
    description:
      '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListTapesInput$Limit</a> </p> </li> <li> <p> <a>ListTapesInput$Marker</a> </p> </li> <li> <p> <a>ListTapesInput$TapeARNs</a> </p> </li> </ul>',
  },
)

export type ListTapesInput = Static<typeof ListTapesInputSchema>

export const InitiatorSchema = Type.String({ ref: 'Initiator', minLength: 1, maxLength: 50 })

export type Initiator = Static<typeof InitiatorSchema>

export const InitiatorsSchema = Type.Array(InitiatorSchema, { ref: 'Initiators' })

export type Initiators = Static<typeof InitiatorsSchema>

export const ListVolumeInitiatorsOutputSchema = Type.Object(
  {
    Initiators: Type.Optional(
      Type.Intersect([
        InitiatorsSchema,
        Type.Any({
          description:
            'The host names and port numbers of all iSCSI initiators that are connected to the gateway.',
        }),
      ]),
    ),
  },
  { ref: 'ListVolumeInitiatorsOutput', description: 'ListVolumeInitiatorsOutput' },
)

export type ListVolumeInitiatorsOutput = Static<typeof ListVolumeInitiatorsOutputSchema>

export const ListVolumeInitiatorsInputSchema = Type.Object(
  {
    VolumeARN: Type.Intersect([
      VolumeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes for the gateway.',
      }),
    ]),
  },
  { ref: 'ListVolumeInitiatorsInput', description: 'ListVolumeInitiatorsInput' },
)

export type ListVolumeInitiatorsInput = Static<typeof ListVolumeInitiatorsInputSchema>

export const VolumeRecoveryPointInfoSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the volume target.' }),
      ]),
    ),
    VolumeSizeInBytes: Type.Optional(
      Type.Intersect([LongSchema, Type.Any({ description: 'The size of the volume in bytes.' })]),
    ),
    VolumeUsageInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>The size of the data stored on the volume in bytes.</p> <note> <p>This value is not available for volumes created prior to May 13, 2015, until you store data on the volume.</p> </note>',
        }),
      ]),
    ),
    VolumeRecoveryPointTime: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The time the recovery point was taken.' }),
      ]),
    ),
  },
  {
    ref: 'VolumeRecoveryPointInfo',
    description: 'Describes a storage volume recovery point object.',
  },
)

export type VolumeRecoveryPointInfo = Static<typeof VolumeRecoveryPointInfoSchema>

export const VolumeRecoveryPointInfosSchema = Type.Array(VolumeRecoveryPointInfoSchema, {
  ref: 'VolumeRecoveryPointInfos',
})

export type VolumeRecoveryPointInfos = Static<typeof VolumeRecoveryPointInfosSchema>

export const ListVolumeRecoveryPointsOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    VolumeRecoveryPointInfos: Type.Optional(
      Type.Intersect([
        VolumeRecoveryPointInfosSchema,
        Type.Any({ description: 'An array of <a>VolumeRecoveryPointInfo</a> objects.' }),
      ]),
    ),
  },
  {
    ref: 'ListVolumeRecoveryPointsOutput',
    examples: [
      {
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        VolumeRecoveryPointInfos: [
          {
            VolumeARN:
              'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
            VolumeRecoveryPointTime: '2012-09-04T21:08:44.627Z',
            VolumeSizeInBytes: 536870912000,
          },
        ],
      },
    ],
  },
)

export type ListVolumeRecoveryPointsOutput = Static<typeof ListVolumeRecoveryPointsOutputSchema>

export const ListVolumeRecoveryPointsInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  { ref: 'ListVolumeRecoveryPointsInput' },
)

export type ListVolumeRecoveryPointsInput = Static<typeof ListVolumeRecoveryPointsInputSchema>

export const VolumeInfoSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the storage volume. For example, the following is a valid ARN:</p> <p> <code>arn:aws:storagegateway:us-east-2:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB</code> </p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
        }),
      ]),
    ),
    VolumeId: Type.Optional(
      Type.Intersect([
        VolumeIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier assigned to the volume. This ID becomes part of the volume Amazon Resource Name (ARN), which you use as input for other operations.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
        }),
      ]),
    ),
    GatewayARN: Type.Optional(GatewayARNSchema),
    GatewayId: Type.Optional(
      Type.Intersect([
        GatewayIdSchema,
        Type.Any({
          description:
            '<p>The unique identifier assigned to your gateway during activation. This ID becomes part of the gateway Amazon Resource Name (ARN), which you use as input for other operations.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
        }),
      ]),
    ),
    VolumeType: Type.Optional(
      Type.Intersect([
        VolumeTypeSchema,
        Type.Any({
          description:
            'One of the VolumeType enumeration values describing the type of the volume.',
        }),
      ]),
    ),
    VolumeSizeInBytes: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>The size of the volume in bytes.</p> <p>Valid Values: 50 to 500 lowercase letters, numbers, periods (.), and hyphens (-).</p>',
        }),
      ]),
    ),
    VolumeAttachmentStatus: Type.Optional(
      Type.Intersect([
        VolumeAttachmentStatusSchema,
        Type.Any({
          description:
            'One of the VolumeStatus values that indicates the state of the storage volume.',
        }),
      ]),
    ),
  },
  { ref: 'VolumeInfo', description: 'Describes a storage volume object.' },
)

export type VolumeInfo = Static<typeof VolumeInfoSchema>

export const VolumeInfosSchema = Type.Array(VolumeInfoSchema, { ref: 'VolumeInfos' })

export type VolumeInfos = Static<typeof VolumeInfosSchema>

export const ListVolumesOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'Use the marker in your next request to continue pagination of iSCSI volumes. If there are no more volumes to list, this field does not appear in the response body.',
        }),
      ]),
    ),
    VolumeInfos: Type.Optional(
      Type.Intersect([
        VolumeInfosSchema,
        Type.Any({
          description:
            'An array of <a>VolumeInfo</a> objects, where each object describes an iSCSI volume. If no volumes are defined for the gateway, then <code>VolumeInfos</code> is an empty array "[]".',
        }),
      ]),
    ),
  },
  {
    ref: 'ListVolumesOutput',
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>ListVolumesOutput$Marker</a> </p> </li> <li> <p> <a>ListVolumesOutput$VolumeInfos</a> </p> </li> </ul>',
    examples: [
      {
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        Marker: '1',
        VolumeInfos: [
          {
            GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
            GatewayId: 'sgw-12A3456B',
            VolumeARN:
              'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
            VolumeId: 'vol-1122AABB',
            VolumeSizeInBytes: 107374182400,
            VolumeType: 'STORED',
          },
          {
            GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-13B4567C',
            GatewayId: 'sgw-gw-13B4567C',
            VolumeARN:
              'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-13B4567C/volume/vol-3344CCDD',
            VolumeId: 'vol-1122AABB',
            VolumeSizeInBytes: 107374182400,
            VolumeType: 'STORED',
          },
        ],
      },
    ],
  },
)

export type ListVolumesOutput = Static<typeof ListVolumesOutputSchema>

export const ListVolumesInputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    Marker: Type.Optional(
      Type.Intersect([
        MarkerSchema,
        Type.Any({
          description:
            'A string that indicates the position at which to begin the returned list of volumes. Obtain the marker from the response of a previous List iSCSI Volumes request.',
        }),
      ]),
    ),
    Limit: Type.Optional(
      Type.Intersect([
        PositiveIntObjectSchema,
        Type.Any({
          description:
            'Specifies that the list of volumes returned be limited to the specified number of items.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListVolumesInput',
    description:
      '<p>A JSON object that contains one or more of the following fields:</p> <ul> <li> <p> <a>ListVolumesInput$Limit</a> </p> </li> <li> <p> <a>ListVolumesInput$Marker</a> </p> </li> </ul>',
  },
)

export type ListVolumesInput = Static<typeof ListVolumesInputSchema>

export const NotificationIdSchema = Type.String({
  ref: 'NotificationId',
  minLength: 1,
  maxLength: 2048,
  description:
    'The randomly generated ID of the notification that was sent. This ID is in UUID format.',
})

export type NotificationId = Static<typeof NotificationIdSchema>

export const NotifyWhenUploadedOutputSchema = Type.Object(
  {
    FileShareARN: Type.Optional(FileShareARNSchema),
    NotificationId: Type.Optional(NotificationIdSchema),
  },
  { ref: 'NotifyWhenUploadedOutput' },
)

export type NotifyWhenUploadedOutput = Static<typeof NotifyWhenUploadedOutputSchema>

export const NotifyWhenUploadedInputSchema = Type.Object(
  { FileShareARN: FileShareARNSchema },
  { ref: 'NotifyWhenUploadedInput' },
)

export type NotifyWhenUploadedInput = Static<typeof NotifyWhenUploadedInputSchema>

export const RefreshCacheOutputSchema = Type.Object(
  {
    FileShareARN: Type.Optional(FileShareARNSchema),
    NotificationId: Type.Optional(NotificationIdSchema),
  },
  { ref: 'RefreshCacheOutput', description: 'RefreshCacheOutput' },
)

export type RefreshCacheOutput = Static<typeof RefreshCacheOutputSchema>

export const FolderSchema = Type.String({ ref: 'Folder', minLength: 1, maxLength: 1024 })

export type Folder = Static<typeof FolderSchema>

export const FolderListSchema = Type.Array(FolderSchema, {
  ref: 'FolderList',
  minItems: 1,
  maxItems: 50,
})

export type FolderList = Static<typeof FolderListSchema>

export const RefreshCacheInputSchema = Type.Object(
  {
    FileShareARN: Type.Intersect([
      FileShareARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the file share you want to refresh.',
      }),
    ]),
    FolderList: Type.Optional(
      Type.Intersect([
        FolderListSchema,
        Type.Any({
          description:
            'A comma-separated list of the paths of folders to refresh in the cache. The default is [<code>"/"</code>]. The default refreshes objects and folders at the root of the Amazon S3 bucket. If <code>Recursive</code> is set to <code>true</code>, the entire S3 bucket that the file share has access to is refreshed.',
        }),
      ]),
    ),
    Recursive: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            "<p>A value that specifies whether to recursively refresh folders in the cache. The refresh includes folders that were in the cache the last time the gateway listed the folder's contents. If this value set to <code>true</code>, each folder that is listed in <code>FolderList</code> is recursively updated. Otherwise, subfolders listed in <code>FolderList</code> are not refreshed. Only objects that are in folders listed directly under <code>FolderList</code> are found and used for the update. The default is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>",
        }),
      ]),
    ),
  },
  { ref: 'RefreshCacheInput', description: 'RefreshCacheInput' },
)

export type RefreshCacheInput = Static<typeof RefreshCacheInputSchema>

export const RemoveTagsFromResourceOutputSchema = Type.Object(
  {
    ResourceARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource that the tags were removed from.',
        }),
      ]),
    ),
  },
  {
    ref: 'RemoveTagsFromResourceOutput',
    description: 'RemoveTagsFromResourceOutput',
    examples: [
      { ResourceARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-11A2222B' },
    ],
  },
)

export type RemoveTagsFromResourceOutput = Static<typeof RemoveTagsFromResourceOutputSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, { ref: 'TagKeys' })

export type TagKeys = Static<typeof TagKeysSchema>

export const RemoveTagsFromResourceInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the resource you want to remove the tags from.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({
        description:
          'The keys of the tags you want to remove from the specified resource. A tag is composed of a key-value pair.',
      }),
    ]),
  },
  { ref: 'RemoveTagsFromResourceInput', description: 'RemoveTagsFromResourceInput' },
)

export type RemoveTagsFromResourceInput = Static<typeof RemoveTagsFromResourceInputSchema>

export const ResetCacheOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'ResetCacheOutput',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-13B4567C' },
    ],
  },
)

export type ResetCacheOutput = Static<typeof ResetCacheOutputSchema>

export const ResetCacheInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  { ref: 'ResetCacheInput' },
)

export type ResetCacheInput = Static<typeof ResetCacheInputSchema>

export const RetrieveTapeArchiveOutputSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the retrieved virtual tape.' }),
      ]),
    ),
  },
  {
    ref: 'RetrieveTapeArchiveOutput',
    description: 'RetrieveTapeArchiveOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST0AA2AF' }],
  },
)

export type RetrieveTapeArchiveOutput = Static<typeof RetrieveTapeArchiveOutputSchema>

export const RetrieveTapeArchiveInputSchema = Type.Object(
  {
    TapeARN: Type.Intersect([
      TapeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the virtual tape you want to retrieve from the virtual tape shelf (VTS).',
      }),
    ]),
    GatewayARN: Type.Intersect([
      GatewayARNSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of the gateway you want to retrieve the virtual tape to. Use the <a>ListGateways</a> operation to return a list of gateways for your account and Amazon Web Services Region.</p> <p>You retrieve archived virtual tapes to only one gateway and the gateway must be a tape gateway.</p>',
      }),
    ]),
  },
  { ref: 'RetrieveTapeArchiveInput', description: 'RetrieveTapeArchiveInput' },
)

export type RetrieveTapeArchiveInput = Static<typeof RetrieveTapeArchiveInputSchema>

export const RetrieveTapeRecoveryPointOutputSchema = Type.Object(
  {
    TapeARN: Type.Optional(
      Type.Intersect([
        TapeARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the virtual tape for which the recovery point was retrieved.',
        }),
      ]),
    ),
  },
  {
    ref: 'RetrieveTapeRecoveryPointOutput',
    description: 'RetrieveTapeRecoveryPointOutput',
    examples: [{ TapeARN: 'arn:aws:storagegateway:us-east-1:999999999999:tape/TEST0AA2AF' }],
  },
)

export type RetrieveTapeRecoveryPointOutput = Static<typeof RetrieveTapeRecoveryPointOutputSchema>

export const RetrieveTapeRecoveryPointInputSchema = Type.Object(
  {
    TapeARN: Type.Intersect([
      TapeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the virtual tape for which you want to retrieve the recovery point.',
      }),
    ]),
    GatewayARN: GatewayARNSchema,
  },
  { ref: 'RetrieveTapeRecoveryPointInput', description: 'RetrieveTapeRecoveryPointInput' },
)

export type RetrieveTapeRecoveryPointInput = Static<typeof RetrieveTapeRecoveryPointInputSchema>

export const SetLocalConsolePasswordOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'SetLocalConsolePasswordOutput',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' },
    ],
  },
)

export type SetLocalConsolePasswordOutput = Static<typeof SetLocalConsolePasswordOutputSchema>

export const LocalConsolePasswordSchema = Type.String({
  ref: 'LocalConsolePassword',
  pattern: '^[ -~]+$',
  minLength: 6,
  maxLength: 512,
})

export type LocalConsolePassword = Static<typeof LocalConsolePasswordSchema>

export const SetLocalConsolePasswordInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    LocalConsolePassword: Type.Intersect([
      LocalConsolePasswordSchema,
      Type.Any({ description: 'The password you want to set for your VM local console.' }),
    ]),
  },
  { ref: 'SetLocalConsolePasswordInput', description: 'SetLocalConsolePasswordInput' },
)

export type SetLocalConsolePasswordInput = Static<typeof SetLocalConsolePasswordInputSchema>

export const SetSMBGuestPasswordOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  { ref: 'SetSMBGuestPasswordOutput' },
)

export type SetSMBGuestPasswordOutput = Static<typeof SetSMBGuestPasswordOutputSchema>

export const SMBGuestPasswordSchema = Type.String({
  ref: 'SMBGuestPassword',
  pattern: '^[ -~]+$',
  minLength: 6,
  maxLength: 512,
})

export type SMBGuestPassword = Static<typeof SMBGuestPasswordSchema>

export const SetSMBGuestPasswordInputSchema = Type.Object(
  {
    GatewayARN: Type.Intersect([
      GatewayARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the S3 File Gateway the SMB file share is associated with.',
      }),
    ]),
    Password: Type.Intersect([
      SMBGuestPasswordSchema,
      Type.Any({ description: 'The password that you want to set for your SMB server.' }),
    ]),
  },
  { ref: 'SetSMBGuestPasswordInput', description: 'SetSMBGuestPasswordInput' },
)

export type SetSMBGuestPasswordInput = Static<typeof SetSMBGuestPasswordInputSchema>

export const ShutdownGatewayOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'ShutdownGatewayOutput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was shut down.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' },
    ],
  },
)

export type ShutdownGatewayOutput = Static<typeof ShutdownGatewayOutputSchema>

export const ShutdownGatewayInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  {
    ref: 'ShutdownGatewayInput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway to shut down.',
  },
)

export type ShutdownGatewayInput = Static<typeof ShutdownGatewayInputSchema>

export const StartAvailabilityMonitorTestOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  { ref: 'StartAvailabilityMonitorTestOutput' },
)

export type StartAvailabilityMonitorTestOutput = Static<
  typeof StartAvailabilityMonitorTestOutputSchema
>

export const StartAvailabilityMonitorTestInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  { ref: 'StartAvailabilityMonitorTestInput' },
)

export type StartAvailabilityMonitorTestInput = Static<
  typeof StartAvailabilityMonitorTestInputSchema
>

export const StartGatewayOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'StartGatewayOutput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was restarted.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B' },
    ],
  },
)

export type StartGatewayOutput = Static<typeof StartGatewayOutputSchema>

export const StartGatewayInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  {
    ref: 'StartGatewayInput',
    description: 'A JSON object containing the Amazon Resource Name (ARN) of the gateway to start.',
  },
)

export type StartGatewayInput = Static<typeof StartGatewayInputSchema>

export const UpdateAutomaticTapeCreationPolicyOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  { ref: 'UpdateAutomaticTapeCreationPolicyOutput' },
)

export type UpdateAutomaticTapeCreationPolicyOutput = Static<
  typeof UpdateAutomaticTapeCreationPolicyOutputSchema
>

export const UpdateAutomaticTapeCreationPolicyInputSchema = Type.Object(
  {
    AutomaticTapeCreationRules: Type.Intersect([
      AutomaticTapeCreationRulesSchema,
      Type.Any({
        description:
          'An automatic tape creation policy consists of a list of automatic tape creation rules. The rules determine when and how to automatically create new tapes.',
      }),
    ]),
    GatewayARN: GatewayARNSchema,
  },
  { ref: 'UpdateAutomaticTapeCreationPolicyInput' },
)

export type UpdateAutomaticTapeCreationPolicyInput = Static<
  typeof UpdateAutomaticTapeCreationPolicyInputSchema
>

export const UpdateBandwidthRateLimitOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'UpdateBandwidthRateLimitOutput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose throttle information was updated.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  },
)

export type UpdateBandwidthRateLimitOutput = Static<typeof UpdateBandwidthRateLimitOutputSchema>

export const UpdateBandwidthRateLimitInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    AverageUploadRateLimitInBitsPerSec: Type.Optional(
      Type.Intersect([
        BandwidthUploadRateLimitSchema,
        Type.Any({ description: 'The average upload bandwidth rate limit in bits per second.' }),
      ]),
    ),
    AverageDownloadRateLimitInBitsPerSec: Type.Optional(
      Type.Intersect([
        BandwidthDownloadRateLimitSchema,
        Type.Any({ description: 'The average download bandwidth rate limit in bits per second.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateBandwidthRateLimitInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageDownloadRateLimitInBitsPerSec</a> </p> </li> <li> <p> <a>UpdateBandwidthRateLimitInput$AverageUploadRateLimitInBitsPerSec</a> </p> </li> </ul>',
  },
)

export type UpdateBandwidthRateLimitInput = Static<typeof UpdateBandwidthRateLimitInputSchema>

export const UpdateBandwidthRateLimitScheduleOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  { ref: 'UpdateBandwidthRateLimitScheduleOutput' },
)

export type UpdateBandwidthRateLimitScheduleOutput = Static<
  typeof UpdateBandwidthRateLimitScheduleOutputSchema
>

export const UpdateBandwidthRateLimitScheduleInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    BandwidthRateLimitIntervals: Type.Intersect([
      BandwidthRateLimitIntervalsSchema,
      Type.Any({
        description:
          ' An array containing bandwidth rate limit schedule intervals for a gateway. When no bandwidth rate limit intervals have been scheduled, the array is empty. ',
      }),
    ]),
  },
  { ref: 'UpdateBandwidthRateLimitScheduleInput' },
)

export type UpdateBandwidthRateLimitScheduleInput = Static<
  typeof UpdateBandwidthRateLimitScheduleInputSchema
>

export const UpdateChapCredentialsOutputSchema = Type.Object(
  {
    TargetARN: Type.Optional(
      Type.Intersect([
        TargetARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the target. This is the same target specified in the request.',
        }),
      ]),
    ),
    InitiatorName: Type.Optional(
      Type.Intersect([
        IqnNameSchema,
        Type.Any({
          description:
            'The iSCSI initiator that connects to the target. This is the same initiator name specified in the request.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateChapCredentialsOutput',
    description: 'A JSON object containing the following fields:',
    examples: [
      {
        InitiatorName: 'iqn.1991-05.com.microsoft:computername.domain.example.com',
        TargetARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/target/iqn.1997-05.com.amazon:myvolume',
      },
    ],
  },
)

export type UpdateChapCredentialsOutput = Static<typeof UpdateChapCredentialsOutputSchema>

export const UpdateChapCredentialsInputSchema = Type.Object(
  {
    TargetARN: Type.Intersect([
      TargetARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the iSCSI volume target. Use the <a>DescribeStorediSCSIVolumes</a> operation to return the TargetARN for specified VolumeARN.',
      }),
    ]),
    SecretToAuthenticateInitiator: Type.Intersect([
      ChapSecretSchema,
      Type.Any({
        description:
          '<p>The secret key that the initiator (for example, the Windows client) must provide to participate in mutual CHAP with the target.</p> <note> <p>The secret key must be between 12 and 16 bytes when encoded in UTF-8.</p> </note>',
      }),
    ]),
    InitiatorName: Type.Intersect([
      IqnNameSchema,
      Type.Any({ description: 'The iSCSI initiator that connects to the target.' }),
    ]),
    SecretToAuthenticateTarget: Type.Optional(
      Type.Intersect([
        ChapSecretSchema,
        Type.Any({
          description:
            '<p>The secret key that the target must provide to participate in mutual CHAP with the initiator (e.g. Windows client).</p> <p>Byte constraints: Minimum bytes of 12. Maximum bytes of 16.</p> <note> <p>The secret key must be between 12 and 16 bytes when encoded in UTF-8.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateChapCredentialsInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateChapCredentialsInput$InitiatorName</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateInitiator</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$SecretToAuthenticateTarget</a> </p> </li> <li> <p> <a>UpdateChapCredentialsInput$TargetARN</a> </p> </li> </ul>',
  },
)

export type UpdateChapCredentialsInput = Static<typeof UpdateChapCredentialsInputSchema>

export const UpdateFileSystemAssociationOutputSchema = Type.Object(
  {
    FileSystemAssociationARN: Type.Optional(
      Type.Intersect([
        FileSystemAssociationARNSchema,
        Type.Any({ description: 'The ARN of the updated file system association.' }),
      ]),
    ),
  },
  { ref: 'UpdateFileSystemAssociationOutput' },
)

export type UpdateFileSystemAssociationOutput = Static<
  typeof UpdateFileSystemAssociationOutputSchema
>

export const UpdateFileSystemAssociationInputSchema = Type.Object(
  {
    FileSystemAssociationARN: Type.Intersect([
      FileSystemAssociationARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the file system association that you want to update.',
      }),
    ]),
    UserName: Type.Optional(
      Type.Intersect([
        DomainUserNameSchema,
        Type.Any({
          description:
            'The user name of the user credential that has permission to access the root share D$ of the Amazon FSx file system. The user account must belong to the Amazon FSx delegated admin user group.',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        DomainUserPasswordSchema,
        Type.Any({ description: 'The password of the user credential.' }),
      ]),
    ),
    AuditDestinationARN: Type.Optional(
      Type.Intersect([
        AuditDestinationARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the storage used for the audit logs.',
        }),
      ]),
    ),
    CacheAttributes: Type.Optional(CacheAttributesSchema),
  },
  { ref: 'UpdateFileSystemAssociationInput' },
)

export type UpdateFileSystemAssociationInput = Static<typeof UpdateFileSystemAssociationInputSchema>

export const UpdateGatewayInformationOutputSchema = Type.Object(
  {
    GatewayARN: Type.Optional(GatewayARNSchema),
    GatewayName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name you configured for your gateway.' }),
      ]),
    ),
  },
  {
    ref: 'UpdateGatewayInformationOutput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
    examples: [
      {
        GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B',
        GatewayName: '',
      },
    ],
  },
)

export type UpdateGatewayInformationOutput = Static<typeof UpdateGatewayInformationOutputSchema>

export const UpdateGatewayInformationInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    GatewayName: Type.Optional(GatewayNameSchema),
    GatewayTimezone: Type.Optional(
      Type.Intersect([
        GatewayTimezoneSchema,
        Type.Any({ description: 'A value that indicates the time zone of the gateway.' }),
      ]),
    ),
    CloudWatchLogGroupARN: Type.Optional(
      Type.Intersect([
        CloudWatchLogGroupARNSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) of the Amazon CloudWatch log group that you want to use to monitor and log events in the gateway.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html">What is Amazon CloudWatch Logs?</a> </p>',
        }),
      ]),
    ),
    GatewayCapacity: Type.Optional(
      Type.Intersect([
        GatewayCapacitySchema,
        Type.Any({ description: "Specifies the size of the gateway's metadata cache." }),
      ]),
    ),
  },
  { ref: 'UpdateGatewayInformationInput' },
)

export type UpdateGatewayInformationInput = Static<typeof UpdateGatewayInformationInputSchema>

export const UpdateGatewaySoftwareNowOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'UpdateGatewaySoftwareNowOutput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway that was updated.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  },
)

export type UpdateGatewaySoftwareNowOutput = Static<typeof UpdateGatewaySoftwareNowOutputSchema>

export const UpdateGatewaySoftwareNowInputSchema = Type.Object(
  { GatewayARN: GatewayARNSchema },
  {
    ref: 'UpdateGatewaySoftwareNowInput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway to update.',
  },
)

export type UpdateGatewaySoftwareNowInput = Static<typeof UpdateGatewaySoftwareNowInputSchema>

export const UpdateMaintenanceStartTimeOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  {
    ref: 'UpdateMaintenanceStartTimeOutput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the gateway whose maintenance start time is updated.',
    examples: [
      { GatewayARN: 'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B' },
    ],
  },
)

export type UpdateMaintenanceStartTimeOutput = Static<typeof UpdateMaintenanceStartTimeOutputSchema>

export const UpdateMaintenanceStartTimeInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    HourOfDay: Type.Intersect([
      HourOfDaySchema,
      Type.Any({
        description:
          'The hour component of the maintenance start time represented as <i>hh</i>, where <i>hh</i> is the hour (00 to 23). The hour of the day is in the time zone of the gateway.',
      }),
    ]),
    MinuteOfHour: Type.Intersect([
      MinuteOfHourSchema,
      Type.Any({
        description:
          'The minute component of the maintenance start time represented as <i>mm</i>, where <i>mm</i> is the minute (00 to 59). The minute of the hour is in the time zone of the gateway.',
      }),
    ]),
    DayOfWeek: Type.Optional(
      Type.Intersect([
        DayOfWeekSchema,
        Type.Any({
          description:
            'The day of the week component of the maintenance start time week represented as an ordinal number from 0 to 6, where 0 represents Sunday and 6 Saturday.',
        }),
      ]),
    ),
    DayOfMonth: Type.Optional(
      Type.Intersect([
        DayOfMonthSchema,
        Type.Any({
          description:
            'The day of the month component of the maintenance start time represented as an ordinal number from 1 to 28, where 1 represents the first day of the month and 28 represents the last day of the month.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateMaintenanceStartTimeInput',
    description:
      '<p>A JSON object containing the following fields:</p> <ul> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfMonth</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$DayOfWeek</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$HourOfDay</a> </p> </li> <li> <p> <a>UpdateMaintenanceStartTimeInput$MinuteOfHour</a> </p> </li> </ul>',
  },
)

export type UpdateMaintenanceStartTimeInput = Static<typeof UpdateMaintenanceStartTimeInputSchema>

export const UpdateNFSFileShareOutputSchema = Type.Object(
  {
    FileShareARN: Type.Optional(
      Type.Intersect([
        FileShareARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the updated file share.' }),
      ]),
    ),
  },
  { ref: 'UpdateNFSFileShareOutput', description: 'UpdateNFSFileShareOutput' },
)

export type UpdateNFSFileShareOutput = Static<typeof UpdateNFSFileShareOutputSchema>

export const UpdateNFSFileShareInputSchema = Type.Object(
  {
    FileShareARN: Type.Intersect([
      FileShareARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the file share to be updated.' }),
    ]),
    KMSEncrypted: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
        }),
      ]),
    ),
    NFSFileShareDefaults: Type.Optional(
      Type.Intersect([
        NFSFileShareDefaultsSchema,
        Type.Any({ description: 'The default values for the file share. Optional.' }),
      ]),
    ),
    DefaultStorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
        }),
      ]),
    ),
    ObjectACL: Type.Optional(
      Type.Intersect([
        ObjectACLSchema,
        Type.Any({
          description:
            'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
        }),
      ]),
    ),
    ClientList: Type.Optional(
      Type.Intersect([
        FileShareClientListSchema,
        Type.Any({
          description:
            'The list of clients that are allowed to access the S3 File Gateway. The list must contain either valid IP addresses or valid CIDR blocks.',
        }),
      ]),
    ),
    Squash: Type.Optional(
      Type.Intersect([
        SquashSchema,
        Type.Any({
          description:
            '<p>The user mapped to anonymous user.</p> <p>Valid values are the following:</p> <ul> <li> <p> <code>RootSquash</code>: Only root is mapped to anonymous user.</p> </li> <li> <p> <code>NoSquash</code>: No one is mapped to anonymous user.</p> </li> <li> <p> <code>AllSquash</code>: Everyone is mapped to anonymous user.</p> </li> </ul>',
        }),
      ]),
    ),
    ReadOnly: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set the write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    GuessMIMETypeEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    RequesterPays: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    FileShareName: Type.Optional(
      Type.Intersect([
        FileShareNameSchema,
        Type.Any({
          description:
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
        }),
      ]),
    ),
    CacheAttributes: Type.Optional(
      Type.Intersect([
        CacheAttributesSchema,
        Type.Any({ description: 'Specifies refresh cache information for the file share.' }),
      ]),
    ),
    NotificationPolicy: Type.Optional(
      Type.Intersect([
        NotificationPolicySchema,
        Type.Any({
          description:
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
        }),
      ]),
    ),
    AuditDestinationARN: Type.Optional(
      Type.Intersect([
        AuditDestinationARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateNFSFileShareInput', description: 'UpdateNFSFileShareInput' },
)

export type UpdateNFSFileShareInput = Static<typeof UpdateNFSFileShareInputSchema>

export const UpdateSMBFileShareOutputSchema = Type.Object(
  {
    FileShareARN: Type.Optional(
      Type.Intersect([
        FileShareARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the updated SMB file share.' }),
      ]),
    ),
  },
  { ref: 'UpdateSMBFileShareOutput', description: 'UpdateSMBFileShareOutput' },
)

export type UpdateSMBFileShareOutput = Static<typeof UpdateSMBFileShareOutputSchema>

export const UpdateSMBFileShareInputSchema = Type.Object(
  {
    FileShareARN: Type.Intersect([
      FileShareARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the SMB file share that you want to update.',
      }),
    ]),
    KMSEncrypted: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Set to <code>true</code> to use Amazon S3 server-side encryption with your own KMS key, or <code>false</code> to use a key managed by Amazon S3. Optional.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    KMSKey: Type.Optional(
      Type.Intersect([
        KMSKeySchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a symmetric customer master key (CMK) used for Amazon S3 server-side encryption. Storage Gateway does not support asymmetric CMKs. This value can only be set when <code>KMSEncrypted</code> is <code>true</code>. Optional.',
        }),
      ]),
    ),
    DefaultStorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            '<p>The default storage class for objects put into an Amazon S3 bucket by the S3 File Gateway. The default value is <code>S3_STANDARD</code>. Optional.</p> <p>Valid Values: <code>S3_STANDARD</code> | <code>S3_INTELLIGENT_TIERING</code> | <code>S3_STANDARD_IA</code> | <code>S3_ONEZONE_IA</code> </p>',
        }),
      ]),
    ),
    ObjectACL: Type.Optional(
      Type.Intersect([
        ObjectACLSchema,
        Type.Any({
          description:
            'A value that sets the access control list (ACL) permission for objects in the S3 bucket that a S3 File Gateway puts objects into. The default value is <code>private</code>.',
        }),
      ]),
    ),
    ReadOnly: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets the write status of a file share. Set this value to <code>true</code> to set write status to read-only, otherwise set to <code>false</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    GuessMIMETypeEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that enables guessing of the MIME type for uploaded objects based on file extensions. Set this value to <code>true</code> to enable MIME type guessing, otherwise set to <code>false</code>. The default value is <code>true</code>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    RequesterPays: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>A value that sets who pays the cost of the request and the cost associated with data download from the S3 bucket. If this value is set to <code>true</code>, the requester pays the costs; otherwise, the S3 bucket owner pays. However, the S3 bucket owner always pays the cost of storing data.</p> <note> <p> <code>RequesterPays</code> is a configuration for the S3 bucket that backs the file share, so make sure that the configuration on the file share is the same as the S3 bucket configuration.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    SMBACLEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Set this value to <code>true</code> to enable access control list (ACL) on the SMB file share. Set it to <code>false</code> to map file and directory permissions to the POSIX permissions.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/smb-acl.html">Using Microsoft Windows ACLs to control access to an SMB file share</a> in the <i>Storage Gateway User Guide</i>.</p> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
    AccessBasedEnumeration: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            'The files and folders on this share will only be visible to users with read access.',
        }),
      ]),
    ),
    AdminUserList: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({
          description:
            'A list of users or groups in the Active Directory that have administrator rights to the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
        }),
      ]),
    ),
    ValidUserList: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({
          description:
            'A list of users or groups in the Active Directory that are allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
        }),
      ]),
    ),
    InvalidUserList: Type.Optional(
      Type.Intersect([
        UserListSchema,
        Type.Any({
          description:
            'A list of users or groups in the Active Directory that are not allowed to access the file share. A group must be prefixed with the @ character. Acceptable formats include: <code>DOMAIN\\User1</code>, <code>user1</code>, <code>@group1</code>, and <code>@DOMAIN\\group1</code>. Can only be set if Authentication is set to <code>ActiveDirectory</code>.',
        }),
      ]),
    ),
    AuditDestinationARN: Type.Optional(
      Type.Intersect([
        AuditDestinationARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the storage used for audit logs.',
        }),
      ]),
    ),
    CaseSensitivity: Type.Optional(
      Type.Intersect([
        CaseSensitivitySchema,
        Type.Any({
          description:
            'The case of an object name in an Amazon S3 bucket. For <code>ClientSpecified</code>, the client determines the case sensitivity. For <code>CaseSensitive</code>, the gateway determines the case sensitivity. The default value is <code>ClientSpecified</code>.',
        }),
      ]),
    ),
    FileShareName: Type.Optional(
      Type.Intersect([
        FileShareNameSchema,
        Type.Any({
          description:
            '<p>The name of the file share. Optional.</p> <note> <p> <code>FileShareName</code> must be set if an S3 prefix name is set in <code>LocationARN</code>, or if an access point or access point alias is used.</p> </note>',
        }),
      ]),
    ),
    CacheAttributes: Type.Optional(
      Type.Intersect([
        CacheAttributesSchema,
        Type.Any({ description: 'Specifies refresh cache information for the file share.' }),
      ]),
    ),
    NotificationPolicy: Type.Optional(
      Type.Intersect([
        NotificationPolicySchema,
        Type.Any({
          description:
            '<p>The notification policy of the file share. <code>SettlingTimeInSeconds</code> controls the number of seconds to wait after the last point in time a client wrote to a file before generating an <code>ObjectUploaded</code> notification. Because clients can make many small writes to files, it\'s best to set this parameter for as long as possible to avoid generating multiple notifications for the same file in a small time period.</p> <note> <p> <code>SettlingTimeInSeconds</code> has no effect on the timing of the object uploading to Amazon S3, only the timing of the notification.</p> </note> <p>The following example sets <code>NotificationPolicy</code> on with <code>SettlingTimeInSeconds</code> set to 60.</p> <p> <code>{\\"Upload\\": {\\"SettlingTimeInSeconds\\": 60}}</code> </p> <p>The following example sets <code>NotificationPolicy</code> off.</p> <p> <code>{}</code> </p>',
        }),
      ]),
    ),
    OplocksEnabled: Type.Optional(
      Type.Intersect([
        Boolean2Schema,
        Type.Any({
          description:
            '<p>Specifies whether opportunistic locking is enabled for the SMB file share.</p> <note> <p>Enabling opportunistic locking on case-sensitive shares is not recommended for workloads that involve access to files with the same name in different case.</p> </note> <p>Valid Values: <code>true</code> | <code>false</code> </p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSMBFileShareInput', description: 'UpdateSMBFileShareInput' },
)

export type UpdateSMBFileShareInput = Static<typeof UpdateSMBFileShareInputSchema>

export const UpdateSMBFileShareVisibilityOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  { ref: 'UpdateSMBFileShareVisibilityOutput' },
)

export type UpdateSMBFileShareVisibilityOutput = Static<
  typeof UpdateSMBFileShareVisibilityOutputSchema
>

export const UpdateSMBFileShareVisibilityInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    FileSharesVisible: Type.Intersect([
      Boolean2Schema,
      Type.Any({ description: 'The shares on this gateway appear when listing shares.' }),
    ]),
  },
  { ref: 'UpdateSMBFileShareVisibilityInput' },
)

export type UpdateSMBFileShareVisibilityInput = Static<
  typeof UpdateSMBFileShareVisibilityInputSchema
>

export const UpdateSMBLocalGroupsOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  { ref: 'UpdateSMBLocalGroupsOutput' },
)

export type UpdateSMBLocalGroupsOutput = Static<typeof UpdateSMBLocalGroupsOutputSchema>

export const UpdateSMBLocalGroupsInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    SMBLocalGroups: Type.Intersect([
      SMBLocalGroupsSchema,
      Type.Any({
        description:
          'A list of Active Directory users and groups that you want to grant special permissions for SMB file shares on the gateway.',
      }),
    ]),
  },
  { ref: 'UpdateSMBLocalGroupsInput' },
)

export type UpdateSMBLocalGroupsInput = Static<typeof UpdateSMBLocalGroupsInputSchema>

export const UpdateSMBSecurityStrategyOutputSchema = Type.Object(
  { GatewayARN: Type.Optional(GatewayARNSchema) },
  { ref: 'UpdateSMBSecurityStrategyOutput' },
)

export type UpdateSMBSecurityStrategyOutput = Static<typeof UpdateSMBSecurityStrategyOutputSchema>

export const UpdateSMBSecurityStrategyInputSchema = Type.Object(
  {
    GatewayARN: GatewayARNSchema,
    SMBSecurityStrategy: Type.Intersect([
      SMBSecurityStrategySchema,
      Type.Any({
        description:
          '<p>Specifies the type of security strategy.</p> <p>ClientSpecified: if you use this option, requests are established based on what is negotiated by the client. This option is recommended when you want to maximize compatibility across different clients in your environment. Supported only in S3 File Gateway.</p> <p>MandatorySigning: if you use this option, file gateway only allows connections from SMBv2 or SMBv3 clients that have signing enabled. This option works with SMB clients on Microsoft Windows Vista, Windows Server 2008 or newer.</p> <p>MandatoryEncryption: if you use this option, file gateway only allows connections from SMBv3 clients that have encryption enabled. This option is highly recommended for environments that handle sensitive data. This option works with SMB clients on Microsoft Windows 8, Windows Server 2012 or newer.</p>',
      }),
    ]),
  },
  { ref: 'UpdateSMBSecurityStrategyInput' },
)

export type UpdateSMBSecurityStrategyInput = Static<typeof UpdateSMBSecurityStrategyInputSchema>

export const UpdateSnapshotScheduleOutputSchema = Type.Object(
  {
    VolumeARN: Type.Optional(
      Type.Intersect([
        VolumeARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateSnapshotScheduleOutput',
    description:
      'A JSON object containing the Amazon Resource Name (ARN) of the updated storage volume.',
    examples: [
      {
        VolumeARN:
          'arn:aws:storagegateway:us-east-1:111122223333:gateway/sgw-12A3456B/volume/vol-1122AABB',
      },
    ],
  },
)

export type UpdateSnapshotScheduleOutput = Static<typeof UpdateSnapshotScheduleOutputSchema>

export const UpdateSnapshotScheduleInputSchema = Type.Object(
  {
    VolumeARN: Type.Intersect([
      VolumeARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the volume. Use the <a>ListVolumes</a> operation to return a list of gateway volumes.',
      }),
    ]),
    StartAt: Type.Intersect([
      HourOfDaySchema,
      Type.Any({
        description:
          'The hour of the day at which the snapshot schedule begins represented as <i>hh</i>, where <i>hh</i> is the hour (0 to 23). The hour of the day is in the time zone of the gateway.',
      }),
    ]),
    RecurrenceInHours: Type.Intersect([
      RecurrenceInHoursSchema,
      Type.Any({
        description: 'Frequency of snapshots. Specify the number of hours between snapshots.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        DescriptionSchema,
        Type.Any({
          description:
            'Optional description of the snapshot that overwrites the existing description.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            "<p>A list of up to 50 tags that can be assigned to a snapshot. Each tag is a key-value pair.</p> <note> <p>Valid characters for key and value are letters, spaces, and numbers representable in UTF-8 format, and the following special characters: + - = . _ : / @. The maximum length of a tag's key is 128 characters, and the maximum length for a tag's value is 256.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateSnapshotScheduleInput',
    description:
      '<p>A JSON object containing one or more of the following fields:</p> <ul> <li> <p> <a>UpdateSnapshotScheduleInput$Description</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$RecurrenceInHours</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$StartAt</a> </p> </li> <li> <p> <a>UpdateSnapshotScheduleInput$VolumeARN</a> </p> </li> </ul>',
  },
)

export type UpdateSnapshotScheduleInput = Static<typeof UpdateSnapshotScheduleInputSchema>

export const UpdateVTLDeviceTypeOutputSchema = Type.Object(
  {
    VTLDeviceARN: Type.Optional(
      Type.Intersect([
        VTLDeviceARNSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the medium changer you have selected.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateVTLDeviceTypeOutput',
    description: 'UpdateVTLDeviceTypeOutput',
    examples: [
      {
        VTLDeviceARN:
          'arn:aws:storagegateway:us-east-1:999999999999:gateway/sgw-12A3456B/device/AMZN_SGW-1FAD4876_MEDIACHANGER_00001',
      },
    ],
  },
)

export type UpdateVTLDeviceTypeOutput = Static<typeof UpdateVTLDeviceTypeOutputSchema>

export const DeviceTypeSchema = Type.String({ ref: 'DeviceType', minLength: 2, maxLength: 50 })

export type DeviceType = Static<typeof DeviceTypeSchema>

export const UpdateVTLDeviceTypeInputSchema = Type.Object(
  {
    VTLDeviceARN: Type.Intersect([
      VTLDeviceARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the medium changer you want to select.',
      }),
    ]),
    DeviceType: Type.Intersect([
      DeviceTypeSchema,
      Type.Any({
        description:
          '<p>The type of medium changer you want to select.</p> <p>Valid Values: <code>STK-L700</code> | <code>AWS-Gateway-VTL</code> | <code>IBM-03584L32-0402</code> </p>',
      }),
    ]),
  },
  { ref: 'UpdateVTLDeviceTypeInput' },
)

export type UpdateVTLDeviceTypeInput = Static<typeof UpdateVTLDeviceTypeInputSchema>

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
